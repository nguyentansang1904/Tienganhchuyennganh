import { useMemo, useState } from 'react';
import { Check, ChevronDown, Eye, EyeOff, Info, Library, Search, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ALL_SETS, SOURCE_INFO } from '../data';
import type { QuestionSet, SetSource } from '../types';
import { optionOrder } from '../lib/random';
import { href } from '../lib/router';
import { Badge, Button, Card, EmptyState, LinkButton, PageHeader, Segmented } from '../components/kit';
import PassageText from '../components/PassageText';

const LETTERS = 'ABCD';

function SetDetail({ set, showAnswers }: { set: QuestionSet; showAnswers: boolean }) {
  return (
    <div className="space-y-5 border-t px-5 py-5">
      {set.passage && (
        <div className="rounded-lg bg-muted/40 p-4 sm:p-5">
          <PassageText paragraphs={set.passage} />
        </div>
      )}
      <ol className="space-y-4">
        {set.questions.map((q, i) => (
          <li key={q.id}>
            <div className={cn('mb-1.5 font-semibold leading-relaxed', q.kind === 'translate' && 'font-serif font-normal')}>
              <span className="mr-1.5 text-primary">{i + 1}.</span>
              {q.prompt}
            </div>
            {q.kind === 'mcq' ? (
              <div className="grid gap-1 pl-5 sm:grid-cols-2">
                {optionOrder(q.id, q.options.length).map((orig, j) => {
                  const ok = showAnswers && orig === q.answer;
                  return (
                    <div key={orig} className={cn('flex items-start gap-2 rounded-md px-2 py-1 text-[14px]', ok && 'bg-success-soft font-semibold text-success')}>
                      <span className="w-4 shrink-0 font-bold">{ok ? <Check className="mt-0.5 size-4" /> : LETTERS[j]}</span>
                      <span>{q.options[orig]}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              showAnswers && (
                <div className="ml-5 rounded-md border-l-[3px] border-success bg-success-soft/60 px-3 py-1.5 text-[14px]">
                  <span className="font-semibold text-success">{q.kind === 'translate' ? 'Dịch: ' : 'Ans: '}</span>
                  {q.answer}
                </div>
              )
            )}
            {showAnswers && q.kind === 'mcq' && q.explanation && <div className="mt-1 ml-5 text-[13px] text-muted-foreground">💡 {q.explanation}</div>}
            {showAnswers && q.kind === 'short' && q.note && (
              <div className="mt-1 ml-5 flex gap-1.5 text-[12.5px] text-warning">
                <Info className="mt-0.5 size-3.5 shrink-0" /> {q.note}
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="flex justify-end">
        <LinkButton href={href(`/practice/${set.id}`)} size="sm">
          <Target /> Luyện bộ này
        </LinkButton>
      </div>
    </div>
  );
}

export default function Bank() {
  const [source, setSource] = useState<SetSource | 'all'>('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const [showAnswers, setShowAnswers] = useState(true);

  const sets = useMemo(() => {
    const s = query.trim().toLowerCase();
    return ALL_SETS.filter((x) => source === 'all' || x.source === source).filter((x) => {
      if (!s) return true;
      const hay = [x.title, x.label, ...(x.passage ?? []), ...x.questions.flatMap((q) => [q.prompt, q.kind === 'mcq' ? q.options.join(' ') : q.answer])]
        .join(' ')
        .toLowerCase();
      return hay.includes(s);
    });
  }, [source, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Ngân hàng đề"
        title="Tra cứu toàn bộ đề & đáp án"
        desc="Gồm đề mẫu, câu hỏi soạn từ bài giảng và ngân hàng đề V2 (đọc ngắn, đọc dài, dịch). Tìm nhanh theo từ khoá trong bài đọc, câu hỏi hoặc đáp án."
        actions={
          <Button variant="secondary" onClick={() => setShowAnswers((s) => !s)}>
            {showAnswers ? <EyeOff /> : <Eye />} {showAnswers ? 'Ẩn đáp án' : 'Hiện đáp án'}
          </Button>
        }
      />
      <div className="mb-5 flex flex-col gap-3">
        <div className="flex h-11 items-center gap-2 rounded-lg border bg-card px-3.5 focus-within:border-primary">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm: datum, NDVI, Mercator, Landsat…"
            className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <span className="text-xs text-muted-foreground tabular-nums">{sets.length} bộ</span>
        </div>
        <Segmented
          value={source}
          onChange={setSource}
          options={[
            { value: 'all', label: `Tất cả (${ALL_SETS.length})` },
            ...(Object.keys(SOURCE_INFO) as SetSource[]).map((s) => ({ value: s, label: SOURCE_INFO[s].short })),
          ]}
        />
      </div>

      {sets.length === 0 ? (
        <EmptyState icon={Library} title="Không tìm thấy kết quả" desc="Thử từ khoá khác hoặc chọn nguồn đề khác." />
      ) : (
        <div className="space-y-2.5">
          {sets.map((s) => {
            const isOpen = open === s.id;
            return (
              <Card key={s.id} className="overflow-hidden">
                <button type="button" onClick={() => setOpen(isOpen ? null : s.id)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left hover:bg-muted/40">
                  <Badge tone="primary" className="shrink-0">
                    {SOURCE_INFO[s.source].short}
                  </Badge>
                  <span className="shrink-0 text-sm font-semibold text-muted-foreground">{s.label}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold">{s.title}</span>
                  <span className="hidden text-xs text-muted-foreground sm:block">{s.questions.length} câu</span>
                  <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')} />
                </button>
                {isOpen && <SetDetail set={s} showAnswers={showAnswers} />}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
