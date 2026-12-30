# GeoDrill

中学社会の世界地理を、地図を見ながら一問一答で練習する学習アプリ。定期テストと高校入試の対策用。日本地理は扱わない（日本地理は LinkChain 側にある）。くわしくは README.md。

このファイルは、AI の種類（Claude・ChatGPT・Codex など）にかかわらず、すべての作業に当てはまる。ルールとちがうことをしたくなったら、やる前に持ち主（yatti3g-byte）に聞く。

## 位置づけ

- **GeoDrill は単独のアプリ。** DugoutTools のアプリでも、StudyDesk のアプリでもない。ページの題名・`og:title`・見出しに「DugoutTools」「StudyDesk」を付けない。ポータル（yatti3g-byte.github.io）では「DugoutTools以外に作っているもの」の欄にリンクだけがある。
- **連続記録・シールドは StudyDesk と共有しない**（2026-12-25 決定）。StudyDesk の保存データ（`thinkTraceStudyV1` など）は読まない・書かない。`/ThinkTrace/shared/` のファイルも読み込まない。同じしくみが必要なときは、GeoDrill の中に作る。
- **LinkChain が GeoDrill の問題を読んでいる。** 下の「ほかのアプリとの約束」を守る。

## 作り方のルール

- **利用者は中学生。** 画面の文言は中学生が読みやすい日本語にする。
- **解説（`point`）は「テストに出るポイント」として表示される。**
  - 正確さを優先する。ただし、正確にしようとして、教科書・入試で問われるキーワードや因果関係（例：「緯線や経線を利用して境界を引いた」「地球温暖化で海面が上昇する」）を消さない。正確さとキーワードの両方を満たす文にする。
  - 誤答の選択肢がなぜ誤りなのか、解説から読み取れるようにする。
  - 1文を長くしすぎない。主語と述語が離れる文は2文に分ける。
  - 人々を職業などで一般化する書き方をしない。
- **答えは1つに決まるようにする。** 誤答の選択肢が、見方によっては正解にもなる問題を作らない（過去の例：「ペルシャ湾岸の産油国」はサウジアラビア以外も当てはまった。イギリスにとっては「標準時子午線」も「本初子午線」と同じになった）。
- **解答前に答えを見せない。** 新しい問題・表示を足すときは、次を確かめる。
  - 地図のラベル・凡例・ツールチップに答えの語が出ていないか。選択肢と同じ語を含むラベルは、解答前は自動で「？」になる（`textRevealsChoice`）。
  - 地図タップ問題（`map-tap`）では、正解の地域を解答前に色付けしない。解答前のズームは州全体まで（`UNIT_TAP_FOCUS`・`tapFocus`）にする。
  - 雨温図・統計グラフ・図法の問題では、都市名・品目名・図法名を解答後に表示する（`place`・`answerFocus`・`answerOverlays`）。
  - 逆向き問題（`isReverse`）では、解答前は国名のツールチップを一切出さない。
- **変わる数字には年と出典を付ける。** 統計（生産量など）と気候の平年値は、出典と年を `stats.source`・`stats.title` やコメントに書く。記憶だけで数字を書かない。
- **外部の配信元（CDN）から読み込まない。** D3・topojson-client・世界地図のデータ（world-atlas）・Tailwind の CSS は `vendor/` に置き、ページはリポジトリ内のファイルだけで動く。フォントは端末にある日本語フォントを使う。`index.html` に外部のアドレスを書くと `node scripts/validate-data.mjs` が止まる（自分のページのアドレス `https://yatti3g-byte.github.io/` だけは書いてよい）。
- **新しいライブラリ・ビルドを足さない。** 例外は Tailwind の CSS の生成だけ（2026-12-25 決定）。
  - `index.html` の Tailwind のクラスを足した・変えたときは、`sh scripts/build-css.sh` を実行して、生成された `vendor/tailwind.css` も一緒にコミットする。CI が、生成し直した結果と同じかを確かめる。
  - `vendor/` のファイルは手で編集しない。バージョンを上げるときは、それだけを目的にした PR にする（`vendor/README.md`）。
- **ダイアログに `alert`・`confirm` を新しく使わない。** ダイアログは右上の ✕・戻る・Esc・外側で閉じる（`dialog.js` がすべての `<dialog>` に効く）。入力や確認の画面には `data-form` を付け、外側では閉じないようにする。
- **更新日**：画面に関わるファイルを変えたら、ページの一番下の「更新日」を作業した日（日本時間、`YYYY-MM-DD`）に直す。公開中の画面が新しい版かを、スマホで確かめるため。直し忘れは `scripts/check-updated.mjs` が PR で止める。
- **AI相談（`makeAiPrompt`）**：アプリの中に AI を組み込まない。相談文は共有シート（`navigator.share`）かコピーで渡し、送るかどうかは本人が決める。
  - 共有の前に、何を入れるかと「AIを使うときは、そのサービスの年齢のルールを守り、おうちの人と相談してから使おう。」を確かめる画面（`#ai-consult-dialog`）を出す。
  - 相談文には保存データ（JSON）をそのまま入れず、まとめだけを入れる。学習記録のまとめは3000字まで（`AI_SUMMARY_MAX`）。名前など本人を特定できる情報は入れない。
  - 解答前に答えを見せないルールは相談文にも当てはまる。まだ答えていない問題の正解・都市名・品目名などを入れない。その問題の知識（逆向き問題を含む）は、要復習・くり返しているまちがいの一覧からも外す（`aiHiddenKnowledgeKey`）。
  - 特定の AI サービスのアドレスは書かない（外部のアドレスの禁止と同じ）。

