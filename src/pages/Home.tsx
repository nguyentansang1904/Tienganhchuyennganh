import { ArrowRight, Check } from 'lucide-react';
import { STATS, UNITS } from '../data';
import { href } from '../lib/router';
import { useProgress } from '../lib/store';
import { nextStep, topicProgress } from '../lib/topics';
import { LinkButton, ProgressBar } from '../components/kit';
import Contours from '../components/Contours';
import RowLink from '../components/RowLink';

export default function Home() {
  const p = useProgress();
  const topics = UNITS.map((unit) => ({ unit, ...topicProgress(unit.id, p) }));
  const passed = topics.filter((t) => t.passed).length;
  const next = nextStep(p);

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <header className="relative border-b pb-8">
        <Contours className="pointer-events-none absolute -top-4 right-0 hidden h-44 opacity-45 sm:block" />
        <div className="relative">
          <p className="text-[13px] text-muted-foreground">Tiếng Anh chuyên ngành Trắc địa – Bản đồ</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">{next ? `Chủ đề ${next.unitId}` : 'Bạn đã đạt cả 10 chủ đề'}</h1>
          <p className="mt-1 max-w-md text-[15px] text-muted-foreground">{next?.label ?? 'Giữ phong độ bằng các đề thi thử.'}</p>
          <LinkButton size="lg" className="mt-5 w-full sm:w-auto" href={href(next?.path ?? '/exam')}>
            {next ? 'Học tiếp' : 'Thi thử'} <ArrowRight />
          </LinkButton>
        </div>
      </header>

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
        <h2 className="mb-2 text-lg font-bold">Phòng thi</h2>
        <div className="divide-y border-y">
          <RowLink to="/exam/standard" title="Trắc nghiệm đọc hiểu" desc="2 bài đọc, mỗi bài 5 câu. 30 phút." />
          <RowLink to="/exam/v2" title="Tự luận và dịch" desc="Đọc ngắn, đọc dài và dịch sang tiếng Việt. 60 phút." />
        </div>
      </section>
    </div>
  );
}
