// 変更理由: 単元ごとの保守性を高めるため、アジア州の問題群を独立ファイルへ分離
const asia = [
  {
    id: "A1",
    unit: "asia",
    unitName: "アジア州",
    type: "choice",
    question: "中国とインドの国境付近にそびえる、エベレストを含む世界最高峰の山脈は何ですか？",
    choices: ["ヒマラヤ山脈", "アルプス山脈", "ロッキー山脈", "アンデス山脈"],
    answer: "ヒマラヤ山脈",
    highlightCountries: ["156", "356", "524"],
    overlays: [{ type: "mountain", coords: [[75, 34], [87, 28], [96, 28]], label: "ヒマラヤ山脈" }],
    focus: { lon: 86, lat: 30, scale: 3.2 },
    point: "ヒマラヤ山脈はインド・オーストラリアプレートとユーラシアプレートの衝突によってできた険しい新期造山帯です。"
  },
  {
    id: "A2",
    unit: "asia",
    unitName: "アジア州",
    type: "choice",
    question: "東アジア〜東南アジアで夏に海から大陸へ吹き、稲作に欠かせない雨をもたらす風は何ですか？",
    choices: ["季節風（モンスーン）", "偏西風", "貿易風", "やまじ風"],
    answer: "季節風（モンスーン）",
    targetRegion: "SOUTHEAST_ASIA",
    overlays: [
      { type: "arrow", from: [115, 5], to: [110, 22], color: "#0284c7", label: "夏の季節風" },
      { type: "arrow", from: [90, 8], to: [82, 22], color: "#0284c7", label: "湿った風" }
    ],
    focus: { lon: 102, lat: 18, scale: 2.5 },
    point: "季節風（モンスーン）による高温多湿な夏を生かし、アジアでは米（稲作）の生産が非常に盛んです。"
  },
  {
    id: "A3",
    unit: "asia",
    unitName: "アジア州",
    type: "map-tap",
    question: "人口が14億人を超え、ICT産業（IT関連）が急成長している南アジアの国はどこですか？",
    choices: ["インド", "中華人民共和国", "インドネシア", "パキスタン"],
    answer: "インド",
    targetCountries: ["356"],
    highlightCountries: ["356"],
    focus: { lon: 79, lat: 22, scale: 3.2 },
    point: "インドは英語が準公用語で数学教育に強く、バンガロールなどを中心にICT産業が世界的に発展しています。"
  },
  {
    id: "A4",
    unit: "asia",
    unitName: "アジア州",
    type: "choice",
    question: "中国の中央部を流れ、流域で稲作が盛んな中国最長の河川（青線）は何ですか？",
    choices: ["長江", "黄河", "メコン川", "インダス川"],
    answer: "長江",
    highlightCountries: ["156"],
    overlays: [
      { type: "river", coords: [[95, 34], [104, 30], [112, 30], [121, 31]], label: "長江" },
      { type: "river", coords: [[98, 36], [108, 40], [113, 35], [118, 37]], color: "#d97706", label: "黄河" }
    ],
    focus: { lon: 108, lat: 33, scale: 3.0 },
    point: "北側を流れる「黄河」流域は畑作（小麦）、南側を流れる「長江」流域は稲作（米）が中心です。"
  },
  {
    id: "A5",
    unit: "asia",
    unitName: "アジア州",
    type: "map-tap",
    question: "ペルシャ湾岸に位置し、世界有数の石油産出国である西アジアの国はどこですか？",
    choices: ["サウジアラビア", "トルコ", "イラン", "アラブ首長国連邦"],
    answer: "サウジアラビア",
    targetCountries: ["682"],
    highlightCountries: ["682"],
    focus: { lon: 45, lat: 24, scale: 3.2 },
    point: "西アジアのペルシャ湾沿岸には世界最大の油田地帯があり、イスラム教を信仰する国が多く分布しています。"
  }
];