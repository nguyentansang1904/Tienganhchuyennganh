import { Square, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSpeaker } from '../lib/speech';

/** Nút đọc to văn bản tiếng Anh (Text-to-Speech của trình duyệt). */
export default function SpeakButton({
  text,
  label,
  rate,
  className,
}: {
  text: string;
  label?: string;
  rate?: number;
  className?: string;
}) {
  const { speaking, toggle, supported } = useSpeaker();
  if (!supported) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggle(text, rate);
      }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md text-[12.5px] font-semibold transition-colors',
        label ? 'h-8 border bg-card px-2.5 hover:bg-muted' : 'size-7 justify-center hover:bg-muted',
        speaking ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
        className,
      )}
      aria-label={speaking ? 'Dừng đọc' : 'Nghe phát âm'}
      title={speaking ? 'Dừng đọc' : 'Nghe phát âm'}
    >
      {speaking ? <Square className="size-3.5 fill-current" /> : <Volume2 className="size-4" />}
      {label && <span>{speaking ? 'Dừng' : label}</span>}
    </button>
  );
}