## 保存データ（学習記録）

- 保存キーは `geoDrillState_v1`（localStorage）だけ。キー名は変えない。
- 形：`{ wrongIds: [問題id…], clearedIds: [問題id…], stats: { totalSolved, totalCorrect }, history: { 問題id: { correct, wrong, okDays?, ngDay?, wrongPicks? } } }`
  - `okDays`：正解した日（端末の日付 `YYYY-MM-DD`。新しい順に最大5日）。`ngDay`：最後にまちがえた日。定着の判定に使う（2026-12-25 追加）。
  - `okDays` がない古い記録で、最後の答えが正解だった問題は「前のどこかの日に正解」（`0000-00-00`）とみなす。
  - `wrongPicks`：まちがえたときに選んだ答えと回数（`{ 選んだ答え: 回数 }`。最大10種類。地図タップではタップした国の名前）。同じまちがいのくり返しを知らせるのに使う（2026-12-25 追加）。
- 古いキー `worldGeoState_v2`・`worldGeoState_v1` からの読み込み（`loadUserStateUnsafe`）は消さない。
- 形を変えるときは、キー名を変えずに、読み込み時に古い形を新しい形に直す処理を入れる。記録を消さない。
- **バックアップ**（`backup.js`）：記録をファイルに書き出し、ファイルから戻す。形は `{ format: "geodrill-backup", version: 1, exportedAt, state }`。保存キーは増やさず、読み込む前の記録はページを開いている間だけ持つ。記録の形を変えるときは `backup.js` の `isState` と `scripts/test-backup.mjs` も直し、書き出し済みのファイルを読めるようにする。
- **定着の判定**（`getMastery`）：元の問題と逆向き問題（`A3` と `A3R`）は同じ1つの知識。その知識の問題すべてに、最後のまちがいより後に正解すると定着候補、定着候補になった日より後の日にもう一度正解すると定着。判定は記録から毎回計算し、状態そのものは保存しない。
- **公開した問題の id は消さない・変えない。** 学習記録のキーであり、LinkChain も id で問題を参照している。問題をやめるときは、持ち主に相談する。
- 逆向き問題の id は、元の問題の id に `R` を付けたもの（例：`A3R`）。この id も記録に残るので、元の問題の `reverse: true` を外すときは持ち主に相談する。

## ほかのアプリとの約束（LinkChain）

LinkChain（別リポジトリ・同じアドレス）は、GeoDrill の次のものを読んでいる。ここを変えると LinkChain が壊れる。

| 使うもの | 場所・形 |
|---|---|
| 問題データのファイル | `/GeoDrill/data/{basics,asia,europe,africa,northAmerica,southAmerica,oceania,timeProjection}.js` |
| 問題の配列 | 各ファイルのトップレベルの `const` 配列。変数名はファイル名と同じ（例：`asia.js` → `const asia`） |
| 問題の項目 | `{ id, type: "choice", question, choices, answer, point, unitName }`。LinkChain は `type: "choice"` の問題だけを使い、問題文に「地図で示」「地図上」「この雨温図」「図の」「下の図」を含む問題は使わない |
| 問題の id | LinkChain では `geo:<GeoDrill の id>`。どの問題を使うかは LinkChain の `chains.js` に id で書かれている |

- 上の8ファイルの名前・変数名を変えない。ファイルを分ける・まとめるときは、LinkChain も同じ時期に直す。
- 新しいデータファイルを足すのは問題ない（LinkChain は読まないだけ）。
- **単元を直接開くリンク**：`/GeoDrill/?unit=<UNITS の id>`（例：`?unit=asia`）で、その単元の問題がすぐに始まる（`startUnitFromAddress`）。ほかのアプリからリンクするので、`UNITS` の id と `unit` という名前を変えない。知らない id のときはホーム画面を出す。
- LinkChain は GeoDrill の学習記録（`geoDrillState_v1`）を読まない（2026-12-26 から）。画面に「まちがえた問題が LinkChain でも復習に出る」と書かない。
- 約束に関わる変更をしたときは、LinkChain のフォルダで `node tools/check.mjs ../ThinkTrace ../GeoDrill` を実行して確かめる。GitHub Actions も、すべての PR でこのチェックを動かす（LinkChain の CI も毎週動かしている）。
- LinkChain が使っている問題をやめる・id を変えるときは、先に LinkChain の `chains.js` からその問題を外して、マージしてから変える（順番が逆だと、このチェックが止める）。

