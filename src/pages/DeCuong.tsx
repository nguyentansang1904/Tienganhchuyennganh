// Mục "Đề cương": trang chính, danh sách đề theo phần, trang học/luyện một đề, thi thử, bảng tóm tắt.
import { useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, Compass, PartyPopper, Printer, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  buildMock,
  DC,
  DC_ITEMS,
  findDcSet,
  nextDcSet,
  PARTS,
  setPath,
  setsOfPart,
  type DcPart,
  type DcSet,
} from '../data/decuong';
import { href } from '../lib/router';
import { getProgress, useProgress } from '../lib/store';
import { Button, Card, EmptyState, LinkButton, PageHeader, Segmented } from '../components/kit';
import RowLink from '../components/RowLink';
import SpeakButton from '../components/SpeakButton';
import Runner from '../components/decuong/Runner';
import { DcPassage, EssayAnswer, Flags, Rich } from '../components/decuong/views';

const ROOT = '/de-cuong';
const partOf = (id: DcPart) => PARTS.find((p) => p.id === id)!;
const kindOf = (s: DcSet) => (s.items[0].options ? 'Trắc nghiệm' : s.passage ? 'Trả lời ngắn' : '');

function Back({ to, label }: { to: string; label: string }) {
  return (
    <a href={href(to)} className="mb-3 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground print:hidden">
      <ArrowLeft className="size-4" /> {label}
    </a>
  );
}

/** Ba ô "Lần 1, 2, 3" như trong đề cương in. */
function Rounds({ n }: { n: number }) {
  return (
    <span className="flex shrink-0 gap-1" role="img" aria-label={`Đã ôn ${n} lần`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={cn('grid size-5 place-items-center rounded-sm border text-[11px] font-bold text-muted-foreground', n >= i && 'border-success bg-success text-white')}>
          {n >= i ? <Check className="size-3.5" /> : i}
        </span>
      ))}
    </span>
  );
}

// ---------- Trang chính ----------
const STEPS = [
  { title: 'Học', desc: 'Mở một đề: bài đọc đã tô vàng câu chứa đáp án, đáp án hiện sẵn bên dưới.' },
  { title: 'Luyện', desc: 'Chuyển sang "2. Luyện". Gõ đáp án để được chấm % khớp, hết đề thì làm lại những câu sai.' },
  { title: 'Thi thử', desc: 'Bốc ngẫu nhiên 15 câu để biết mình đã thuộc đến đâu.' },
];

