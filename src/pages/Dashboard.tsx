import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  Mic,
  NotebookPen,
  Shuffle,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { ALL_SETS, ORAL_QUESTIONS, PASSAGES, STATS, UNITS, VOCAB } from '../data';
import { href } from '../lib/router';
import { MASTERED_BOX, mistakeIds, streak, useProgress } from '../lib/store';
import { Badge, Card, gradeTone, LinkButton, PageHeader, ProgressBar, SectionTitle, Stat } from '../components/kit';
import { ActivityGrid, ScoreChart } from '../components/Charts';

function Suggestion({ icon: Icon, title, desc, to, tone }: { icon: LucideIcon; title: string; desc: string; to: string; tone: string }) {
  return (
    <a href={href(to)} className="group flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted">
      <div className={`grid size-10 shrink-0 place-items-center rounded-lg ${tone} [&_svg]:size-[18px]`}>
        <Icon />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold">{title}</div>
        <div className="truncate text-xs text-muted-foreground">{desc}</div>
      </div>
      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

export default function Dashboard() {
  const p = useProgress();

  const data = useMemo(() => {
    const attempted = Object.keys(p.questionStats).length;
    const totals = Object.values(p.questionStats).reduce((a, s) => ({ c: a.c + s.correct, n: a.n + s.seen }), { c: 0, n: 0 });
    const now = Date.now();
    const due = VOCAB.filter((v) => !p.srs[v.id] || p.srs[v.id].due <= now).length;
    const mastered = VOCAB.filter((v) => (p.srs[v.id]?.box ?? 0) >= MASTERED_BOX).length;
    const avg = p.attempts.length ? p.attempts.reduce((a, x) => a + x.score10, 0) / p.attempts.length : 0;
    const nextPassage = PASSAGES.find((x) => !p.readPassages[x.id]);
    const nextOral = ORAL_QUESTIONS.find((o) => !p.oral[o.id]);
    const units = UNITS.map((u) => {
      const qids = ALL_SETS.filter((s) => s.unitId === u.id).flatMap((s) => s.questions.map((q) => q.id));
      const ok = qids.filter((id) => p.questionStats[id]?.last === 1).length;
      const read = u.passages.filter((x) => p.readPassages[x.id]).length;
      return { unit: u, ratio: qids.length ? ok / qids.length : 0, ok, total: qids.length, read };
    });
    return { attempted, accuracy: totals.n ? totals.c / totals.n : 0, due, mastered, avg, nextPassage, nextOral, units };
  }, [p]);

  const mistakes = mistakeIds(p).length;
  const days = streak(p.activity);
  const recent = [...p.attempts].reverse().slice(-12);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Thống kê"
        desc={`${STATS.units} chủ đề · ${STATS.sets} bộ đề · ${STATS.questions} câu hỏi · ${STATS.vocab} thuật ngữ · ${STATS.oral} câu vấn đáp`}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 [&>*]:min-w-0">
        <Stat icon={Target} label="Câu đã luyện" value={`${data.attempted}/${STATS.questions}`} hint={`Tỉ lệ đúng ${Math.round(data.accuracy * 100)}%`} />
        <Stat icon={ClipboardCheck} label="Điểm thi TB" value={p.attempts.length ? data.avg.toFixed(1) : '–'} hint={`${p.attempts.length} lần thi thử`} tone="accent" />
        <Stat icon={Layers} label="Từ đã thuộc" value={`${data.mastered}/${STATS.vocab}`} hint={`${data.due} thẻ cần ôn`} tone="success" />
        <Stat icon={Flame} label="Chuỗi ngày học" value={`${days} ngày`} hint={days ? 'Giữ vững phong độ!' : 'Bắt đầu hôm nay'} tone="warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
        {/* Unit progress */}
        <Card className="p-5">
          <SectionTitle action={<a href={href('/lessons')} className="text-xs font-semibold text-primary hover:underline">Xem bài học</a>}>
            Tiến độ theo chủ đề
          </SectionTitle>
          <div className="divide-y">
            {data.units.map(({ unit, ratio, ok, total, read }) => (
              <a key={unit.id} href={href(`/lessons/${unit.id}`)} className="group flex items-center gap-3 py-2.5">
                <div className="grid size-8 shrink-0 place-items-center rounded-md bg-primary-soft text-xs font-bold text-primary">{unit.id}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-semibold group-hover:text-primary">{unit.title}</span>
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                      {ok}/{total}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <ProgressBar value={ratio} tone={ratio >= 0.8 ? 'success' : 'primary'} />
                    {read === unit.passages.length && <CheckCircle2 className="size-3.5 shrink-0 text-success" aria-label="Đã đọc hết bài" />}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          {/* Suggestions */}
          <Card className="p-3">
            <div className="px-2.5 pt-2 pb-1 text-[15px] font-bold">Gợi ý hôm nay</div>
            {data.due > 0 && (
              <Suggestion icon={Layers} to="/vocab" tone="bg-success-soft text-success" title={`Ôn ${data.due} thẻ từ vựng`} desc="Lặp lại ngắt quãng giúp nhớ lâu hơn" />
            )}
            {mistakes > 0 && (
              <Suggestion icon={NotebookPen} to="/mistakes" tone="bg-danger-soft text-danger" title={`Sửa ${mistakes} câu sai`} desc="Làm lại các câu bạn từng trả lời sai" />
            )}
            {data.nextPassage && (
              <Suggestion
                icon={BookOpen}
                to={`/read/${data.nextPassage.id}`}
                tone="bg-primary-soft text-primary"
                title={`Đọc: ${data.nextPassage.title}`}
                desc={`Chủ đề ${data.nextPassage.unitId} – kèm tóm tắt và từ vựng`}
              />
            )}
            {data.nextOral && (
              <Suggestion icon={Mic} to={`/oral/${data.nextOral.id}`} tone="bg-accent-soft text-accent-foreground" title={`Vấn đáp câu ${data.nextOral.no}`} desc={data.nextOral.question} />
            )}
            <Suggestion icon={ClipboardCheck} to="/exam" tone="bg-muted text-foreground" title="Làm một đề thi thử" desc="Bốc ngẫu nhiên, có hẹn giờ như thi thật" />
          </Card>

          {/* Activity */}
          <Card className="p-5">
            <SectionTitle action={<Badge tone="warning"><Flame /> {days} ngày</Badge>}>Hoạt động 16 tuần</SectionTitle>
            <ActivityGrid activity={p.activity} />
          </Card>
        </div>
      </div>

      {/* Score chart */}
      <Card className="p-5">
        <SectionTitle action={<a href={href('/history')} className="text-xs font-semibold text-primary hover:underline">Lịch sử thi</a>}>
          Điểm thi thử gần đây
        </SectionTitle>
        {recent.length ? (
          <>
            <ScoreChart scores={recent.map((a) => ({ score: a.score10, label: new Date(a.finishedAt).toLocaleDateString('vi-VN') }))} />
            <div className="mt-3 flex flex-wrap gap-2">
              {p.attempts.slice(0, 4).map((a) => (
                <a key={a.id} href={href(`/history/${a.id}`)}>
                  <Badge tone={gradeTone(a.score10)}>
                    {a.score10.toFixed(1)} · {new Date(a.finishedAt).toLocaleDateString('vi-VN')}
                  </Badge>
                </a>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="text-sm text-muted-foreground">Chưa có lần thi thử nào. Làm thử một đề để theo dõi tiến bộ của bạn.</p>
            <LinkButton href={href('/exam')} size="sm">
              <Shuffle /> Bốc đề ngay
            </LinkButton>
          </div>
        )}
      </Card>
    </div>
  );
}
