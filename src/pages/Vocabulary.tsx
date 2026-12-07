import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Layers, ListChecks, Repeat, Search, Sparkles, Table2, Trophy, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UNITS, VOCAB, type VocabEntry } from '../data';
import { sample, shuffle } from '../lib/random';
import { navigate } from '../lib/router';
import { getProgress, MASTERED_BOX, reviewCard, useProgress } from '../lib/store';
import { Badge, Button, Card, Kbd, PageHeader, ProgressBar, Segmented } from '../components/kit';
import SpeakButton from '../components/SpeakButton';

type Mode = 'cards' | 'quiz' | 'list';
const cleanTerm = (t: string) => t.replace(/\(.*?\)/g, '').trim();

// ---------- Flashcards (lặp lại ngắt quãng) ----------
function Flashcards({ words }: { words: VocabEntry[] }) {
  const p = useProgress();
  const [reverse, setReverse] = useState(false);
  const [cram, setCram] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [queue, setQueue] = useState<string[]>([]);

  const buildQueue = useCallback(
    (all: boolean) => {
      const now = Date.now();
      const srs = getProgress().srs;
      const due = words.filter((w) => all || !srs[w.id] || srs[w.id].due <= now);
      // thẻ đã học nhưng đến hạn trước, sau đó tới thẻ mới
      const sorted = shuffle(due).sort((a, b) => Number(!srs[a.id]) - Number(!srs[b.id]));
      setQueue(sorted.map((w) => w.id));
      setFlipped(false);
    },
    [words],
  );
  useEffect(() => buildQueue(cram), [buildQueue, cram]);

  const current = VOCAB.find((v) => v.id === queue[0]);
  const answer = useCallback(
    (r: 'again' | 'good' | 'easy') => {
      if (!current) return;
      reviewCard(current.id, r);
      setFlipped(false);
      setQueue((q) => {
        const rest = q.slice(1);
        if (r === 'again') rest.splice(Math.min(rest.length, 3), 0, current.id); // gặp lại sau vài thẻ
        return rest;
      });
    },
    [current],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === '1') answer('again');
      else if (flipped && e.key === '2') answer('good');
      else if (flipped && e.key === '3') answer('easy');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answer, flipped]);

  const mastered = words.filter((w) => (p.srs[w.id]?.box ?? 0) >= MASTERED_BOX).length;

  if (!current)
    return (
      <Card className="flex flex-col items-center px-6 py-14 text-center">
        <Trophy className="mb-3 size-10 text-accent" />
        <h3 className="text-lg font-bold">Đã ôn hết thẻ đến hạn!</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Bạn đã thuộc {mastered}/{words.length} từ. Các thẻ sẽ quay lại theo lịch lặp lại ngắt quãng.
        </p>
        <Button className="mt-5" variant="secondary" onClick={() => (cram ? buildQueue(true) : setCram(true))}>
          <Repeat /> Ôn lại toàn bộ {words.length} thẻ
        </Button>
      </Card>
    );

  const front = reverse ? current.meaning : current.term;
  const back = reverse ? current.term : current.meaning;
  const box = p.srs[current.id]?.box ?? 0;

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground">
          Còn <b className="text-foreground tabular-nums">{queue.length}</b> thẻ {cram ? '(ôn toàn bộ)' : 'đến hạn'}
        </div>
        <Button size="sm" variant="ghost" onClick={() => setReverse((r) => !r)}>
          <ArrowLeftRight /> {reverse ? 'Việt → Anh' : 'Anh → Việt'}
        </Button>
      </div>

      <div className="flip-card">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
          className={cn('flip-inner relative grid h-64 w-full cursor-pointer sm:h-72', flipped && 'flipped')}
          aria-label="Lật thẻ"
        >
          {[false, true].map((isBack) => (
            <div
              key={String(isBack)}
              className={cn(
                'flip-face absolute inset-0 flex flex-col items-center justify-center rounded-lg border p-6',
                isBack ? 'flip-back bg-primary-soft' : 'bg-card',
              )}
            >
              <Badge className="absolute top-4 left-4">Unit {current.unitId}</Badge>
              <div className="absolute top-4 right-4 flex gap-0.5" title={`Mức độ nhớ: ${box}/5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={cn('h-1.5 w-3 rounded-full', i < box ? 'bg-success' : 'bg-muted')} />
                ))}
              </div>
              <div className={cn('text-center font-bold text-balance', (isBack ? back : front).length > 30 ? 'text-xl' : 'text-[28px]')}>
                {isBack ? back : front}
              </div>
              {(isBack ? reverse : !reverse) && (
                <div className="mt-3">
                  <SpeakButton text={cleanTerm(current.term)} label="Phát âm" />
                </div>
              )}
              {!isBack && <div className="absolute bottom-4 text-xs text-muted-foreground">Bấm để lật · <Kbd>Space</Kbd></div>}
            </div>
          ))}
        </div>
      </div>

      <div className={cn('mt-4 grid grid-cols-3 gap-2 transition-opacity', !flipped && 'pointer-events-none opacity-30')}>
        <Button variant="danger" size="lg" onClick={() => answer('again')}>
          <X /> Chưa nhớ
        </Button>
        <Button variant="soft" size="lg" onClick={() => answer('good')}>
          <Check /> Nhớ
        </Button>
        <Button variant="success" size="lg" onClick={() => answer('easy')}>
          <Sparkles /> Dễ
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Phím tắt: <Kbd>1</Kbd> Chưa nhớ · <Kbd>2</Kbd> Nhớ · <Kbd>3</Kbd> Dễ
      </p>
    </div>
  );
}

// ---------- Trắc nghiệm từ vựng ----------
interface QuizItem {
  word: VocabEntry;
  reverse: boolean;
  options: VocabEntry[];
}

function makeQuiz(words: VocabEntry[], n = 10): QuizItem[] {
  return sample(words, Math.min(n, words.length)).map((w, i) => {
    const sameUnit = VOCAB.filter((v) => v.unitId === w.unitId && v.id !== w.id);
    const others = VOCAB.filter((v) => v.unitId !== w.unitId);
    const distractors = sample(sameUnit.length >= 3 ? sameUnit : [...sameUnit, ...others], 3);
    return { word: w, reverse: i % 2 === 1, options: shuffle([w, ...distractors]) };
  });
}

function VocabQuiz({ words }: { words: VocabEntry[] }) {
  const [items, setItems] = useState(() => makeQuiz(words));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  useEffect(() => {
    setItems(makeQuiz(words));
    setIdx(0);
    setPicked(null);
    setScore(0);
  }, [words]);

  const item = items[idx];
  const restart = () => {
    setItems(makeQuiz(words));
    setIdx(0);
    setPicked(null);
    setScore(0);
  };

  if (!item)
    return (
      <Card className="mx-auto flex max-w-xl flex-col items-center px-6 py-12 text-center">
        <Trophy className="mb-3 size-10 text-accent" />
        <h3 className="text-lg font-bold">
          Đúng {score}/{items.length} câu
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">Kết quả đã cập nhật vào lịch ôn thẻ từ vựng.</p>
        <Button className="mt-5" onClick={restart}>
          <Repeat /> Làm lượt mới
        </Button>
      </Card>
    );

  const choose = (opt: VocabEntry) => {
    if (picked) return;
    setPicked(opt.id);
    const ok = opt.id === item.word.id;
    if (ok) setScore((s) => s + 1);
    reviewCard(item.word.id, ok ? 'good' : 'again');
    setTimeout(() => {
      setPicked(null);
      setIdx((i) => i + 1);
    }, ok ? 700 : 1600);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center gap-3">
        <ProgressBar value={idx / items.length} />
        <span className="text-xs font-semibold text-muted-foreground tabular-nums">
          {idx + 1}/{items.length}
        </span>
      </div>
      <Card className="p-6">
        <div className="mb-1 text-xs font-semibold text-muted-foreground">{item.reverse ? 'Thuật ngữ tiếng Anh của:' : 'Nghĩa của từ:'}</div>
        <div className="mb-5 flex items-center gap-2">
          <div className="text-2xl font-bold">{item.reverse ? item.word.meaning : item.word.term}</div>
          {!item.reverse && <SpeakButton text={cleanTerm(item.word.term)} />}
        </div>
        <div className="grid gap-2">
          {item.options.map((o) => {
            const isAns = o.id === item.word.id;
            const state = picked ? (isAns ? 'ok' : picked === o.id ? 'bad' : 'idle') : 'idle';
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => choose(o)}
                className={cn(
                  'rounded-lg border-[1.5px] px-4 py-3 text-left text-[14.5px] font-medium transition-colors',
                  state === 'idle' && 'bg-card hover:border-primary/50 hover:bg-primary-soft/40',
                  state === 'ok' && 'border-success bg-success-soft',
                  state === 'bad' && 'border-danger bg-danger-soft',
                  picked && state === 'idle' && 'opacity-50',
                )}
              >
                {item.reverse ? o.term : o.meaning}
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ---------- Danh sách ----------
function VocabList({ words }: { words: VocabEntry[] }) {
  const p = useProgress();
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? words.filter((w) => w.term.toLowerCase().includes(s) || w.meaning.toLowerCase().includes(s)) : words;
  }, [q, words]);
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <Search className="size-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm thuật ngữ hoặc nghĩa tiếng Việt…"
          className="h-8 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <span className="text-xs text-muted-foreground tabular-nums">{filtered.length} từ</span>
      </div>
      <div className="divide-y">
        {filtered.map((w) => {
          const box = p.srs[w.id]?.box ?? 0;
          return (
            <div key={w.id} className="flex items-center gap-3 px-4 py-2.5">
              <div className="grid min-w-0 flex-1 gap-0.5 sm:grid-cols-2 sm:gap-4">
                <div className="text-[14px] font-semibold">{w.term}</div>
                <div className="text-[13.5px] text-muted-foreground">{w.meaning}</div>
              </div>
              <Badge className="hidden sm:inline-flex">U{w.unitId}</Badge>
              <div className="flex gap-0.5" title={`Mức độ nhớ ${box}/5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={cn('h-1.5 w-2 rounded-full', i < box ? 'bg-success' : 'bg-muted')} />
                ))}
              </div>
              <SpeakButton text={cleanTerm(w.term)} />
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ---------- Trang ----------
export default function Vocabulary({ unitId }: { unitId?: number }) {
  const p = useProgress();
  const [mode, setMode] = useState<Mode>('cards');
  const words = useMemo(() => (unitId ? VOCAB.filter((v) => v.unitId === unitId) : VOCAB), [unitId]);
  const mastered = words.filter((w) => (p.srs[w.id]?.box ?? 0) >= MASTERED_BOX).length;
  const learned = words.filter((w) => p.srs[w.id]).length;

  return (
    <div>
      <PageHeader
        eyebrow="Từ vựng"
        title="Thuật ngữ chuyên ngành"
        desc="Học bằng thẻ ghi nhớ với lịch lặp lại ngắt quãng (Leitner): từ nào chưa nhớ sẽ xuất hiện lại sớm, từ đã thuộc sẽ giãn dần."
      />
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Card className="p-4">
          <div className="text-xs font-semibold text-muted-foreground">Tổng số từ</div>
          <div className="text-2xl font-extrabold tabular-nums">{words.length}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs font-semibold text-muted-foreground">Đã học</div>
          <div className="text-2xl font-extrabold tabular-nums">{learned}</div>
          <ProgressBar className="mt-2" value={learned / words.length} />
        </Card>
        <Card className="p-4">
          <div className="text-xs font-semibold text-muted-foreground">Đã thuộc</div>
          <div className="text-2xl font-extrabold text-success tabular-nums">{mastered}</div>
          <ProgressBar className="mt-2" value={mastered / words.length} tone="success" />
        </Card>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Segmented
          value={mode}
          onChange={setMode}
          options={[
            { value: 'cards', label: <><Layers /> Thẻ ghi nhớ</> },
            { value: 'quiz', label: <><ListChecks /> Trắc nghiệm</> },
            { value: 'list', label: <><Table2 /> Danh sách</> },
          ]}
        />
        <select
          value={unitId ?? ''}
          onChange={(e) => navigate(e.target.value ? `/vocab/unit/${e.target.value}` : '/vocab')}
          className="h-9 rounded-lg border bg-card px-3 text-sm font-medium"
          aria-label="Lọc theo Unit"
        >
          <option value="">Tất cả Unit</option>
          {UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              Unit {u.id}: {u.title}
            </option>
          ))}
        </select>
      </div>

      {mode === 'cards' && <Flashcards key={unitId ?? 'all'} words={words} />}
      {mode === 'quiz' && <VocabQuiz words={words} />}
      {mode === 'list' && <VocabList words={words} />}
    </div>
  );
}
