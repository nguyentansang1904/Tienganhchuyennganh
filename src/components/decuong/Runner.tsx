// Luyện từng câu một: trắc nghiệm chọn là biết đúng sai; câu còn lại tự nhớ, xem đáp án rồi tự chấm.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpenText, Check, Eye, RotateCcw, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { dcSetByKey, type DcItem } from '../../data/decuong';
import { optionOrder } from '../../lib/random';
import { finishDecuongRound, recordDecuong } from '../../lib/store';
import { Button, Card, LinkButton, ProgressBar } from '../kit';
import SpeakButton from '../SpeakButton';
import { DcPassage, EssayAnswer, evidence, Flags } from './views';

const LETTERS = 'ABCD';
const PLACEHOLDER: Record<DcItem['part'], string> = {
  'doc-dai': 'Gõ câu trả lời tiếng Anh',
  'doc-ngan': 'Gõ câu trả lời tiếng Anh',
  dich: 'Gõ bản dịch tiếng Việt',
  'tu-luan': 'Gõ các ý chính bạn nhớ',
  'tu-vung': 'Gõ nghĩa tiếng Việt',
};

export interface RunnerProps {
  items: DcItem[];
  /** Có giá trị thì làm hết một lượt sẽ được tính là một lần ôn của đề đó. */
  setKey?: string;
  backHref: string;
  next?: { href: string; label: string };
}

