import { ArrowRight, Check, ChevronRight, GraduationCap } from 'lucide-react';
import { STATS, UNITS } from '../data';
import { href } from '../lib/router';
import { mistakeIds, useProgress, type ProgressState } from '../lib/store';
import { nextStep, PASS_SCORE, topicProgress } from '../lib/topics';
import { LinkButton, ProgressBar } from '../components/kit';
import Contours from '../components/Contours';
import RowLink from '../components/RowLink';

const isNew = (p: ProgressState) =>
  !Object.keys(p.questionStats).length && !Object.keys(p.readPassages).length && !Object.keys(p.srs).length && !p.attempts.length;

const HOW_TO = [
  { title: 'Học từng chủ đề', desc: 'Mỗi chủ đề đi theo thứ tự: từ vựng, bài đọc, trắc nghiệm, tự luận và dịch.' },
  { title: 'Học thuộc đáp án', desc: 'Che đáp án, tự trả lời trong đầu rồi mới xem. Cách này giúp nhớ lâu hơn đọc lướt.' },
  { title: 'Kiểm tra và thi thử', desc: `Đạt từ ${PASS_SCORE} điểm là xong chủ đề. Câu làm sai tự vào Sổ lỗi sai để ôn lại.` },
];

export default function Home() {
  const p = useProgress();
  const topics = UNITS.map((unit) => ({ unit, ...topicProgress(unit.id, p) }));
  const passed = topics.filter((t) => t.passed).length;
  const next = nextStep(p);
  const fresh = isNew(p);
  const mistakes = mistakeIds(p).length;

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <a href={href('/de-cuong')} className="flex items-center gap-3 rounded-lg bg-primary px-4 py-3.5 text-primary-foreground hover:bg-primary-strong">
        <GraduationCap className="size-7 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block font-bold">Đề cương thi Tiếng Anh chuyên ngành</span>
          <span className="block text-[13px] opacity-90">Nguyên bộ đề kèm đáp án. Sắp thi thì học ở đây trước.</span>
        </span>
        <ChevronRight className="size-5 shrink-0" aria-hidden />
      </a>
      <header className="relative border-b pb-8">
        <Contours className="pointer-events-none absolute -top-4 right-0 hidden h-44 opacity-45 sm:block" />
        <div className="relative">
          <p className="text-[13px] text-muted-foreground">Tiếng Anh chuyên ngành Trắc địa – Bản đồ</p>
          {fresh ? (
            <>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-balance">Ôn thi theo 10 chủ đề</h1>
              <p className="mt-2 max-w-md text-[15px] text-muted-foreground">
                {STATS.questions} câu hỏi kèm đáp án, {STATS.vocab} thuật ngữ và đề thi thử có tính giờ. Tiến độ tự lưu trên máy của bạn.
              </p>
            </>
          ) : (
            <>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">{next ? `Chủ đề ${next.unitId}` : 'Bạn đã đạt cả 10 chủ đề'}</h1>
              <p className="mt-1 max-w-md text-[15px] text-muted-foreground">{next ? `Việc tiếp theo: ${next.label}` : 'Giữ phong độ bằng các đề thi thử.'}</p>
            </>
          )}
          <LinkButton size="lg" className="mt-5 w-full sm:w-auto" href={href(next?.path ?? '/exam')}>
            {fresh ? 'Bắt đầu chủ đề 1' : next ? 'Học tiếp' : 'Thi thử'} <ArrowRight />
          </LinkButton>
        </div>
      </header>

      {fresh && (
        <section>
          <h2 className="mb-4 text-lg font-bold">Cách ôn</h2>
          <ol className="grid gap-5 sm:grid-cols-3">
            {HOW_TO.map((s, i) => (
              <li key={s.title} className="border-t-2 border-foreground/80 pt-3">
                <div className="text-[13px] font-bold text-muted-foreground tabular-nums">Bước {i + 1}</div>
                <div className="font-bold">{s.title}</div>
                <p className="mt-1 text-[13.5px] text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-lg font-bold">{STATS.units} chủ đề</h2>
          <span className="text-[13px] text-muted-foreground tabular-nums">
            Đã đạt {passed}/{STATS.units}
          </span>
        </div>
        <ol className="divide-y border-y">
          {topics.map(({ unit, percent, best, passed: ok }) => (
            <li key={unit.id}>
              <RowLink
                to={`/lessons/${unit.id}`}
                title={unit.title}
                desc={unit.titleVi}
                lead={
                  <span className={`w-7 shrink-0 self-start pt-px text-[15px] font-bold tabular-nums ${ok ? 'text-success' : 'text-muted-foreground'}`}>
                    {ok ? <Check className="size-5" aria-label="Đã đạt" /> : unit.id}
                  </span>
                }
                trail={
                  (percent > 0 || best !== undefined) && (
                    <div className="w-16 shrink-0 text-right">
                      <div className="mb-1 text-xs font-semibold text-muted-foreground tabular-nums">{best !== undefined ? `${best.toFixed(1)} đ` : `${percent}%`}</div>
                      <ProgressBar value={percent / 100} tone={ok ? 'success' : 'primary'} />
                    </div>
                  )
                }
              />
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-bold">Công cụ ôn thi</h2>
        <p className="mb-2 text-[13px] text-muted-foreground">Dùng bất cứ lúc nào, không cần theo thứ tự.</p>
        <div className="divide-y border-y">
          <RowLink to="/exam/standard" title="Thi thử trắc nghiệm" desc="Giống đề thi thật: 2 bài đọc, 10 câu A, B, C, D trong 30 phút." />
          <RowLink to="/exam/v2" title="Thi thử tự luận và dịch" desc="Đọc ngắn, đọc dài và 5 câu dịch sang tiếng Việt trong 60 phút." />
          <RowLink to="/review" title="Học thuộc đáp án" desc="Xem nhanh toàn bộ câu hỏi và đáp án của từng chủ đề, in được ra giấy." />
          <RowLink
            to="/mistakes"
            title="Sổ lỗi sai"
            desc={mistakes ? `${mistakes} câu đang chờ bạn làm lại cho đúng.` : 'Câu nào làm sai sẽ tự được lưu vào đây để ôn lại.'}
          />
          <RowLink to="/vocab" title="Từ vựng" desc={`${STATS.vocab} thuật ngữ, lật thẻ để xem nghĩa và nghe phát âm.`} />
          <RowLink to="/oral" title="Vấn đáp" desc={`${STATS.oral} câu hỏi kèm dàn ý và bài trả lời mẫu.`} />
        </div>
      </section>
    </div>
  );
}
