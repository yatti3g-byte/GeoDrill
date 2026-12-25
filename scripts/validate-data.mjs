#!/usr/bin/env node
/**
 * GeoDrill の問題データを検証するスクリプト
 *
 * 実行方法: node scripts/validate-data.mjs
 * Node.js の標準機能のみを使用します。
 *
 * 変更理由:
 * index.html の読み込み設定を基準に全単元のデータを検証し、
 * 問題形式や単元が増えても検証対象から漏れないようにするため。
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve, dirname, basename, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "data");
const indexPath = join(root, "index.html");
const errors = [];
const warnings = [];

const reportError = (file, questionId, message) => {
  const where = questionId ? `${file} / ${questionId}` : file;
  errors.push(`エラー: ${where}: ${message}`);
};
const reportWarning = (file, message) => {
  warnings.push(`注意: ${file}: ${message}`);
};

let html;
try {
  html = readFileSync(indexPath, "utf8");
} catch (error) {
  console.error(`エラー: index.html: 読み込めません（${error.message}）`);
  process.exit(1);
}

// index.html の script タグを唯一の読み込み定義として扱う。
const scriptFiles = [
  ...html.matchAll(/<script\b[^>]*\bsrc=["'](data\/[^"']+\.js)["'][^>]*>/gi)
].map(match => match[1]);

const referencedDataFiles = new Set(scriptFiles.map(file => basename(file, ".js")));
const duplicateScripts = scriptFiles.filter((file, index) => scriptFiles.indexOf(file) !== index);
for (const file of new Set(duplicateScripts)) {
  reportError(file, "", "index.html で同じデータファイルが複数回読み込まれています");
}

// UNITS の id を読み取り、単元とデータファイルの対応を確認する。
const unitsMatch = html.match(/const\s+UNITS\s*=\s*\[([\s\S]*?)\]\s*;/);
if (!unitsMatch) {
  reportError("index.html", "", "UNITS の定義を読み取れません");
}
const unitIds = unitsMatch
  ? [...unitsMatch[1].matchAll(/\bid\s*:\s*["']([^"']+)["']/g)].map(match => match[1])
  : [];

if (!unitIds.length) {
  reportError("index.html", "", "UNITS に単元が登録されていません");
}

// 変更理由: アプリが実際に出題する QUESTIONS と UNITS の登録内容が一致していることを確認するため。
const questionsMatch = html.match(/const\s+QUESTIONS\s*=\s*\[([\s\S]*?)\]\s*;/);
if (!questionsMatch) {
  reportError("index.html", "", "QUESTIONS の定義を読み取れません");
}
const questionUnitIds = questionsMatch
  ? [...questionsMatch[1].matchAll(/\.\.\.([A-Za-z_$][\w$]*)/g)].map(match => match[1])
  : [];

const duplicateQuestionUnits = questionUnitIds.filter((unitId, index) => questionUnitIds.indexOf(unitId) !== index);
for (const unitId of new Set(duplicateQuestionUnits)) {
  reportError("index.html", unitId, `単元「${unitId}」が index.html の QUESTIONS に重複して登録されています`);
}
for (const unitId of unitIds) {
  if (!questionUnitIds.includes(unitId)) {
    reportError("index.html", unitId, `単元「${unitId}」が index.html の QUESTIONS に含まれていません`);
  }
}
for (const unitId of questionUnitIds) {
  if (!unitIds.includes(unitId)) {
    reportError("index.html", unitId, `QUESTIONS の単元「${unitId}」が index.html の UNITS にありません`);
  }
}

const context = vm.createContext({});
const loaded = new Map();

for (const scriptPath of scriptFiles) {
  const file = resolve(root, scriptPath);
  const key = basename(scriptPath, ".js");
  try {
    const source = readFileSync(file, "utf8");
    vm.runInContext(source, context, { filename: scriptPath });

    // 各データファイルのトップレベル const を、検証側から参照できるようにする。
    const variable = key === "countries"
      ? "COUNTRIES"
      : key === "pools"
        ? "CHOICE_POOLS"
        : key === "misconceptions"
          ? "MISCONCEPTIONS"
          : key;
    const value = vm.runInContext(
      `typeof ${variable} === "undefined" ? undefined : ${variable}`,
      context,
      { filename: scriptPath }
    );
    loaded.set(key, value);
  } catch (error) {
    reportError(scriptPath, "", `読み込みまたは構文エラー: ${error.message}`);
  }
}

// UNITS に登録された全単元について、index.html からデータが読み込まれていることを確認する。
for (const unitId of unitIds) {
  if (!referencedDataFiles.has(unitId)) {
    reportError("index.html", unitId, `単元「${unitId}」の data/${unitId}.js が script タグにありません`);
  } else if (!loaded.has(unitId) || !Array.isArray(loaded.get(unitId))) {
    reportError(`data/${unitId}.js`, "", "単元データが配列として読み込めません");
  }
}

// index.html から参照されていないデータファイルは、意図しない置き忘れとして警告する。
let dataFilesOnDisk = [];
try {
  dataFilesOnDisk = readdirSync(dataDir).filter(file => extname(file) === ".js");
} catch (error) {
  reportError("data/", "", `ディレクトリを読み込めません（${error.message}）`);
}
for (const file of dataFilesOnDisk) {
  const key = basename(file, ".js");
  if (!referencedDataFiles.has(key)) {
    reportWarning(`data/${file}`, "index.html の script タグから参照されていません");
  }
}

// 変更理由: script タグで読み込まれていても、検証対象の単元として登録されていないデータファイルを見落とさないため。
for (const key of referencedDataFiles) {
  if (key !== "countries" && key !== "pools" && key !== "misconceptions" && !unitIds.includes(key)) {
    reportWarning(`data/${key}.js`, "単元として登録されていないため、問題データの検証対象外です");
  }
}

const countries = loaded.get("countries");
const choicePools = loaded.get("pools");
// 変更理由: 誤答と「ひっかかりやすいパターン」の対応（traps）を確かめるため
const misconceptions = loaded.get("misconceptions");
if (!misconceptions || typeof misconceptions !== "object") {
  reportError("data/misconceptions.js", "", "ひっかかりやすいパターン MISCONCEPTIONS が読み込めません");
} else {
  for (const [key, item] of Object.entries(misconceptions)) {
    for (const field of ["name", "reason", "hint"]) {
      if (typeof item?.[field] !== "string" || !item[field].trim()) {
        reportError("data/misconceptions.js", key, `${field} は空でない文字列である必要があります`);
      }
    }
  }
}
const usedMisconceptions = new Set();
if (!countries || typeof countries !== "object" || !Object.keys(countries).length) {
  reportError("data/countries.js", "", "国データ COUNTRIES が空、または読み込めません");
}
if (!choicePools || typeof choicePools !== "object") {
  reportError("data/pools.js", "", "選択肢候補 CHOICE_POOLS が読み込めません");
}

const countryCodes = new Set(Object.keys(countries || {}));
const knownRegions = new Set(
  Object.values(countries || {})
    .map(country => country?.region)
    .filter(region => typeof region === "string" && region.length)
);
// 変更理由: EURASIA はロシア・アジア・ヨーロッパをまとめて扱う、アプリ側で定義した地域。
knownRegions.add("EURASIA");

const allowedTypes = new Set(["choice", "map-tap", "climate", "stats", "projection"]);
const allowedProjections = new Set(["mercator", "azimuthal", "equalEarth"]);
const seenIds = new Set();
// 変更理由: 逆向き問題の生成条件と、生成後の ID 重複を検証するため。
const reverseQuestions = [];
let totalQuestions = 0;

for (const unitId of unitIds) {
  const fileName = `data/${unitId}.js`;
  const questions = loaded.get(unitId);
  if (!Array.isArray(questions)) continue;

  for (const [index, question] of questions.entries()) {
    totalQuestions++;
    const q = question;
    const id = q && typeof q.id === "string" && q.id.trim()
      ? q.id
      : `問題#${index + 1}`;

    if (!q || typeof q !== "object" || Array.isArray(q)) {
      reportError(fileName, id, "問題データがオブジェクトではありません");
      continue;
    }

    if (typeof q.id !== "string" || !q.id.trim()) {
      reportError(fileName, id, "id がありません");
    } else if (seenIds.has(q.id)) {
      reportError(fileName, id, "問題 ID が重複しています");
    } else {
      seenIds.add(q.id);
    }

    if (q.unit !== unitId) {
      reportError(fileName, id, `unit がデータファイル名と一致しません（期待値: ${unitId} / 実際: ${String(q.unit)}）`);
    }
    if (!unitIds.includes(q.unit)) {
      reportError(fileName, id, `unit「${String(q.unit)}」が index.html の UNITS にありません`);
    }
    if (typeof q.unitName !== "string" || !q.unitName.trim()) {
      reportError(fileName, id, "unitName がありません");
    }
    if (typeof q.question !== "string" || !q.question.trim()) {
      reportError(fileName, id, "問題文 question がありません");
    }
    if (typeof q.point !== "string" || !q.point.trim()) {
      reportError(fileName, id, "解説 point がありません");
    }

    if (!allowedTypes.has(q.type)) {
      reportError(fileName, id, `未対応の問題形式です（type: ${String(q.type)}）`);
    }

    if (!Array.isArray(q.choices) || q.choices.length !== 4) {
      reportError(fileName, id, "choices は4つ必要です");
    } else {
      if (q.choices.some(choice => typeof choice !== "string" || !choice.trim())) {
        reportError(fileName, id, "choices に空欄または文字列以外の値があります");
      }
      if (new Set(q.choices).size !== q.choices.length) {
        reportError(fileName, id, "choices が重複しています");
      }
      if (!q.choices.includes(q.answer)) {
        reportError(fileName, id, "answer が choices に含まれていません");
      }
    }

    // 変更理由: traps の誤答が実際に出る選択肢か、対応先のパターンがあるかを確かめるため
    if (q.traps !== undefined) {
      if (!q.traps || typeof q.traps !== "object" || Array.isArray(q.traps)) {
        reportError(fileName, id, "traps は { 誤答: パターンのキー } の形である必要があります");
      } else {
        const poolChoices = typeof q.pool === "string" && Array.isArray(choicePools?.[q.pool]) ? choicePools[q.pool] : [];
        const possible = new Set([...(Array.isArray(q.choices) ? q.choices : []), ...poolChoices]);
        for (const [choice, key] of Object.entries(q.traps)) {
          if (choice === q.answer) reportError(fileName, id, `traps に正解「${choice}」が入っています`);
          else if (!possible.has(choice)) reportError(fileName, id, `traps の「${choice}」は、この問題の選択肢（choices・pool）にありません`);
          if (!Object.hasOwn(misconceptions || {}, key)) reportError(fileName, id, `traps のパターン「${String(key)}」が data/misconceptions.js にありません`);
          else usedMisconceptions.add(key);
        }
      }
    }

    if (q.pool !== undefined) {
      if (typeof q.pool !== "string" || !Object.hasOwn(choicePools || {}, q.pool)) {
        reportError(fileName, id, `pool「${String(q.pool)}」が data/pools.js にありません`);
      }
      if (q.poolExclude !== undefined && !Array.isArray(q.poolExclude)) {
        reportError(fileName, id, "poolExclude は配列である必要があります");
      } else if (Array.isArray(q.poolExclude) && q.poolExclude.some(value => typeof value !== "string")) {
        reportError(fileName, id, "poolExclude に文字列以外の値があります");
      }
      if (Array.isArray(q.poolExclude) && q.poolExclude.includes(q.answer)) {
        reportError(fileName, id, "正解 answer が poolExclude に含まれています");
      }
    } else if (q.poolExclude !== undefined) {
      reportError(fileName, id, "poolExclude を指定する場合は pool も必要です");
    }

    for (const field of ["targetCountries", "highlightCountries", "insetHighlight"]) {
      if (q[field] === undefined) continue;
      if (!Array.isArray(q[field])) {
        reportError(fileName, id, `${field} は配列である必要があります`);
        continue;
      }
      for (const code of q[field]) {
        if (!countryCodes.has(String(code))) {
          reportError(fileName, id, `${field} に未登録の国コードがあります（${String(code)}）`);
        }
      }
    }

    if (q.targetRegion !== undefined) {
      if (typeof q.targetRegion !== "string" || !knownRegions.has(q.targetRegion)) {
        reportError(fileName, id, `targetRegion「${String(q.targetRegion)}」が国データにありません`);
      }
    }

    if (q.type === "map-tap") {
      const hasCountries = Array.isArray(q.targetCountries) && q.targetCountries.length > 0;
      const hasRegion = typeof q.targetRegion === "string" && q.targetRegion.length > 0;
      if (!hasCountries && !hasRegion) {
        reportError(fileName, id, "map-tap には targetCountries または targetRegion が必要です");
      }
    }

    if (q.type === "climate") {
      for (const field of ["temp", "precip"]) {
        const values = q.climate?.[field];
        if (!Array.isArray(values) || values.length !== 12) {
          reportError(fileName, id, `雨温図の ${field} は12か月分必要です`);
        } else if (values.some(value => typeof value !== "number" || !Number.isFinite(value))) {
          reportError(fileName, id, `雨温図の ${field} に数値以外があります`);
        }
      }
    }

    if (q.type === "stats") {
      if (!q.stats || typeof q.stats !== "object") {
        reportError(fileName, id, "stats データがありません");
      } else {
        for (const field of ["title", "unit", "source"]) {
          if (typeof q.stats[field] !== "string" || !q.stats[field].trim()) {
            reportError(fileName, id, `stats.${field} がありません`);
          }
        }
        if (!Array.isArray(q.stats.items) || q.stats.items.length === 0) {
          reportError(fileName, id, "stats.items は1件以上必要です");
        } else {
          q.stats.items.forEach((item, itemIndex) => {
            if (!Array.isArray(item) || item.length !== 2 ||
                typeof item[0] !== "string" || !item[0].trim() ||
                typeof item[1] !== "number" || !Number.isFinite(item[1]) || item[1] < 0) {
              reportError(fileName, id, `stats.items[${itemIndex}] は [項目名, 0以上の数値] である必要があります`);
            }
          });
        }
      }
    }

    if (q.type === "projection") {
      if (!allowedProjections.has(q.projection)) {
        reportError(fileName, id, `projection「${String(q.projection)}」は未対応です（mercator / azimuthal / equalEarth）`);
      }
      if (q.projectionCenter !== undefined &&
          (!Array.isArray(q.projectionCenter) || q.projectionCenter.length !== 2 ||
           q.projectionCenter.some(value => typeof value !== "number" || !Number.isFinite(value)))) {
        reportError(fileName, id, "projectionCenter は [経度, 緯度] の数値2つで指定してください");
      }
    }

    // 変更理由: 逆向き問題の生成対象が、国名を正確に対応づけられる地図タップ問題か検証するため。
    if (Object.hasOwn(q, "reverse") && q.reverse !== true) {
      reportError(fileName, id, "reverse は true の場合のみ指定できます");
    }
    if (q.reverse === true) {
      reverseQuestions.push({ fileName, id, question: q });
      if (q.type !== "map-tap") {
        reportError(fileName, id, 'reverse を指定する問題の type は "map-tap" である必要があります');
      }
      if (!Array.isArray(q.targetCountries) || q.targetCountries.length !== 1) {
        reportError(fileName, id, "reverse を指定する問題の targetCountries は1か国である必要があります");
      } else {
        const countryName = countries?.[q.targetCountries[0]]?.name;
        if (typeof countryName !== "string" || q.answer !== countryName) {
          reportError(fileName, id, `reverse の answer は対象国の COUNTRIES.name と一致する必要があります（期待値: ${String(countryName)} / 実際: ${String(q.answer)}）`);
        }
      }
      if (Object.hasOwn(q, "reverseQuestion") &&
          (typeof q.reverseQuestion !== "string" || !q.reverseQuestion.trim())) {
        reportError(fileName, id, "reverseQuestion は指定する場合、空でない文字列である必要があります");
      }
    }
  }
}

// 変更理由: 逆向き問題の生成 ID が既存問題 ID と重複しないことを全問題の読み込み後に確認するため。
const generatedReverseIds = new Set();
for (const { fileName, id, question } of reverseQuestions) {
  const reverseId = `${question.id}R`;
  if (seenIds.has(reverseId) || generatedReverseIds.has(reverseId)) {
    reportError(fileName, id, `逆向き問題 ID「${reverseId}」が既存の問題 ID と重複しています`);
  }
  generatedReverseIds.add(reverseId);
}

// 変更理由: 外部の配信元（CDN）から読み込まない約束を守り、手元の部品が実際にあることを確かめるため。
// 自分のページのアドレス（canonical・og:url・og:image）だけは書いてよい。
const OWN_ORIGIN = "https://yatti3g-byte.github.io/";
for (const match of html.matchAll(/(?:https?:)?\/\/[^\s"'`)<>]+/g)) {
  const url = match[0];
  if (url.startsWith(OWN_ORIGIN) || url === "//") continue;
  reportError("index.html", "", `外部のアドレスを読み込まないでください（${url}）。部品やデータは vendor/ に置きます`);
}
const localAssets = [
  ...html.matchAll(/\b(?:src|href)=["'](vendor\/[^"']+)["']/g),
  ...html.matchAll(/["'](vendor\/[^"']+\.json)["']/g),
].map(m => m[1]);
for (const asset of new Set(localAssets)) {
  if (!existsSync(join(root, asset))) reportError("index.html", "", `${asset} がありません`);
}
if (!localAssets.length) reportError("index.html", "", "vendor/ の部品を読み込んでいません");

for (const key of Object.keys(misconceptions || {})) {
  // auto: true のパターンはアプリが自動で判定するので、traps で使われていなくてよい
  if (!usedMisconceptions.has(key) && misconceptions[key]?.auto !== true) reportWarning("data/misconceptions.js", `パターン「${key}」はどの問題の traps でも使われていません`);
}

console.log(`検証対象: ${totalQuestions}問（＋逆向き問題 ${reverseQuestions.length}問） / 単元: ${unitIds.length} / 国データ: ${countryCodes.size}件`);
warnings.forEach(message => console.warn(message));
if (errors.length) {
  errors.forEach(message => console.error(message));
  console.error(`データ検証に失敗しました（${errors.length}件）`);
  process.exitCode = 1;
} else {
  console.log("OK: 問題データに構造上のエラーはありません");
}