export default function Runner({ items, setKey, backHref, next }: RunnerProps) {
  const [queue, setQueue] = useState(items);
  const [index, setIndex] = useState(0);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const [picked, setPicked] = useState<number>();
  const [shown, setShown] = useState(false);
  const [draft, setDraft] = useState('');
  const [results, setResults] = useState<Record<string, 0 | 1>>({});
  const [passageOpen, setPassageOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const full = useRef(true); // lượt đang làm có đủ cả đề không

  const item = queue[index];
  const finished = !item;
  const passage = item && dcSetByKey(item.setKey).passage;
  const order = item?.options ? optionOrder(item.id, item.options.length, seed) : [];
  const revealed = item?.options ? picked !== undefined : shown;

  const grade = (value: 0 | 1) => {
    recordDecuong({ [item.id]: value });
    setResults((r) => ({ ...r, [item.id]: value }));
  };

  const pick = (original: number) => {
    if (picked !== undefined) return;
    setPicked(original);
    grade(original === item.answerIndex ? 1 : 0);
  };

  const advance = () => {
    if (index + 1 === queue.length && setKey && full.current) finishDecuongRound(setKey);
    setIndex((i) => i + 1);
    setPicked(undefined);
    setShown(false);
    setDraft('');
    setPassageOpen(false);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }));
  };

  const self = (value: 0 | 1) => {
    grade(value);
    advance();
  };

  const restart = (list: DcItem[]) => {
    full.current = list.length === items.length;
    setQueue(list);
    setIndex(0);
    setSeed((s) => s + 1);
    setResults({});
  };

  // Phím tắt cho máy tính: 1–4 hoặc A–D để chọn, Enter để xem đáp án / sang câu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') return;
      if ((e.key === 'Enter' || e.key === ' ') && (el.tagName === 'BUTTON' || el.tagName === 'A')) return;
      const key = e.key.toLowerCase();
      const n = '1234'.indexOf(key) >= 0 ? '1234'.indexOf(key) : 'abcd'.indexOf(key);
      if (item.options && picked === undefined && n >= 0) return pick(order[n]);
      if (!item.options && shown && (key === '1' || key === '2')) return self(key === '1' ? 0 : 1);
      if (key !== 'enter' && key !== ' ') return;
      e.preventDefault();
      if (!item.options && !shown) setShown(true);
      else if (item.options && picked !== undefined) advance();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (finished) {
    const right = queue.filter((q) => results[q.id] === 1).length;
    const wrong = queue.filter((q) => results[q.id] !== 1);
    const score = Math.round((right / queue.length) * 100) / 10;
    return (
      <div ref={top} className="mx-auto max-w-2xl scroll-mt-20">
        <Card className="p-6 text-center">
          <div className="text-[13px] text-muted-foreground">Kết quả lượt này</div>
          <div className={cn('mt-1 text-5xl font-bold tabular-nums', score >= 8 ? 'text-success' : score >= 5 ? 'text-warning' : 'text-danger')}>
            {score}
            <span className="text-2xl text-muted-foreground">/10</span>
          </div>
          <p className="mt-2 text-[15px]">
            Đúng {right}/{queue.length} câu.{' '}
            {wrong.length === 0 ? 'Thuộc hết rồi, sang đề tiếp theo thôi!' : 'Làm lại những câu sai ngay bây giờ sẽ nhớ lâu nhất.'}
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            {wrong.length > 0 && (
              <Button size="lg" onClick={() => restart(wrong)}>
                <RotateCcw /> Làm lại {wrong.length} câu sai
              </Button>
            )}
            {next && (
              <LinkButton size="lg" variant={wrong.length ? 'secondary' : 'primary'} href={next.href}>
                {next.label} <ArrowRight />
              </LinkButton>
            )}
            <Button size="lg" variant="secondary" onClick={() => restart(items)}>
              Làm lại từ đầu
            </Button>
          </div>
          <a href={backHref} className="mt-4 inline-block min-h-9 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
            Quay về danh sách
          </a>
        </Card>
        {wrong.length > 0 && (
          <section className="mt-6">
            <h2 className="mb-2 font-bold">Câu cần xem lại</h2>
            <ul className="divide-y border-y">
              {wrong.map((q) => (
                <li key={q.id} className="py-3 text-[14.5px]">
                  <div className="font-semibold">{q.prompt}</div>
                  <div className="text-success">{q.answer}</div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  const long = item.part === 'dich';

  return (
    <div ref={top} className="scroll-mt-20">
      <div className="mb-4">
        <div className="mb-1.5 flex justify-between text-[13px] font-semibold text-muted-foreground tabular-nums">
          <span>
            Câu {index + 1}/{queue.length} · {dcSetByKey(item.setKey).label}
          </span>
          <span>Đúng {Object.values(results).filter((v) => v === 1).length}</span>
        </div>
        <ProgressBar value={index / queue.length} />
      </div>

      <div className={cn(passage ? 'grid gap-4 lg:grid-cols-2 lg:items-start' : 'mx-auto max-w-2xl')}>
        {passage && (
          <div className="lg:sticky lg:top-20">
            <Button variant="secondary" className="w-full lg:hidden" onClick={() => setPassageOpen((o) => !o)} aria-expanded={passageOpen}>
              <BookOpenText /> {passageOpen ? 'Ẩn bài đọc' : 'Xem bài đọc'}
            </Button>
            <Card
              className={cn(
                'max-h-[45dvh] overflow-y-auto p-4 scrollbar-thin max-lg:mt-2 sm:p-5 lg:max-h-[calc(100dvh-7rem)]',
                !passageOpen && 'max-lg:hidden',
              )}
            >
              <div className="mb-2 font-bold">{dcSetByKey(item.setKey).title}</div>
              <DcPassage paragraphs={passage} show={revealed ? item.no : undefined} />
            </Card>
          </div>
        )}

        <Card key={`${item.id}-${index}`} className="min-w-0 p-4 sm:p-6">
          <div className="mb-4 flex items-start gap-2">
            <p className={cn('flex-1 leading-relaxed text-pretty', long ? 'font-serif text-[18px]' : 'text-[17px] font-semibold')} lang="en">
              {item.prompt}
            </p>
            <SpeakButton text={item.prompt} />
          </div>

          {item.options ? (
            <div className="grid gap-2">
              {order.map((original, i) => {
                const isAnswer = revealed && original === item.answerIndex;
                const isWrong = revealed && original === picked && !isAnswer;
                return (
                  <button
                    key={original}
                    type="button"
                    disabled={revealed}
                    onClick={() => pick(original)}
                    className={cn(
                      'flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left text-[15px] leading-snug disabled:cursor-default',
                      !revealed && 'hover:border-primary hover:bg-primary-soft',
                      isAnswer && 'border-success bg-success-soft font-semibold',
                      isWrong && 'border-danger bg-danger-soft',
                      revealed && !isAnswer && !isWrong && 'opacity-60',
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-7 shrink-0 place-items-center rounded-md border bg-muted text-[13px] font-bold',
                        isAnswer && 'border-success bg-success text-white',
                        isWrong && 'border-danger bg-danger text-white',
                      )}
                    >
                      {isAnswer ? <Check className="size-4" /> : isWrong ? <X className="size-4" /> : LETTERS[i]}
                    </span>
                    <span lang="en">{item.options![original]}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            !shown && (
              <>
                <p className="mb-2 text-[13.5px] text-muted-foreground">Tự trả lời trong đầu (hoặc gõ nháp), rồi bấm xem đáp án.</p>
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={long ? 3 : 2}
                  placeholder={`${PLACEHOLDER[item.part]} (không bắt buộc)`}
                  className="w-full resize-y rounded-lg border bg-card px-3 py-2.5 text-base leading-relaxed focus:border-primary focus:outline-none"
                />
              </>
            )
          )}

          {revealed && (
            <div className="mt-4 space-y-3" aria-live="polite">
              {item.options ? (
                <div className={cn('font-bold', picked === item.answerIndex ? 'text-success' : 'text-danger')}>
                  {picked === item.answerIndex ? 'Chính xác!' : 'Chưa đúng. Đáp án đúng đã tô xanh.'}
                </div>
              ) : (
                <>
                  {draft.trim() && (
                    <div className="border-l-[3px] border-input pl-3 text-[14.5px]">
                      <div className="text-[13px] text-muted-foreground">Bạn đã viết</div>
                      {draft}
                    </div>
                  )}
                  <div>
                    <div className="mb-1 text-[13px] font-semibold text-muted-foreground">Đáp án</div>
                    {item.essay ? <EssayAnswer essay={item.essay} /> : <div className="text-[16px] leading-relaxed font-semibold text-primary">{item.answer}</div>}
                  </div>
                </>
              )}
              {passage && evidence(passage, item.no) && (
                <div className="rounded-md bg-[#fff7c7] px-3 py-2 lg:hidden">
                  <div className="text-[13px] font-semibold text-accent-foreground">Câu chứa đáp án trong bài</div>
                  <div className="font-serif text-[15px] leading-relaxed" lang="en">
                    {evidence(passage, item.no)}
                  </div>
                </div>
              )}
              <Flags item={item} />
            </div>
          )}

          {/* Trên điện thoại nút chính luôn nằm trong tầm ngón tay, ngay trên thanh menu */}
          <div
            className={cn(
              'sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] -mx-4 mt-4 -mb-4 bg-card px-4 py-3 sm:-mx-6 sm:-mb-6 sm:px-6 md:static',
              item.options && !revealed && 'hidden', // chưa chọn thì không che các đáp án
            )}
          >
            {item.options ? (
              <Button size="lg" className="w-full" onClick={advance}>
                {index + 1 === queue.length ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight />
              </Button>
            ) : !shown ? (
              <Button size="lg" className="w-full" onClick={() => setShown(true)}>
                <Eye /> Xem đáp án
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button size="lg" variant="danger" onClick={() => self(0)}>
                  <X /> Chưa nhớ
                </Button>
                <Button size="lg" variant="success" onClick={() => self(1)}>
                  <Check /> Đã nhớ
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
