# AGENTS.md

Claude 以外の AI（Codex・ChatGPT など）のためのルールの入口です。ルールの本体は `CLAUDE.md` にあり、AI の種類にかかわらず当てはまります。

- **Codex など、`AGENTS.md` に対応したコーディングエージェント**：作業を始めるときに、このファイルを自動で読みます。
- **ふつうの ChatGPT（チャット）など、`AGENTS.md` を自動で読まない AI**：作業を頼む人が「`AGENTS.md` と `CLAUDE.md` を読んでから作業して」と指示してください。
- **Claude**：`CLAUDE.md` を自動で読みます。

作業の前に `CLAUDE.md` と `README.md` を読んでください。ルールとちがうことをしたくなったら、やる前に持ち主（yatti3g-byte）に聞いてください。

## とくに大事なこと（くわしくは CLAUDE.md）

- **GeoDrill は単独のアプリ。** DugoutTools・StudyDesk の名前を付けない。連続記録は StudyDesk と共有しない。StudyDesk の保存データと `/ThinkTrace/shared/` は使わない。
- **学習の記録を消さない。** 保存キー `geoDrillState_v1` の名前を変えない。形を変えるときは、古い形を直す読み込み処理を入れる。公開した問題の id を消さない・変えない。 `history` の `okDays`・`ngDay`（定着の判定に使う正解・まちがいの日）と `wrongPicks`（まちがえたときに選んだ答え）も消さない。形を変えるときは `backup.js` も直し、書き出し済みのバックアップを読めるようにする。
- **LinkChain が GeoDrill を読んでいる。** `data/{basics,asia,europe,africa,northAmerica,southAmerica,oceania,timeProjection}.js` のファイル名・変数名、問題の id を変えない。関わる変更をしたら、LinkChain の `node tools/check.mjs ../ThinkTrace ../GeoDrill` で確かめる。LinkChain は学習記録を読まないので、画面に「LinkChain でも復習に出る」と書かない。
- **解説は「テストに出るポイント」。** 正確にしても、入試で問われるキーワードと因果関係は残す。
- **ひっかかりやすいパターン（`traps`）は、理由をはっきり説明できる誤答だけに付ける。** パターンの文は `data/misconceptions.js` に置く。
- **答えは1つに決める。解答前に答えを見せない**（地図のラベル・凡例・ツールチップ・ズーム・図の説明）。
- **外部の配信元（CDN）から読み込まない。** 部品とデータは `vendor/` に置く。新しいライブラリ・ビルドは足さない（例外は Tailwind の CSS の生成だけ）。`index.html` のクラスを変えたら `sh scripts/build-css.sh` を実行し、`vendor/tailwind.css` もコミットする。
- **AI相談の相談文にも、解答前に答えを入れない。** 保存データをそのまま入れず、まとめだけ（3000字まで）にする。共有の前に、年齢のルールとおうちの人との相談を伝える画面を出す。
- **画面に関わるファイルを変えたら、ページの一番下の「更新日」を直す。** 直し忘れは検査で止まる。
- **ダイアログの閉じ方は `dialog.js` でそろえる。** ✕・戻る・Esc・外側で閉じる。入力や確認の画面（`data-form`）は、外側では閉じない。
- **1つの PR では1つの目的だけ。** `main` に直接 push しない。
- **PR に結びついた Brief の Issue があれば、作業の前に必ず読む。** 分担とレビューの回数は `CLAUDE.md` の「AI どうしの分担」に従う。
- PR はまず下書き（Draft）で出し、GitHub Actions の検査がすべて成功してから「Ready for review」にする。
- **確認はやった分だけ書く。** できなかった確認は「できなかった」と書く。わざとデータを壊すテストは手元だけで行い、コミットしない。

## PR を出す前に、手元で通すチェック

```sh
node scripts/validate-data.mjs
node scripts/test-backup.mjs
sh scripts/build-css.sh   # index.html のクラスを変えたときだけ
```

画面（`index.html`）を変えたときは、ブラウザのスマホ幅（390px）でも動かして確かめてください。
