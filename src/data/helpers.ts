// Hàm tiện ích giúp khai báo dữ liệu gọn gàng.
// Quy ước: với câu trắc nghiệm, ĐÁP ÁN ĐÚNG LUÔN ĐẶT ĐẦU TIÊN trong mảng options.
// Khi hiển thị, ứng dụng sẽ tự xáo trộn thứ tự A/B/C/D.

import type { McqQuestion, ShortQuestion, TranslateQuestion, VocabItem } from '../types';

/** Trắc nghiệm: options[0] là đáp án đúng. */
export const mcq = (
  id: string,
  prompt: string,
  options: [string, string, string, string],
  explanation?: string,
): McqQuestion => ({ kind: 'mcq', id, prompt, options, answer: 0, explanation });

/** Trả lời ngắn. */
export const short = (id: string, prompt: string, answer: string, note?: string): ShortQuestion => ({
  kind: 'short',
  id,
  prompt,
  answer,
  note,
});

/** Dịch Anh → Việt. */
export const tr = (id: string, prompt: string, answer: string): TranslateQuestion => ({
  kind: 'translate',
  id,
  prompt,
  answer,
});

/**
 * Khai báo danh sách từ vựng dạng "term = nghĩa" cho dễ đọc.
 * Ví dụ: vocab(['Remote sensing = Viễn thám', 'Monitor = Giám sát / Theo dõi'])
 */
export const vocab = (lines: string[]): VocabItem[] =>
  lines.map((line) => {
    const i = line.indexOf('=');
    return { term: line.slice(0, i).trim(), meaning: line.slice(i + 1).trim() };
  });
