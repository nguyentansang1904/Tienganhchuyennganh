import { useState } from 'react';
import { Check, Shuffle, Target } from 'lucide-react';
import { findSet, setMeta, setsBySource, SOURCE_INFO } from '../data';
import type { SetSource } from '../types';
import { href, navigate } from '../lib/router';
import { useProgress } from '../lib/store';
import { Button, EmptyState, LinkButton, PageHeader, Segmented } from '../components/kit';
import RowLink from '../components/RowLink';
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
        title="Luyện theo dạng bài"
        desc="Chọn một dạng bài rồi chọn bộ đề. Trắc nghiệm biết đúng sai ngay; tự luận và dịch có đáp án tham khảo để đối chiếu."
        actions={
          <Button onClick={randomSet}>
            <Shuffle /> Chọn ngẫu nhiên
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

      <div className="divide-y border-y">
        {sets.map((s) => {
          const ok = s.questions.filter((q) => p.questionStats[q.id]?.last === 1).length;
          const done = ok === s.questions.length;
          return (
            <RowLink
              key={s.id}
              to={`/practice/${s.id}`}
              title={s.title}
              desc={`${setMeta(s)} · ${s.questions.length} câu`}
              trail={
                done ? (
                  <Check className="size-4 shrink-0 text-success" aria-label="Đã làm đúng hết" />
                ) : (
                  ok > 0 && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{ok}/{s.questions.length}</span>
                )
              }
            />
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