function Hub() {
  const { decuong } = useProgress();
  const next = nextDcSet(decuong.rounds);
  const started = Object.keys(decuong.last).length > 0 || Object.keys(decuong.rounds).length > 0;
  const unknown = DC_ITEMS.filter((i) => decuong.last[i.id] === 0).length;

  return (
    <div className="mx-auto max-w-3xl space-y-9">
      <header className="border-b pb-7">
        <p className="text-[13px] text-muted-foreground">Đề cương ôn thi · Trắc địa, Bản đồ, GIS, Viễn thám, GNSS</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-balance">Luyện thi Tiếng Anh chuyên ngành</h1>
        <p className="mt-2 max-w-xl text-[15px] text-muted-foreground">
          Nguyên bộ đề cương: 18 bài đọc, 50 câu dịch, 30 câu tự luận và {DC.vocab.length} từ vựng. Chưa biết bắt đầu từ đâu thì cứ bấm nút dưới đây.
        </p>
        <LinkButton size="lg" className="mt-5 w-full sm:w-auto" href={href(setPath(next))}>
          {started ? 'Học tiếp' : 'Bắt đầu'}: {partOf(next.part).name}, {next.label} <ArrowRight />
        </LinkButton>
      </header>

      {!started && (
        <section>
          <h2 className="mb-4 text-lg font-bold">Dùng thế nào?</h2>
          <ol className="grid gap-5 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-foreground/80 pt-3">
                <div className="text-[13px] font-bold text-muted-foreground">Bước {i + 1}</div>
                <div className="font-bold">{s.title}</div>
                <p className="mt-1 text-[13.5px] text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section>
        <h2 className="mb-2 text-lg font-bold">Chọn phần cần ôn</h2>
        <div className="divide-y border-y">
          {PARTS.map((p) => {
            const sets = setsOfPart(p.id);
            const done = sets.filter((s) => decuong.rounds[s.key]).length;
            return (
              <RowLink
                key={p.id}
                to={`${ROOT}/${p.id}`}
                lead={<span className="w-7 shrink-0 self-start pt-px text-[17px] font-bold text-primary">{p.letter}</span>}
                title={p.name}
                desc={p.desc}
                trail={done > 0 && <span className={cn('shrink-0 text-xs font-semibold tabular-nums', done === sets.length ? 'text-success' : 'text-muted-foreground')}>{done}/{sets.length}</span>}
              />
            );
          })}
          <RowLink
            to={`${ROOT}/tom-tat`}
            lead={<span className="w-7 shrink-0 self-start pt-px text-[17px] font-bold text-primary">F</span>}
            title="Bảng đáp án siêu tóm tắt"
            desc="Đọc lần cuối trước khi vào phòng thi"
          />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-lg font-bold">Kiểm tra bản thân</h2>
        <div className="divide-y border-y">
          <RowLink to={`${ROOT}/thi-thu`} title="Thi thử nhanh" desc="1 đề trắc nghiệm, 1 đề đọc ngắn, 1 đề dịch, bốc ngẫu nhiên" />
          <RowLink
            to={`${ROOT}/chua-thuoc`}
            title="Câu chưa thuộc"
            desc={unknown ? `${unknown} câu đang chờ bạn làm lại` : 'Câu làm sai hoặc bấm "Chưa nhớ" sẽ nằm ở đây'}
          />
        </div>
      </section>

      <details className="border-y py-3">
        <summary className="cursor-pointer py-1 font-bold">Lịch ôn gợi ý và mẹo làm bài (trong đề cương)</summary>
        <div className="mt-3 grid gap-5 text-[14.5px] leading-relaxed sm:grid-cols-2">
          <div>
            <div className="mb-1 font-semibold">Lịch ôn (thi thứ Năm 10/12)</div>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><b>Tối thứ Hai:</b> Phần E (từ vựng, số liệu) rồi các đề trắc nghiệm ở Phần A, làm lần 1.</li>
              <li><b>Thứ Ba:</b> các đề trả lời ngắn ở Phần A và Phần B. Che đáp án, đọc câu hỏi, nói hoặc viết đáp án rồi đối chiếu.</li>
              <li><b>Thứ Tư:</b> Phần C (ưu tiên câu ★) và Phần D, học theo khung Definition → Types → Civilian → Military.</li>
              <li><b>Sáng thứ Năm:</b> chỉ đọc Phần F, các câu ★ và các câu (!) rồi đi thi.</li>
            </ul>
          </div>
          <div>
            <div className="mb-1 font-semibold">Mẹo và lưu ý</div>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Khi thi, thứ tự A, B, C, D bị xáo trộn. Hãy nhớ nội dung đáp án, đừng nhớ chữ cái.</li>
              <li>Câu có chữ NOT: chọn phương án sai hoặc không có trong bài.</li>
              <li>Đáp án thường lấy gần nguyên văn từ câu chứa từ khoá của câu hỏi.</li>
              <li>Đáp án 30 câu tự luận và bảng từ vựng là bản soạn tham khảo, nên đối chiếu với bài giảng.</li>
              <li>Đề cương không có Bài đọc dài Đề 04 và Bài đọc ngắn Đề 03.</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  );
}

// ---------- Danh sách đề của một phần ----------
function VocabExtras() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const words = DC.vocab.filter(([t, m]) => !q || t.toLowerCase().includes(q) || m.toLowerCase().includes(q));
  return (
    <>
      <section className="mt-9">
        <h2 className="mb-2 text-lg font-bold">Số liệu, mốc năm, tên riêng cần nhớ</h2>
        <ul className="list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-foreground/80">
          {DC.facts.map((f) => (
            <li key={f}>
              <Rich text={f} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-9">
        <h2 className="mb-2 text-lg font-bold">Tra từ</h2>
        <label className="flex h-11 items-center gap-2 rounded-lg border px-3 focus-within:border-primary">
          <Search className="size-4 text-muted-foreground" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Gõ tiếng Anh hoặc tiếng Việt"
            aria-label="Tìm từ vựng"
            className="h-full flex-1 bg-transparent text-base outline-none"
          />
          <span className="text-xs text-muted-foreground tabular-nums">{words.length} từ</span>
        </label>
        <WordList words={words} />
      </section>
    </>
  );
}

function WordList({ words }: { words: [string, string][] }) {
  return (
    <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
      {words.map(([term, meaning]) => (
        <li key={term} className="flex items-center gap-2 border-b py-2">
          <div className="min-w-0 flex-1">
            <div className="font-semibold" lang="en">{term}</div>
            <div className="text-[13.5px] text-muted-foreground">{meaning}</div>
          </div>
          <SpeakButton text={term} />
        </li>
      ))}
    </ul>
  );
}

function PartPage({ part }: { part: DcPart }) {
  const { decuong } = useProgress();
  const info = partOf(part);
  return (
    <div className="mx-auto max-w-3xl">
      <Back to={ROOT} label="Đề cương" />
      <PageHeader eyebrow={`Phần ${info.letter}`} title={info.name} desc={`${info.desc}. Ba ô bên phải là số lần bạn đã luyện hết đề đó.`} />
      <div className="divide-y border-y">
        {setsOfPart(part).map((s) => (
          <RowLink
            key={s.key}
            to={setPath(s)}
            title={s.passage ? `${s.label}. ${s.title}` : s.label}
            desc={
              s.passage
                ? `${kindOf(s)} · ${s.items.length} câu`
                : part === 'dich'
                  ? `${s.items.length} câu${s.items.some((i) => i.star) ? ` · ${s.items.filter((i) => i.star).length} câu ★ dễ ra thi` : ''}`
                  : part === 'tu-vung'
                    ? s.title
                    : `${s.items.length} câu hỏi`
            }
            trail={<Rounds n={decuong.rounds[s.key] ?? 0} />}
          />
        ))}
      </div>
      {part === 'tu-vung' && <VocabExtras />}
    </div>
  );
}

// ---------- Một đề: Học hoặc Luyện ----------
function Study({ set }: { set: DcSet }) {
  if (set.part === 'tu-vung') return <WordList words={set.items.map((i) => [i.prompt, i.answer])} />;

  const list = (
    <ol className="space-y-3">
      {set.items.map((item) => (
        <li key={item.id}>
          <Card className="p-4 sm:p-5">
            <div className="flex items-start gap-2">
              <span className="w-6 shrink-0 font-bold text-primary tabular-nums">{item.essay?.no ?? item.no}.</span>
              <p className={cn('min-w-0 flex-1 leading-relaxed', set.part === 'dich' ? 'font-serif text-[16.5px]' : 'font-semibold')} lang="en">
                {item.prompt}
              </p>
              <SpeakButton text={item.prompt} />
            </div>
            <div className="mt-2 space-y-2 sm:pl-8">
              {item.essay ? (
                <>
                  {item.essay.keywords && <div className="text-[13px] text-muted-foreground">Từ khoá: {item.essay.keywords}</div>}
                  <EssayAnswer essay={item.essay} />
                </>
              ) : item.options ? (
                <ul className="space-y-1">
                  {item.options.map((o, i) => (
                    <li key={o} className={cn('flex gap-2 rounded-md px-2 py-1 text-[14.5px]', i === item.answerIndex ? 'bg-success-soft font-semibold text-success' : 'text-muted-foreground')}>
                      <span className="w-4 shrink-0 font-bold">{i === item.answerIndex ? <Check className="mt-0.5 size-4" aria-label="Đúng" /> : 'ABCD'[i]}</span>
                      <span lang="en">{o}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-[15px] leading-relaxed font-semibold text-primary">{item.answer}</div>
              )}
              <Flags item={item} />
            </div>
          </Card>
        </li>
      ))}
    </ol>
  );

  if (!set.passage) return list;
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
      <Card className="p-4 scrollbar-thin sm:p-6 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto">
        <p className="mb-3 text-[13px] text-muted-foreground">
          <mark className="bg-[#fff0a0] px-1">Tô vàng [số]</mark> là câu chứa đáp án của câu hỏi số đó.
        </p>
        <DcPassage paragraphs={set.passage} show="all" />
      </Card>
      {list}
    </div>
  );
}

function SetPage({ set }: { set: DcSet }) {
  const [mode, setMode] = useState<'hoc' | 'luyen'>(() => (getProgress().decuong.rounds[set.key] ? 'luyen' : 'hoc'));
  const info = partOf(set.part);
  const sets = setsOfPart(set.part);
  const after = sets[sets.indexOf(set) + 1];
  const change = (m: 'hoc' | 'luyen') => {
    setMode(m);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className={cn(!set.passage && 'mx-auto max-w-3xl')}>
      <Back to={`${ROOT}/${set.part}`} label={info.name} />
      <h1 className="text-2xl font-bold tracking-tight text-balance">
        {set.label}
        {set.passage && `. ${set.title}`}
      </h1>
      <Segmented
        className="mt-3 mb-5 grid w-full grid-cols-2 sm:w-96 [&>button]:justify-center [&>button]:py-2.5 [&>button]:text-sm"
        value={mode}
        onChange={change}
        options={[
          { value: 'hoc', label: '1. Học (có đáp án)' },
          { value: 'luyen', label: '2. Luyện (che đáp án)' },
        ]}
      />
      {mode === 'hoc' ? (
        <>
          <Study set={set} />
          <Button size="lg" className="mt-5 w-full" onClick={() => change('luyen')}>
            Đã xem xong, luyện che đáp án <ArrowRight />
          </Button>
        </>
      ) : (
        <Runner
          items={set.items}
          setKey={set.key}
          backHref={href(`${ROOT}/${set.part}`)}
          next={after && { href: href(setPath(after)), label: `Sang ${after.label}` }}
        />
      )}
    </div>
  );
}

// ---------- Thi thử và câu chưa thuộc ----------
function Session({ title, desc, make, empty }: { title: string; desc: string; make: () => ReturnType<typeof buildMock>; empty?: ReactNode }) {
  const [items] = useState(make); // chốt danh sách lúc mở trang
  return (
    <div>
      <Back to={ROOT} label="Đề cương" />
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      <p className="mt-1 mb-5 text-sm text-muted-foreground">{desc}</p>
      {items.length ? <Runner items={items} backHref={href(ROOT)} /> : empty}
    </div>
  );
}

// ---------- Bảng tóm tắt ----------
function Summary() {
  return (
    <div className="mx-auto max-w-3xl">
      <Back to={ROOT} label="Đề cương" />
      <PageHeader
        eyebrow="Phần F"
        title="Bảng đáp án siêu tóm tắt"
        desc="Đọc lần cuối trước khi vào thi. Trắc nghiệm ghi nội dung đáp án đúng, vì thứ tự A, B, C, D sẽ bị xáo trộn."
        actions={
          <Button variant="secondary" className="print:hidden" onClick={() => window.print()}>
            <Printer /> In ra giấy
          </Button>
        }
      />
      {DC.summary.map((group) => (
        <section key={group.title} className="mb-8">
          <h2 className="mb-2 text-lg font-bold">{group.title}</h2>
          <div className="divide-y border-y">
            {group.items.map((it) => (
              <div key={it.no} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4 break-inside-avoid">
                <div>
                  <div className="font-bold text-primary">Đề {it.no}</div>
                  <div className="text-[13px] text-muted-foreground">{it.title}</div>
                </div>
                <ol className="list-decimal space-y-0.5 pl-5 text-[14.5px] leading-snug" lang="en">
                  {it.answers.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function DeCuong({ a, b }: { a?: string; b?: string }) {
  if (!a) return <Hub />;
  if (a === 'tom-tat') return <Summary />;
  if (a === 'thi-thu')
    return <Session key={a} title="Thi thử nhanh" desc="15 câu bốc ngẫu nhiên: trắc nghiệm, đọc ngắn và dịch. Mở lại trang để bốc đề khác." make={buildMock} />;
  if (a === 'chua-thuoc')
    return (
      <Session
        key={a}
        title="Câu chưa thuộc"
        desc="Làm đúng hoặc bấm Đã nhớ thì câu đó rời khỏi danh sách."
        make={() => DC_ITEMS.filter((i) => getProgress().decuong.last[i.id] === 0)}
        empty={<EmptyState icon={PartyPopper} title="Không còn câu nào chưa thuộc" desc="Luyện thêm đề hoặc thi thử, câu sai sẽ xuất hiện ở đây." action={<LinkButton href={href(ROOT)}>Về đề cương</LinkButton>} />}
      />
    );

  const part = PARTS.find((p) => p.id === a);
  if (part && !b) return <PartPage part={part.id} />;
  const set = part && b ? findDcSet(part.id, b) : undefined;
  if (set) return <SetPage key={set.key} set={set} />;
  return <EmptyState icon={Compass} title="Không tìm thấy trang" action={<LinkButton href={href(ROOT)}>Về đề cương</LinkButton>} />;
}
