import { useMemo, useState } from 'react';
import { CheckCheck, NotebookPen, RotateCcw, Shuffle } from 'lucide-react';
import { findQuestion, findSet, SOURCE_INFO } from '../data';
import type { QuestionSet } from '../types';
import { href } from '../lib/router';
import { dismissMistake, getProgress, mistakeIds, useProgress } from '../lib/store';
import { Badge, Card, EmptyState, LinkButton, PageHeader } from '../components/kit';
import SetRunner from '../components/SetRunner';

/** Gom các câu sai theo bộ đề. */
function groupMistakes(ids: string[]) {
  const groups = new Map<string, { set: QuestionSet; ids: string[] }>();
  for (const id of ids) {
    const hit = findQuestion(id);
    if (!hit) continue;
    const g = groups.get(hit.set.id) ?? { set: hit.set, ids: [] };
    g.ids.push(id);
    groups.set(hit.set.id, g);
  }
  return [...groups.values()];
}

export function MistakeList() {
  const p = useProgress();
  const groups = useMemo(() => groupMistakes(mistakeIds(p)), [p]);
  const total = groups.reduce((n, g) => n + g.ids.length, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Sổ lỗi sai"
        title="Ôn lại câu đã làm sai"
        desc="Mọi câu trả lời sai (khi luyện tập hoặc thi thử) được tự động lưu ở đây. Làm đúng lại thì câu đó sẽ được gỡ khỏi sổ."
      />
      {total === 0 ? (
        <EmptyState
          icon={CheckCheck}
          title="Sổ lỗi sai đang trống"
          desc="Tuyệt vời! Hãy tiếp tục luyện tập hoặc thi thử – câu nào sai sẽ xuất hiện ở đây."
          action={<LinkButton href={href('/practice')}>Đi luyện tập</LinkButton>}
        />
      ) : (
        <>
          <Card className="mb-5 flex items-center gap-4 p-4">
            <div className="grid size-12 place-items-center rounded-xl bg-danger-soft text-danger">
              <NotebookPen className="size-6" />
            </div>
            <div className="flex-1">
              <div className="text-2xl font-extrabold tabular-nums">{total} câu</div>
              <div className="text-sm text-muted-foreground">trong {groups.length} bộ đề</div>
            </div>
          </Card>
          <div className="space-y-3">
            {groups.map(({ set, ids }) => (
              <Card key={set.id} className="p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone="primary">{SOURCE_INFO[set.source].short}</Badge>
                  <span className="text-sm font-semibold text-muted-foreground">{set.label}</span>
                  <span className="min-w-0 flex-1 truncate font-bold">{set.title}</span>
                  <LinkButton href={href(`/mistakes/${set.id}`)} size="sm">
                    <RotateCcw /> Làm lại {ids.length} câu
                  </LinkButton>
                </div>
                <ul className="space-y-1.5">
                  {ids.map((id) => {
                    const q = findQuestion(id)!.question;
                    const st = p.questionStats[id];
                    return (
                      <li key={id} className="group flex items-start gap-2 rounded-md px-2 py-1.5 text-[13.5px] hover:bg-muted/50">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-danger" />
                        <span className="min-w-0 flex-1 leading-snug">{q.prompt}</span>
                        <span className="shrink-0 text-[11.5px] text-muted-foreground">sai {st.wrong} lần</span>
                        <button
                          type="button"
                          onClick={() => dismissMistake(id)}
                          className="shrink-0 text-[11.5px] font-semibold text-muted-foreground opacity-0 hover:text-foreground group-hover:opacity-100 focus:opacity-100"
                        >
                          Bỏ qua
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function MistakeRetry({ setId }: { setId: string }) {
  // Chốt danh sách câu sai tại thời điểm mở trang để không bị mất câu khi vừa làm đúng
  const [filtered] = useState<QuestionSet | null>(() => {
    const set = findSet(setId);
    if (!set) return null;
    const wrong = new Set(mistakeIds(getProgress()));
    const questions = set.questions.filter((q) => wrong.has(q.id));
    return { ...set, questions: questions.length ? questions : set.questions };
  });
  if (!filtered)
    return <EmptyState icon={Shuffle} title="Không tìm thấy bộ đề" action={<LinkButton href={href('/mistakes')}>Về sổ lỗi sai</LinkButton>} />;
  return <SetRunner set={filtered} backHref={href('/mistakes')} />;
}
