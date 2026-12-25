#!/usr/bin/env node
// 記録のバックアップ（backup.js）のテスト。ファイルの形が正しいときだけ読み込めることを確かめる。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const code = readFileSync(new URL("../backup.js", import.meta.url), "utf8");
const B = vm.runInNewContext(`${code}\nGeoDrillBackup`);
const plain = v => JSON.parse(JSON.stringify(v));
const good = () => ({
  wrongIds: ["A1"], clearedIds: ["A2"], stats: { totalSolved: 3, totalCorrect: 2 },
  history: { A1: { correct: 0, wrong: 1, okDays: [], ngDay: "2026-12-25", wrongPicks: { "黄河": 1 } }, A2: { correct: 2, wrong: 0, okDays: ["2026-12-25", "0000-00-00"] }, A3: { correct: 1, wrong: 0 } }
});
let count = 0;
const test = (name, fn) => { fn(); count += 1; console.log(`✓ ${name}`); };
const pack = state => B.create(state, new Date("2026-12-25T03:00:00Z"));

test("書き出したファイルを読むと、同じ記録になる", () => {
  const r = B.parse(pack(good()));
  assert.equal(r.ok, true);
  assert.deepEqual(plain(r.state), good());
  assert.equal(r.exportedAt.toISOString(), "2026-12-25T03:00:00.000Z");
});
test("知らない項目が増えていても読め、消さない", () => {
  const r = B.parse(pack({ ...good(), future: { a: 1 } }));
  assert.deepEqual(plain(r.state.future), { a: 1 });
});
test("先頭に BOM が付いていても読める", () => assert.equal(B.parse("\uFEFF" + pack(good())).ok, true));
test("ファイル名に日付が入る", () => assert.match(B.fileName(new Date(2026, 0, 5)), /-2026-01-05\.json$/));
for (const [name, text] of [
  ["JSON でない", "こんにちは"], ["空", ""], ["null", "null"], ["配列", "[]"],
  ["ほかのアプリのファイル", JSON.stringify({ format: "linkchain-backup", version: 1, state: good() })],
  ["新しい版", JSON.stringify({ ...JSON.parse(pack(good())), version: 2 })],
  ["記録がない", JSON.stringify({ ...JSON.parse(pack(good())), state: undefined })],
  ["大きすぎる", " ".repeat(B.MAX_SIZE + 1)],
]) test(`読み込まない：${name}`, () => { const r = B.parse(text); assert.equal(r.ok, false); assert.ok(r.error); });
for (const [name, change] of [
  ["wrongIds が配列でない", s => { s.wrongIds = "A1"; }],
  ["stats がない", s => { delete s.stats; }],
  ["数が負", s => { s.stats.totalSolved = -1; }],
  ["history が配列", s => { s.history = []; }],
  ["正解数が文字", s => { s.history.A1.correct = "1"; }],
  ["okDays が配列でない", s => { s.history.A2.okDays = "2026-12-25"; }],
  ["日付の形がちがう", s => { s.history.A1.ngDay = 5; }],
  ["wrongPicks の回数が文字", s => { s.history.A1.wrongPicks = { "黄河": "x" }; }],
]) test(`こわれた記録を読み込まない：${name}`, () => { const s = good(); change(s); assert.equal(B.parse(pack(s)).ok, false); });
console.log(`${count}件のテストがすべて通りました ✓`);
