#!/usr/bin/env node
/**
 * GeoDrill の問題データを検証するスクリプト
 *
 * 実行方法: node scripts/validate-data.mjs
 * 外部パッケージ不要。問題データの追加・編集後に実行してください。
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dataFiles = [
  ["data/countries.js", "COUNTRIES"],
  ["data/basics.js", "basics"],
  ["data/climate.js", "climate"],
  ["data/asia.js", "asia"],
  ["data/europe.js", "europe"],
  ["data/africa.js", "africa"],
  ["data/northAmerica.js", "northAmerica"],
  ["data/southAmerica.js", "southAmerica"],
  ["data/oceania.js", "oceania"]
];

const context = vm.createContext({});
const errors = [];
const fail = (where, message) => errors.push(`- ${where}: ${message}`);

for (const [file, variable] of dataFiles) {
  try {
    const source = readFileSync(resolve(root, file), "utf8");
    vm.runInContext(source, context, { filename: file });
    if (variable === "COUNTRIES") {
      vm.runInContext("globalThis.__countries = COUNTRIES", context);
    } else {
      vm.runInContext(`globalThis.__data_${variable} = ${variable}`, context);
    }
  } catch (error) {
    fail(file, `読み込みまたは構文エラー: ${error.message}`);
  }
}

const countries = context.__countries || {};
const units = dataFiles.slice(1).map(([, name]) => name);
const questions = units.flatMap(name => context[`__data_${name}`] || []);
const seenIds = new Set();

if (!Object.keys(countries).length) {
  fail("data/countries.js", "国データが空、または読み込めません");
}

for (const [index, q] of questions.entries()) {
  const where = q?.id || `問題#${index + 1}`;
  if (!q || typeof q !== "object") {
    fail(where, "問題データがオブジェクトではありません");
    continue;
  }

  if (!q.id || typeof q.id !== "string") fail(where, "id がありません");
  else if (seenIds.has(q.id)) fail(where, `id が重複しています: ${q.id}`);
  else seenIds.add(q.id);

  if (!q.unit || !q.unitName) fail(where, "unit / unitName がありません");
  if (!q.question || typeof q.question !== "string") fail(where, "問題文がありません");
  if (!Array.isArray(q.choices) || q.choices.length !== 4) {
    fail(where, "選択肢は4つ必要です");
  } else {
    if (q.choices.some(choice => typeof choice !== "string" || !choice.trim())) {
      fail(where, "空または文字列以外の選択肢があります");
    }
    if (new Set(q.choices).size !== q.choices.length) fail(where, "選択肢が重複しています");
    if (!q.choices.includes(q.answer)) fail(where, "正解が選択肢に含まれていません");
  }

  if (!["choice", "map-tap", "climate"].includes(q.type)) {
    fail(where, `未対応の問題形式です: ${q.type}`);
  }
  if (typeof q.point !== "string" || !q.point.trim()) fail(where, "解説 point がありません");

  for (const field of ["targetCountries", "highlightCountries"]) {
    if (q[field] !== undefined && !Array.isArray(q[field])) {
      fail(where, `${field} は配列である必要があります`);
    } else {
      for (const code of q[field] || []) {
        if (!Object.hasOwn(countries, String(code))) {
          fail(where, `${field} に未登録の国コードがあります: ${code}`);
        }
      }
    }
  }

  if (q.type === "map-tap" && !q.targetCountries?.length && !q.targetRegion) {
    fail(where, "地図タップ問題に targetCountries / targetRegion がありません");
  }

  if (q.type === "climate") {
    for (const field of ["temp", "precip"]) {
      const values = q.climate?.[field];
      if (!Array.isArray(values) || values.length !== 12) {
        fail(where, `雨温図の ${field} は12か月分必要です`);
      } else if (values.some(value => !Number.isFinite(value))) {
        fail(where, `雨温図の ${field} に数値以外があります`);
      }
    }
  }
}

console.log(`検証対象: ${questions.length}問 / 国データ: ${Object.keys(countries).length}件`);
if (errors.length) {
  console.error(`データ検証で ${errors.length} 件の問題が見つかりました:`);
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("問題データに構造上のエラーはありません。");
}
