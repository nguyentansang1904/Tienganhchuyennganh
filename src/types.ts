// ============================================================
// KIỂU DỮ LIỆU DÙNG CHUNG CHO TOÀN BỘ ỨNG DỤNG
// ============================================================

/** Một từ / thuật ngữ chuyên ngành. */
export interface VocabItem {
  term: string;        // Tiếng Anh, ví dụ: "Remote sensing"
  meaning: string;     // Nghĩa tiếng Việt, ví dụ: "Viễn thám"
  type?: 'n' | 'v' | 'adj' | 'adv' | 'phr'; // Từ loại (tuỳ chọn)
}

/** Câu hỏi trắc nghiệm 4 lựa chọn. `answer` là chỉ số đáp án đúng trong `options`. */
export interface McqQuestion {
  kind: 'mcq';
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation?: string; // Giải thích tiếng Việt (dẫn chứng trong bài)
  hint?: QuestionHint;  // Gợi ý trả lời (gắn từ data/aids)
}

/** Câu hỏi trả lời ngắn (tự luận đọc hiểu). */
export interface ShortQuestion {
  kind: 'short';
  id: string;
  prompt: string;
  answer: string;       // Đáp án tham khảo
  note?: string;        // Ghi chú (ví dụ: đáp án gốc đã được sửa)
  hint?: QuestionHint;
}

/** Câu dịch Anh → Việt. */
export interface TranslateQuestion {
  kind: 'translate';
  id: string;
  prompt: string;       // Câu tiếng Anh
  answer: string;       // Bản dịch tham khảo
  hint?: QuestionHint;
}

export type Question = McqQuestion | ShortQuestion | TranslateQuestion;
export type QuestionKind = Question['kind'];

/** Bài đọc học tập trong file "Tổng hợp" (bài giảng). */
export interface StudyPassage {
  id: string;           // ví dụ: "u01-p1"
  unitId: number;
  title: string;
  paragraphs: string[];
  summaryVi: string;    // Tóm tắt nội dung bằng tiếng Việt
  vocab: VocabItem[];
  questions: McqQuestion[];
}

export interface Unit {
  id: number;
  title: string;        // Tiếng Anh
  titleVi: string;
  passages: StudyPassage[];
}

/** Nguồn gốc của một bộ đề. */
export type SetSource =
  | 'lecture'     // Câu hỏi soạn từ bài giảng "Tổng hợp"
  | 'sample'      // Đề mẫu detienganh.docx
  | 'long'        // Ngân hàng V2 – Bài đọc dài
  | 'short'       // Ngân hàng V2 – Bài đọc ngắn
  | 'translate';  // Ngân hàng V2 – Dịch sang tiếng Việt

/** Một bộ đề = (tuỳ chọn) bài đọc + danh sách câu hỏi. */
export interface QuestionSet {
  id: string;
  source: SetSource;
  label: string;        // ví dụ: "Đề 05"
  title: string;        // ví dụ: "Remote Sensing"
  unitId?: number;      // Unit liên quan (nếu có)
  passage?: string[];   // Các đoạn văn của bài đọc
  passageVi?: string[]; // Bản dịch chuyên ngành (gắn từ data/aids)
  questions: Question[];
}

/** Gợi ý trả lời cho 1 câu hỏi (2 bước: hướng dẫn → câu chứa đáp án). */
export interface QuestionHint {
  promptVi: string;     // Dịch câu hỏi sang tiếng Việt
  tip: string;          // Hướng dẫn: tìm ở đâu, từ khoá, mẫu câu trả lời (không nêu thẳng đáp án)
  cue?: string;         // Trích NGUYÊN VĂN (khớp chính xác) đoạn tiếng Anh trong bài chứa đáp án
}

/** Tài liệu hỗ trợ cho một bộ đề: bản dịch chuyên ngành + gợi ý từng câu. */
export interface SetAid {
  passageVi?: string[];                 // Bản dịch, mỗi phần tử ứng với 1 đoạn của `passage`
  hints?: Record<string, QuestionHint>; // questionId → gợi ý
}

/** Câu hỏi vấn đáp / giải thích thuật ngữ (file TA DHQS). */
export interface OralQuestion {
  id: string;           // ví dụ: "oral-11"
  no: number;
  unitId?: number;
  question: string;
  keywords: string[];
  outlineVi: string[];  // Dàn ý trả lời bằng tiếng Việt
  answer: string[];     // Bài trả lời mẫu tiếng Anh (các đoạn)
}

// ============================================================
// KIỂU DỮ LIỆU TIẾN ĐỘ HỌC TẬP (lưu ở trình duyệt)
// ============================================================

/** Kết quả chấm 1 câu: 1 = đúng, 0.5 = đúng một phần, 0 = sai. */
export type Grade = 0 | 0.5 | 1;

export interface QuestionStat {
  seen: number;
  correct: number;
  wrong: number;
  last: Grade;
  lastAt: number;
}

export interface ExamSectionResult {
  title: string;
  setId: string;
  questionIds: string[];
}

export interface ExamAttempt {
  id: string;
  templateId: string;
  title: string;
  startedAt: number;
  finishedAt: number;
  durationSec: number;
  sections: ExamSectionResult[];
  answers: Record<string, string>;   // questionId → câu trả lời (chỉ số MCQ dạng chuỗi hoặc văn bản)
  grades: Record<string, Grade>;
  optionOrder: Record<string, number[]>; // thứ tự đáp án đã xáo cho MCQ
  score10: number;                    // Điểm quy đổi thang 10
}

export interface SrsCard {
  box: number;   // 0..5 (hộp Leitner)
  due: number;   // timestamp lần ôn kế tiếp
  reviews: number;
}
