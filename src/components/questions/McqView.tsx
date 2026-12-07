import { Check, Lightbulb, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { McqQuestion } from '../../types';
import HintBox from './HintBox';

export type QuestionMode = 'practice' | 'exam' | 'review';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Câu trắc nghiệm.
 * - practice: chọn xong hiện ngay đúng/sai + giải thích
 * - exam: chỉ đánh dấu lựa chọn
 * - review: xem lại sau khi nộp bài
 */
export default function McqView({
  question,
  order,
  selected,
  onSelect,
  mode,
  number,
  onCue,
}: {
  question: McqQuestion;
  order: number[];
  selected?: number;
  onSelect?: (originalIndex: number) => void;
  mode: QuestionMode;
  number?: number;
  onCue?: (cue: string) => void;
}) {
  const revealed = mode === 'review' || (mode === 'practice' && selected !== undefined);
  const correct = selected === question.answer;

  return (
    <div>
      <div className="mb-3 flex gap-3">
        {number !== undefined && (
          <span className="w-6 shrink-0 font-bold text-muted-foreground tabular-nums">{number}.</span>
        )}
        <p className="font-semibold leading-relaxed text-pretty">{question.prompt}</p>
      </div>
      {question.hint && (
        <div className={cn('mb-3', number !== undefined && 'sm:pl-9')}>
          <HintBox hint={question.hint} onCue={onCue} />
        </div>
      )}
      <div className="grid gap-2" role="radiogroup">
        {order.map((orig, i) => {
          const isSel = selected === orig;
          const isAns = orig === question.answer;
          const state = revealed ? (isAns ? 'correct' : isSel ? 'wrong' : 'idle') : isSel ? 'selected' : 'idle';
          return (
            <button
              key={orig}
              type="button"
              role="radio"
              aria-checked={isSel}
              disabled={mode === 'review' || (mode === 'practice' && selected !== undefined)}
              onClick={() => onSelect?.(orig)}
              className={cn(
                'group flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left text-[15px] leading-snug transition-colors disabled:cursor-default',
                state === 'idle' && 'bg-card hover:border-primary/50 hover:bg-primary-soft/40',
                state === 'selected' && 'border-primary bg-primary-soft',
                state === 'correct' && 'border-success bg-success-soft',
                state === 'wrong' && 'border-danger bg-danger-soft',
                revealed && state === 'idle' && 'opacity-60',
              )}
            >
              <span
                className={cn(
                  'grid size-6 shrink-0 place-items-center rounded-md border text-xs font-bold transition-colors',
                  state === 'idle' && 'bg-muted text-muted-foreground group-hover:border-primary/40',
                  state === 'selected' && 'border-primary bg-primary text-primary-foreground',
                  state === 'correct' && 'border-success bg-success text-white',
                  state === 'wrong' && 'border-danger bg-danger text-white',
                )}
              >
                {state === 'correct' ? <Check className="size-3.5" /> : state === 'wrong' ? <X className="size-3.5" /> : LETTERS[i]}
              </span>
              <span>{question.options[orig]}</span>
            </button>
          );
        })}
      </div>

      {revealed && (
        <div
          className={cn(
            'mt-3 rounded-lg px-3.5 py-2.5 text-[13.5px] leading-relaxed animate-in fade-in slide-in-from-top-1',
            selected === undefined ? 'bg-muted' : correct ? 'bg-success-soft' : 'bg-danger-soft',
          )}
        >
          <div className={cn('font-bold', selected === undefined ? 'text-muted-foreground' : correct ? 'text-success' : 'text-danger')}>
            {selected === undefined ? 'Chưa trả lời' : correct ? 'Chính xác!' : 'Chưa đúng'}
            {!correct && <span className="font-semibold text-foreground"> – Đáp án: {LETTERS[order.indexOf(question.answer)]}</span>}
          </div>
          {question.explanation && (
            <div className="mt-1 flex gap-2 text-foreground/85">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{question.explanation}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
