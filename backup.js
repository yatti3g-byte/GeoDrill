// GeoDrill の記録のバックアップ（ファイルの中身を作る・確かめる）
// - ここでは localStorage にさわらない。保存と画面は index.html が受け持つ。
// - ファイルの形：{ format: "geodrill-backup", version: 1, exportedAt: 書き出した日時, state: 記録 }
// - 形がちがう記録を保存するとアプリが動かなくなるので、読み込む前に必ず parse() で確かめる。
// - 知らない項目は消さずに残す（あとから項目を足した記録も、そのまま戻せるように）。
const GeoDrillBackup = (() => {
  "use strict";
  const FORMAT = "geodrill-backup", VERSION = 1;
  const MAX_SIZE = 1024 * 1024; // 1MB（ふつうの記録は数十KB）
  const isObj = v => !!v && typeof v === "object" && !Array.isArray(v);
  const isCount = v => Number.isInteger(v) && v >= 0;
  const isStrings = v => Array.isArray(v) && v.every(x => typeof x === "string");
  const optional = (v, test) => v === undefined || test(v);

  const isDay = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const isRecord = r => isObj(r) && isCount(r.correct) && isCount(r.wrong)
    && optional(r.okDays, v => Array.isArray(v) && v.every(isDay))
    && optional(r.ngDay, isDay)
    && optional(r.wrongPicks, v => isObj(v) && Object.values(v).every(isCount));
  const isState = s => isObj(s) && isStrings(s.wrongIds) && isStrings(s.clearedIds)
    && isObj(s.stats) && isCount(s.stats.totalSolved) && isCount(s.stats.totalCorrect)
    && isObj(s.history) && Object.values(s.history).every(isRecord);

  function create(state, now = new Date()) {
    return JSON.stringify({ format: FORMAT, version: VERSION, exportedAt: now.toISOString(), state }, null, 1);
  }
  function fileName(now = new Date()) {
    const two = n => String(n).padStart(2, "0");
    return `geodrill-backup-${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}.json`;
  }
  // 正しければ { ok: true, state, exportedAt }、ちがえば { ok: false, error: 画面に出す文 }
  function parse(text) {
    const bad = error => ({ ok: false, error });
    if (typeof text !== "string" || text.length > MAX_SIZE) return bad("ファイルが大きすぎて読み込めません。");
    let file;
    try { file = JSON.parse(text.replace(/^\uFEFF/, "")); } catch (e) { return bad("GeoDrillの記録のファイルではないか、中身がこわれています。"); }
    if (!isObj(file) || file.format !== FORMAT) return bad("GeoDrillの記録のファイルではありません。");
    if (file.version !== VERSION) return bad("このファイルの形には対応していません。ページを開き直してから、もう一度ためしてください。");
    if (!isState(file.state)) return bad("ファイルの中身がこわれているので、読み込めません。");
    const time = typeof file.exportedAt === "string" ? new Date(file.exportedAt) : null;
    return { ok: true, state: file.state, exportedAt: time && !Number.isNaN(time.getTime()) ? time : null };
  }
  return { MAX_SIZE, create, fileName, parse };
})();
