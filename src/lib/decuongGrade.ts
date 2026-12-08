// Chấm độ khớp câu tự gõ trong mục Đề cương so với đáp án của đề.
// Máy chỉ so từ ngữ (không hiểu nghĩa) nên người học vẫn được tự chấm lại.

import type { DcItem, Essay } from '../data/decuong';
import { NUM_WORDS, gradeTranslation, normalize, stripDiacritics } from './grading';

export type Verdict = 'dung' | 'gan' | 'sai';

export interface DcGrade {
  percent: number; // 0..100
  verdict: Verdict;
  missing: string[]; // từ / ý có trong đáp án mà câu trả lời chưa có
}

const toResult = (percent: number, full: number, half: number, missing: string[]): DcGrade => ({
  percent,
  verdict: percent >= full ? 'dung' : percent >= half ? 'gan' : 'sai',
  missing,
});

// ---------- So từ tiếng Anh ----------

const STOP = new Set('a an the of to in on at by for from with and or is are was were be been it its this that these those as into which because'.split(' '));
const NEGATIONS = new Set(['not', 'no', 'never', 'cannot', 'isnt', 'arent', 'doesnt', 'dont']);
const ANTONYMS = [
  ['larger', 'smaller'], ['increase', 'decrease'], ['more', 'less'], ['early', 'late'], ['upper', 'lower'],
  ['left', 'right'], ['north', 'south'], ['east', 'west'], ['tangent', 'secant'], ['passive', 'active'],
];

