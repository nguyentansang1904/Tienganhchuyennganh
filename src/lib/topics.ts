// ============================================================
// ÔN THEO CHỦ ĐỀ: gom bộ đề, tính tiến độ, gợi ý bước tiếp theo
// ============================================================
import { ALL_SETS, UNITS, VOCAB } from '../data';
import { TOPIC_TRANSLATION_SETS } from '../data/topic-translation';
import type { QuestionSet } from '../types';
import type { ProgressState } from './store';

/** Đạt một bước khi hoàn thành từ 80%; đạt chủ đề khi bài kiểm tra từ 8 điểm. */
export const STEP_DONE = 0.8;
export const PASS_SCORE = 8;

export function topicSets(unitId: number) {
  const own = ALL_SETS.filter((s) => s.unitId === unitId);
  const mcq = own.filter((s) => s.questions.every((q) => q.kind === 'mcq'));
  const essay = own.filter((s) => !mcq.includes(s));
  const translate = TOPIC_TRANSLATION_SETS.filter((s) => s.unitId === unitId);
  return { mcq, essay, translate, all: [...mcq, ...essay, ...translate] };
}

export interface Ratio {
  done: number;
  total: number;
  ratio: number;
}

const ratio = (done: number, total: number): Ratio => ({ done, total, ratio: total ? done / total : 1 });

export const correctIn = (sets: QuestionSet[], p: ProgressState) => {
  const qs = sets.flatMap((s) => s.questions);
  return ratio(qs.filter((q) => p.questionStats[q.id]?.last === 1).length, qs.length);
};

export function topicProgress(unitId: number, p: ProgressState) {
  const unit = UNITS.find((u) => u.id === unitId)!;
  const sets = topicSets(unitId);
  const words = VOCAB.filter((v) => v.unitId === unitId);
  const vocab = ratio(words.filter((w) => (p.srs[w.id]?.box ?? 0) >= 1).length, words.length);
  const read = ratio(unit.passages.filter((x) => p.readPassages[x.id]).length, unit.passages.length);
  const mcq = correctIn(sets.mcq, p);
  const written = correctIn([...sets.essay, ...sets.translate], p);
  const scores = p.attempts.filter((a) => a.templateId === `topic-${unitId}`).map((a) => a.score10);
  const best = scores.length ? Math.max(...scores) : undefined;
  const parts = [vocab, read, mcq, written].filter((x) => x.total > 0);
  const percent = Math.round((parts.reduce((n, x) => n + x.ratio, 0) / parts.length) * 100);
  return { vocab, read, mcq, written, best, percent, passed: best !== undefined && best >= PASS_SCORE };
}

/** Việc nên làm tiếp theo: chủ đề đầu tiên chưa đạt → bước đầu tiên chưa xong. */
export function nextStep(p: ProgressState): { unitId: number; label: string; path: string } | null {
  for (const u of UNITS) {
    const t = topicProgress(u.id, p);
    if (t.passed) continue;
    const sets = topicSets(u.id);
    const pending = (list: QuestionSet[]) => list.find((s) => correctIn([s], p).ratio < STEP_DONE);
    const unread = u.passages.find((x) => !p.readPassages[x.id]);
    const mcq = pending(sets.mcq);
    const written = pending([...sets.essay, ...sets.translate]);
    const go = (label: string, path: string) => ({ unitId: u.id, label, path });
    if (t.vocab.ratio < STEP_DONE) return go('Học từ vựng', `/vocab/unit/${u.id}`);
    if (unread) return go(`Đọc bài: ${unread.title}`, `/read/${unread.id}`);
    if (t.mcq.ratio < STEP_DONE && mcq) return go(`Trắc nghiệm: ${mcq.title}`, `/lessons/${u.id}/${mcq.id}`);
    if (t.written.ratio < STEP_DONE && written) return go('Luyện tự luận & dịch', `/lessons/${u.id}/${written.id}`);
    return go('Làm bài kiểm tra chủ đề', `/lessons/${u.id}`);
  }
  return null;
}
