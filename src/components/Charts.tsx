import { cn } from '@/lib/utils';
import { todayKey } from '../lib/store';

/** Biểu đồ đường điểm thi (thang 10). */
export function ScoreChart({ scores, height = 140 }: { scores: { score: number; label: string }[]; height?: number }) {
  const W = 600;
  const H = height;
  const pad = { l: 26, r: 12, t: 12, b: 20 };
  if (scores.length === 0) return null;
  const n = scores.length;
  const x = (i: number) => pad.l + (n === 1 ? (W - pad.l - pad.r) / 2 : (i * (W - pad.l - pad.r)) / (n - 1));
  const y = (v: number) => pad.t + (1 - v / 10) * (H - pad.t - pad.b);
  const line = scores.map((s, i) => `${i ? 'L' : 'M'}${x(i)},${y(s.score)}`).join(' ');
  const area = `${line} L${x(n - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Biểu đồ điểm thi thử">
      <defs>
        <linearGradient id="scoreFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 5, 10].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeDasharray={v === 0 ? '' : '3 4'} />
          <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--muted-foreground)">
            {v}
          </text>
        </g>
      ))}
      <path d={area} fill="url(#scoreFill)" />
      <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {scores.map((s, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(s.score)} r="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="2.5">
            <title>{`${s.label}: ${s.score}`}</title>
          </circle>
          {n <= 12 && (
            <text x={x(i)} y={y(s.score) - 9} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--foreground)">
              {s.score}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/** Lưới hoạt động các tuần gần nhất (mỗi ô = 1 ngày). */
export function ActivityGrid({ activity, weeks = 16 }: { activity: Record<string, number>; weeks?: number }) {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - (weeks * 7 - 1));
  const days = Array.from({ length: weeks * 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
  const level = (n: number) => (n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4);
  const cls = ['bg-muted', 'bg-primary/25', 'bg-primary/45', 'bg-primary/70', 'bg-primary'];
  return (
    <div
      className="grid max-w-[460px] gap-[3px]"
      style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`, gridTemplateRows: 'repeat(7, auto)', gridAutoFlow: 'column' }}
      aria-label="Lịch sử hoạt động"
    >
      {days.map((d) => {
        const k = todayKey(d.getTime());
        const n = activity[k] ?? 0;
        return <div key={k} title={`${d.toLocaleDateString('vi-VN')}: ${n} hoạt động`} className={cn('aspect-square rounded-[3px]', cls[level(n)])} />;
      })}
    </div>
  );
}
