// ============================================================
// BỐC ĐỀ NGẪU NHIÊN & CHẤM ĐIỂM THI THỬ
// ============================================================
import { MCQ_READING_SETS, findSet, setsBySource } from '../data';
import type { ExamAttempt, Grade, Question, QuestionSet, SetSource } from '../types';
import { gradeShort, gradeTranslation } from './grading';
import { hashString, mulberry32, optionOrder, shuffle, type Rng } from './random';
import { getProgress } from './store';
import { topicSets } from './topics';

export type SectionKind = 'mcq-reading' | 'short-reading' | 'long-reading' | 'translate';

export interface SectionSpec {
  kind: SectionKind;
  count: number;
}

export interface ExamTemplate {
  id: string;
  name: string;
  desc: string;
  minutes: number;
  sections: SectionSpec[];
  recommended?: boolean;
}

export const SECTION_INFO: Record<SectionKind, { name: string; instruction: string }> = {
  'mcq-reading': { name: 'Đọc hiểu trắc nghiệm', instruction: 'Đọc bài đọc sau đây và trả lời các câu hỏi:' },
  'short-reading': { name: 'Bài đọc ngắn', instruction: 'Read the text and answer the questions. 2 points for each correct answer.' },
  'long-reading': { name: 'Bài đọc dài', instruction: 'Read the text and answer the questions. 2 points for each correct answer.' },
  translate: { name: 'Dịch sang tiếng Việt', instruction: 'Translate into Vietnamese. 2 points for each correct answer.' },
};

export const TEMPLATES: ExamTemplate[] = [
  {
    id: 'standard',
    name: 'Đề chuẩn (theo mẫu detienganh)',
    desc: '2 bài đọc × 5 câu trắc nghiệm – đúng cấu trúc đề thi mẫu.',
    minutes: 30,
    sections: [{ kind: 'mcq-reading', count: 2 }],
    recommended: true,
  },
  {
    id: 'v2',
    name: 'Đề tự luận V2',
    desc: 'Bài đọc ngắn + Bài đọc dài + Dịch Anh → Việt (theo ngân hàng đề V2).',
    minutes: 60,
    sections: [
      { kind: 'short-reading', count: 1 },
      { kind: 'long-reading', count: 1 },
      { kind: 'translate', count: 1 },
    ],
  },
  {
    id: 'full',
    name: 'Đề tổng hợp',
    desc: '2 bài trắc nghiệm + 1 bài đọc ngắn + 1 bài dịch – luyện toàn diện.',
    minutes: 60,
    sections: [
      { kind: 'mcq-reading', count: 2 },
      { kind: 'short-reading', count: 1 },
      { kind: 'translate', count: 1 },
    ],
  },
];

export interface ExamSection {
  title: string;
  kind: SectionKind;
  instruction: string;
  setId: string;
}

export interface ActiveExam {
  id: string;
  templateId: string;
  title: string;
  code: number; // "Đề số ..."
  seed: number;
  minutes: number;
  sections: ExamSection[];
  startedAt: number;
  answers: Record<string, string>;
  flagged: string[];
}

export const DEFAULT_MCQ_SOURCES: SetSource[] = ['sample', 'lecture', 'long'];

function pool(kind: SectionKind, mcqSources: SetSource[]): QuestionSet[] {
  switch (kind) {
    case 'mcq-reading':
      return MCQ_READING_SETS.filter((s) => mcqSources.includes(s.source));
    case 'short-reading':
      return setsBySource('short');
    case 'long-reading':
      return setsBySource('long');
    case 'translate':
      return setsBySource('translate');
  }
}

/** Chọn ngẫu nhiên, ưu tiên bộ đề chưa gặp gần đây và khác Unit nhau. */
function pick(candidates: QuestionSet[], n: number, rng: Rng, used: Set<string>, recent: Set<string>) {
  const ordered = shuffle(candidates, rng).sort((a, b) => Number(recent.has(a.id)) - Number(recent.has(b.id)));
  const out: QuestionSet[] = [];
  const units = new Set<number>();
  for (const pass of [true, false]) {
    for (const s of ordered) {
      if (out.length >= n) break;
      if (used.has(s.id)) continue;
      if (pass && s.unitId && units.has(s.unitId)) continue;
      out.push(s);
      used.add(s.id);
      if (s.unitId) units.add(s.unitId);
    }
  }
  return out;
}

