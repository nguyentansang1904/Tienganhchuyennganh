import { Fragment, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Dices, Eye, KeyRound, ListTree, Mic, MicOff, PenLine, RotateCcw, Sparkles, Timer, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import RowLink from '../components/RowLink';
import { findOral, ORAL_QUESTIONS } from '../data';
import { keywordCoverage } from '../lib/grading';
import { href, navigate } from '../lib/router';
import { useSpeechRecognition } from '../lib/speech';
import { recordOral, useProgress } from '../lib/store';
import { Badge, Button, Card, EmptyState, formatDuration, LinkButton, PageHeader, ProgressBar, Segmented } from '../components/kit';
import SpeakButton from '../components/SpeakButton';

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function drawRandom(exceptId?: string) {
  const pool = ORAL_QUESTIONS.filter((o) => o.id !== exceptId);
  navigate(`/oral/${pool[Math.floor(Math.random() * pool.length)].id}`);
}

/** Làm nổi bật key words trong bài mẫu. */
function Highlighted({ text, keywords }: { text: string; keywords: string[] }) {
  const re = useMemo(() => {
    const variants = keywords
      .flatMap((k) => k.replace(/\(.*?\)/g, (m) => '/' + m.slice(1, -1)).split('/'))
      .map((v) => v.trim())
      .filter((v) => v.length > 1)
      .sort((a, b) => b.length - a.length);
    return variants.length ? new RegExp(`(${variants.map(escapeRe).join('|')})`, 'gi') : null;
  }, [keywords]);
  if (!re) return <>{text}</>;
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-accent-soft px-0.5 font-semibold text-accent-foreground">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

// ---------- Danh sách ----------
export function OralList() {
  const p = useProgress();
  const groups = [
    { title: 'Câu hỏi tổng quan (câu 1–10)', desc: 'Trả lời theo khung: định nghĩa → thành phần → ứng dụng dân sự → ứng dụng quân sự.', items: ORAL_QUESTIONS.filter((o) => o.no <= 10) },
    { title: 'Giải thích thuật ngữ (câu 11–30)', desc: 'Khi trả lời cần dùng đủ các từ khoá (key words) của câu hỏi.', items: ORAL_QUESTIONS.filter((o) => o.no > 10) },
  ];
  const practiced = ORAL_QUESTIONS.filter((o) => p.oral[o.id]).length;

  return (
    <div>
      <PageHeader
        title="Vấn đáp"
        desc="Nói vào micro hoặc gõ câu trả lời. Web kiểm tra bạn đã dùng đủ từ khoá chưa, rồi cho xem dàn ý và bài mẫu."
        actions={
          <Button size="lg" onClick={() => drawRandom()}>
            <Dices /> Bốc thăm câu hỏi
          </Button>
        }
      />
      <p className="mb-6 text-[13px] text-muted-foreground tabular-nums">
        Đã luyện {practiced}/{ORAL_QUESTIONS.length} câu
      </p>
      <div className="space-y-9">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="font-bold">{g.title}</h2>
            <p className="mb-2 text-[13px] text-muted-foreground">{g.desc}</p>
            <div className="divide-y border-y">
              {g.items.map((o) => {
                const st = p.oral[o.id];
                return (
                  <RowLink
                    key={o.id}
                    to={`/oral/${o.id}`}
                    title={<span className="font-medium">{o.question}</span>}
                    lead={<span className="w-7 shrink-0 self-start text-[15px] font-bold text-muted-foreground tabular-nums">{o.no}</span>}
                    trail={
                      st && (
                        <span className={`shrink-0 text-xs font-semibold tabular-nums ${st.best >= 0.8 ? 'text-success' : 'text-warning'}`}>
                          {Math.round(st.best * 100)}%
                        </span>
                      )
                    }
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

// ---------- Luyện một câu ----------
export function OralPractice({ id }: { id: string }) {
  const q = findOral(id);
  const [mode, setMode] = useState<'speak' | 'write'>('speak');
  const [text, setText] = useState('');
  const [checked, setChecked] = useState<ReturnType<typeof keywordCoverage> | null>(null);
  const [showOutline, setShowOutline] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [startAt, setStartAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const rec = useSpeechRecognition('en-US');

  useEffect(() => {
    setText('');
    setChecked(null);
    setShowOutline(false);
    setShowAnswer(false);
    setStartAt(null);
    rec.setTranscript('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  useEffect(() => {
    if (!startAt) return;
    const iv = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(iv);
  }, [startAt]);
  useEffect(() => {
    if (mode === 'speak') setText(rec.transcript);
  }, [rec.transcript, mode]);
  useEffect(() => {
    if (!rec.supported) setMode('write');
  }, [rec.supported]);

  if (!q) return <EmptyState icon={Mic} title="Không tìm thấy câu hỏi" action={<LinkButton href={href('/oral')}>Về danh sách</LinkButton>} />;

  const idx = ORAL_QUESTIONS.indexOf(q);
  const prev = ORAL_QUESTIONS[idx - 1];
  const next = ORAL_QUESTIONS[idx + 1];
  const live = mode === 'speak' && rec.listening ? `${text} ${rec.interim}`.trim() : text;
  const elapsed = startAt ? Math.round((now - startAt) / 1000) : 0;

  const check = () => {
    if (rec.listening) rec.stop();
    const result = keywordCoverage(live, q.keywords);
    setChecked(result);
    recordOral(q.id, result.ratio);
    setStartAt(null);
  };
  const reset = () => {
    setText('');
    rec.setTranscript('');
    setChecked(null);
    setStartAt(null);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-2">
        <a href={href('/oral')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Tất cả câu hỏi
        </a>
        <Button size="sm" variant="secondary" onClick={() => drawRandom(q.id)}>
          <Dices /> Bốc câu khác
        </Button>
      </div>

      <Card className="mb-5 overflow-hidden">
        <div className="border-b bg-muted p-5 sm:p-7">
          <div className="mb-3 flex items-center gap-2">
            <Badge tone="accent">Câu {q.no}</Badge>
            {q.unitId && <Badge>Chủ đề {q.unitId}</Badge>}
          </div>
          <div className="flex items-start gap-3">
            <h1 className="flex-1 font-serif text-xl leading-snug font-semibold text-balance sm:text-2xl">{q.question}</h1>
            <SpeakButton text={q.question} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <KeyRound className="mr-1 size-4 text-accent-foreground" />
            {q.keywords.map((k) => {
              const state = checked ? (checked.matched.includes(k) ? 'ok' : 'miss') : 'idle';
              return (
                <span
                  key={k}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[12.5px] font-semibold',
                    state === 'idle' && 'bg-card',
                    state === 'ok' && 'border-success/40 bg-success-soft text-success',
                    state === 'miss' && 'border-danger/40 bg-danger-soft text-danger',
                  )}
                >
                  {state === 'ok' && <Check className="size-3" />}
                  {state === 'miss' && <X className="size-3" />}
                  {k}
                </span>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        {/* Luyện trả lời */}
        <Card className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold">Câu trả lời của bạn</h2>
            {rec.supported && (
              <Segmented
                value={mode}
                onChange={(m) => {
                  if (rec.listening) rec.stop();
                  setMode(m);
                }}
                options={[
                  { value: 'speak', label: <><Mic /> Nói</> },
                  { value: 'write', label: <><PenLine /> Viết</> },
                ]}
              />
            )}
          </div>

          {mode === 'speak' && (
            <div className="mb-3 flex flex-col items-center gap-3 rounded-xl bg-muted/50 py-5">
              <button
                type="button"
                onClick={() => {
                  if (rec.listening) rec.stop();
                  else {
                    rec.start();
                    if (!startAt) setStartAt(Date.now());
                  }
                }}
                className={cn(
                  'grid size-16 place-items-center rounded-full text-white shadow-lg transition-transform active:scale-95',
                  rec.listening ? 'animate-pulse bg-danger' : 'bg-primary',
                )}
                aria-label={rec.listening ? 'Dừng ghi âm' : 'Bắt đầu nói'}
              >
                {rec.listening ? <MicOff className="size-7" /> : <Mic className="size-7" />}
              </button>
              <div className="text-sm text-muted-foreground">{rec.listening ? 'Đang nghe… nói bằng tiếng Anh' : 'Bấm micro và trả lời bằng tiếng Anh'}</div>
              {rec.error && <div className="text-sm text-danger">{rec.error}</div>}
            </div>
          )}

          <textarea
            value={live}
            onChange={(e) => {
              setText(e.target.value);
              if (mode === 'speak') rec.setTranscript(e.target.value);
              if (!startAt) setStartAt(Date.now());
            }}
            rows={mode === 'speak' ? 5 : 9}
            placeholder={mode === 'speak' ? 'Nội dung bạn nói sẽ hiện ở đây (có thể sửa lại)…' : 'Write your answer in English. Try to use all the key words…'}
            className="w-full resize-y rounded-lg border-[1.5px] bg-card px-3.5 py-2.5 text-[14.5px] leading-relaxed focus:border-primary focus:outline-none"
            lang="en"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums">
              <Timer className="size-4" /> {formatDuration(elapsed)} · {live.split(/\s+/).filter(Boolean).length} từ
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" onClick={reset}>
                <RotateCcw /> Làm lại
              </Button>
              <Button size="sm" onClick={check} disabled={!live.trim()}>
                <Sparkles /> Kiểm tra từ khoá
              </Button>
            </div>
          </div>

          {checked && (
            <div className={cn('mt-4 rounded-lg p-4 animate-in fade-in slide-in-from-top-1', checked.ratio >= 0.8 ? 'bg-success-soft' : checked.ratio >= 0.5 ? 'bg-warning-soft' : 'bg-danger-soft')}>
              <div className="flex items-center justify-between gap-2">
                <div className="font-bold">
                  Đã dùng {checked.matched.length}/{q.keywords.length} từ khoá
                </div>
                <div className="text-xl font-extrabold tabular-nums">{Math.round(checked.ratio * 100)}%</div>
              </div>
              {checked.missing.length > 0 && (
                <div className="mt-1 text-sm">
                  Còn thiếu: <b>{checked.missing.join(', ')}</b>
                </div>
              )}
              <div className="mt-1 text-sm text-muted-foreground">So sánh với bài mẫu bên cạnh để hoàn thiện câu trả lời.</div>
            </div>
          )}
        </Card>

        {/* Gợi ý & bài mẫu */}
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <button type="button" onClick={() => setShowOutline((s) => !s)} className="flex w-full items-center gap-2 px-5 py-4 text-left font-bold">
              <ListTree className="size-4 text-primary" /> Dàn ý gợi ý (tiếng Việt)
              <ChevronDown className={cn('ml-auto size-4 transition-transform', showOutline && 'rotate-180')} />
            </button>
            {showOutline && (
              <ol className="space-y-2 border-t px-5 py-4 text-[14px] leading-relaxed animate-in fade-in">
                {q.outlineVi.map((line, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-bold text-primary">{i + 1}</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            )}
          </Card>

          <Card className="overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4">
              <button type="button" onClick={() => setShowAnswer((s) => !s)} className="flex flex-1 items-center gap-2 text-left font-bold">
                <Eye className="size-4 text-primary" /> Bài trả lời mẫu
                <ChevronDown className={cn('size-4 transition-transform', showAnswer && 'rotate-180')} />
              </button>
              {showAnswer && <SpeakButton text={q.answer.join(' ')} label="Nghe" rate={0.9} />}
            </div>
            {showAnswer ? (
              <div className="reading space-y-3 border-t px-5 py-4 text-[15.5px] animate-in fade-in">
                {q.answer.map((para, i) => (
                  <p key={i}>
                    <Highlighted text={para} keywords={q.keywords} />
                  </p>
                ))}
              </div>
            ) : (
              <div className="border-t px-5 py-4 text-sm text-muted-foreground">Hãy tự trả lời trước rồi mới mở bài mẫu – cách này giúp nhớ lâu hơn.</div>
            )}
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {prev ? (
              <a href={href(`/oral/${prev.id}`)} className="rounded-lg border bg-card p-3 text-sm font-semibold hover:border-primary/40">
                <ArrowLeft className="mb-1 size-4 text-muted-foreground" /> Câu {prev.no}
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a href={href(`/oral/${next.id}`)} className="flex flex-col items-end rounded-lg border bg-card p-3 text-sm font-semibold hover:border-primary/40">
                <ArrowRight className="mb-1 size-4 text-muted-foreground" /> Câu {next.no}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