## 問題データの形

- 問題は `data/<単元>.js` に置き、`index.html` の `<script src="data/…">`・`UNITS`・`QUESTIONS`（`...単元名` の並び）の3か所に登録する。
- 共通の項目：`id`・`unit`（UNITS の id と同じ）・`unitName`・`type`・`question`・`choices`（4つ）・`answer`（choices の1つ）・`point`。
- `type` は `choice`・`map-tap`・`climate`・`stats`・`projection` のどれか。
  - `map-tap`：`targetCountries`（国コード）または `targetRegion` が必要。国コードは `data/countries.js` のキー（ISO 3166-1 の数字3桁）。
  - `climate`：`climate.temp`・`climate.precip`（各12か月）。
  - `stats`：`stats.title`・`stats.unit`・`stats.source`・`stats.items`（[国名, 数値] の配列）。
  - `projection`：`projection`（`mercator`・`azimuthal`・`equalEarth`）。
- 誤答を毎回選び直すときは `pool`（`data/pools.js` の候補群の名前）を付ける。答えと紛らわしく正解にもなりうる語は `poolExclude` で外す。
- 誤答が典型的な思い違いにあたるときは `traps: { "誤答": "パターンのキー" }` を付ける。パターン（名前・理由・見方）は `data/misconceptions.js` に置く。
  - 「なぜその誤答を選んでしまうのか」をはっきり説明できる誤答だけに付ける。当てずっぽうの誤答には付けない。
  - 誤答は、その問題の `choices` か `pool` の候補にある語にする。正解には付けない。
  - パターンの理由と見方も、解説（`point`）と同じく、正確さと入試のキーワードの両方を満たす文にする。
  - 地図タップ問題と逆向き問題のまちがいは、`traps` に書かなくても、正解の国との関係から自動で分類する（`auto: true` のパターン。`getMapTrapKey`）。となりの国（地図データで国境を共有し、同じ州）・同じ州の別の国・ちがう州の国の3つ。問題に `traps` があれば、そちらを優先する。
- 逆向き問題を作るときは `reverse: true` を付ける。`map-tap` で `targetCountries` が1か国、`answer` が `data/countries.js` の国名と完全に一致する問題だけに付けられる。
- データの形は `node scripts/validate-data.mjs` が確かめる（GitHub Actions でも PR ごとに動く）。

## 作業の流れ

- `main` には直接 push しない。ブランチを作って PR を出す。マージは持ち主（yatti3g-byte）がする。マージは「Squash and merge」で行う。
- 1つの PR では1つの目的だけを扱う（例：逆向き問題の追加と、解説の見直しを同じ PR に入れない）。
- PR を出す前に、手元で `node scripts/validate-data.mjs` を通す。`index.html` のクラスを変えたときは `sh scripts/build-css.sh` も実行する。
- 画面（`index.html`）を変えたときは、ブラウザで実際に動かす。スマホ幅（390px）で、はみ出し・エラーがないか確かめる。
- LinkChain との約束に関わる変更をしたときは、上の LinkChain のチェックも通す。
- チェックが失敗することを確かめるためにデータをわざと壊すときは、手元だけで試して元に戻す。壊した状態をコミット・push しない。
- PR の説明は日本語で、目的・変更内容・確かめたことを書く（`.github/pull_request_template.md` の形）。**実際にやった確認だけにチェックを付ける。** できなかった確認は「できなかった」と書く。
- ルールを変えたら、`AGENTS.md` と `README.md` も合わせて直す。

## AI どうしの分担

- **原本は GitHub に置く。** 大きめの作業は Brief の Issue（`.github/ISSUE_TEMPLATE/brief.yml`）を先に作り、PR の説明に `Closes #番号` と書く。どの AI も、要約ではなく Brief・`CLAUDE.md`・差分をじかに読む。小さな直しは、PR の説明の「目的」を原本とする。
- **PR はまず下書き（Draft）で出す。** GitHub Actions の検査がすべて成功してから「Ready for review」にする（検査に落ちて直すたびに、レビューの回数を使わないため）。検査に落ちたら、下書きのまま直す。自分で切りかえられない AI は、検査が成功したことを持ち主に伝えて、切りかえてもらう。
- **レビューは自動で最大2回**（`.github/workflows/ai-review.yml`）。直すのは、持ち主が PR に `@claude 直して` と書いたときだけ（`.github/workflows/ai-fix.yml`）。AI どうしで自動の往復をさせない。下書きの PR は数えない。上限のあとにもう一度見せるときは `@claude レビューして` と書く。
- **1つのアプリで同時に作る AI は1つ。** muse・Grok などの指摘は参考で、直すかどうかは持ち主が決める。Claude・ChatGPT・muse・Grok はマージしない。
- **秘密のことは Issue・PR に書かない。** このリポジトリは公開されている。
