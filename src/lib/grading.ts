// Chấm gợi ý tự động cho câu trả lời tự luận (trả lời ngắn, dịch, vấn đáp).
// Đây chỉ là GỢI Ý dựa trên mức độ trùng khớp từ ngữ – người học luôn có thể tự chấm lại.

import type { Grade } from '../types';

const EN_STOP = new Set(
  'a an the of to in on at by for from with and or but is are was were be been being it its this that these those as into than then so such which who whom whose what when where why how do does did can could may might will would shall should has have had not no there their they them he she his her we our you your i me my also about very'.split(
    ' ',
  ),
);
const VI_STOP = new Set('và của là các những được một trong cho với để thì mà này đó có ở như về từ theo khi đã sẽ đang nó bởi'.split(' '));

export const NUM_WORDS: Record<string, string> = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  twenty: '20', hundred: '100', thousand: '1000',
};

export function normalize(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/(\d),(\d)/g, '$1$2')
    .replace(/[’'`"“”().,;:!?…\-–—/\\[\]{}<>*_=+|~^%°]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const stripDiacritics = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');

/** Đưa từ tiếng Anh về dạng gốc đơn giản (bỏ -s, -es, -ed, -ing). */
function stem(w: string): string {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 3 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('es')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

// Cắt về 5 ký tự đầu để "collection / collecting", "analysis / analysing" được coi là cùng từ
const enTokens = (s: string) =>
  normalize(s)
    .split(' ')
    .filter(Boolean)
    .map((w) => NUM_WORDS[w] ?? w)
    .filter((w) => !EN_STOP.has(w))
    .map((w) => stem(w).slice(0, 5));

const viTokens = (s: string) =>
  stripDiacritics(normalize(s))
    .split(' ')
    .filter((w) => w && !VI_STOP.has(w));

const bigrams = (t: string[]) => t.slice(1).map((w, i) => `${t[i]} ${w}`);

function overlap(a: string[], b: string[]) {
  const bag = new Map<string, number>();
  for (const x of b) bag.set(x, (bag.get(x) ?? 0) + 1);
  let n = 0;
  for (const x of a) {
    const c = bag.get(x) ?? 0;
    if (c > 0) {
      n++;
      bag.set(x, c - 1);
    }
  }
  return n;
}

export interface AutoGrade {
  score: number; // 0..1
  grade: Grade;
}

const toGrade = (score: number, full: number, half: number): Grade => (score >= full ? 1 : score >= half ? 0.5 : 0);

/** Chấm câu trả lời ngắn tiếng Anh: tỉ lệ từ khoá của đáp án có trong câu trả lời. */
export function gradeShort(user: string, reference: string): AutoGrade {
  const ref = [...new Set(enTokens(reference))];
  const ans = new Set(enTokens(user));
  if (!user.trim() || ref.length === 0) return { score: 0, grade: 0 };
  const hit = ref.filter((w) => ans.has(w)).length;
  const score = hit / ref.length;
  // Đáp án rất ngắn (1–2 từ) thì phải đúng hết
  if (ref.length <= 2) return { score, grade: score === 1 ? 1 : 0 };
  return { score, grade: toGrade(score, 0.7, 0.4) };
}

/** Chấm bản dịch tiếng Việt: kết hợp độ phủ âm tiết và cụm 2 âm tiết. */
export function gradeTranslation(user: string, reference: string): AutoGrade {
  const r = viTokens(reference);
  const u = viTokens(user);
  if (u.length === 0 || r.length === 0) return { score: 0, grade: 0 };
  const uniRecall = overlap(r, u) / r.length;
  const rb = bigrams(r);
  const ub = bigrams(u);
  const bi = rb.length && ub.length ? (2 * overlap(rb, ub)) / (rb.length + ub.length) : 0;
  const score = 0.55 * uniRecall + 0.45 * bi;
  return { score, grade: toGrade(score, 0.6, 0.35) };
}

/** Kiểm tra các key words đã xuất hiện trong bài nói/viết chưa (dùng cho vấn đáp). */
export function keywordCoverage(text: string, keywords: string[]) {
  const body = ` ${stripDiacritics(normalize(text))} `;
  const bodyStems = new Set(enTokens(text));
  const matched: string[] = [];
  const missing: string[] = [];
  for (const kw of keywords) {
    const variants = kw
      .replace(/\(.*?\)/g, (m) => '/' + m.slice(1, -1))
      .split('/')
      .map((v) => v.trim())
      .filter(Boolean);
    const ok = variants.some((v) => {
      const n = stripDiacritics(normalize(v));
      if (!n) return false;
      if (body.includes(` ${n} `) || body.includes(` ${n}`)) return true;
      const toks = enTokens(v);
      return toks.length > 0 && toks.every((t) => bodyStems.has(t));
    });
    (ok ? matched : missing).push(kw);
  }
  return { matched, missing, ratio: keywords.length ? matched.length / keywords.length : 0 };
}
