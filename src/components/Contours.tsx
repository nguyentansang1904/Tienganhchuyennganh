// Hình đường đồng mức – nét riêng của ngành Trắc địa – Bản đồ. Đường thứ 5 vẽ đậm như trên bản đồ thật.
const ring = (i: number) => {
  const points = Array.from({ length: 90 }, (_, k) => {
    const a = (k / 90) * Math.PI * 2;
    const r = (i + 0.6) * 15 * (1 + 0.15 * Math.sin(3 * a + i * 0.3) + 0.07 * Math.sin(5 * a - i * 0.25));
    return `${(190 + r * 1.2 * Math.cos(a)).toFixed(1)} ${(90 + r * 0.75 * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
};

const RINGS = Array.from({ length: 10 }, (_, i) => ring(i));

export default function Contours({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 180" className={className} fill="none" stroke="var(--accent)" aria-hidden>
      {RINGS.map((d, i) => (
        <path key={i} d={d} strokeWidth={i % 5 === 4 ? 1.1 : 0.5} />
      ))}
      {/* Ký hiệu điểm khống chế trắc địa */}
      <path d="M190 84l6 10h-12z" strokeWidth="1.1" />
    </svg>
  );
}
