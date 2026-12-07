// Một dòng bấm được trong danh sách – dùng cho mọi menu của ứng dụng.
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { href } from '../lib/router';

export default function RowLink({ to, title, desc, lead, trail }: { to: string; title: ReactNode; desc?: ReactNode; lead?: ReactNode; trail?: ReactNode }) {
  return (
    <a href={href(to)} className="group flex min-h-14 items-center gap-3 py-3 hover:bg-muted/60">
      {lead}
      <div className="min-w-0 flex-1">
        <div className="text-[15px] leading-snug font-semibold group-hover:text-primary">{title}</div>
        {desc && <div className="text-[13px] text-muted-foreground">{desc}</div>}
      </div>
      {trail}
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
    </a>
  );
}
