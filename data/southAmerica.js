// 変更理由: 単元ごとの保守性を高めるため、南アメリカ州の問題群を独立ファイルへ分離
const southAmerica = [
  {
    id: "SA1",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "choice",
    question: "南アメリカ大陸の太平洋岸に沿って南北約7,000kmにわたり連なる山脈は何ですか？",
    choices: ["アンデス山脈", "ロッキー山脈", "アルプス山脈", "ヒマラヤ山脈"],
    answer: "アンデス山脈",
    highlightCountries: ["604", "152", "068", "032"],
    overlays: [{ type: "mountain", coords: [[-76, -5], [-70, -18], [-70, -33], [-71, -46]], label: "アンデス山脈" }],
    focus: { lon: -70, lat: -22, scale: 2.3 },
    point: "アンデス山脈は環太平洋造山帯に属し、標高が高い地域ではリャマやアルパカの放牧、じゃがいもの栽培が行われます。"
  },
  {
    id: "SA2",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "choice",
    question: "流域面積が世界最大で、周辺に「セルバ」と呼ばれる広大な熱帯雨林が広がる川（青線）は何ですか？",
    choices: ["アマゾン川", "ナイル川", "ミシシッピ川", "ラプラタ川"],
    answer: "アマゾン川",
    highlightCountries: ["076", "604"],
    overlays: [{ type: "river", coords: [[-73, -4], [-63, -3], [-55, -2], [-50, -0.5]], label: "アマゾン川" }],
    focus: { lon: -60, lat: -5, scale: 2.8 },
    point: "アマゾン川流域の熱帯雨林（セルバ）は「地球の肺」とも呼ばれますが、農地開発や森林伐採による減少が問題です。"
  },
  {
    id: "SA3",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "map-tap",
    question: "南アメリカ最大の面積と人口を持ち、コーヒー豆や大豆・鉄鉱石の生産が盛んな国はどこですか？",
    choices: ["ブラジル", "アルゼンチン", "チリ", "ペルー"],
    answer: "ブラジル",
    targetCountries: ["076"],
    highlightCountries: ["076"],
    focus: { lon: -53, lat: -12, scale: 2.6 },
    point: "南米の多くの国はスペイン語を公用語としますが、ブラジルはポルトガル領だったためポルトガル語が公用語です。"
  },
  {
    id: "SA4",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "map-tap",
    question: "南北に細長い国土を持ち、銅の生産量が世界第1位である南アメリカの国はどこですか？",
    choices: ["チリ", "ペルー", "コロンビア", "アルゼンチン"],
    answer: "チリ",
    targetCountries: ["152"],
    highlightCountries: ["152"],
    focus: { lon: -71, lat: -30, scale: 2.6 },
    point: "チリは日本と季節が逆になるため、日本の冬にぶどうやさくらんぼなどの農産物を輸出しています。"
  },
  {
    id: "SA5",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "map-tap",
    question: "「パンパ」と呼ばれる温帯草原が広がり、牛の放牧や小麦の栽培が盛んな国はどこですか？",
    choices: ["アルゼンチン", "ブラジル", "ベネズエラ", "ボリビア"],
    answer: "アルゼンチン",
    targetCountries: ["032"],
    highlightCountries: ["032"],
    focus: { lon: -64, lat: -35, scale: 2.7 },
    point: "アルゼンチンを中心に広がる「パンパ」は肥沃な草原地帯で、世界有数の食料供給地域となっています。"
  }
];