import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  Clock,
  Dices,
  Flag,
  LogOut,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Send,
  Settings2,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { findSet, MCQ_READING_SETS, SOURCE_INFO } from '../data';
import type { SetSource } from '../types';
import {
  buildExam,
  DEFAULT_MCQ_SOURCES,
  examOptionOrder,
  examQuestions,
  finishExam,
  loadActiveExam,
  saveActiveExam,
  SECTION_INFO,
  TEMPLATES,
  type ActiveExam,
  type ExamTemplate,
  type SectionKind,
} from '../lib/exam';
import { navigate } from '../lib/router';
import { recordAnswers, saveAttempt } from '../lib/store';
import { Badge, Button, Card, formatDuration, PageHeader } from '../components/kit';
import PassageText, { LangToggle, usePassageAids } from '../components/PassageText';
import McqView from '../components/questions/McqView';
import TextAnswerView from '../components/questions/TextAnswerView';

type Phase = 'setup' | 'draw' | 'run';

// ---------- Hộp thoại xác nhận ----------
function Confirm({ title, children, onCancel, onOk, okLabel }: { title: string; children: React.ReactNode; onCancel: () => void; onOk: () => void; okLabel: string }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/50 animate-in fade-in" onClick={onCancel} />
      <Card className="relative w-full max-w-md p-6 animate-in zoom-in-95 fade-in">
        <h3 className="text-lg font-bold">{title}</h3>
        <div className="mt-2 text-sm text-muted-foreground">{children}</div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>
            Huỷ
          </Button>
          <Button onClick={onOk}>{okLabel}</Button>
        </div>
      </Card>
    </div>
  );
}

// ---------- Thiết lập đề ----------
const KIND_ORDER: SectionKind[] = ['mcq-reading', 'short-reading', 'long-reading', 'translate'];

