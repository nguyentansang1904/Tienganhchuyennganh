// Mục "Đề cương": đủ nội dung như bản PDF, lưu tiến độ đúng.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const mem = new Map<string, string>();
Object.assign(globalThis, {
  localStorage: {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  },
});

const { DC, DC_SETS, DC_ITEMS, findDcSet, buildMock, nextDcSet } = await import('../src/data/decuong');
const { getProgress, recordDecuong, finishDecuongRound, resetProgress } = await import('../src/lib/store');

const count = (part: string) => DC_SETS.filter((s) => s.part === part).reduce((n, s) => n + s.items.length, 0);

test('đủ bộ đề cương: số đề và số câu', () => {
  assert.deepEqual(DC_SETS.filter((s) => s.part === 'doc-dai').map((s) => s.no), ['01', '02', '03', '05', '06', '07', '08', '09', '10']);
  assert.deepEqual(DC_SETS.filter((s) => s.part === 'doc-ngan').map((s) => s.no), ['01', '02', '04', '05', '06', '07', '08', '09', '10']);
  assert.equal(count('doc-dai'), 45);
  assert.equal(count('doc-ngan'), 45);
  assert.equal(count('dich'), 50);
  assert.equal(count('tu-luan'), 30);
  assert.equal(count('tu-vung'), DC.vocab.length);
  assert.equal(new Set(DC_ITEMS.map((i) => i.id)).size, DC_ITEMS.length);
});

test('đáp án giữ nguyên bản đề cương, trắc nghiệm đủ 4 lựa chọn', () => {
  const mcq = DC_ITEMS.filter((i) => i.options);
  assert.equal(mcq.length, 25);
  for (const i of mcq) assert.equal(i.options!.length, 4);
  const gps = findDcSet('doc-dai', '01')!.items[0];
  assert.equal(gps.options![gps.answerIndex!], 'A constellation of about 24 satellites');
  assert.equal(findDcSet('doc-dai', '08')!.items[1].answer, 'Three');
});

test('mỗi câu đọc hiểu đều có chỗ tô đáp án trong bài, trừ chỗ đề cương không tô', () => {
  const missing: string[] = [];
  for (const s of DC_SETS.filter((x) => x.passage)) {
    const marks = new Set(s.passage!.flatMap((p) => p.flatMap(([, m]) => (m ? String(m).split(',') : []))));
    s.items.forEach((_, i) => marks.has(String(i + 1)) || missing.push(`${s.part}-${s.no} câu ${i + 1}`));
  }
  assert.deepEqual(missing, []);
});

test('đề thi thử bốc 1 đề trắc nghiệm, 1 đề đọc ngắn, 1 đề dịch', () => {
  const items = buildMock(() => 0.5);
  assert.equal(items.length, 15);
  assert.equal(items.filter((i) => i.options).length, 5);
  assert.equal(items.filter((i) => i.part === 'doc-ngan').length, 5);
  assert.equal(items.filter((i) => i.part === 'dich').length, 5);
});

test('lưu câu thuộc / chưa thuộc, đếm lượt ôn và gợi ý đề tiếp theo', () => {
  resetProgress();
  assert.equal(nextDcSet(getProgress().decuong.rounds).no, '01');
  recordDecuong({ 'doc-dai-01-1': 1, 'doc-dai-01-2': 0 });
  finishDecuongRound('doc-dai-01');
  const d = getProgress().decuong;
  assert.equal(d.last['doc-dai-01-2'], 0);
  assert.equal(d.rounds['doc-dai-01'], 1);
  assert.equal(nextDcSet(d.rounds).no, '02');
  resetProgress();
  assert.deepEqual(getProgress().decuong, { last: {}, rounds: {} });
});
