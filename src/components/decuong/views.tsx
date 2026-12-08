// Cách hiển thị nội dung đề cương: bài đọc tô vàng, đáp án tự luận, ghi chú.
import { Fragment } from 'react';
import { Star, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DcItem, Essay, Paragraph } from '../../data/decuong';

const answers = (mark: string | null, no: number) => !!mark && mark.split(',').includes(String(no));

/** `show`: "all" tô mọi câu chứa đáp án; một số thì chỉ tô cho câu đó; bỏ trống thì không tô. */
export function DcPassage({ paragraphs, show }: { paragraphs: Paragraph[]; show?: 'all' | number }) {
  let last: string | null = null;
  return (
    <div className="reading" lang="en">
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.map(([text, mark], j) => {
            const on = show === 'all' ? !!mark : typeof show === 'number' && answers(mark, show);
            const first = on && mark !== last;
            if (on) last = mark;
            return on ? (
              <mark key={j} className="bg-[#fff0a0] text-inherit">
                {first && <sup className="mr-0.5 font-sans font-bold text-accent">[{mark}]</sup>}
                {text}
              </mark>
            ) : (
              <Fragment key={j}>{text}</Fragment>
            );
          })}
        </p>
      ))}
    </div>
  );
}

/** Các câu trong bài trả lời cho câu hỏi số `no`. */
export const evidence = (paragraphs: Paragraph[], no: number) =>
  paragraphs
    .flatMap((p) => p.filter(([, mark]) => answers(mark, no)).map(([text]) => text.trim()))
    .join(' ');

/** Chữ có phần **in đậm** như trong đề cương. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 ? (
          <b key={i} className="font-semibold text-foreground">
            {part}
          </b>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function EssayAnswer({ essay }: { essay: Essay }) {
  return (
    <div className="space-y-3 text-[15px] leading-relaxed">
      {essay.bullets.length > 0 && (
        <ul className="list-disc space-y-1.5 pl-5 text-foreground/80" lang="en">
          {essay.bullets.map((b, i) => (
            <li key={i}>
              <Rich text={b} />
            </li>
          ))}
        </ul>
      )}
      {essay.table?.map((row) => (
        <div key={row.label} className="border-t pt-2" lang="en">
          <div className="font-bold">{row.label}</div>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ['Advantages', row.pros],
                ['Disadvantages', row.cons],
              ] as const
            ).map(([name, list]) => (
              <div key={name}>
                <div className="text-[13px] font-semibold text-muted-foreground">{name}</div>
                <ul className="list-disc space-y-1 pl-5 text-foreground/80">
                  {list.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="rounded-md bg-primary-soft px-3 py-2 text-[14px]">
        <span className="font-bold text-primary">Nhớ nhanh: </span>
        {essay.memo}
      </div>
    </div>
  );
}

export function Flags({ item, className }: { item: Pick<DcItem, 'star' | 'note'>; className?: string }) {
  if (!item.star && !item.note) return null;
  return (
    <div className={cn('space-y-1 text-[13px] leading-snug text-warning', className)}>
      {item.star && (
        <div className="flex gap-1.5">
          <Star className="mt-0.5 size-3.5 shrink-0 fill-current" />
          <span>Dễ ra thi: {item.star}</span>
        </div>
      )}
      {item.note && (
        <div className="flex gap-1.5">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0" />
          <span>{item.note}</span>
        </div>
      )}
    </div>
  );
}
