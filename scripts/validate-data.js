// 問題データの整合性チェック（node scripts/validate-data.js）
// 変更理由: 問題数が増えても、答えの入れ忘れや国コードの誤りを機械的に見つけられるようにするため
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dataDir = path.join(__dirname, "..", "data");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const files = [...html.matchAll(/<script src="data\/([\w]+)\.js"><\/script>/g)].map(m => m[1]);

const ctx = {};
vm.createContext(ctx);
for (const f of files) {
  const src = fs.readFileSync(path.join(dataDir, `${f}.js`), "utf8");
  vm.runInContext(`${src}\nthis.${f} = typeof ${f} !== "undefined" ? ${f} : undefined;`, ctx);
}
const COUNTRIES = vm.runInContext("COUNTRIES", ctx);
const CHOICE_POOLS = vm.runInContext("CHOICE_POOLS", ctx);
const unitIds = [...html.matchAll(/\{ id: "(\w+)", name:/g)].map(m => m[1]);

const errors = [];
const ids = new Set();
const TYPES = ["choice", "map-tap", "climate", "stats", "projection"];
let total = 0;

for (const f of files) {
  const list = ctx[f];
  if (!Array.isArray(list) || f === "countries" || f === "pools") continue;
  for (const q of list) {
    total++;
    const where = `${f}.js ${q.id}`;
    if (ids.has(q.id)) errors.push(`${where}: id が重複しています`);
    ids.add(q.id);
    if (!unitIds.includes(q.unit)) errors.push(`${where}: unit "${q.unit}" が UNITS にありません`);
    if (!TYPES.includes(q.type)) errors.push(`${where}: 未知の type "${q.type}"`);
    if (!Array.isArray(q.choices) || q.choices.length !== 4) errors.push(`${where}: choices は4つ必要です`);
    if (new Set(q.choices).size !== q.choices.length) errors.push(`${where}: choices が重複しています`);
    if (!q.choices.includes(q.answer)) errors.push(`${where}: answer が choices に含まれていません`);
    if (!q.point) errors.push(`${where}: point（解説）がありません`);
    if (q.pool) {
      if (!CHOICE_POOLS[q.pool]) errors.push(`${where}: pool "${q.pool}" が存在しません`);
      if ((q.poolExclude || []).includes(q.answer)) errors.push(`${where}: answer が poolExclude に入っています`);
    }
    const codes = [...(q.targetCountries || []), ...(q.highlightCountries || []), ...(q.insetHighlight || [])];
    codes.forEach(c => { if (!COUNTRIES[c]) errors.push(`${where}: 国コード ${c} が COUNTRIES にありません`); });
    if (q.type === "map-tap" && !q.targetCountries && !q.targetRegion) errors.push(`${where}: map-tap には targetCountries か targetRegion が必要です`);
    if (q.type === "map-tap" && q.targetCountries) {
      // 地図タップの答えの国名が選択肢と一致しないと、タップしても正解扱いにならない表示になる
      const names = q.targetCountries.map(c => COUNTRIES[c]?.name);
      if (!names.some(n => q.answer.startsWith(n) || n?.startsWith(q.answer))) {
        errors.push(`${where}: 地図タップの答え "${q.answer}" と国名 ${names.join("/")} が一致しません（大陸名などなら問題なし）`);
      }
    }
    if (q.type === "climate" && (q.climate?.temp?.length !== 12 || q.climate?.precip?.length !== 12)) errors.push(`${where}: 雨温図データは12か月分必要です`);
    if (q.type === "stats" && !(q.stats?.items?.length && q.stats.source)) errors.push(`${where}: 統計グラフには items と source が必要です`);
  }
}

const warnings = errors.filter(e => e.includes("問題なし"));
const fatal = errors.filter(e => !e.includes("問題なし"));
console.log(`問題数: ${total}`);
warnings.forEach(w => console.log(`注意: ${w}`));
if (fatal.length) {
  fatal.forEach(e => console.error(`エラー: ${e}`));
  process.exit(1);
}
console.log("OK: データに問題は見つかりませんでした");
