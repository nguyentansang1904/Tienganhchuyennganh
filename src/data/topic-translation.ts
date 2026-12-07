// Xếp 50 câu dịch (ngân hàng V2) vào 10 chủ đề để ôn theo chủ đề.
// KHÔNG sửa nội dung câu hỏi – chỉ gom lại các câu gốc trong bank/translation.ts.
// Mỗi mảng: số Unit của câu 1 → câu 5 trong đề dịch đó. Muốn đổi cách xếp thì sửa ở đây.

import type { Question, QuestionSet } from '../types';
import translation from './bank/translation';

const UNIT_OF: Record<string, number[]> = {
  'trans-01': [1, 1, 1, 4, 4],
  'trans-02': [4, 5, 5, 6, 7],
  'trans-03': [7, 9, 1, 7, 9],
  'trans-04': [1, 1, 4, 5, 6],
  'trans-05': [6, 7, 7, 8, 1],
  'trans-06': [3, 9, 9, 2, 6],
  'trans-07': [7, 7, 7, 7, 7],
  'trans-08': [7, 7, 7, 7, 7],
  'trans-09': [7, 7, 7, 7, 7],
  'trans-10': [7, 7, 7, 7, 7],
};

const byUnit = new Map<number, Question[]>();
for (const set of translation)
  set.questions.forEach((q, i) => {
    const unit = UNIT_OF[set.id][i];
    byUnit.set(unit, [...(byUnit.get(unit) ?? []), q]);
  });

/** Mỗi chủ đề chia thành các phần 5 câu, giống độ dài một đề dịch thật. */
export const TOPIC_TRANSLATION_SETS: QuestionSet[] = [...byUnit]
  .sort(([a], [b]) => a - b)
  .flatMap(([unitId, questions]) =>
    Array.from({ length: Math.ceil(questions.length / 5) }, (_, i): QuestionSet => ({
      id: `topic-trans-${unitId}-${i + 1}`,
      source: 'translate',
      label: `Phần ${i + 1}`,
      title: 'Dịch sang tiếng Việt',
      unitId,
      questions: questions.slice(i * 5, i * 5 + 5),
    })),
  );
