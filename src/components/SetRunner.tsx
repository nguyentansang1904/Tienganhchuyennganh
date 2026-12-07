import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpenText, Highlighter, RotateCcw, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { findPassage, SOURCE_INFO, VOCAB } from '../data';
import type { Grade, QuestionSet } from '../types';
import { optionOrder } from '../lib/random';
import { href } from '../lib/router';
import { recordAnswer, regrade } from '../lib/store';
import { Button, Card, LinkButton, ProgressBar, Ring, Segmented } from './kit';
import PassageText, { LangToggle, usePassageAids } from './PassageText';
import McqView from './questions/McqView';
import TextAnswerView from './questions/TextAnswerView';
import SpeakButton from './SpeakButton';

/** Luyện tập một bộ đề: phản hồi ngay sau mỗi câu, ghi nhận vào tiến độ học tập. */
export default function SetRunner({ set, backHref, nextHref }: { set: QuestionSet; backHref: string; nextHref?: string }) {
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, Grade>>({});
  const lecture = set.source === 'lecture' ? findPassage(set.id.replace('lecture-', '')) : undefined;
  const [highlight, setHighlight] = useState(!!lecture);
  const aids = usePassageAids();
  const [pane, setPane] = useState<'passage' | 'questions'>('passage');
  const showCue = (cue: string) => {
    setPane('passage');
    aids.showCue(cue);
  };
  const openPane = (next: 'passage' | 'questions') => {
    setPane(next);
    window.scrollTo({ top: 0 });
  };

  const total = set.questions.length;
  const done = Object.keys(grades).length;
  const score = Object.values(grades).reduce<number>((a, g) => a + g, 0);

  const setGrade = (id: string, g: Grade) => {
    const prev = grades[id];
    if (prev === undefined) recordAnswer(id, g);
    else regrade(id, prev, g);
    setGrades((p) => ({ ...p, [id]: g }));
  };

  const retry = () => {
    setSeed((s) => s + 1);
    setAnswers({});
    setGrades({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const vocab = useMemo(() => lecture?.vocab ?? VOCAB, [lecture]);

  const questions = (
    <div className="space-y-4">
      {set.questions.map((q, i) => (
        <Card key={`${q.id}-${seed}`} className="p-4 sm:p-5">
          {q.kind === 'mcq' ? (
            <McqView
              question={q}
              number={i + 1}
              mode="practice"
              onCue={set.passage ? showCue : undefined}
              order={optionOrder(q.id, q.options.length, seed)}
              selected={answers[q.id] !== undefined ? Number(answers[q.id]) : undefined}
              onSelect={(idx) => {
                setAnswers((a) => ({ ...a, [q.id]: String(idx) }));
                setGrade(q.id, idx === q.answer ? 1 : 0);
              }}
            />
          ) : (
            <TextAnswerView
              question={q}
              number={i + 1}
              mode="practice"
              onCue={set.passage ? showCue : undefined}
              value={answers[q.id] ?? ''}
              onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
              grade={grades[q.id]}
              onGrade={(g) => setGrade(q.id, g)}
            />
          )}
        </Card>
      ))}

      {done === total && (
        <Card className="flex flex-col items-center gap-4 p-6 text-center animate-in fade-in zoom-in-95 sm:flex-row sm:text-left">
          <Ring value={score / total} size={72} stroke={7} tone={score / total >= 0.8 ? 'success' : score / total >= 0.5 ? 'warning' : 'danger'}>
            <span className="text-base">{Math.round((score / total) * 100)}%</span>
          </Ring>
          <div className="flex-1">
            <div className="flex items-center justify-center gap-2 font-bold sm:justify-start">
              <Trophy className="size-4 text-accent" /> Hoàn thành bộ đề
            </div>
            <p className="text-sm text-muted-foreground">
              Đúng {score}/{total} câu.{' '}
              {score === total ? 'Tuyệt vời, bạn đã nắm chắc bài này!' : 'Các câu sai đã được lưu vào Sổ lỗi sai để ôn lại.'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={retry}>
              <RotateCcw /> Làm lại
            </Button>
            {nextHref && (
              <LinkButton href={nextHref}>
                Bộ tiếp theo <ArrowRight />
              </LinkButton>
            )}
          </div>
        </Card>
      )}
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <a href={backHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Quay lại
        </a>
      </div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-1 text-[13px] text-muted-foreground">
            {SOURCE_INFO[set.source].short}
            {set.source !== 'lecture' && ` · ${set.label}`}
            {set.unitId && ` · Chủ đề ${set.unitId}`}
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{set.title}</h1>
        </div>
        <div className="w-full sm:w-56">
          <div className="mb-1 flex justify-between text-xs font-semibold text-muted-foreground">
            <span>
              Đã làm {done}/{total}
            </span>
            <span className="tabular-nums">Điểm {score}</span>
          </div>
          <ProgressBar value={done / total} />
        </div>
      </div>

      {set.passage ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start">
          <div className="sticky top-14 z-20 -my-2 bg-background py-2 lg:hidden">
            <Segmented
              className="grid w-full grid-cols-2 [&>button]:justify-center [&>button]:py-2"
              value={pane}
              onChange={openPane}
              options={[
                { value: 'passage', label: 'Bài đọc' },
                { value: 'questions', label: `Câu hỏi ${done}/${total}` },
              ]}
            />
          </div>
          <Card
            className={cn(
              'p-4 sm:p-6 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto scrollbar-thin',
              pane !== 'passage' && 'max-lg:hidden',
            )}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                <BookOpenText className="size-4 text-primary" /> Bài đọc
              </div>
              <div className="flex flex-wrap gap-1.5">
                {set.passageVi && <LangToggle value={aids.lang} onChange={aids.setLang} />}
                <button
                  type="button"
                  onClick={() => setHighlight((h) => !h)}
                  className={cn(
                    'inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px] font-semibold transition-colors',
                    highlight ? 'border-primary/30 bg-primary-soft text-primary' : 'bg-card text-muted-foreground hover:bg-muted',
                  )}
                >
                  <Highlighter className="size-3.5" /> Từ vựng
                </button>
                <SpeakButton text={set.passage.join(' ')} label="Nghe" rate={0.9} />
              </div>
            </div>
            <PassageText paragraphs={set.passage} vocab={vocab} highlight={highlight} translation={set.passageVi} lang={aids.lang} cue={aids.cue} cueNonce={aids.cueNonce} />
            <Button className="mt-5 w-full lg:hidden" onClick={() => openPane('questions')}>
              Làm {total} câu hỏi <ArrowRight />
            </Button>
          </Card>
          <div className={cn('min-w-0', pane !== 'questions' && 'max-lg:hidden')}>{questions}</div>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">{questions}</div>
      )}
    </div>
  );
}

export const practiceHref = (setId: string) => href(`/practice/${setId}`);
