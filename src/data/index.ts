// ============================================================
// ĐIỂM TẬP TRUNG DỮ LIỆU
// Muốn thêm dữ liệu: tạo file mới trong units/, bank/ hoặc oral/ rồi import vào đây.
// ============================================================

import type { OralQuestion, Question, QuestionSet, SetSource, StudyPassage, Unit, VocabItem } from '../types';

import unit01 from './units/unit01';
import unit02 from './units/unit02';
import unit03 from './units/unit03';
import unit04 from './units/unit04';
import unit05 from './units/unit05';
import unit06 from './units/unit06';
import unit07 from './units/unit07';
import unit08 from './units/unit08';
import unit09 from './units/unit09';
import unit10 from './units/unit10';

import sampleExam from './bank/sample-exam';
import longReading from './bank/long-reading';
import shortReading from './bank/short-reading';
import translation from './bank/translation';

import oralOverview from './oral/oral-overview';
import oralTerms from './oral/oral-terms';

import AIDS from './aids';
import { TOPIC_TRANSLATION_SETS } from './topic-translation';

// ---------- Bài giảng (Tổng hợp) ----------
export const UNITS: Unit[] = [unit01, unit02, unit03, unit04, unit05, unit06, unit07, unit08, unit09, unit10];
export const PASSAGES: StudyPassage[] = UNITS.flatMap((u) => u.passages);

/** Mỗi bài đọc trong bài giảng cũng là một bộ đề 5 câu trắc nghiệm. */
const lectureSets: QuestionSet[] = PASSAGES.map((p) => ({
  id: `lecture-${p.id}`,
  source: 'lecture',
  label: `Chủ đề ${p.unitId}`,
  title: p.title,
  unitId: p.unitId,
  passage: p.paragraphs,
  questions: p.questions,
}));

// ---------- Bản dịch chuyên ngành + gợi ý trả lời ----------
/** Gắn bản dịch & gợi ý (data/aids) vào bộ đề – trả về bản sao, không sửa dữ liệu gốc. */
function withAid(set: QuestionSet): QuestionSet {
  const aid = AIDS[set.id];
  if (!aid) return set;
  const passageVi = aid.passageVi && aid.passageVi.length === set.passage?.length ? aid.passageVi : undefined;
  const questions = set.questions.map((q) => {
    const hint = aid.hints?.[q.id];
    return hint ? { ...q, hint } : q;
  });
  return { ...set, passageVi, questions };
}

// ---------- Ngân hàng đề ----------
export const ALL_SETS: QuestionSet[] = [...sampleExam, ...lectureSets, ...longReading, ...shortReading, ...translation].map(withAid);

export const SOURCE_INFO: Record<SetSource, { name: string; short: string; desc: string }> = {
  sample: { name: 'Đề mẫu', short: 'Đề mẫu', desc: 'Đề thi mẫu: mỗi bài đọc kèm 5 câu trắc nghiệm.' },
  lecture: { name: 'Bài giảng', short: 'Bài giảng', desc: 'Trắc nghiệm soạn từ bài đọc của 10 chủ đề.' },
  long: { name: 'Bài đọc dài', short: 'Đọc dài', desc: 'Bài đọc dài, trả lời câu hỏi hoặc chọn đáp án.' },
  short: { name: 'Bài đọc ngắn', short: 'Đọc ngắn', desc: 'Bài đọc ngắn, trả lời câu hỏi bằng tiếng Anh.' },
  translate: { name: 'Dịch sang tiếng Việt', short: 'Dịch', desc: 'Dịch từng câu tiếng Anh sang tiếng Việt.' },
};

/** Dòng mô tả ngắn cho một bộ đề, ví dụ "Đọc dài · Đề 01 · Chủ đề 8" (không lặp chữ). */
export function setMeta(s: QuestionSet) {
  const short = SOURCE_INFO[s.source].short;
  const parts = [s.label.startsWith(short) ? s.label : `${short} · ${s.label}`];
  if (s.unitId && !s.label.startsWith('Chủ đề')) parts.push(`Chủ đề ${s.unitId}`);
  return parts.join(' · ');
}

export const setsBySource = (source: SetSource) => ALL_SETS.filter((s) => s.source === source);

/** Bộ đề đọc hiểu trắc nghiệm hoàn toàn (dùng cho đề thi kiểu detienganh). */
export const MCQ_READING_SETS = ALL_SETS.filter(
  (s) => s.passage && s.questions.length > 0 && s.questions.every((q) => q.kind === 'mcq'),
);

// ---------- Vấn đáp ----------
export const ORAL_QUESTIONS: OralQuestion[] = [...oralOverview, ...oralTerms];

// ---------- Từ vựng ----------
export interface VocabEntry extends VocabItem {
  id: string;
  unitId: number;
  passageId: string;
}

const seen = new Set<string>();
export const VOCAB: VocabEntry[] = PASSAGES.flatMap((p) =>
  p.vocab
    .filter((v) => {
      const key = v.term.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((v) => ({ ...v, id: `v:${v.term.toLowerCase()}`, unitId: p.unitId, passageId: p.id })),
);

// ---------- Tra cứu nhanh ----------
const questionIndex = new Map<string, { question: Question; set: QuestionSet }>();
for (const set of ALL_SETS) for (const q of set.questions) questionIndex.set(q.id, { question: q, set });

export const findQuestion = (id: string) => questionIndex.get(id);
export const findSet = (id: string) => ALL_SETS.find((s) => s.id === id) ?? TOPIC_TRANSLATION_SETS.find((s) => s.id === id);
export const findPassage = (id: string) => PASSAGES.find((p) => p.id === id);
export const findUnit = (id: number) => UNITS.find((u) => u.id === id);
export const findOral = (id: string) => ORAL_QUESTIONS.find((o) => o.id === id);

export const STATS = {
  units: UNITS.length,
  passages: PASSAGES.length,
  sets: ALL_SETS.length,
  questions: ALL_SETS.reduce((n, s) => n + s.questions.length, 0),
  oral: ORAL_QUESTIONS.length,
  vocab: VOCAB.length,
};
