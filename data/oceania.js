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
    point: "地球温暖化によって海水が温まって膨張したり、氷河や氷床がとけたりすることで、海面が上昇しています。海抜数メートル以下の低い環礁では、海面上昇により高潮や満潮時の浸水が起こりやすくなり、海岸の浸食や地下水・土壌への塩水の侵入も問題になります。こうした影響は、飲み水の確保や農業、住民の暮らしを脅かします。将来、島に住み続けることが難しくなるおそれも指摘されています。"
  },
  {
    id: "OC6", unit: "oceania", unitName: "オセアニア州",
    type: "choice",
    question: "オーストラリアの先住民を何といいますか？",
    choices: ["アボリジニ（アボリジナルピープル）", "マオリ", "イヌイット", "メスチーソ"],
    answer: "アボリジニ（アボリジナルピープル）",
    pool: "people",
    highlightCountries: ["036"],
    focus: { lon: 134, lat: -25, scale: 2.4 },
    point: "オーストラリアの先住民はアボリジニ（アボリジナルピープル）、ニュージーランドの先住民はマオリです。近年は先住民の文化や権利を尊重する取り組みが進められています。"
  },
  {
    id: "OC7", unit: "oceania", unitName: "オセアニア州",
    type: "choice",
    question: "オーストラリアがかつて行っていた、ヨーロッパ系以外の移民を制限する政策を何といいますか？",
    choices: ["白豪主義", "多文化主義", "アパルトヘイト", "一国二制度"],
    answer: "白豪主義",
    highlightCountries: ["036"],
    focus: { lon: 134, lat: -25, scale: 2.4 },
    point: "白豪主義は1970年代に廃止され、現在のオーストラリアはアジアなどからの移民を受け入れ、さまざまな文化を尊重する多文化主義（多文化社会）をめざしています。"
  },
  {
    id: "OC8", unit: "oceania", unitName: "オセアニア州",
    type: "choice",
    question: "オーストラリアの降水量の少ない内陸部や南東部で、特に盛んな農業はどれですか？",
    choices: ["羊や肉牛の放牧", "稲作", "カカオの栽培", "天然ゴムの栽培"],
    answer: "羊や肉牛の放牧",
    highlightCountries: ["036"],
    focus: { lon: 140, lat: -28, scale: 2.6 },
    point: "オーストラリアは羊毛や牛肉の輸出が多い国です。日本も牛肉を多く輸入しています（オージービーフ）。降水量の多い東部や南西部の沿岸では小麦の栽培も盛んです。"
  },
  {
    id: "OC9", unit: "oceania", unitName: "オセアニア州",
    type: "map-tap",
    question: "ニューギニア島の東半分を国土とする、オセアニアの国はどこですか？",
    choices: ["パプアニューギニア", "インドネシア", "フィジー", "ニュージーランド"],
    answer: "パプアニューギニア",
    targetCountries: ["598"],
    focus: { lon: 145, lat: -6.5, scale: 5 },
    point: "ニューギニア島は、西半分がインドネシア領、東半分がパプアニューギニアです。パプアニューギニアでは数百もの言語が話されているといわれます。"
  },
  {
    id: "OC10", unit: "oceania", unitName: "オセアニア州",
    type: "choice",
    question: "太平洋の島々は3つの地域に分けられます。ハワイ・ニュージーランド・イースター島を結ぶ三角形の範囲を何といいますか？",
    choices: ["ポリネシア", "メラネシア", "ミクロネシア", "インドネシア"],
    answer: "ポリネシア",
    overlays: [
      { type: "line", coords: [[-157, 20], [174, -41]], color: "#0284c7" },
      { type: "line", coords: [[174, -41], [-109, -27]], color: "#0284c7" },
      { type: "line", coords: [[-109, -27], [-157, 20]], color: "#0284c7" }
    ],
    focus: { lon: -150, lat: -10, scale: 1.6 },
    point: "太平洋の島々は、ポリネシア（「多くの島々」）、メラネシア（「黒い島々」）、ミクロネシア（「小さな島々」）に分けられます。日本に近いグアムやパラオはミクロネシアです。"
  }
];
