# GeoDrill

中学社会の世界地理を、地図を見ながら一問一答で練習する無料の学習アプリです。定期テストと高校入試の対策用で、「場所と理由をセットで覚える」ことをめざしています。

公開ページ：https://yatti3g-byte.github.io/GeoDrill/

登録・インストールは不要で、ブラウザだけで動きます。日本地理は扱いません（日本地理は LinkChain で練習できます）。

## 特徴

- **地図と連動した問題**：問題が出ると、地図が対象の地域へ自動でズームし、山脈・河川・風向き・地点などを描き込みます。
- **いろいろな問題形式**
  - 4択問題
  - 地図タップ問題：国や地域を地図でタップして答える。4択にも切り替えられる
  - 逆向き問題：地図で色をつけた国の名前を答える（地図タップ問題から自動で作る）
  - 雨温図の読み取り
  - 統計グラフの読み取り：生産量の上位国から産物を見分ける
  - 図法の異なる世界地図：メルカトル図法・正距方位図法・正積図法
- **解答前に答えを見せない**：地図のラベルや凡例に答えの語が出る場合は、解答するまで「？」で伏せます。
- **毎回ちがう誤答**：同じ種類の語（山脈・河川・気候など）から誤答を選び直すので、消去法で覚えにくくしています。
- **弱点復習**：まちがえた問題と、正答率80%未満の問題を優先して出し直します。
- **ひっかかりやすいパターン**：時差・地図の図法・雨温図の問題では、選んだ誤答がよくある思い違い（例：東経と西経を引き算した、南半球の季節が逆なのを見落とした）にあたるとき、その理由と見方を出します。ホーム画面には、よくひっかかるパターンを表示します。
- **くり返しているまちがい**：まちがえたときに選んだ答えを記録し、同じ答えで2回以上まちがえると知らせます。ホーム画面にも、くり返している組み合わせを表示します。
- **定着の判定**：知識ごとに「未着手 → 学習中 → 定着候補 → 定着」（まちがえると要復習）で進み具合を見られます。国を地図で探す問題とその国の名前を答える問題は、同じ1つの知識です。すべてに正解すると定着候補、次の日以降の「今日の確認」でもう一度正解すると定着です。

## 単元と問題数

| 単元 | データ | 問題数 |
|---|---|---|
| 世界の姿・緯度経度 | `data/basics.js` | 10（＋逆向き2） |
| 時差と地図の図法 | `data/timeProjection.js` | 11 |
| 世界の気候（雨温図） | `data/climate.js` | 9 |
| アジア州 | `data/asia.js` | 10（＋逆向き3） |
| ヨーロッパ州 | `data/europe.js` | 10（＋逆向き2） |
| アフリカ州 | `data/africa.js` | 10（＋逆向き4） |
| 北アメリカ州 | `data/northAmerica.js` | 10（＋逆向き3） |
| 南アメリカ州 | `data/southAmerica.js` | 10（＋逆向き4） |
| オセアニア州 | `data/oceania.js` | 10（＋逆向き3） |
| 統計資料の読み取り | `data/stats.js` | 5 |

合計95問と、そこから自動で作る逆向き問題21問で、116問です。

## データの扱い

- 学習の記録は、使っているブラウザの localStorage（キー：`geoDrillState_v1`）だけに保存します。外部には送りません。
- 外部の配信元（CDN）からは何も読み込みません。地図を描く部品（D3・topojson-client）、世界地図のデータ（world-atlas。元データは Natural Earth）、画面のデザイン（Tailwind CSS で生成した CSS）は、すべて `vendor/` に置いています（出どころとライセンスは `vendor/README.md`）。フォントは端末にある日本語フォントを使います。
- ページは GitHub Pages で配信しています。

## ファイル構成

| ファイル | 内容 |
|---|---|
| `index.html` | 画面とアプリの処理（HTML・CSS・JavaScript） |
| `data/<単元>.js` | 単元ごとの問題データ |
| `data/countries.js` | 国コード（ISO 3166-1 の数字3桁）と日本語の国名・州 |
| `data/pools.js` | 誤答を選び直すための候補群 |
| `data/misconceptions.js` | ひっかかりやすいパターン（思い違いの名前・理由・見方） |
| `vendor/` | 地図を描く部品・世界地図のデータ・生成した CSS（`vendor/README.md`） |
| `scripts/validate-data.mjs` | 問題データのチェック（外部のアドレスを書いていないかも確かめる） |
| `scripts/build-css.sh`・`scripts/tailwind.input.css` | `vendor/tailwind.css` を生成する（開発時だけ） |
| `scripts/og-image.html` | SNS 用の画像 `og.jpg` の元になるページ |
| `.github/workflows/validate-data.yml` | PR ごとにチェックを動かす設定（データのチェックと、CSS が最新かの確認） |
| `CLAUDE.md`・`AGENTS.md` | 作業のルール（AI で作業するときも同じ） |

## 問題を追加・修正するとき

1. `CLAUDE.md` の「作り方のルール」と「問題データの形」を読む。
2. `data/<単元>.js` を直す。新しい単元は、`index.html` の `<script src="data/…">`・`UNITS`・`QUESTIONS` にも登録する。
3. 手元でチェックを通す。`index.html` のクラスを変えたときは、CSS も作り直す。

```sh
node scripts/validate-data.mjs
sh scripts/build-css.sh   # index.html のクラスを変えたときだけ（Node.js と npm が必要）
```

PR を出すと、GitHub Actions でも同じチェックが動きます。

## ほかのアプリとの関係

- **LinkChain**（https://yatti3g-byte.github.io/LinkChain/）は、GeoDrill の問題データのうち次の8ファイル（`basics`・`asia`・`europe`・`africa`・`northAmerica`・`southAmerica`・`oceania`・`timeProjection`）と、まちがえた問題の記録（`geoDrillState_v1.wrongIds`）を読んで出題に使っています。`climate.js`・`stats.js` は読みません。ファイル名・変数名・問題の id・記録の形を変えるときは、`CLAUDE.md` の「ほかのアプリとの約束」を確かめてください。
- GeoDrill は DugoutTools・StudyDesk とは別のアプリです。連続記録などは共有していません。
