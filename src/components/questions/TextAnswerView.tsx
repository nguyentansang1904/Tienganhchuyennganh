import { useState } from 'react';
import { BookCheck, Info, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Grade, ShortQuestion, TranslateQuestion } from '../../types';
import { gradeShort, gradeTranslation } from '../../lib/grading';
import { Button } from '../kit';
import SpeakButton from '../SpeakButton';
import type { QuestionMode } from './McqView';
import HintBox from './HintBox';

const GRADE_OPTS: { value: Grade; label: string; cls: string }[] = [
  { value: 0, label: 'Sai', cls: 'data-[on=true]:bg-danger data-[on=true]:text-white data-[on=true]:border-danger' },
  { value: 0.5, label: 'Một phần', cls: 'data-[on=true]:bg-warning data-[on=true]:text-white data-[on=true]:border-warning' },
  { value: 1, label: 'Đúng', cls: 'data-[on=true]:bg-success data-[on=true]:text-white data-[on=true]:border-success' },
];

export function GradePicker({ value, onChange }: { value?: Grade; onChange: (g: Grade) => void }) {
  return (
    <div className="inline-flex gap-1.5">
      {GRADE_OPTS.map((o) => (
        <button
          key={o.value}
          type="button"
          data-on={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn('h-8 rounded-md border bg-card px-3 text-[12.5px] font-semibold transition-colors hover:bg-muted', o.cls)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Câu tự luận: trả lời ngắn (tiếng Anh) hoặc dịch Anh → Việt.
 * Ở chế độ luyện tập: bấm "Kiểm tra" để xem đáp án + gợi ý chấm, rồi tự chấm.
 */
export default function TextAnswerView({
  question,
  value,
  onChange,
  mode,
  grade,
  onGrade,
  number,
  onCue,
}: {
  question: ShortQuestion | TranslateQuestion;
  value: string;
  onChange?: (v: string) => void;
  mode: QuestionMode;
  grade?: Grade;
  onGrade?: (g: Grade) => void;
  number?: number;
  onCue?: (cue: string) => void;
}) {
  const [checked, setChecked] = useState(false);
  const isTr = question.kind === 'translate';
  const revealed = mode === 'review' || (mode === 'practice' && checked);
  const auto = isTr ? gradeTranslation(value, question.answer) : gradeShort(value, question.answer);

  return (
    <div>
      <div className="mb-3 flex gap-3">
        {number !== undefined && (
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-primary-soft text-xs font-bold text-primary">{number}</span>
        )}
        <div className="flex-1">
          <p className={cn('leading-relaxed text-pretty', isTr ? 'font-serif text-[15.5px]' : 'font-semibold')}>{question.prompt}</p>
        </div>
        <SpeakButton text={question.prompt} className="shrink-0" />
      </div>
      {question.hint && (
        <div className={cn('mb-3', number !== undefined && 'sm:pl-9')}>
          <HintBox hint={question.hint} onCue={onCue} />
        </div>
      )}

      {mode === 'review' ? (
        <div className={cn('rounded-lg border bg-muted/50 px-3.5 py-2.5 text-[14.5px]', !value && 'text-muted-foreground italic')}>
          {value || 'Không trả lời'}
        </div>
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={mode === 'practice' && checked}
          rows={isTr ? 3 : 2}
          placeholder={isTr ? 'Nhập bản dịch tiếng Việt…' : 'Type your answer in English…'}
          className="w-full resize-y rounded-lg border-[1.5px] bg-card px-3.5 py-2.5 text-[14.5px] leading-relaxed transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none disabled:opacity-80"
          lang={isTr ? 'vi' : 'en'}
          spellCheck={!isTr}
        />
      )}

      {mode === 'practice' && !checked && (
        <div className="mt-2 flex justify-end">
          <Button
            size="sm"
            variant="soft"
            onClick={() => {
              setChecked(true);
              onGrade?.(auto.grade); // điểm gợi ý ban đầu – người học có thể chấm lại
            }}
          >
            <BookCheck /> Kiểm tra
          </Button>
        </div>
      )}

      {revealed && (
        <div className="mt-3 space-y-2.5 rounded-lg border border-primary/20 bg-primary-soft/50 px-3.5 py-3 animate-in fade-in slide-in-from-top-1">
          <div>
            <div className="mb-0.5 text-[11.5px] font-bold tracking-wide text-primary uppercase">{isTr ? 'Bản dịch tham khảo' : 'Đáp án tham khảo'}</div>
            <div className="text-[14.5px] leading-relaxed">{question.answer}</div>
          </div>
          {question.kind === 'short' && question.note && (
            <div className="flex gap-2 text-[12.5px] text-warning">
              <Info className="mt-0.5 size-3.5 shrink-0" /> {question.note}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-primary/15 pt-2.5">
            <div className="flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
              <Sparkles className="size-3.5 text-accent" />
              Gợi ý chấm: độ khớp <b className="text-foreground tabular-nums">{Math.round(auto.score * 100)}%</b>
            </div>
            {onGrade && <GradePicker value={grade} onChange={onGrade} />}
          </div>
        </div>
      )}
    </div>
  );
}
