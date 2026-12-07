import { useMemo, useState } from 'react';
import { ArrowLeft, Award, BookOpenText, ChevronRight, ClipboardCheck, Clock, NotebookPen, Shuffle, Trash2, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { findQuestion, findSet } from '../data';
import type { ExamAttempt, Grade } from '../types';
import { score10 } from '../lib/exam';
import { href, navigate } from '../lib/router';
import { deleteAttempt, regrade, saveAttempt, useProgress } from '../lib/store';
import { Badge, Button, Card, EmptyState, formatDate, formatDuration, gradeTone, LinkButton, PageHeader, Ring, Segmented, Stat } from '../components/kit';
import { ScoreChart } from '../components/Charts';
import PassageText, { LangToggle, usePassageAids } from '../components/PassageText';
import McqView from '../components/questions/McqView';
import TextAnswerView from '../components/questions/TextAnswerView';

// ---------- Danh sách ----------
export function HistoryList() {
  const { attempts } = useProgress();
  if (!attempts.length)
    return (
      <div>
        <PageHeader eyebrow="Lịch sử" title="Lịch sử thi thử" />
        <EmptyState icon={ClipboardCheck} title="Chưa có bài thi nào" desc="Bốc một đề thi thử để bắt đầu theo dõi tiến bộ." action={<LinkButton href={href('/exam')}><Shuffle /> Bốc đề</LinkButton>} />
      </div>
    );
  const avg = attempts.reduce((a, x) => a + x.score10, 0) / attempts.length;
  const best = Math.max(...attempts.map((a) => a.score10));
  const recent = [...attempts].slice(0, 20).reverse();

  return (
    <div>
      <PageHeader eyebrow="Lịch sử" title="Lịch sử thi thử" desc="Xem lại từng bài thi, đáp án đúng và chấm lại các câu tự luận." />
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat icon={ClipboardCheck} label="Số lần thi" value={attempts.length} />
        <Stat icon={TrendingUp} label="Điểm trung bình" value={avg.toFixed(1)} tone="accent" />
        <Stat icon={Award} label="Điểm cao nhất" value={best.toFixed(1)} tone="success" />
      </div>
      <Card className="mb-6 p-5">
        <div className="mb-2 text-[15px] font-bold">Biểu đồ điểm (20 lần gần nhất)</div>
        <ScoreChart scores={recent.map((a) => ({ score: a.score10, label: formatDate(a.finishedAt) }))} />
      </Card>
      <Card className="divide-y overflow-hidden">
        {attempts.map((a) => (
          <div key={a.id} className="group flex items-center gap-3 px-4 py-3 hover:bg-muted/50">
            <a href={href(`/history/${a.id}`)} className="flex min-w-0 flex-1 items-center gap-3">
              <div className={cn('grid size-12 shrink-0 place-items-center rounded-lg text-[15px] font-extrabold tabular-nums', {
                'bg-success-soft text-success': gradeTone(a.score10) === 'success',
                'bg-warning-soft text-warning': gradeTone(a.score10) === 'warning',
                'bg-danger-soft text-danger': gradeTone(a.score10) === 'danger',
              })}>
                {a.score10.toFixed(1)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold group-hover:text-primary">{a.title}</div>
                <div className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                  <span>{formatDate(a.finishedAt)}</span>
                  <span className="flex items-center gap-1"><Clock className="size-3" /> {formatDuration(a.durationSec)}</span>
                  <span>{Object.keys(a.grades).length} câu</span>
                </div>
              </div>
              <ChevronRight className="size-4 text-muted-foreground" />
            </a>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Xoá"
              onClick={() => confirm('Xoá bài thi này khỏi lịch sử?') && deleteAttempt(a.id)}
              className="opacity-0 group-hover:opacity-100 focus:opacity-100"
            >
              <Trash2 />
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ---------- Xem lại một bài thi ----------
type Filter = 'all' | 'wrong' | 'text';

export function AttemptReview({ attemptId }: { attemptId: string }) {
  const { attempts } = useProgress();
  const attempt = attempts.find((a) => a.id === attemptId);
  const [filter, setFilter] = useState<Filter>('all');
  const aids = usePassageAids();

  const counts = useMemo(() => {
    if (!attempt) return { ok: 0, half: 0, bad: 0 };
    const g = Object.values(attempt.grades);
    return { ok: g.filter((x) => x === 1).length, half: g.filter((x) => x === 0.5).length, bad: g.filter((x) => x === 0).length };
  }, [attempt]);

  if (!attempt) return <EmptyState icon={ClipboardCheck} title="Không tìm thấy bài thi" action={<LinkButton href={href('/history')}>Về lịch sử</LinkButton>} />;

  const total = Object.keys(attempt.grades).length;
  const changeGrade = (qid: string, g: Grade) => {
    const prev = attempt.grades[qid];
    const grades = { ...attempt.grades, [qid]: g };
    const next: ExamAttempt = { ...attempt, grades, score10: score10(grades, total) };
    saveAttempt(next);
    regrade(qid, prev, g);
  };
  const hasText = attempt.sections.some((s) => s.questionIds.some((id) => findQuestion(id)?.question.kind !== 'mcq'));

  return (
    <div>
      <a href={href('/history')} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Lịch sử thi
      </a>

      <Card className="mb-6 flex flex-col items-center gap-5 p-6 sm:flex-row">
        <Ring value={attempt.score10 / 10} size={112} stroke={10} tone={gradeTone(attempt.score10)}>
          <div className="text-center leading-none">
            <div className="text-3xl font-extrabold tabular-nums">{attempt.score10.toFixed(1)}</div>
            <div className="mt-1 text-[11px] font-semibold text-muted-foreground">/ 10 điểm</div>
          </div>
        </Ring>
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-xl font-extrabold tracking-tight">{attempt.title}</h1>
          <div className="mt-1 text-sm text-muted-foreground">
            {formatDate(attempt.finishedAt)} · Thời gian làm bài {formatDuration(attempt.durationSec)}
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
            <Badge tone="success">Đúng {counts.ok}</Badge>
            {counts.half > 0 && <Badge tone="warning">Một phần {counts.half}</Badge>}
            <Badge tone="danger">Sai {counts.bad}</Badge>
            {attempt.sections.map((s) => {
              const sc = s.questionIds.reduce((n, id) => n + (attempt.grades[id] ?? 0), 0);
              return <Badge key={s.setId}>{s.title.split(':')[0]}: {sc}/{s.questionIds.length}</Badge>;
            })}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Button onClick={() => navigate('/exam')}>
            <Shuffle /> Bốc đề mới
          </Button>
          {counts.ok < total && (
            <LinkButton variant="secondary" href={href('/mistakes')}>
              <NotebookPen /> Ôn câu sai
            </LinkButton>
          )}
        </div>
      </Card>

      {hasText && (
        <div className="mb-5 rounded-lg border border-primary/20 bg-primary-soft/50 px-4 py-3 text-sm">
          Câu tự luận/dịch được <b>chấm gợi ý tự động</b> theo độ khớp với đáp án. Hãy so sánh với đáp án tham khảo và bấm <b>Sai / Một phần / Đúng</b> để chấm lại – điểm sẽ được cập nhật.
        </div>
      )}

      <Segmented
        className="mb-5"
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: `Tất cả (${total})` },
          { value: 'wrong', label: `Chưa đúng (${counts.bad + counts.half})` },
          ...(hasText ? [{ value: 'text' as Filter, label: 'Tự luận' }] : []),
        ]}
      />

      <div className="space-y-8">
        {attempt.sections.map((s) => {
          const set = findSet(s.setId);
          if (!set) return null;
          const qs = set.questions.filter((q) =>
            filter === 'all' ? true : filter === 'wrong' ? (attempt.grades[q.id] ?? 0) < 1 : q.kind !== 'mcq',
          );
          if (!qs.length) return null;
          return (
            <section key={s.setId}>
              <h2 className="mb-3 text-lg font-extrabold">{s.title}</h2>
              {set.passage && (
                <details className="group mb-3 rounded-xl border bg-card shadow-card">
                  <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-3 text-sm font-semibold">
                    <BookOpenText className="size-4 text-primary" /> Bài đọc: {set.title}
                    <ChevronRight className="ml-auto size-4 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="border-t px-5 py-4">
                    {set.passageVi && (
                      <div className="mb-3 flex justify-end">
                        <LangToggle value={aids.lang} onChange={aids.setLang} />
                      </div>
                    )}
                    <PassageText paragraphs={set.passage} translation={set.passageVi} lang={aids.lang} cue={aids.cue} cueNonce={aids.cueNonce} />
                  </div>
                </details>
              )}
              <div className="space-y-3">
                {qs.map((q) => {
                  const n = s.questionIds.indexOf(q.id) + 1;
                  return (
                    <Card key={q.id} className="p-4 sm:p-5">
                      {q.kind === 'mcq' ? (
                        <McqView
                          question={q}
                          number={n}
                          mode="review"
                          order={attempt.optionOrder[q.id] ?? q.options.map((_, i) => i)}
                          selected={attempt.answers[q.id] !== undefined ? Number(attempt.answers[q.id]) : undefined}
                        />
                      ) : (
                        <TextAnswerView
                          question={q}
                          number={n}
                          mode="review"
                          value={attempt.answers[q.id] ?? ''}
                          grade={attempt.grades[q.id]}
                          onGrade={(g) => changeGrade(q.id, g)}
                        />
                      )}
                    </Card>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
