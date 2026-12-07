import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { VocabItem } from '../types';
import { Languages } from 'lucide-react';
import { cn } from '@/lib/utils';
import SpeakButton from './SpeakButton';

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Sinh các cách viết cần tìm trong bài: "Digital Elevation Model (DEM)" → ["Digital Elevation Model", "DEM"]. */
function matchKeys(term: string): string[] {
  const keys: string[] = [];
  const main = term.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  if (main.length > 2) keys.push(main);
  const paren = term.match(/\(([^)]+)\)/)?.[1];
  if (paren && /^[A-Z0-9]{2,6}$/.test(paren)) keys.push(paren);
  return keys;
}

function VocabMark({ text, item }: { text: string; item: VocabItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  return (
    <span ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="rounded-sm text-inherit underline decoration-primary/45 decoration-dotted decoration-2 underline-offset-[5px] hover:bg-primary-soft hover:decoration-primary"
      >
        {text}
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute top-full left-0 z-30 mt-1.5 block w-64 rounded-lg border bg-popover p-3 font-sans text-sm leading-snug shadow-xl animate-in fade-in zoom-in-95"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="font-bold text-primary">{item.term}</span>
            <SpeakButton text={item.term.replace(/\(.*?\)/g, '')} />
          </span>
          <span className="mt-1 block text-foreground">{item.meaning}</span>
        </span>
      )}
    </span>
  );
}

export type PassageLang = 'en' | 'both' | 'vi';

const LANG_KEY = 'geo:passage-lang';
const readLang = (): PassageLang => {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'both' || v === 'vi' ? v : 'en';
  } catch {
    return 'en';
  }
};

/** Trạng thái dùng chung cho trang có bài đọc: ngôn ngữ hiển thị (nhớ lựa chọn) + câu chứa đáp án đang tô sáng. */
export function usePassageAids() {
  const [lang, setLangState] = useState<PassageLang>(readLang);
  const [cue, setCue] = useState<{ text: string; nonce: number }>();
  const setLang = useCallback((v: PassageLang) => {
    setLangState(v);
    try {
      localStorage.setItem(LANG_KEY, v);
    } catch {
      /* trình duyệt chặn lưu trữ – chỉ giữ trong phiên */
    }
  }, []);
  const showCue = useCallback((text: string) => {
    setCue((c) => ({ text, nonce: (c?.nonce ?? 0) + 1 }));
    setLangState((l) => (l === 'vi' ? 'both' : l)); // cần hiện tiếng Anh để tô sáng
  }, []);
  return { lang, setLang, cue: cue?.text, cueNonce: cue?.nonce, showCue };
}

/** Hiển thị bài đọc; nếu có `vocab` sẽ gạch chân thuật ngữ, bấm vào để xem nghĩa.
 *  `translation` + `lang`: hiện bản dịch tiếng Việt (song ngữ / chỉ tiếng Việt).
 *  `cue`: đoạn trích chứa đáp án – được tô sáng và tự cuộn tới. */
export default function PassageText({
  paragraphs,
  vocab,
  highlight = true,
  translation,
  lang = 'en',
  cue,
  cueNonce,
}: {
  paragraphs: string[];
  vocab?: VocabItem[];
  highlight?: boolean;
  translation?: string[];
  lang?: PassageLang;
  cue?: string;
  cueNonce?: number; // đổi giá trị để cuộn lại tới cùng một câu
}) {
  const matcher = useMemo(() => {
    if (!vocab?.length || !highlight) return null;
    const map = new Map<string, VocabItem>();
    for (const v of vocab) for (const k of matchKeys(v.term)) if (!map.has(k.toLowerCase())) map.set(k.toLowerCase(), v);
    const keys = [...map.keys()].sort((a, b) => b.length - a.length);
    if (!keys.length) return null;
    const re = new RegExp(`(?<![\\p{L}\\d])(${keys.map(escapeRe).join('|')})(?:s|es)?(?![\\p{L}\\d])`, 'giu');
    return { re, map };
  }, [vocab, highlight]);

  const rootRef = useRef<HTMLDivElement>(null);
  const showVi = !!translation && lang !== 'en';
  const showEn = !translation || lang !== 'vi';
  const cueIdx = cue && showEn ? paragraphs.findIndex((p) => p.includes(cue)) : -1;

  // Cuộn tới câu chứa đáp án khi được yêu cầu
  useEffect(() => {
    if (cueIdx < 0) return;
    rootRef.current?.querySelector('[data-cue]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [cue, cueIdx, cueNonce]);

  const render = (text: string) => {
    if (!matcher) return text;
    const out: React.ReactNode[] = [];
    const used = new Set<VocabItem>();
    let last = 0;
    for (const m of text.matchAll(matcher.re)) {
      const item = matcher.map.get(m[1].toLowerCase());
      if (!item || used.has(item)) continue; // chỉ đánh dấu lần xuất hiện đầu tiên trong đoạn
      used.add(item);
      out.push(text.slice(last, m.index));
      out.push(<VocabMark key={m.index} text={m[0]} item={item} />);
      last = m.index! + m[0].length;
    }
    out.push(text.slice(last));
    return out.map((n, i) => <Fragment key={i}>{n}</Fragment>);
  };

  const renderParagraph = (text: string, i: number) => {
    if (i !== cueIdx || !cue) return render(text);
    const at = text.indexOf(cue);
    return (
      <>
        {render(text.slice(0, at))}
        <mark data-cue className="rounded-sm bg-warning/25 px-0.5 text-inherit ring-1 ring-warning/50 transition-colors">
          {render(cue)}
        </mark>
        {render(text.slice(at + cue.length))}
      </>
    );
  };

  return (
    <div ref={rootRef} className="reading">
      {paragraphs.map((p, i) => (
        <div key={i} className="reading-block">
          {showEn && <p>{renderParagraph(p, i)}</p>}
          {showVi && translation[i] && <p className={cn('reading-vi', !showEn && 'reading-vi-solo')}>{translation[i]}</p>}
        </div>
      ))}
    </div>
  );
}

/** Nút chuyển EN / Song ngữ / VI cho bài đọc có bản dịch. */
export function LangToggle({ value, onChange }: { value: PassageLang; onChange: (v: PassageLang) => void }) {
  const opts: { v: PassageLang; label: string; title: string }[] = [
    { v: 'en', label: 'EN', title: 'Chỉ tiếng Anh' },
    { v: 'both', label: 'Song ngữ', title: 'Hiện bản dịch dưới mỗi đoạn' },
    { v: 'vi', label: 'VI', title: 'Chỉ bản dịch tiếng Việt' },
  ];
  return (
    <div className="inline-flex h-8 items-center rounded-md border bg-card p-0.5" role="radiogroup" aria-label="Ngôn ngữ bài đọc">
      <Languages className="mx-1.5 size-3.5 text-muted-foreground" aria-hidden />
      {opts.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          title={o.title}
          onClick={() => onChange(o.v)}
          className={cn(
            'h-full rounded px-2 text-[12px] font-semibold transition-colors',
            value === o.v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
