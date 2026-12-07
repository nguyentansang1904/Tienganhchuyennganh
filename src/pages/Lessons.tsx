import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Eye, EyeOff, Highlighter, Languages, Layers, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { findPassage, PASSAGES } from '../data';
import { href } from '../lib/router';
import { markRead, useProgress } from '../lib/store';
import { Badge, Card, EmptyState, LinkButton } from '../components/kit';
import PassageText from '../components/PassageText';
import SpeakButton from '../components/SpeakButton';

// ---------- Trình đọc bài ----------
export default function LessonReader({ passageId }: { passageId: string }) {
  const passage = findPassage(passageId);
  const p = useProgress();
  const [highlight, setHighlight] = useState(true);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    if (!passage) return;
    const t = setTimeout(() => markRead(passage.id), 20_000); // đọc ≥ 20 giây thì tính là đã đọc
    return () => clearTimeout(t);
  }, [passage]);

  if (!passage) return <EmptyState icon={BookOpen} title="Không tìm thấy bài đọc" action={<LinkButton href={href('/')}>Về lộ trình</LinkButton>} />;

  const idx = PASSAGES.indexOf(passage);
  const prev = PASSAGES[idx - 1];
  const next = PASSAGES[idx + 1];
  const words = passage.paragraphs.join(' ').split(/\s+/).length;

  return (
    <div>
      <a href={href(`/lessons/${passage.unitId}`)} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Chủ đề {passage.unitId}
      </a>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div>
          <div className="mb-5">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge tone="primary">Chủ đề {passage.unitId}</Badge>
              <Badge>{words} từ</Badge>
              <Badge>~{Math.max(1, Math.round(words / 150))} phút đọc</Badge>
              {p.readPassages[passage.id] && (
                <Badge tone="success">
                  <CheckCircle2 /> Đã đọc
                </Badge>
              )}
            </div>
            <h1 className="font-serif text-[28px] leading-tight font-semibold tracking-tight sm:text-[34px]">{passage.title}</h1>
          </div>

          <div className="sticky top-14 z-20 -mx-1 mb-5 flex flex-wrap gap-2 bg-background px-1 py-2">
            <button
              type="button"
              onClick={() => setHighlight((h) => !h)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px] font-semibold',
                highlight ? 'border-primary/30 bg-primary-soft text-primary' : 'bg-card text-muted-foreground',
              )}
            >
              <Highlighter className="size-3.5" /> Gạch chân từ vựng
            </button>
            <button
              type="button"
              onClick={() => setShowSummary((s) => !s)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px] font-semibold',
                showSummary ? 'border-accent/40 bg-accent-soft text-accent-foreground' : 'bg-card text-muted-foreground',
              )}
            >
              {showSummary ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />} Tóm tắt tiếng Việt
            </button>
            <SpeakButton text={passage.paragraphs.join(' ')} label="Nghe cả bài" rate={0.9} />
          </div>

          {showSummary && (
            <Card className="mb-5 border-accent/30 bg-accent-soft/40 p-4 animate-in fade-in slide-in-from-top-1">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold tracking-wide text-accent-foreground uppercase">
                <Languages className="size-3.5" /> Tóm tắt
              </div>
              <p className="text-[14.5px] leading-relaxed">{passage.summaryVi}</p>
            </Card>
          )}

          <Card className="p-5 sm:p-8">
            <PassageText paragraphs={passage.paragraphs} vocab={passage.vocab} highlight={highlight} />
          </Card>

          <Card className="mt-5 flex flex-col items-center gap-3 border-primary/25 bg-primary-soft/50 p-5 text-center sm:flex-row sm:text-left">
            <Target className="size-8 text-primary" />
            <div className="flex-1">
              <div className="font-bold">Kiểm tra mức độ hiểu bài</div>
              <div className="text-sm text-muted-foreground">5 câu trắc nghiệm theo đúng dạng đề thi, có giải thích chi tiết.</div>
            </div>
            <LinkButton href={href(`/lessons/${passage.unitId}/lecture-${passage.id}`)} onClick={() => markRead(passage.id)}>
              Làm bài ngay <ArrowRight />
            </LinkButton>
          </Card>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <a href={href(`/read/${prev.id}`)} className="rounded-lg border bg-card p-3.5 hover:border-primary/40">
                <div className="text-xs text-muted-foreground">← Bài trước</div>
                <div className="truncate text-sm font-semibold">{prev.title}</div>
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a href={href(`/read/${next.id}`)} className="rounded-lg border bg-card p-3.5 text-right hover:border-primary/40">
                <div className="text-xs text-muted-foreground">Bài tiếp →</div>
                <div className="truncate text-sm font-semibold">{next.title}</div>
              </a>
            )}
          </div>
        </div>

        {/* Từ vựng */}
        <Card className="overflow-hidden lg:sticky lg:top-20">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Layers className="size-4 text-primary" /> Từ vựng ({passage.vocab.length})
            </div>
            <a href={href(`/vocab/unit/${passage.unitId}`)} className="text-xs font-semibold text-primary hover:underline">
              Học thẻ
            </a>
          </div>
          <div className="max-h-[60vh] divide-y overflow-y-auto scrollbar-thin lg:max-h-[calc(100dvh-8rem)]">
            {passage.vocab.map((v) => (
              <div key={v.term} className="flex items-start gap-2 px-4 py-2.5">
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold">{v.term}</div>
                  <div className="text-[12.5px] text-muted-foreground">{v.meaning}</div>
                </div>
                <SpeakButton text={v.term.replace(/\(.*?\)/g, '')} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
