import { useState, type ReactNode } from 'react';
import { ArrowLeft, BookOpen, Check, Layers, Play } from 'lucide-react';
import { findUnit, ORAL_QUESTIONS, SOURCE_INFO } from '../data';
import { buildTopicExam, loadActiveExam, saveActiveExam } from '../lib/exam';
import { href, navigate } from '../lib/router';
import { useProgress } from '../lib/store';
import { correctIn, PASS_SCORE, STEP_DONE, topicProgress, topicSets, type Ratio } from '../lib/topics';
import type { QuestionSet } from '../types';
import { Button, EmptyState, LinkButton, PageHeader } from '../components/kit';
import RowLink from '../components/RowLink';
import SetRunner from '../components/SetRunner';

function Step({ n, title, desc, progress, done, children }: { n: number; title: string; desc: string; progress?: Ratio; done?: boolean; children: ReactNode }) {
  const complete = done ?? (progress ? progress.ratio >= STEP_DONE : false);
  return (
    <li className="relative flex gap-4 pb-9 [&:last-child>.line]:hidden">
      <span aria-hidden className="line absolute top-8 bottom-1 left-[13.5px] w-px bg-foreground/20" />
      <span
        className={`relative grid size-7 shrink-0 place-items-center rounded-full border-2 text-[13px] font-bold tabular-nums ${
          complete ? 'border-success bg-success text-white' : 'border-foreground/25 bg-background text-muted-foreground'
        }`}
      >
        {complete ? <Check className="size-4" aria-label="Đã xong" /> : n}
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 className="font-bold">{title}</h2>
          {progress && (
            <span className="text-xs text-muted-foreground tabular-nums">
              {progress.done}/{progress.total}
            </span>
          )}
        </div>
        <p className="text-[13px] text-muted-foreground">{desc}</p>
        <div className="mt-3">{children}</div>
      </div>
    </li>
  );
}

function Rows({ items }: { items: { to: string; tag: string; label: string; done: boolean }[] }) {
  return (
    <div className="divide-y border-t">
      {items.map((i) => (
        <RowLink key={i.to} to={i.to} title={i.label} desc={i.tag} trail={i.done && <Check className="size-4 shrink-0 text-success" aria-label="Đã xong" />} />
      ))}
    </div>
  );
}

function TopicTest({ unitId }: { unitId: number }) {
  const [active] = useState(loadActiveExam);
  const start = () => {
    saveActiveExam(buildTopicExam(unitId));
    navigate('/exam/run');
  };
  if (!active)
    return (
      <Button onClick={start}>
        <Play /> Bắt đầu kiểm tra
      </Button>
    );
  return (
    <div className="rounded-lg bg-warning-soft p-3">
      <p className="text-[13px]">
        Bạn còn một bài đang làm dở: <b>{active.title}</b>.
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <LinkButton size="sm" href={href('/exam/run')}>
          Làm tiếp bài đó
        </LinkButton>
        <Button size="sm" variant="secondary" onClick={start}>
          Bỏ bài đó, kiểm tra chủ đề này
        </Button>
      </div>
    </div>
  );
}

export default function Topic({ unitId }: { unitId: number }) {
  const unit = findUnit(unitId);
  const p = useProgress();
  if (!unit) return <EmptyState icon={BookOpen} title="Không tìm thấy chủ đề" action={<LinkButton href={href('/')}>Về lộ trình</LinkButton>} />;

  const t = topicProgress(unitId, p);
  const sets = topicSets(unitId);
  const oral = ORAL_QUESTIONS.filter((o) => o.unitId === unitId);
  const rows = (list: QuestionSet[]) =>
    list.map((s) => ({
      to: `/lessons/${unitId}/${s.id}`,
      tag: SOURCE_INFO[s.source].short,
      label: s.source === 'translate' ? `${s.label} · ${s.questions.length} câu` : s.title,
      done: correctIn([s], p).ratio >= STEP_DONE,
    }));
  const written = [...sets.essay, ...sets.translate];

  return (
    <div className="mx-auto max-w-3xl">
      <a href={href('/')} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Lộ trình
      </a>
      <PageHeader eyebrow={`Chủ đề ${unit.id} · hoàn thành ${t.percent}%`} title={unit.title} desc={unit.titleVi} />

      <ol className="border-t pt-7">
        <Step n={1} title="Học từ vựng" desc="Thuộc thuật ngữ trước thì đọc bài sẽ dễ hơn rất nhiều." progress={t.vocab}>
          <LinkButton size="sm" href={href(`/vocab/unit/${unitId}`)}>
            <Layers /> Học thẻ từ vựng
          </LinkButton>
        </Step>

        <Step n={2} title="Đọc bài" desc="Có tóm tắt tiếng Việt, gạch chân từ vựng và đọc thành tiếng." progress={t.read} done={t.read.ratio === 1}>
          <Rows items={unit.passages.map((x) => ({ to: `/read/${x.id}`, tag: 'Bài đọc', label: x.title, done: !!p.readPassages[x.id] }))} />
        </Step>

        <Step n={3} title="Luyện trắc nghiệm" desc="Chọn đáp án, biết đúng sai ngay, có giải thích." progress={t.mcq}>
          <Rows items={rows(sets.mcq)} />
        </Step>

        {written.length > 0 && (
          <Step n={4} title="Luyện tự luận và dịch" desc="Tự viết câu trả lời rồi đối chiếu với đáp án tham khảo." progress={t.written}>
            <Rows items={rows(written)} />
          </Step>
        )}

        <Step n={written.length ? 5 : 4} title="Học thuộc đáp án" desc="Xem nhanh toàn bộ câu hỏi của chủ đề trước khi kiểm tra.">
          <LinkButton size="sm" variant="secondary" href={href(`/review/${unitId}`)}>
            <BookOpen /> Mở bản học thuộc
          </LinkButton>
        </Step>

        <Step
          n={written.length ? 6 : 5}
          title="Kiểm tra chủ đề"
          desc={`Đề bốc ngẫu nhiên trong chủ đề, có hẹn giờ. Từ ${PASS_SCORE} điểm là đạt.${t.best !== undefined ? ` Điểm cao nhất: ${t.best.toFixed(1)}.` : ''}`}
          done={t.passed}
        >
          <TopicTest unitId={unitId} />
        </Step>
      </ol>

      {oral.length > 0 && (
        <details className="border-y">
          <summary className="cursor-pointer py-3 text-sm font-bold">Luyện thêm: {oral.length} câu vấn đáp của chủ đề</summary>
          <div className="divide-y border-t">
            {oral.map((o) => (
              <RowLink key={o.id} to={`/oral/${o.id}`} title={<span className="font-normal">{o.question}</span>} desc={`Câu ${o.no}`} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

/** Luyện một bộ đề ngay trong luồng của chủ đề (nút quay lại / bộ tiếp theo đều ở trong chủ đề). */
export function TopicSet({ unitId, setId }: { unitId: number; setId: string }) {
  const list = topicSets(unitId).all;
  const i = list.findIndex((s) => s.id === setId);
  if (i < 0) return <EmptyState icon={BookOpen} title="Không tìm thấy bộ đề" action={<LinkButton href={href(`/lessons/${unitId}`)}>Về chủ đề</LinkButton>} />;
  const next = list[i + 1];
  return <SetRunner key={setId} set={list[i]} backHref={href(`/lessons/${unitId}`)} nextHref={next ? href(`/lessons/${unitId}/${next.id}`) : undefined} />;
}
