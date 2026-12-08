// ============================================================
// LƯU TIẾN ĐỘ HỌC TẬP TẠI TRÌNH DUYỆT (localStorage)
// ============================================================
import { useSyncExternalStore } from 'react';
import type { ExamAttempt, Grade, QuestionStat, SrsCard } from '../types';

const KEY = 'tacn:progress:v2';
const DAY = 86_400_000;

export interface OralStat {
  practiced: number;
  best: number; // tỉ lệ key words đã dùng tốt nhất (0..1)
  lastAt: number;
}

export interface ProgressState {
  questionStats: Record<string, QuestionStat>;
  attempts: ExamAttempt[];
  srs: Record<string, SrsCard>;
  readPassages: Record<string, number>;
  oral: Record<string, OralStat>;
  activity: Record<string, number>; // "YYYY-MM-DD" → số hoạt động trong ngày
  bookmarks: string[];
  /** Mục Đề cương: kết quả lần gần nhất của từng câu (0 = chưa thuộc) và số lượt ôn của từng đề. */
  decuong: { last: Record<string, 0 | 1>; rounds: Record<string, number> };
}

const empty = (): ProgressState => ({
  questionStats: {},
  attempts: [],
  srs: {},
  readPassages: {},
  oral: {},
  activity: {},
  bookmarks: [],
  decuong: { last: {}, rounds: {} },
});

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty(), ...JSON.parse(raw) } : empty();
  } catch {
    return empty();
  }
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function commit(next: ProgressState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* bộ nhớ đầy hoặc bị chặn – vẫn chạy trong phiên hiện tại */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}
export const getProgress = () => state;

export const todayKey = (t = Date.now()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const bump = (activity: Record<string, number>, n = 1) => {
  const k = todayKey();
  return { ...activity, [k]: (activity[k] ?? 0) + n };
};

// ---------- Câu hỏi ----------
export function recordAnswers(results: Record<string, Grade>) {
  const stats = { ...state.questionStats };
  const now = Date.now();
  for (const [id, g] of Object.entries(results)) {
    const s = stats[id] ?? { seen: 0, correct: 0, wrong: 0, last: 0, lastAt: 0 };
    stats[id] = {
      seen: s.seen + 1,
      correct: s.correct + (g === 1 ? 1 : 0),
      wrong: s.wrong + (g === 1 ? 0 : 1),
      last: g,
      lastAt: now,
    };
  }
  commit({ ...state, questionStats: stats, activity: bump(state.activity, Object.keys(results).length) });
}
export const recordAnswer = (id: string, g: Grade) => recordAnswers({ [id]: g });

/** Người học tự chấm lại một câu vừa làm (không tính thêm lượt làm). */
export function regrade(id: string, prev: Grade, next: Grade) {
  const s = state.questionStats[id];
  if (!s || prev === next) return;
  const dc = (next === 1 ? 1 : 0) - (prev === 1 ? 1 : 0);
  commit({
    ...state,
    questionStats: { ...state.questionStats, [id]: { ...s, correct: s.correct + dc, wrong: s.wrong - dc, last: next } },
  });
}

/** Danh sách câu đang sai (lần làm gần nhất chưa đúng hoàn toàn). */
export const mistakeIds = (s: ProgressState) =>
  Object.entries(s.questionStats)
    .filter(([, v]) => v.last < 1)
    .sort((a, b) => b[1].lastAt - a[1].lastAt)
    .map(([id]) => id);

export function dismissMistake(id: string) {
  const s = state.questionStats[id];
  if (!s) return;
  commit({ ...state, questionStats: { ...state.questionStats, [id]: { ...s, last: 1 } } });
}

export function toggleBookmark(id: string) {
  const has = state.bookmarks.includes(id);
  commit({ ...state, bookmarks: has ? state.bookmarks.filter((b) => b !== id) : [id, ...state.bookmarks] });
}

// ---------- Thi thử ----------
export function saveAttempt(a: ExamAttempt) {
  commit({ ...state, attempts: [a, ...state.attempts.filter((x) => x.id !== a.id)].slice(0, 200) });
}
export function deleteAttempt(id: string) {
  commit({ ...state, attempts: state.attempts.filter((a) => a.id !== id) });
}

// ---------- Bài đọc ----------
export function markRead(passageId: string) {
  if (state.readPassages[passageId]) return;
  commit({ ...state, readPassages: { ...state.readPassages, [passageId]: Date.now() }, activity: bump(state.activity) });
}

// ---------- Flashcard (Leitner 6 hộp) ----------
const INTERVALS = [0, 1, 2, 4, 8, 16]; // số ngày chờ theo hộp
export const MASTERED_BOX = 4;

export function reviewCard(id: string, result: 'again' | 'good' | 'easy') {
  const c = state.srs[id] ?? { box: 0, due: 0, reviews: 0 };
  const box = result === 'again' ? 0 : Math.min(5, c.box + (result === 'easy' ? 2 : 1));
  const due = result === 'again' ? Date.now() + 60_000 : Date.now() + INTERVALS[box] * DAY;
  commit({ ...state, srs: { ...state.srs, [id]: { box, due, reviews: c.reviews + 1 } }, activity: bump(state.activity) });
}

// ---------- Vấn đáp ----------
export function recordOral(id: string, coverage: number) {
  const o = state.oral[id] ?? { practiced: 0, best: 0, lastAt: 0 };
  commit({
    ...state,
    oral: { ...state.oral, [id]: { practiced: o.practiced + 1, best: Math.max(o.best, coverage), lastAt: Date.now() } },
    activity: bump(state.activity),
  });
}

// ---------- Đề cương ----------
export function recordDecuong(results: Record<string, 0 | 1>) {
  const d = state.decuong;
  commit({ ...state, decuong: { ...d, last: { ...d.last, ...results } }, activity: bump(state.activity, Object.keys(results).length) });
}
export function finishDecuongRound(setKey: string) {
  const d = state.decuong;
  commit({ ...state, decuong: { ...d, rounds: { ...d.rounds, [setKey]: (d.rounds[setKey] ?? 0) + 1 } } });
}

// ---------- Thống kê ----------
export function streak(activity: Record<string, number>): number {
  let n = 0;
  let t = Date.now();
  if (!activity[todayKey(t)]) t -= DAY; // hôm nay chưa học thì tính từ hôm qua
  while (activity[todayKey(t)]) {
    n++;
    t -= DAY;
  }
  return n;
}

// ---------- Sao lưu / khôi phục ----------
export const exportProgress = () => JSON.stringify(state, null, 2);
export function importProgress(json: string) {
  const parsed = JSON.parse(json);
  if (typeof parsed !== 'object' || !parsed) throw new Error('File không hợp lệ');
  commit({ ...empty(), ...parsed });
}
export const resetProgress = () => commit(empty());
