// ============================================================
// ĐỀ CƯƠNG ÔN THI TIẾNG ANH CHUYÊN NGÀNH
// content.json được trích nguyên văn từ file PDF đề cương: muốn sửa chữ thì sửa thẳng trong đó.
// ============================================================
import raw from './content.json';
import { sample, type Rng } from '../../lib/random';

/** Một đoạn chữ trong bài đọc; phần tử thứ hai là số câu hỏi được trả lời bởi đoạn này (tô vàng). */
export type Segment = [text: string, mark: string | null];
export type Paragraph = Segment[];

export type DcPart = 'doc-dai' | 'doc-ngan' | 'dich' | 'tu-luan' | 'tu-vung';

export interface Essay {
  no: number;
  question: string;
  keywords: string;
  bullets: string[];
  memo: string;
  table: { label: string; pros: string[]; cons: string[] }[] | null;
}

interface Reading {
  no: string;
  title: string;
  passage: unknown[][];
  questions: { prompt: string; options: string[]; answerIndex: number | null; answer: string; note: string }[];
}

export const DC = raw as unknown as {
  long: Reading[];
  short: Reading[];
  translation: { no: string; rows: { en: string; vi: string; star: string; note: string }[] }[];
  essay: Essay[];
  vocab: [term: string, meaning: string][];
  facts: string[];
  summary: { title: string; items: { no: string; title: string; answers: string[] }[] }[];
};

/** Một câu để luyện. Có `options` là trắc nghiệm, không có là câu tự nhớ rồi xem đáp án. */
export interface DcItem {
  id: string;
  part: DcPart;
  setKey: string;
  no: number; // số thứ tự trong đề
  prompt: string;
  answer: string;
  options?: string[];
  answerIndex?: number;
  note?: string;
  star?: string;
  essay?: Essay;
}

export interface DcSet {
  key: string; // ví dụ "doc-dai-01"
  part: DcPart;
  no: string;
  label: string;
  title: string;
  passage?: Paragraph[];
  items: DcItem[];
}

function make(part: DcPart, no: string, label: string, title: string, items: Omit<DcItem, 'id' | 'part' | 'setKey' | 'no'>[], passage?: Paragraph[]): DcSet {
  const key = `${part}-${no}`;
  return { key, part, no, label, title, passage, items: items.map((x, i) => ({ ...x, id: `${key}-${i + 1}`, part, setKey: key, no: i + 1 })) };
}

const reading = (part: DcPart, list: Reading[]) =>
  list.map((d) =>
    make(
      part,
      d.no,
      `Đề ${d.no}`,
      d.title,
      d.questions.map((q) =>
        q.options.length
          ? { prompt: q.prompt, options: q.options, answerIndex: q.answerIndex!, answer: q.options[q.answerIndex!], note: q.note }
          : { prompt: q.prompt, answer: q.answer, note: q.note },
      ),
      d.passage as Paragraph[],
    ),
  );

const essayGroups = [0, 10, 20].map((from) => {
  const group = DC.essay.slice(from, from + 10);
  const range = `${from + 1}–${from + group.length}`;
  return make('tu-luan', String(from / 10 + 1), `Câu ${range}`, `Câu hỏi tự luận ${range}`, group.map((e) => ({ prompt: e.question, answer: e.memo, essay: e })));
});

const vocabGroups = Array.from({ length: Math.ceil(DC.vocab.length / 20) }, (_, g) => {
  const group = DC.vocab.slice(g * 20, g * 20 + 20);
  const range = `${g * 20 + 1}–${g * 20 + group.length}`;
  return make('tu-vung', String(g + 1), `Từ ${range}`, `${group[0][0]} … ${group[group.length - 1][0]}`, group.map(([term, meaning]) => ({ prompt: term, answer: meaning })));
});

export const DC_SETS: DcSet[] = [
  ...reading('doc-dai', DC.long),
  ...reading('doc-ngan', DC.short),
  ...DC.translation.map((t) =>
    make('dich', t.no, `Đề ${t.no}`, 'Dịch Anh → Việt', t.rows.map((r) => ({ prompt: r.en, answer: r.vi, note: r.note, star: r.star }))),
  ),
  ...essayGroups,
  ...vocabGroups,
];

export const DC_ITEMS: DcItem[] = DC_SETS.flatMap((s) => s.items);

export const PARTS: { id: DcPart; letter: string; name: string; desc: string }[] = [
  { id: 'doc-dai', letter: 'A', name: 'Bài đọc dài', desc: '9 đề: 5 đề trắc nghiệm, 4 đề trả lời ngắn' },
  { id: 'doc-ngan', letter: 'B', name: 'Bài đọc ngắn', desc: '9 đề trả lời ngắn' },
  { id: 'dich', letter: 'C', name: 'Dịch Anh → Việt', desc: '10 đề, 50 câu; câu có ★ nên học trước' },
  { id: 'tu-luan', letter: 'D', name: '30 câu hỏi tự luận', desc: 'Đáp án mẫu và cách nhớ nhanh' },
  { id: 'tu-vung', letter: 'E', name: 'Từ vựng và số liệu', desc: `${DC.vocab.length} thuật ngữ, các con số hay bị hỏi` },
];

export const setsOfPart = (part: DcPart) => DC_SETS.filter((s) => s.part === part);
export const findDcSet = (part: string, no: string) => DC_SETS.find((s) => s.part === part && s.no === no);
export const dcSetByKey = (key: string) => DC_SETS.find((s) => s.key === key)!;
export const setPath = (s: DcSet) => `/de-cuong/${s.part}/${s.no}`;

/** Đề nên học tiếp: đề có ít lượt ôn nhất, theo đúng thứ tự trong đề cương (từ vựng để sau cùng). */
export function nextDcSet(rounds: Record<string, number>): DcSet {
  return DC_SETS.reduce((best, s) => ((rounds[s.key] ?? 0) < (rounds[best.key] ?? 0) ? s : best), DC_SETS[0]);
}

/** Thi thử: bốc 1 đề trắc nghiệm, 1 đề đọc ngắn, 1 đề dịch. */
export function buildMock(rng: Rng = Math.random): DcItem[] {
  const pools = [setsOfPart('doc-dai').filter((s) => s.items[0].options), setsOfPart('doc-ngan'), setsOfPart('dich')];
  return pools.flatMap((pool) => sample(pool, 1, rng)[0].items);
}
