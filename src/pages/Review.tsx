// HỌC THUỘC ĐÁP ÁN: toàn bộ câu hỏi của một chủ đề kèm đáp án, có chế độ che để tự nhớ lại.
import { useState } from 'react';
import { Eye, Printer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { findUnit, SOURCE_INFO, UNITS } from '../data';
import { href } from '../lib/router';
import { topicSets } from '../lib/topics';
import type { Question } from '../types';
import { Button, PageHeader, Segmented } from '../components/kit';

const answerOf = (q: Question) => (q.kind === 'mcq' ? q.options[q.answer] : q.answer);
const proofOf = (q: Question) => q.hint?.cue ?? (q.kind === 'mcq' ? q.explanation : undefined);

function Item({ q, n, hidden }: { q: Question; n: number; hidden: boolean }) {
  const [shown, setShown] = useState(false);
  const proof = proofOf(q);
  return (
    <li className="break-inside-avoid py-4">
      <p className="font-semibold leading-relaxed">
        {n}. {q.prompt}
      </p>
      {q.hint && <p className="text-[13px] text-muted-foreground">{q.hint.promptVi}</p>}
      {hidden && !shown ? (
        <button
          type="button"
          onClick={() => setShown(true)}
          className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-muted text-[13px] font-semibold text-muted-foreground hover:text-primary"
        >
          <Eye className="size-4" /> Xem đáp án
        </button>
      ) : (
        <div className="mt-2 border-l-2 border-success pl-3">
          <p className="text-[14.5px] font-semibold">{answerOf(q)}</p>
          {proof && <p className="mt-1 text-[12.5px] text-muted-foreground">Dẫn chứng: {proof}</p>}
        </div>
      )}
    </li>
  );
}

type Filter = 'all' | 'mcq' | 'written';

export default function Review({ unitId }: { unitId: number }) {
  const unit = findUnit(unitId) ?? UNITS[0];
  const [hidden, setHidden] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');
  const groups = topicSets(unit.id);
  const sets = filter === 'mcq' ? groups.mcq : filter === 'written' ? [...groups.essay, ...groups.translate] : groups.all;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Học thuộc đáp án"
        title={`Chủ đề ${unit.id}: ${unit.title}`}
        desc={`${unit.titleVi}. Tự trả lời trong đầu trước, rồi mới xem đáp án.`}
        actions={
          <Button variant="secondary" className="print:hidden" onClick={() => window.print()}>
            <Printer /> In ra giấy
          </Button>
        }
      />

      <div className="mb-5 space-y-3 print:hidden">
        <nav className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin" aria-label="Chọn chủ đề">
          {UNITS.map((u) => (
            <a
              key={u.id}
              href={href(`/review/${u.id}`)}
              title={u.titleVi}
              aria-current={u.id === unit.id ? 'page' : undefined}
              className={cn('grid size-10 shrink-0 place-items-center rounded-md border text-sm font-bold', u.id === unit.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted')}
            >
              {u.id}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-2">
          <Segmented<Filter>
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'Tất cả' },
              { value: 'mcq', label: 'Trắc nghiệm' },
              { value: 'written', label: 'Tự luận và dịch' },
            ]}
          />
          <Segmented
            value={hidden ? 'hide' : 'show'}
            onChange={(v) => setHidden(v === 'hide')}
            options={[
              { value: 'hide', label: 'Che đáp án' },
              { value: 'show', label: 'Hiện đáp án' },
            ]}
          />
        </div>
      </div>

      {sets.length === 0 && <p className="text-sm text-muted-foreground">Chủ đề này không có câu hỏi dạng đã chọn.</p>}

      <div className="space-y-10">
        {sets.map((s) => (
          <section key={s.id}>
            <div className="border-b-2 border-foreground/80 pb-2">
              <h2 className="text-lg font-bold">{s.title}</h2>
              <div className="text-[13px] text-muted-foreground">
                {SOURCE_INFO[s.source].short}{s.source !== 'lecture' && ` · ${s.label}`}
              </div>
              {s.passage && (
                <details className="mt-2 print:hidden">
                  <summary className="cursor-pointer text-[13px] font-semibold text-primary">Xem bài đọc</summary>
                  <div className="mt-2 space-y-3">
                    {s.passage.map((para, i) => (
                      <div key={i}>
                        <p className="font-serif leading-relaxed">{para}</p>
                        {s.passageVi && <p className="mt-1 text-[13.5px] text-muted-foreground">{s.passageVi[i]}</p>}
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
            <ol className="divide-y">
              {s.questions.map((q, i) => (
                // key theo "hidden" để bật lại chế độ che thì mọi đáp án được che lại
                <Item key={`${q.id}-${hidden}`} q={q} n={i + 1} hidden={hidden} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