export function buildExam(template: ExamTemplate, opts: { mcqSources?: SetSource[]; minutes?: number } = {}): ActiveExam {
  const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
  const rng = mulberry32(seed);
  const used = new Set<string>();
  const recent = new Set(getProgress().attempts.slice(0, 5).flatMap((a) => a.sections.map((s) => s.setId)));
  const sections: ExamSection[] = [];
  for (const spec of template.sections) {
    const chosen = pick(pool(spec.kind, opts.mcqSources ?? DEFAULT_MCQ_SOURCES), spec.count, rng, used, recent);
    for (const set of chosen) {
      sections.push({
        title: `Câu ${sections.length + 1}`,
        kind: spec.kind,
        instruction: SECTION_INFO[spec.kind].instruction,
        setId: set.id,
      });
    }
  }
  return {
    id: `exam-${seed.toString(36)}`,
    templateId: template.id,
    title: template.name,
    code: 100 + (hashString(sections.map((s) => s.setId).join('|')) % 900),
    seed,
    minutes: opts.minutes ?? template.minutes,
    sections,
    startedAt: Date.now(),
    answers: {},
    flagged: [],
  };
}

/** Bài kiểm tra một chủ đề: 2 bài trắc nghiệm + 1 bài tự luận + 1 phần dịch (nếu chủ đề có). */
export function buildTopicExam(unitId: number): ActiveExam {
  const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
  const rng = mulberry32(seed);
  const sets = topicSets(unitId);
  const chosen: [SectionKind, QuestionSet][] = [
    ...shuffle(sets.mcq, rng).slice(0, 2).map((s): [SectionKind, QuestionSet] => ['mcq-reading', s]),
    ...shuffle(sets.essay, rng).slice(0, 1).map((s): [SectionKind, QuestionSet] => [s.source === 'long' ? 'long-reading' : 'short-reading', s]),
    ...shuffle(sets.translate, rng).slice(0, 1).map((s): [SectionKind, QuestionSet] => ['translate', s]),
  ];
  return {
    id: `exam-${seed.toString(36)}`,
    templateId: `topic-${unitId}`,
    title: `Kiểm tra chủ đề ${unitId}`,
    code: 100 + (hashString(chosen.map(([, s]) => s.id).join('|')) % 900),
    seed,
    minutes: chosen.length * 15,
    sections: chosen.map(([kind, set], i) => ({ title: `Câu ${i + 1}`, kind, instruction: SECTION_INFO[kind].instruction, setId: set.id })),
    startedAt: Date.now(),
    answers: {},
    flagged: [],
  };
}

export const examQuestions = (exam: Pick<ActiveExam, 'sections'>): Question[] =>
  exam.sections.flatMap((s) => findSet(s.setId)?.questions ?? []);

export const examOptionOrder = (exam: ActiveExam, q: Question) =>
  q.kind === 'mcq' ? optionOrder(q.id, q.options.length, exam.seed) : [];

/** Chấm một câu theo câu trả lời. Với MCQ, `answer` là chỉ số đáp án gốc (dạng chuỗi). */
export function autoGrade(q: Question, answer: string | undefined): Grade {
  if (answer === undefined || answer === '') return 0;
  if (q.kind === 'mcq') return Number(answer) === q.answer ? 1 : 0;
  if (q.kind === 'short') return gradeShort(answer, q.answer).grade;
  return gradeTranslation(answer, q.answer).grade;
}

export const score10 = (grades: Record<string, Grade>, total: number) =>
  total ? Math.round((Object.values(grades).reduce<number>((a, g) => a + g, 0) / total) * 100) / 10 : 0;

export function finishExam(exam: ActiveExam): ExamAttempt {
  const qs = examQuestions(exam);
  const grades: Record<string, Grade> = {};
  const order: Record<string, number[]> = {};
  for (const q of qs) {
    grades[q.id] = autoGrade(q, exam.answers[q.id]);
    if (q.kind === 'mcq') order[q.id] = examOptionOrder(exam, q);
  }
  const now = Date.now();
  return {
    id: exam.id,
    templateId: exam.templateId,
    title: `${exam.title} – Đề số ${exam.code}`,
    startedAt: exam.startedAt,
    finishedAt: now,
    durationSec: Math.round((now - exam.startedAt) / 1000),
    sections: exam.sections.map((s) => ({
      title: `${s.title}: ${SECTION_INFO[s.kind].name}`,
      setId: s.setId,
      questionIds: findSet(s.setId)?.questions.map((q) => q.id) ?? [],
    })),
    answers: exam.answers,
    grades,
    optionOrder: order,
    score10: score10(grades, qs.length),
  };
}

// ---------- Lưu bài đang làm dở ----------
const ACTIVE_KEY = 'tacn:active-exam';

export function loadActiveExam(): ActiveExam | null {
  try {
    const raw = localStorage.getItem(ACTIVE_KEY);
    if (!raw) return null;
    const exam = JSON.parse(raw) as ActiveExam;
    return exam.sections.every((s) => findSet(s.setId)) ? exam : null;
  } catch {
    return null;
  }
}
export function saveActiveExam(exam: ActiveExam | null) {
  try {
    if (exam) localStorage.setItem(ACTIVE_KEY, JSON.stringify(exam));
    else localStorage.removeItem(ACTIVE_KEY);
  } catch {
    /* bỏ qua */
  }
}
