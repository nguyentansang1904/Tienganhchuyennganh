// Sinh số ngẫu nhiên có "hạt giống" (seed) để một đề đã bốc luôn giữ nguyên thứ tự.

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffle<T>(arr: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = <T,>(arr: readonly T[], n: number, rng: Rng = Math.random) => shuffle(arr, rng).slice(0, n);

/** Thứ tự hiển thị đáp án (đã xáo) cho một câu hỏi, cố định theo seed. */
export const optionOrder = (questionId: string, count: number, seed = 0) =>
  shuffle(
    Array.from({ length: count }, (_, i) => i),
    mulberry32(hashString(questionId) ^ seed),
  );
