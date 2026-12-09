// 変更理由: 単元ごとの保守性を高めるため、アフリカ州の問題群を独立ファイルへ分離
const africa = [
  {
    id: "AF1",
    unit: "africa",
    unitName: "アフリカ州",
    type: "choice",
    question: "アフリカ大陸の北部に広がる、世界最大の砂漠は何ですか？",
    choices: ["サハラ砂漠", "ゴビ砂漠", "ナミブ砂漠", "カラハリ砂漠"],
    answer: "サハラ砂漠",
    highlightCountries: ["012", "434", "818", "466", "562", "148"],
    overlays: [{ type: "label", lon: 13, lat: 23, text: "サハラ砂漠（世界最大）", color: "#b45309" }],
    focus: { lon: 15, lat: 22, scale: 2.6 },
    point: "サハラ砂漠の面積は約900万㎢で、アメリカ合衆国とほぼ同じ広さがあります。北アフリカは乾燥帯とイスラム教が中心です。"
  },
  {
    id: "AF2",
    unit: "africa",
    unitName: "アフリカ州",
    type: "choice",
    question: "アフリカ東部を北上し、エジプトを通って地中海に注ぐ世界最長クラスの河川（青線）は何ですか？",
    choices: ["ナイル川", "コンゴ川", "ニジェール川", "ザンベジ川"],
    answer: "ナイル川",
    highlightCountries: ["818", "729", "800"],
    overlays: [{ type: "river", coords: [[32, 1], [32.5, 15.5], [32.5, 24], [31, 31]], label: "ナイル川" }],
    focus: { lon: 31, lat: 20, scale: 3.0 },
    point: "エジプトは国土のほとんどが砂漠ですが、ナイル川の水を利用した灌漑農業によって古くから文明が栄えました。"
  },
  {
    id: "AF3",
    unit: "africa",
    unitName: "アフリカ州",
    type: "map-tap",
    question: "ギニア湾岸に位置し、カカオ豆の生産が世界一（コートジボワールに次ぐ産地）である国はどこですか？",
    choices: ["ガーナ", "エジプト", "ケニア", "南アフリカ共和国"],
    answer: "ガーナ",
    targetCountries: ["288"],
    highlightCountries: ["288", "384"],
    focus: { lon: -2, lat: 8, scale: 4.2 },
    point: "特定の農産物や鉱産資源の輸出に頼る経済を「モノカルチャー経済」といい、国際価格の変動を受けやすい課題があります。"
  },
  {
    id: "AF4",
    unit: "africa",
    unitName: "アフリカ州",
    type: "map-tap",
    question: "アフリカ大陸の最南端に位置し、金やプラチナ・レアメタルなどの鉱産資源が豊富な国はどこですか？",
    choices: ["南アフリカ共和国", "ナイジェリア", "エチオピア", "モロッコ"],
    answer: "南アフリカ共和国",
    targetCountries: ["710"],
    highlightCountries: ["710"],
    focus: { lon: 24, lat: -29, scale: 3.5 },
    point: "南アフリカ共和国はアフリカ最大の工業国であり、かつてアパルトヘイト（人種隔離政策）が行われていた歴史も重要です。"
  },
  {
    id: "AF5",
    unit: "africa",
    unitName: "アフリカ州",
    type: "choice",
    question: "アフリカの多くの国の国境線が直線的になっている主な理由は何ですか？",
    choices: ["ヨーロッパ諸国による植民地支配の名残", "砂漠が多く測量できなかったため", "緯線や経線に合わせて独立したため", "古代王国の境界をそのまま使ったため"],
    answer: "ヨーロッパ諸国による植民地支配の名残",
    targetRegion: "AFRICA",
    focus: { lon: 20, lat: 5, scale: 2.2 },
    point: "19世紀末に欧米列強が民族の分布を無視して緯線・経線で領土を分割したため、直線的な国境線が多くなっています。"
  }
];