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

// ---------- Chấm độ khớp câu tự gõ ----------
const { gradeDc } = await import('../src/lib/decuongGrade');
const typed = DC_ITEMS.filter((i) => !i.options);
const item = (id: string) => DC_ITEMS.find((i) => i.id === id)!;
const check = (id: string, text: string) => gradeDc(item(id), text);

test('gõ đúng nguyên đáp án thì được 100% ở mọi câu', () => {
  const bad = typed
    .map((i) => {
      const text = i.essay
        ? [...i.essay.bullets, i.essay.keywords, ...(i.essay.table ?? []).flatMap((r) => [...r.pros, ...r.cons])].join(' ').replaceAll('**', '')
        : i.answer;
      return { id: i.id, ...gradeDc(i, text) };
    })
    .filter((r) => r.percent !== 100 || r.verdict !== 'dung')
    .map((r) => `${r.id} ${r.percent}% thiếu: ${r.missing.join('|')}`);
  assert.deepEqual(bad, []);
});

test('gõ linh tinh hoặc chép cả bài đọc thì không được tính đúng', () => {
  for (const i of typed) assert.equal(gradeDc(i, 'xyz qwerty').verdict, 'sai', i.id);
  const passage = findDcSet('doc-ngan', '05')!.passage!.flatMap((p) => p.map(([t]) => t)).join(' ');
  assert.notEqual(check('doc-ngan-05-4', passage).verdict, 'dung');
});

test('con số phải đúng tuyệt đối', () => {
  assert.equal(check('doc-ngan-04-3', '25,000 stations').verdict, 'sai');
  assert.equal(check('doc-ngan-04-3', '250000').verdict, 'dung');
  assert.equal(check('doc-ngan-05-2', '240,000 centimeters').verdict, 'sai');
  assert.equal(check('doc-ngan-01-1', '2').verdict, 'dung');
  assert.equal(check('doc-ngan-01-4', 'in 1980s').verdict, 'dung');
});

test('thiếu hoặc thừa chữ phủ định thì không đúng', () => {
  assert.notEqual(check('doc-ngan-05-5', 'Spatial scale is rigidly defined').verdict, 'dung');
  assert.equal(check('doc-ngan-05-5', 'It is not rigidly defined').verdict, 'dung');
});

test('bỏ qua lỗi chính tả có sẵn trong đề và lỗi gõ nhỏ, không nhầm từ trái nghĩa', () => {
  assert.equal(check('doc-dai-09-4', 'Annually').verdict, 'dung');
  assert.equal(check('doc-ngan-02-1', 'The French word Géomatique').verdict, 'dung');
  assert.equal(check('doc-dai-10-1', 'on a flat two-dimensional surface').verdict, 'dung');
  assert.equal(check('doc-ngan-05-3', 'Smaller').verdict, 'sai');
  assert.equal(check('doc-ngan-09-5', 'decreases toward the poles').verdict === 'dung', false);
});

test('trả lời một phần thì ra gần đúng và chỉ ra chỗ thiếu', () => {
  const r = check('doc-ngan-10-3', 'polar');
  assert.equal(r.percent, 50);
  assert.equal(r.verdict, 'gan');
  assert.deepEqual(r.missing, ['regions']);
});

test('từ vựng: nghĩa nào cũng được khi từ có một vế, đủ hai vế khi từ ghép "/"', () => {
  const word = (term: string) => DC_ITEMS.find((i) => i.part === 'tu-vung' && i.prompt === term)!;
  assert.equal(gradeDc(word('Hazard'), 'thiên tai').verdict, 'dung');
  assert.notEqual(gradeDc(word('Latitude / Longitude'), 'vĩ độ').verdict, 'dung');
  assert.equal(gradeDc(word('Geomatics'), 'địa tin học').verdict, 'dung');
});

test('tự luận: chỉ nhắc từ khoá chung chung thì chưa đạt', () => {
  assert.notEqual(check('tu-luan-3-10', 'spatial data, vector data, raster data').verdict, 'dung');
});
