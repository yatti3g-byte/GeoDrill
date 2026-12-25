# vendor（外部の部品とデータ）

GeoDrill は、ページを開くときに外部の配信元（CDN）から何も読み込みません。
使っている部品とデータは、すべてこのフォルダに置いています。

| ファイル | 中身 | もと | ライセンス |
|---|---|---|---|
| `d3-7.9.2.min.js` | 地図とグラフを描く部品 D3 | npm `d3@7.9.2` の `dist/d3.min.js` | ISC（`licenses/d3-LICENSE.txt`） |
| `topojson-client-3.1.0.min.js` | 地図データ（TopoJSON）を読む部品 | npm `topojson-client@3.1.0` の `dist/topojson-client.min.js` | ISC（`licenses/topojson-client-LICENSE.txt`） |
| `world-atlas-2.0.2-countries-110m.json` | 世界の国境の地図データ（1:1億1000万） | npm `world-atlas@2.0.2` の `countries-110m.json` | ISC（`licenses/world-atlas-LICENSE.txt`）。元データは Natural Earth（パブリックドメイン） |
| `tailwind.css` | 画面のデザイン（Tailwind CSS v3.4.19 で生成） | `sh scripts/build-css.sh` で生成 | MIT（`licenses/tailwindcss-LICENSE.txt`） |

## ルール

- ファイルは手で編集しない。
- `tailwind.css` は、`index.html` で使っているクラスだけを集めて生成したもの。`index.html` のクラスを足した・変えたときは `sh scripts/build-css.sh` を実行し、生成された `tailwind.css` も一緒にコミットする。CI が、生成し直した結果と同じかを確かめる。
- 部品やデータのバージョンを上げるときは、それだけを目的にした PR にする。ファイル名のバージョンも合わせて変え（古いファイルがブラウザに残って使われないようにするため）、地図とグラフの表示をブラウザで確かめる。
- 地図データを変えると国のコード（`data/countries.js` のキー）がずれることがある。変えたときは `node scripts/validate-data.mjs` と、地図タップ問題の判定を確かめる。