const words = (s: string) =>
  stripDiacritics(normalize(s.replace(/[’']/g, '').replace(/(\d)[. ](?=\d{3}\b)/g, '$1')))
    .split(' ')
    .filter(Boolean);
const contentWords = (s: string) => words(s).filter((w) => !STOP.has(w));

const num = (w: string) => NUM_WORDS[w] ?? w.replace(/^(\d+)s$/, '$1');
const numbers = (list: string[]) => list.map(num).filter((w) => /^\d+$/.test(w));
const stem = (w: string) => (w.length > 4 ? w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '') : w);

/** Số phép sửa (thêm, bớt, thay, đảo 2 chữ) để biến a thành b. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** Cùng một từ: khác số ít/nhiều, đuôi từ, hoặc gõ sai 1 chữ (từ dài: 2 chữ). Con số phải giống hệt. */
function same(x: string, y: string): boolean {
  const a = num(x);
  const b = num(y);
  if (a === b) return true;
  if (/\d/.test(a + b)) return false;
  if (stem(a) === stem(b)) return true;
  let p = 0;
  while (p < a.length && a[p] === b[p]) p++;
  if (p >= 5 && a.length - p <= 3 && b.length - p <= 3) return true;
  const len = Math.min(a.length, b.length);
  const allowed = len >= 9 ? 2 : len >= 5 ? 1 : 0;
  return allowed > 0 && distance(a, b) <= allowed;
}

/** Từ có trong câu không – tính cả trường hợp viết dính ("twodimensional" = "two dimensional"). */
const has = (word: string, list: string[]) =>
  list.some((w, i) => same(word, w) || (i > 0 && list[i - 1] + w === word));

// ---------- Đọc hiểu (đọc dài, đọc ngắn) ----------

function gradeReading(user: string, answer: string, prompt: string): DcGrade {
  const typed = words(user);
  const typedContent = typed.filter((w) => !STOP.has(w));
  const seen = new Set<string>();
  const ref = answer
    .replace(/(\d),(\d)/g, '$1$2')
    .split(/[\s,;:.!?()"“”/={}-]+/)
    .map((text) => ({ text, key: words(text).join('') }))
    .filter(({ key }) => key && !STOP.has(key) && !seen.has(key) && seen.add(key));

  const found = ref.map(
    ({ key }, i) =>
      has(key, typed) ||
      (i > 0 && typed.includes(ref[i - 1].key + key)) ||
      (i < ref.length - 1 && typed.includes(key + ref[i + 1].key)),
  );
  const asked = words(prompt);
  const refKeys = ref.map((r) => r.key);
  const refNumbers = numbers(refKeys);
  const strayNumber = numbers(typed).some((n) => !refNumbers.includes(n) && !numbers(asked).includes(n));

  let percent: number;
  let missing: string[];
  if (refNumbers.length && ref.length <= 3) {
    // Đáp án là con số (“Two”, “250,000 stations”): đúng số là đúng
    const ok = !strayNumber && refNumbers.every((n) => numbers(typed).includes(n));
    percent = ok ? 100 : 0;
    missing = ok ? [] : ref.map((r) => r.text);
  } else {
    // Đáp án dài: không bắt buộc chép lại những chữ đã có trong câu hỏi
    let required = ref.map((r, i) => ({ ...r, ok: found[i] }));
    if (ref.length >= 4) {
      const core = required.filter((r) => r.ok || !has(r.key, asked));
      if (core.length) required = core;
    }
    percent = Math.round((required.filter((r) => r.ok).length / required.length) * 100);
    missing = required.filter((r) => !r.ok).map((r) => r.text);
    if (strayNumber && refNumbers.length) percent = Math.min(percent, 60);
  }

  const opposite = ANTONYMS.some(([a, b]) =>
    [[a, b], [b, a]].some(([mine, other]) => has(mine, refKeys) && !has(other, refKeys) && has(other, typed)),
  );
  if (opposite) percent = Math.min(percent, 25);
  if (typed.some((w) => NEGATIONS.has(w)) !== refKeys.some((w) => NEGATIONS.has(w))) percent = Math.min(percent, 35);
  // Chép cả đoạn dài thì không tính là đã trả lời đúng
  if (typedContent.length > ref.length * 2 + 6) percent = Math.min(percent, 60);

  return toResult(percent, 75, 40, missing);
}

// ---------- Từ vựng (gõ nghĩa tiếng Việt) ----------

const TONES = /[̣̀́̃̉]/g;
/** Gộp các cách viết "tọa/toạ", "lý/lí". */
function viKey(syllable: string): string {
  const d = syllable.normalize('NFD');
  const tone = d.match(TONES)?.[0] ?? '';
  const base = d.replace(TONES, '').replace(/(?<=[bcdđfghklmnpqrstvx]|qu)y$/, 'i');
  return (base + tone).normalize('NFC');
}

function gradeWord(user: string, answer: string, term: string): DcGrade {
  const typedText = normalize(user);
  const plain = typedText === stripDiacritics(typedText); // gõ không dấu thì so không dấu
  const key = (s: string) => (plain ? stripDiacritics(s) : viKey(s));
  const split = (s: string) => normalize(s).split(' ').filter(Boolean);
  const typed = split(user).map(key);

  const core = answer.replace(/\(.*?\)/g, ' ');
  const multi = term.includes('/') && core.includes('/'); // "vĩ độ / kinh độ": cần đủ các vế
  const options = (multi ? [core] : core.split('/')).map((option) => {
    const bag = [...typed];
    const syllables = split(option);
    const missing = syllables.filter((s) => {
      const i = bag.indexOf(key(s));
      if (i >= 0) bag.splice(i, 1);
      return i < 0;
    });
    return { syllables, missing, score: (syllables.length - missing.length) / syllables.length };
  });
  const best = options.reduce((a, b) => (b.score > a.score ? b : a));
  let percent = Math.round(best.score * 100);
  if (typed.length > split(answer).length * 2 + 4) percent = Math.min(percent, 60);
  return toResult(percent, 75, multi ? 50 : 60, best.missing);
}

// ---------- Tự luận (đếm ý chính) ----------

const unlabel = (s: string) => s.replace(/\*\*/g, '').replace(/^[^:]{0,60}:/, '');

function essayPoints(essay: Essay): string[] {
  let points: string[];
  if (essay.table) points = essay.table.flatMap((row) => [...row.pros, ...row.cons]);
  else {
    points = essay.bullets
      .flatMap((b) => [...b.matchAll(/\*\*(.+?)\*\*/g)].map((m) => unlabel(m[1])))
      // "20,200 km" là một con số, không tách ở dấu phẩy
      .flatMap((t) => t.replace(/\(.*?\)/g, ' ').replace(/(\d),(\d{3})/g, '$1$2').split(/[,;]| and /));
    if (points.filter((p) => p.trim().length > 1).length < 4) points = essay.bullets.map(unlabel);
  }
  points = [...points, ...essay.keywords.split(',')].map((p) => p.trim().replace(/[.:]+$/, ''));
  return [...new Set(points.filter((p) => p.length > 1 && contentWords(p).length))];
}

function gradeEssay(user: string, essay: Essay): DcGrade {
  const typed = words(user);
  const points = essayPoints(essay);
  const missing = points.filter((point) => {
    const need = contentWords(point);
    const hit = need.filter((w) => has(w, typed)).length / need.length;
    return hit < (need.length <= 2 ? 1 : 0.5);
  });
  return toResult(Math.round(((points.length - missing.length) / points.length) * 100), 70, 40, missing);
}

export function gradeDc(item: DcItem, user: string): DcGrade {
  if (!user.trim()) return { percent: 0, verdict: 'sai', missing: [] };
  if (item.essay) return gradeEssay(user, item.essay);
  if (item.part === 'tu-vung') return gradeWord(user, item.answer, item.prompt);
  if (item.part === 'dich') {
    const { score, grade } = gradeTranslation(user, item.answer);
    return { percent: Math.round(score * 100), verdict: grade === 1 ? 'dung' : grade === 0.5 ? 'gan' : 'sai', missing: [] };
  }
  return gradeReading(user, item.answer, item.prompt);
}
