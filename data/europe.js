// 変更理由: 単元ごとの保守性を高めるため、ヨーロッパ州の問題群を独立ファイルへ分離
const europe = [
  {
    id: "E1",
    unit: "europe",
    unitName: "ヨーロッパ州",
    type: "choice",
    question: "ヨーロッパが高緯度のわりに冬でも温暖なのは、暖流の北大西洋海流と何という風の影響ですか？",
    choices: ["偏西風", "季節風", "貿易風", "極東風"],
    answer: "偏西風",
    targetRegion: "EUROPE",
    overlays: [
      { type: "arrow", from: [-25, 45], to: [5, 52], color: "#f97316", label: "偏西風＋暖流" },
      { type: "arrow", from: [-20, 38], to: [10, 46], color: "#f97316", label: "" }
    ],
    focus: { lon: 5, lat: 50, scale: 2.8 },
    point: "「北大西洋海流（暖流）」の上を吹く「偏西風」が暖かい空気を運ぶため、西岸海洋性気候となり冬も温暖です。"
  },
  {
    id: "E2",
    unit: "europe",
    unitName: "ヨーロッパ州",
    type: "choice",
    question: "イタリアの北部にそびえ、スイスやフランスにもまたがる険しい山脈は何ですか？",
    choices: ["アルプス山脈", "ピレネー山脈", "ウラル山脈", "スカンディナビア山脈"],
    answer: "アルプス山脈",
    highlightCountries: ["380", "756", "250", "040"],
    overlays: [{ type: "mountain", coords: [[6, 45], [10, 46.5], [14, 47]], label: "アルプス山脈" }],
    focus: { lon: 10, lat: 46, scale: 4.2 },
    point: "アルプス山脈は新期造山帯に属し、氷河によって削られた険しい地形（U字谷やホルン）が見られます。"
  },
  {
    id: "E3",
    unit: "europe",
    unitName: "ヨーロッパ州",
    type: "map-tap",
    question: "ルール工業地帯を有し、EU（ヨーロッパ連合）の経済を牽引する国はどこですか？",
    choices: ["ドイツ", "フランス", "イギリス", "イタリア"],
    answer: "ドイツ",
    targetCountries: ["276"],
    highlightCountries: ["276"],
    focus: { lon: 10, lat: 51, scale: 4.0 },
    point: "ドイツは石炭が豊富なルール地方を中心に重化学工業が発達し、現在は自動車や環境技術が世界トップクラスです。"
  },
  {
    id: "E4",
    unit: "europe",
    unitName: "ヨーロッパ州",
    type: "choice",
    question: "アルプス山脈に源を発し、ドイツなどを経て北海に注ぐ国際河川（青線）は何ですか？",
    choices: ["ライン川", "ドナウ川", "テムズ川", "セーヌ川"],
    answer: "ライン川",
    highlightCountries: ["276", "528", "756"],
    overlays: [{ type: "river", coords: [[8.5, 47.5], [8, 50], [6.5, 51.5], [4.5, 52]], label: "ライン川" }],
    focus: { lon: 7, lat: 50, scale: 4.5 },
    point: "ライン川は複数の国を流れる「国際河川」で、河口のロッテルダム（オランダ）はヨーロッパ最大の貿易港です。"
  },
  {
    id: "E5",
    unit: "europe",
    unitName: "ヨーロッパ州",
    type: "choice",
    question: "南ヨーロッパの地中海沿岸では、夏に乾燥するため何の栽培が盛んですか？",
    choices: ["オリーブやぶどう", "稲（米）", "小麦ととうもろこし", "天然ゴム"],
    answer: "オリーブやぶどう",
    highlightCountries: ["724", "380", "300"],
    focus: { lon: 14, lat: 41, scale: 3.5 },
    point: "地中海性気候は「夏に高温・乾燥、冬に温暖・少雨」が特徴で、乾燥に強いオリーブやぶどう（地中海式農業）が盛んです。"
  }
];