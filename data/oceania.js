// 変更理由: 単元ごとの保守性を高めるため、オセアニア州の問題群を独立ファイルへ分離
const oceania = [
  {
    id: "OC1",
    unit: "oceania",
    unitName: "オセアニア州",
    type: "map-tap",
    question: "世界最大のサンゴ礁「グレートバリアリーフ」が北東岸に広がる国はどこですか？",
    choices: ["オーストラリア", "ニュージーランド", "パプアニューギニア", "フィジー"],
    answer: "オーストラリア",
    targetCountries: ["036"],
    highlightCountries: ["036"],
    overlays: [{ type: "label", lon: 147, lat: -17, text: "グレートバリアリーフ", color: "#0284c7" }],
    focus: { lon: 135, lat: -25, scale: 2.7 },
    point: "オーストラリアは大陸のほとんどが1つの国で、中央部は乾燥帯（砂漠・ステップ）が広がっています。"
  },
  {
    id: "OC2",
    unit: "oceania",
    unitName: "オセアニア州",
    type: "choice",
    question: "オーストラリアで採掘され、日本や中国へ大量に輸出されている代表的な鉱産資源の組み合わせはどれですか？",
    choices: ["鉄鉱石と石炭", "石油と天然ガス", "銅と銀", "ダイヤモンドと金"],
    answer: "鉄鉱石と石炭",
    highlightCountries: ["036"],
    overlays: [
      { type: "label", lon: 118, lat: -22, text: "⛏ 鉄鉱石（西部）", color: "#dc2626" },
      { type: "label", lon: 148, lat: -24, text: "⛏ 石炭（東部）", color: "#1e293b" }
    ],
    focus: { lon: 134, lat: -25, scale: 2.7 },
    point: "オーストラリアでは露天掘りで効率よく採掘されており、主に西部で「鉄鉱石」、東部で「石炭」が産出されます。"
  },
  {
    id: "OC3",
    unit: "oceania",
    unitName: "オセアニア州",
    type: "choice",
    question: "オーストラリアの貿易相手国が、かつてのイギリス中心から大きく変化した現在の主な相手地域はどこですか？",
    choices: ["アジア（中国・日本など）", "ヨーロッパ（EU）", "南アメリカ", "アフリカ"],
    answer: "アジア（中国・日本など）",
    highlightCountries: ["036", "156", "392"],
    overlays: [
      { type: "arrow", from: [134, -18], to: [118, 28], color: "#059669", label: "中国へ" },
      { type: "arrow", from: [142, -18], to: [138, 33], color: "#059669", label: "日本へ" }
    ],
    focus: { lon: 130, lat: 5, scale: 2.0 },
    point: "白豪主義を廃止して多文化社会を進め、地理的に近いアジア太平洋地域（APECなど）との経済的な結びつきを強めています。"
  },
  {
    id: "OC4",
    unit: "oceania",
    unitName: "オセアニア州",
    type: "map-tap",
    question: "オーストラリアの南東に位置し、先住民マオリの文化や羊の放牧・酪農が盛んな国はどこですか？",
    choices: ["ニュージーランド", "オーストラリア", "インドネシア", "フィリピン"],
    answer: "ニュージーランド",
    targetCountries: ["554"],
    highlightCountries: ["554"],
    focus: { lon: 172, lat: -41, scale: 3.6 },
    point: "ニュージーランドは西岸海洋性気候で牧草が育ちやすく、人口よりも羊の頭数が多いことでも知られています。"
  },
  {
    id: "OC5",
    unit: "oceania",
    unitName: "オセアニア州",
    type: "choice",
    question: "ツバルやキリバスなど、太平洋の小さな島国（サンゴ礁の島々）が直面している深刻な環境問題は何ですか？",
    choices: ["地球温暖化による海面上昇", "大規模な砂漠化", "酸性雨による森林枯死", "永久凍土の融解"],
    answer: "地球温暖化による海面上昇",
    overlays: [{ type: "label", lon: 175, lat: -8, text: "ツバル・キリバス周辺", color: "#0284c7" }],
    focus: { lon: 170, lat: -10, scale: 2.4 },
    point: "海抜数メートル以下の低い環礁（サンゴ礁）の島々では、地球温暖化に伴う海面上昇により国土水没の危機に直面しています。"
  }
];