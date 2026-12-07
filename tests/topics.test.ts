// Chạy: npm test
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

// localStorage giả để chạy được ngoài trình duyệt
const mem = new Map<string, string>();
Object.assign(globalThis, {
  localStorage: {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  },
});

const { ALL_SETS, UNITS, findSet, setsBySource } = await import('../src/data');
const { TOPIC_TRANSLATION_SETS } = await import('../src/data/topic-translation');
const { topicSets } = await import('../src/lib/topics');
const { buildTopicExam, loadActiveExam, saveActiveExam, finishExam } = await import('../src/lib/exam');

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));

const original = fileURLToPath(new URL('../../src/data', import.meta.url));
const copy = fileURLToPath(new URL('../src/data', import.meta.url));

test('nội dung kiến thức giống hệt bản gốc', { skip: !existsSync(original) }, () => {
  for (const file of files(original)) {
    const name = relative(original, file);
    if (name === 'index.ts') continue; // file gom dữ liệu, không chứa nội dung
    assert.ok(readFileSync(file).equals(readFileSync(join(copy, name))), `${name} khác bản gốc`);
  }
});

test('mỗi câu dịch thuộc đúng một chủ đề, mỗi phần tối đa 5 câu', () => {
  const origin = setsBySource('translate').flatMap((s) => s.questions.map((q) => q.id));
  const mapped = TOPIC_TRANSLATION_SETS.flatMap((s) => s.questions.map((q) => q.id));
  assert.deepEqual([...mapped].sort(), [...origin].sort());
  for (const s of TOPIC_TRANSLATION_SETS) {
    assert.ok(s.unitId && s.questions.length <= 5);
    assert.equal(findSet(s.id), s);
  }
});

test('ôn theo 10 chủ đề phủ đủ mọi câu hỏi, không trùng', () => {
  const inTopics = UNITS.flatMap((u) => topicSets(u.id).all.flatMap((s) => s.questions.map((q) => q.id)));
  const all = ALL_SETS.flatMap((s) => s.questions.map((q) => q.id));
  assert.deepEqual([...inTopics].sort(), [...all].sort());
});

test('đề kiểm tra chủ đề: đúng chủ đề, lưu và mở lại được, chấm được', () => {
  for (const u of UNITS) {
    const exam = buildTopicExam(u.id);
    assert.ok(exam.sections.filter((s) => s.kind === 'mcq-reading').length === 2, `Unit ${u.id}`);
    assert.equal(new Set(exam.sections.map((s) => s.setId)).size, exam.sections.length);
    for (const s of exam.sections) assert.equal(findSet(s.setId)?.unitId, u.id);
    saveActiveExam(exam);
    assert.equal(loadActiveExam()?.id, exam.id);
    const attempt = finishExam(exam);
    assert.equal(attempt.templateId, `topic-${u.id}`);
    assert.equal(attempt.score10, 0);
  }
});
