import { useState } from 'react';
import { Lightbulb, Quote, ScanSearch } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { QuestionHint } from '../../types';

/**
 * Gợi ý trả lời 2 bước:
 *  1. Dịch câu hỏi + hướng dẫn tìm (không lộ đáp án)
 *  2. Câu chứa đáp án trong bài – gọi `onCue` để tô sáng & cuộn tới trong bài đọc.
 */
export default function HintBox({ hint, onCue }: { hint: QuestionHint; onCue?: (cue: string) => void }) {
  const [step, setStep] = useState(0);

  const showCue = () => {
    setStep(2);
    if (hint.cue) onCue?.(hint.cue);
  };

  if (step === 0) {
    return (
      <button
        type="button"
        onClick={() => setStep(1)}
        className="inline-flex min-h-9 items-center gap-1.5 text-[13px] font-semibold text-accent hover:underline"
      >
        <Lightbulb className="size-3.5" /> Gợi ý
      </button>
    );
  }

  return (
    <div className="space-y-2 rounded-lg border border-accent/25 bg-accent/[0.07] px-3.5 py-3 text-[13.5px] leading-relaxed animate-in fade-in slide-in-from-top-1">
      <div>
        <span className="font-semibold text-accent">Dịch câu hỏi: </span>
        <span className="text-foreground">{hint.promptVi}</span>
      </div>
      <div className="flex gap-2 text-foreground/85">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-accent" />
        <span>{hint.tip}</span>
      </div>
      {hint.cue &&
        (step === 1 ? (
          <button
            type="button"
            onClick={showCue}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border bg-card px-2.5 text-[12px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ScanSearch className="size-3.5" /> Xem câu chứa đáp án
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onCue?.(hint.cue!)}
            title="Tô sáng trong bài đọc"
            className={cn('flex w-full gap-2 rounded-md border-l-[3px] border-warning bg-warning/10 px-3 py-2 text-left font-serif text-[14px] italic', onCue && 'hover:bg-warning/15')}
          >
            <Quote className="mt-0.5 size-3.5 shrink-0 text-warning" />
            <span>{hint.cue}</span>
          </button>
        ))}
    </div>
  );
}
