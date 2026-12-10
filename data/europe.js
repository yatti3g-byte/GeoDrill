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
    pool: "wind",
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
    pool: "mountain",
    highlightCountries: ["380", "756", "250", "040"],
    overlays: [{ type: "mountain", coords: [[6, 45], [10, 46.5], [14, 47]], label: "アルプス山脈" }],
    focus: { lon: 10, lat: 46, scale: 4.2 },
    point: "アルプス山脈は新期造山帯に属し、氷河によって削られた険しい地形（U字谷やホルン）が見られます。"
  },
  {
    id: "E3",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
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
    pool: "river",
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
  },
  {
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    id: "E6", unit: "europe", unitName: "ヨーロッパ州",
    type: "map-tap",
    question: "小麦の生産・輸出が多く、「EU最大の農業国」と呼ばれる国はどこですか？",
    choices: ["フランス", "ドイツ", "スペイン", "ポーランド"],
    answer: "フランス",
    targetCountries: ["250"],
    focus: { lon: 2.5, lat: 46.5, scale: 4.5 },
    point: "フランスは平野が広く、小麦などの穀物の生産が盛んで、食料自給率が高い国です。EU内では共通農業政策のもと、農産物の取引が活発に行われています。"
  },
  {
    id: "E7", unit: "europe", unitName: "ヨーロッパ州",
    type: "choice",
    question: "ノルウェーの海岸に多く見られる、氷河にけずられた谷に海水が入りこんでできた細長い湾を何といいますか？",
    choices: ["フィヨルド", "リアス海岸", "三角州", "扇状地"],
    answer: "フィヨルド",
    pool: "landform",
    highlightCountries: ["578"],
    overlays: [{ type: "label", lon: 6, lat: 61, text: "この海岸", color: "#0284c7" }],
    focus: { lon: 12, lat: 63, scale: 4 },
    point: "フィヨルドは氷河の侵食によってできた地形で、ノルウェーのほかチリ南部やニュージーランド南部にも見られます。リアス海岸（川の谷が沈んでできた入り組んだ海岸）とは成り立ちが異なります。"
  },
  {
    id: "E8", unit: "europe", unitName: "ヨーロッパ州",
    type: "choice",
    question: "EU（ヨーロッパ連合）の多くの加盟国で使われている共通の通貨を何といいますか？",
    choices: ["ユーロ", "ドル", "ポンド", "元"],
    answer: "ユーロ",
    targetRegion: "EUROPE",
    focus: { lon: 12, lat: 50, scale: 2.6 },
    point: "共通通貨ユーロを導入した国の間では両替が不要で、国境を越えた買い物や旅行がしやすくなりました。ただし、デンマークなどユーロを導入していない加盟国もあります。"
  },
  {
    id: "E9", unit: "europe", unitName: "ヨーロッパ州",
    type: "choice",
    question: "地図で示した南ヨーロッパの国々で話されるイタリア語・スペイン語・フランス語などは、何系の言語に分類されますか？",
    choices: ["ラテン系言語", "ゲルマン系言語", "スラブ系言語", "アラビア語"],
    answer: "ラテン系言語",
    highlightCountries: ["380", "724", "250", "620"],
    focus: { lon: 2, lat: 43, scale: 3.6 },
    point: "ヨーロッパの言語は大きく、北西部に多いゲルマン系（英語・ドイツ語など）、南部に多いラテン系（イタリア語・スペイン語など）、東部に多いスラブ系（ロシア語・ポーランド語など）に分けられます。宗教（キリスト教）も、ゲルマン系の多い北西部にプロテスタント、ラテン系の多い南部にカトリック、スラブ系の多い東部に正教会が多いという、おおまかな対応が見られます。ただし例外もあり、たとえばポーランドはスラブ系の言語ですが、カトリックが多く信仰されています。"
  },
  {
    id: "E10", unit: "europe", unitName: "ヨーロッパ州",
    type: "choice",
    question: "EUで課題となっている、西ヨーロッパの国々と、地図で示した東ヨーロッパの国々との間の問題は何ですか？",
    choices: ["経済格差", "人口爆発", "砂漠化", "モノカルチャー経済"],
    answer: "経済格差",
    highlightCountries: ["616", "642", "100", "348"],
    focus: { lon: 20, lat: 48, scale: 3.4 },
    point: "東ヨーロッパの国々は西ヨーロッパより賃金が低いため、工場が東へ移転したり、東から西へ働きに出る人が増えたりしています。豊かな国が多くの負担金を出すことへの不満も生まれています。"
  }
];
