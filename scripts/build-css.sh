#!/bin/sh
# vendor/tailwind.css を作り直す（開発時だけ使う。ページを開くときには使わない）。
# index.html で使っている Tailwind のクラスだけを集めた CSS を生成する。
# index.html のクラスを足した・変えたときは、これを実行して vendor/tailwind.css もコミットする。
# CI（.github/workflows/validate-data.yml）は、生成し直した結果が vendor/tailwind.css と同じかを確かめる。
# 使い方：sh scripts/build-css.sh（リポジトリのいちばん上のフォルダで実行。Node.js と npm が必要）
set -eu
cd "$(dirname "$0")/.."
# バージョンを固定する（CDN で使っていた Tailwind v3 系）。上げるときは、見た目が変わらないか確かめる。
npx --yes tailwindcss@3.4.19 \
  --input scripts/tailwind.input.css \
  --output vendor/tailwind.css \
  --content ./index.html \
  --minify