function Setup({
  onDraw,
  resume,
  onDiscard,
  initial,
}: {
  initial?: string;
  onDraw: (t: ExamTemplate, sources: SetSource[], minutes: number) => void;
  resume: ActiveExam | null;
  onDiscard: () => void;
}) {
  const [templateId, setTemplateId] = useState(() => TEMPLATES.find((t) => t.id === initial)?.id ?? 'standard');
  const [sources, setSources] = useState<SetSource[]>(DEFAULT_MCQ_SOURCES);
  const [custom, setCustom] = useState<Record<SectionKind, number>>({ 'mcq-reading': 2, 'short-reading': 1, 'long-reading': 0, translate: 1 });
  const [minutes, setMinutes] = useState(() => TEMPLATES.find((t) => t.id === templateId)!.minutes);
  const [advanced, setAdvanced] = useState(false);

  const template: ExamTemplate = useMemo(() => {
    if (templateId !== 'custom') return TEMPLATES.find((t) => t.id === templateId)!;
    return {
      id: 'custom',
      name: 'Đề tuỳ chỉnh',
      desc: '',
      minutes,
      sections: KIND_ORDER.filter((k) => custom[k] > 0).map((k) => ({ kind: k, count: custom[k] })),
    };
  }, [templateId, custom, minutes]);

  useEffect(() => {
    if (templateId !== 'custom') setMinutes(TEMPLATES.find((t) => t.id === templateId)!.minutes);
  }, [templateId]);

  const mcqPool = MCQ_READING_SETS.filter((s) => sources.includes(s.source)).length;
  const nQuestions = template.sections.reduce((n, s) => n + s.count * 5, 0);
  const usesMcq = template.sections.some((s) => s.kind === 'mcq-reading');
  const canStart = template.sections.length > 0 && (!usesMcq || mcqPool > 0);

  return (
    <div>
      <PageHeader
        eyebrow="Thi thử"
        title="Bốc đề ngẫu nhiên"
        desc="Hệ thống bốc ngẫu nhiên bài đọc từ ngân hàng đề (ưu tiên bài bạn chưa gặp gần đây), có đồng hồ đếm ngược và chấm điểm ngay khi nộp bài."
      />

      {resume && (
        <Card className="mb-6 flex flex-col gap-3 border-warning/40 bg-warning-soft/50 p-4 sm:flex-row sm:items-center">
          <AlertTriangle className="size-6 shrink-0 text-warning" />
          <div className="flex-1 text-sm">
            <div className="font-bold">Bạn có một bài thi đang làm dở</div>
            <div className="text-muted-foreground">
              {resume.title} – Đề số {resume.code} · đã trả lời {Object.keys(resume.answers).length}/{examQuestions(resume).length} câu
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={onDiscard}>
              Huỷ bài
            </Button>
            <Button size="sm" onClick={() => navigate('/exam/run')}>
              <Play /> Làm tiếp
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        {[...TEMPLATES, { id: 'custom', name: 'Đề tuỳ chỉnh', desc: 'Tự chọn số lượng từng dạng bài và thời gian làm bài.', minutes, sections: [] } as ExamTemplate].map((t) => {
          const active = templateId === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTemplateId(t.id)}
              className={cn(
                'relative rounded-lg border bg-card p-5 text-left transition-colors',
                active ? 'border-primary ring-1 ring-primary' : 'hover:border-primary/40',
              )}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className={cn('grid size-5 place-items-center rounded-full border-2', active ? 'border-primary' : 'border-border')}>
                  {active && <span className="size-2.5 rounded-full bg-primary" />}
                </span>
                <span className="font-bold">{t.name}</span>
                {t.recommended && (
                  <Badge tone="accent" className="ml-auto">
                    <Sparkles /> Khuyên dùng
                  </Badge>
                )}
              </div>
              <p className="pl-7 text-sm text-muted-foreground">{t.desc}</p>
              {t.id !== 'custom' && (
                <div className="mt-3 flex flex-wrap gap-1.5 pl-7">
                  {t.sections.map((s, i) => (
                    <Badge key={i}>
                      {s.count} × {SECTION_INFO[s.kind].name}
                    </Badge>
                  ))}
                  <Badge tone="primary">
                    <Clock /> {t.minutes} phút
                  </Badge>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {templateId === 'custom' && (
        <Card className="mt-4 grid gap-3 p-5 sm:grid-cols-2 animate-in fade-in slide-in-from-top-1">
          {KIND_ORDER.map((k) => (
            <div key={k} className="flex items-center justify-between gap-3 rounded-lg bg-muted/60 px-3 py-2">
              <span className="text-sm font-semibold">{SECTION_INFO[k].name}</span>
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" aria-label="Giảm" onClick={() => setCustom((c) => ({ ...c, [k]: Math.max(0, c[k] - 1) }))}>
                  <Minus />
                </Button>
                <span className="w-6 text-center font-bold tabular-nums">{custom[k]}</span>
                <Button size="icon" variant="ghost" aria-label="Tăng" onClick={() => setCustom((c) => ({ ...c, [k]: Math.min(4, c[k] + 1) }))}>
                  <Plus />
                </Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      <button type="button" onClick={() => setAdvanced((a) => !a)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <Settings2 className="size-4" /> Tuỳ chọn nâng cao
        <ChevronDown className={cn('size-4 transition-transform', advanced && 'rotate-180')} />
      </button>
      {advanced && (
        <Card className="mt-3 space-y-4 p-5 animate-in fade-in slide-in-from-top-1">
          <div>
            <div className="mb-2 text-sm font-semibold">Thời gian làm bài: {minutes} phút</div>
            <input type="range" min={5} max={120} step={5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full accent-[var(--primary)]" />
          </div>
          <div>
            <div className="mb-2 text-sm font-semibold">Nguồn bài đọc trắc nghiệm ({mcqPool} bài)</div>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_MCQ_SOURCES.map((s) => {
                const on = sources.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSources((arr) => (on ? arr.filter((x) => x !== s) : [...arr, s]))}
                    className={cn(
                      'inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-[13px] font-semibold',
                      on ? 'border-primary/40 bg-primary-soft text-primary' : 'bg-card text-muted-foreground',
                    )}
                  >
                    {on && <CheckCircle2 className="size-3.5" />} {SOURCE_INFO[s].name}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-dashed bg-muted/40 p-6 text-center sm:flex-row sm:text-left">
        <Dices className="size-9 text-primary" />
        <div className="flex-1">
          <div className="font-bold">
            {template.sections.reduce((n, s) => n + s.count, 0)} câu lớn · {nQuestions} câu hỏi · {minutes} phút
          </div>
          <div className="text-sm text-muted-foreground">Điểm được quy đổi về thang 10. Bài làm được tự động lưu, có thể làm tiếp nếu lỡ thoát ra.</div>
        </div>
        <Button size="lg" disabled={!canStart} onClick={() => onDraw({ ...template, minutes }, sources, minutes)}>
          <Shuffle /> Bốc đề
        </Button>
      </div>
    </div>
  );
}

// ---------- Hiệu ứng bốc đề ----------
function Draw({ exam, onStart, onRedraw, onBack }: { exam: ActiveExam; onStart: () => void; onRedraw: () => void; onBack: () => void }) {
  const [rolling, setRolling] = useState(true);
  const [num, setNum] = useState(100);
  useEffect(() => {
    setRolling(true);
    const iv = setInterval(() => setNum(100 + Math.floor(Math.random() * 900)), 60);
    const t = setTimeout(() => {
      clearInterval(iv);
      setNum(exam.code);
      setRolling(false);
    }, 1400);
    return () => {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, [exam]);

  return (
    <div className="mx-auto max-w-xl py-6">
      <Card className="overflow-hidden text-center">
        <div className="border-b bg-muted px-6 py-10">
          <div className="text-sm font-semibold tracking-widest uppercase opacity-80">{rolling ? 'Đang bốc đề…' : 'Bạn đã bốc được'}</div>
          <div className={cn('mt-2 text-5xl font-bold tabular-nums', rolling && 'opacity-50')}>Đề số {num}</div>
          <div className="mt-2 text-sm opacity-80">{exam.title}</div>
        </div>
        {!rolling && (
          <div className="p-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="space-y-2 text-left">
              {exam.sections.map((s) => {
                const set = findSet(s.setId)!;
                return (
                  <div key={s.title} className="flex items-center gap-3 rounded-lg bg-muted/60 px-3 py-2.5">
                    <Badge tone="primary">{s.title}</Badge>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{SECTION_INFO[s.kind].name}</span>
                    <span className="text-xs text-muted-foreground">{set.questions.length} câu</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-4" /> Thời gian: <b className="text-foreground">{exam.minutes} phút</b>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button variant="ghost" onClick={onBack}>
                Quay lại
              </Button>
              <Button variant="secondary" onClick={onRedraw}>
                <RotateCcw /> Bốc lại
              </Button>
              <Button size="lg" onClick={onStart}>
                <Play /> Bắt đầu làm bài
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

// ---------- Làm bài ----------
function Runner({ initial, onExit }: { initial: ActiveExam; onExit: () => void }) {
  const [exam, setExam] = useState(initial);
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState<'submit' | 'exit' | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const aids = usePassageAids();
  const submitted = useRef(false);

  const qs = useMemo(() => examQuestions(exam), [exam]);
  const numberOf = useMemo(() => new Map(qs.map((q, i) => [q.id, i + 1])), [qs]);
  const endAt = exam.startedAt + exam.minutes * 60_000;
  const remaining = Math.max(0, Math.round((endAt - now) / 1000));
  const answered = qs.filter((q) => (exam.answers[q.id] ?? '').trim() !== '').length;

  const submit = useCallback(() => {
    if (submitted.current) return;
    submitted.current = true;
    const attempt = finishExam(exam);
    saveAttempt(attempt);
    recordAnswers(attempt.grades);
    saveActiveExam(null);
    navigate(`/history/${attempt.id}`);
  }, [exam]);

  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);
  useEffect(() => {
    if (remaining === 0) submit();
  }, [remaining, submit]);
  useEffect(() => saveActiveExam(exam), [exam]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('beforeunload', warn);
      document.body.style.overflow = '';
    };
  }, []);

  const setAnswer = (id: string, v: string) => setExam((e) => ({ ...e, answers: { ...e.answers, [id]: v } }));
  const toggleFlag = (id: string) => setExam((e) => ({ ...e, flagged: e.flagged.includes(id) ? e.flagged.filter((f) => f !== id) : [...e.flagged, id] }));
  const jump = (id: string) => {
    document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setNavOpen(false);
  };
  const low = remaining <= 300;

  const navigator = (
    <div>
      <div className="mb-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">Danh sách câu hỏi</div>
      {exam.sections.map((s) => {
        const set = findSet(s.setId)!;
        return (
          <div key={s.title} className="mb-3">
            <div className="mb-1.5 text-[12px] font-semibold">{s.title}</div>
            <div className="grid grid-cols-5 gap-1.5">
              {set.questions.map((q) => {
                const done = (exam.answers[q.id] ?? '').trim() !== '';
                const flagged = exam.flagged.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => jump(q.id)}
                    className={cn(
                      'relative grid h-8 place-items-center rounded-md border text-xs font-bold tabular-nums transition-colors',
                      done ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted',
                    )}
                  >
                    {numberOf.get(q.id)}
                    {flagged && <span className="absolute -top-1 -right-1 size-2.5 rounded-full border-2 border-card bg-warning" />}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-primary" /> Đã làm</span>
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm border bg-card" /> Chưa làm</span>
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-full bg-warning" /> Đánh dấu</span>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-background">
      {/* Thanh trên cùng */}
      <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-card px-3 sm:px-5">
        <Button size="icon" variant="ghost" onClick={() => setConfirm('exit')} aria-label="Thoát">
          <LogOut />
        </Button>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold">Đề số {exam.code}</div>
          <div className="truncate text-[11.5px] text-muted-foreground">
            Đã làm {answered}/{qs.length} câu
          </div>
        </div>
        <div
          className={cn(
            'flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[15px] font-bold tabular-nums',
            low ? 'bg-danger-soft text-danger animate-pulse' : 'bg-muted',
          )}
          aria-live="polite"
        >
          <Clock className="size-4" />
          {formatDuration(remaining)}
        </div>
        <Button aria-label="Nộp bài" onClick={() => setConfirm('submit')}>
          <Send /> <span className="hidden sm:inline">Nộp bài</span>
        </Button>
      </header>
      <div className="h-1 shrink-0 bg-muted">
        <div className="h-full bg-primary transition-[width]" style={{ width: `${(answered / qs.length) * 100}%` }} />
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-64 shrink-0 overflow-y-auto border-r bg-card p-4 lg:block">{navigator}</aside>

        <div className="min-w-0 flex-1 overflow-y-auto scrollbar-thin">
          <div className="mx-auto max-w-4xl space-y-8 px-4 py-6 pb-32 sm:px-6">
            {exam.sections.map((s) => {
              const set = findSet(s.setId)!;
              return (
                <section key={s.title}>
                  <div className="mb-3 sm:flex sm:items-baseline sm:gap-2">
                    <h2 className="shrink-0 text-lg font-bold">{s.title}:</h2>
                    <span className="text-sm text-muted-foreground">{s.instruction}</span>
                  </div>
                  {set.passage && (
                    <Card className="mb-4 p-5 sm:p-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                        <div className="flex items-center gap-2 font-serif text-lg font-semibold">
                          <BookOpenText className="size-4 text-primary" /> {set.title}
                        </div>
                        {set.passageVi && <LangToggle value={aids.lang} onChange={aids.setLang} />}
                      </div>
                      <PassageText paragraphs={set.passage} translation={set.passageVi} lang={aids.lang} cue={aids.cue} cueNonce={aids.cueNonce} />
                    </Card>
                  )}
                  <div className="space-y-3">
                    {set.questions.map((q) => {
                      const flagged = exam.flagged.includes(q.id);
                      return (
                        <Card key={q.id} id={`q-${q.id}`} className={cn('relative scroll-mt-24 p-4 sm:p-5', flagged && 'border-warning/60')}>
                          <button
                            type="button"
                            onClick={() => toggleFlag(q.id)}
                            className={cn('absolute top-3 right-3 grid size-7 place-items-center rounded-md transition-colors', flagged ? 'bg-warning-soft text-warning' : 'text-muted-foreground/60 hover:bg-muted')}
                            aria-label="Đánh dấu xem lại"
                            title="Đánh dấu xem lại"
                          >
                            <Flag className={cn('size-3.5', flagged && 'fill-current')} />
                          </button>
                          <div className="pr-8">
                            {q.kind === 'mcq' ? (
                              <McqView
                                question={q}
                                number={numberOf.get(q.id)}
                                mode="exam"
                                onCue={aids.showCue}
                                order={examOptionOrder(exam, q)}
                                selected={exam.answers[q.id] !== undefined ? Number(exam.answers[q.id]) : undefined}
                                onSelect={(i) => setAnswer(q.id, String(i))}
                              />
                            ) : (
                              <TextAnswerView question={q} number={numberOf.get(q.id)} mode="exam" onCue={aids.showCue} value={exam.answers[q.id] ?? ''} onChange={(v) => setAnswer(q.id, v)} />
                            )}
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </section>
              );
            })}
            <div className="flex justify-center pt-4">
              <Button size="lg" onClick={() => setConfirm('submit')}>
                <Send /> Nộp bài
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bảng câu hỏi (mobile) */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setNavOpen((o) => !o)}
          className="fixed right-4 bottom-4 z-[61] inline-flex h-11 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-bold text-background"
        >
          {answered}/{qs.length} câu <ChevronDown className={cn('size-4 transition-transform', !navOpen && 'rotate-180')} />
        </button>
        {navOpen && (
          <div className="fixed inset-x-0 bottom-0 z-[60] max-h-[60vh] overflow-y-auto rounded-t-2xl border-t bg-card p-5 pb-20 shadow-2xl animate-in slide-in-from-bottom">{navigator}</div>
        )}
      </div>

      {confirm === 'submit' && (
        <Confirm title="Nộp bài?" okLabel="Nộp bài" onCancel={() => setConfirm(null)} onOk={submit}>
          {answered < qs.length ? (
            <span className="text-warning">Bạn còn {qs.length - answered} câu chưa trả lời. </span>
          ) : (
            'Bạn đã trả lời tất cả các câu. '
          )}
          {exam.flagged.length > 0 && `Có ${exam.flagged.length} câu đang được đánh dấu xem lại. `}
          Sau khi nộp, bài sẽ được chấm và lưu vào lịch sử.
        </Confirm>
      )}
      {confirm === 'exit' && (
        <Confirm title="Thoát khỏi phòng thi?" okLabel="Thoát" onCancel={() => setConfirm(null)} onOk={onExit}>
          Bài làm được lưu lại, bạn có thể làm tiếp sau. Lưu ý: đồng hồ vẫn tiếp tục chạy như thi thật.
        </Confirm>
      )}
    </div>
  );
}

// ---------- Trang ----------
export default function Exam({ run, template }: { run?: boolean; template?: string }) {
  const [phase, setPhase] = useState<Phase>(run ? 'run' : 'setup');
  const [exam, setExam] = useState<ActiveExam | null>(() => loadActiveExam());
  const [params, setParams] = useState<{ t: ExamTemplate; sources: SetSource[]; minutes: number } | null>(null);

  useEffect(() => {
    if (run) {
      const active = loadActiveExam();
      if (active) {
        setExam(active);
        setPhase('run');
      } else navigate('/exam');
    } else setPhase((p) => (p === 'run' ? 'setup' : p));
  }, [run]);

  const draw = (t: ExamTemplate, sources: SetSource[], minutes: number) => {
    setParams({ t, sources, minutes });
    setExam(buildExam(t, { mcqSources: sources, minutes }));
    setPhase('draw');
  };

  if (phase === 'draw' && exam && params)
    return (
      <Draw
        exam={exam}
        onBack={() => {
          setExam(loadActiveExam());
          setPhase('setup');
        }}
        onRedraw={() => setExam(buildExam(params.t, { mcqSources: params.sources, minutes: params.minutes }))}
        onStart={() => {
          const started = { ...exam, startedAt: Date.now() };
          saveActiveExam(started);
          setExam(started);
          navigate('/exam/run');
        }}
      />
    );

  if (phase === 'run' && exam) return <Runner key={exam.id} initial={exam} onExit={() => navigate('/exam')} />;

  return (
    <Setup
      key={template}
      initial={template}
      onDraw={draw}
      resume={loadActiveExam()}
      onDiscard={() => {
        saveActiveExam(null);
        setExam(null);
      }}
    />
  );
}
