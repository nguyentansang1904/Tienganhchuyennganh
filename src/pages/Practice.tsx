import { useState } from 'react';
import { CheckCircle2, Shuffle, Target } from 'lucide-react';
import { findSet, setsBySource, SOURCE_INFO } from '../data';
import type { SetSource } from '../types';
import { href, navigate } from '../lib/router';
import { useProgress } from '../lib/store';
import { Badge, Button, Card, EmptyState, LinkButton, PageHeader, ProgressBar, Segmented } from '../components/kit';
import SetRunner from '../components/SetRunner';

const TABS: SetSource[] = ['lecture', 'sample', 'long', 'short', 'translate'];
const TAB_KEY = 'tacn:practice-tab';

export function PracticeHub() {
  const p = useProgress();
  const [tab, setTab] = useState<SetSource>(() => {
    try {
      return (localStorage.getItem(TAB_KEY) as SetSource) || 'lecture';
    } catch {
      return 'lecture';
    }
  });
  const change = (t: SetSource) => {
    setTab(t);
    try {
      localStorage.setItem(TAB_KEY, t);
    } catch {
      /* bỏ qua */
    }
  };
  const sets = setsBySource(tab);
  const randomSet = () => {
    const pending = sets.filter((s) => !s.questions.every((q) => p.questionStats[q.id]?.last === 1));
    const pool = pending.length ? pending : sets;
    navigate(`/practice/${pool[Math.floor(Math.random() * pool.length)].id}`);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Luyện tập"
        title="Luyện theo dạng bài"
        desc="Làm từng bộ đề với phản hồi ngay lập tức. Trắc nghiệm được chấm tự động; câu tự luận và câu dịch có đáp án tham khảo + gợi ý chấm để bạn tự đánh giá."
        actions={
          <Button onClick={randomSet}>
            <Shuffle /> Bộ ngẫu nhiên
          </Button>
        }
      />
      <Segmented
        className="mb-5"
        value={tab}
        onChange={change}
        options={TABS.map((t) => ({ value: t, label: `${SOURCE_INFO[t].short} (${setsBySource(t).length})` }))}
      />
      <p className="mb-4 text-sm text-muted-foreground">{SOURCE_INFO[tab].desc}</p>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sets.map((s) => {
          const ok = s.questions.filter((q) => p.questionStats[q.id]?.last === 1).length;
          const tried = s.questions.filter((q) => p.questionStats[q.id]).length;
          const kinds = new Set(s.questions.map((q) => q.kind));
          return (
            <a key={s.id} href={href(`/practice/${s.id}`)} className="group">
              <Card className="flex h-full flex-col p-4 transition-all group-hover:border-primary/40">
                <div className="mb-2 flex flex-wrap items-center gap-1.5">
                  <Badge tone="primary">{s.label}</Badge>
                  {s.unitId && <Badge tone="accent">Unit {s.unitId}</Badge>}
                  <Badge>
                    {kinds.has('mcq') ? 'Trắc nghiệm' : kinds.has('translate') ? 'Dịch' : 'Tự luận'} · {s.questions.length} câu
                  </Badge>
                  {ok === s.questions.length && (
                    <CheckCircle2 className="ml-auto size-4 text-success" aria-label="Đã hoàn thành" />
                  )}
                </div>
                <h3 className="flex-1 font-bold leading-snug group-hover:text-primary">{s.title}</h3>
                {s.passage && <p className="mt-1 line-clamp-2 text-[13px] text-muted-foreground">{s.passage[0]}</p>}
                {!s.passage && <p className="mt-1 line-clamp-2 font-serif text-[13px] text-muted-foreground">{s.questions[0].prompt}</p>}
                <div className="mt-3 flex items-center gap-2">
                  <ProgressBar value={ok / s.questions.length} tone={ok === s.questions.length ? 'success' : 'primary'} />
                  <span className="text-[11.5px] font-semibold text-muted-foreground tabular-nums">
                    {tried ? `${ok}/${s.questions.length}` : 'Mới'}
                  </span>
                </div>
              </Card>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function PracticeSet({ setId }: { setId: string }) {
  const set = findSet(setId);
  if (!set)
    return <EmptyState icon={Target} title="Không tìm thấy bộ đề" action={<LinkButton href={href('/practice')}>Về trang luyện tập</LinkButton>} />;
  const siblings = setsBySource(set.source);
  const i = siblings.indexOf(set);
  const next = i >= 0 ? siblings[i + 1] : undefined;
  return <SetRunner key={set.id} set={set} backHref={href('/practice')} nextHref={next ? href(`/practice/${next.id}`) : undefined} />;
}
