// 変更理由: 単元ごとの保守性を高めるため、北アメリカ州の問題群を独立ファイルへ分離
const northAmerica = [
  {
    id: "NA1",
    unit: "northAmerica",
    unitName: "北アメリカ州",
    type: "choice",
    question: "北アメリカ大陸の西部に南北に連なる、険しい新期造山帯の山脈は何ですか？",
    choices: ["ロッキー山脈", "アパラチア山脈", "アンデス山脈", "ヒマラヤ山脈"],
    answer: "ロッキー山脈",
    highlightCountries: ["840", "124"],
    overlays: [{ type: "mountain", coords: [[-118, 53], [-110, 44], [-106, 36]], label: "ロッキー山脈" }],
    focus: { lon: -110, lat: 44, scale: 2.6 },
    point: "西側に新しい「ロッキー山脈（新期造山帯）」、東側に古い「アパラチア山脈（古期造山帯）」が走っています。"
  },
  {
    id: "NA2",
    unit: "northAmerica",
    unitName: "北アメリカ州",
    type: "choice",
    question: "アメリカ合衆国の中央部を南へ流れ、メキシコ湾に注ぐ大河（青線）は何ですか？",
    choices: ["ミシシッピ川", "アマゾン川", "コロラド川", "セントローレンス川"],
    answer: "ミシシッピ川",
    highlightCountries: ["840"],
    overlays: [{ type: "river", coords: [[-94, 47], [-91, 38], [-91, 33], [-89.5, 29.5]], label: "ミシシッピ川" }],
    focus: { lon: -92, lat: 38, scale: 3.0 },
    point: "ミシシッピ川流域の中央平原では、気候や土壌に合わせて最も適した作物を育てる「適地適作」が行われています。"
  },
  {
    id: "NA3",
    unit: "northAmerica",
    unitName: "北アメリカ州",
    type: "choice",
    question: "アメリカ合衆国西海岸のサンフランシスコ郊外にある、世界的なIT企業が集まる地域は何ですか？",
    choices: ["シリコンバレー", "サンベルト", "コーンベルト", "ルール工業地帯"],
    answer: "シリコンバレー",
    highlightCountries: ["840"],
    overlays: [{ type: "label", lon: -122, lat: 37.3, text: "★ シリコンバレー", color: "#2563eb" }],
    focus: { lon: -118, lat: 37, scale: 3.2 },
    point: "北緯37度より南の温暖な地域は「サンベルト」と呼ばれ、航空宇宙産業やICT産業（シリコンバレー）が急成長しました。"
  },
  {
    id: "NA4",
    unit: "northAmerica",
    unitName: "北アメリカ州",
    type: "map-tap",
    question: "アメリカ合衆国の南に隣接し、アメリカ企業の工場（マキラドーラ）が多く進出している国はどこですか？",
    choices: ["メキシコ", "カナダ", "キューバ", "ブラジル"],
    answer: "メキシコ",
    targetCountries: ["484"],
    highlightCountries: ["484"],
    focus: { lon: -102, lat: 24, scale: 3.0 },
    point: "メキシコは安価な労働力を生かして自動車や電子機器の組み立て工場が多く、USMCA（旧NAFTA）で北米と結びついています。"
  },
  {
    id: "NA5",
    unit: "northAmerica",
    unitName: "北アメリカ州",
    type: "map-tap",
    question: "世界第2位の面積を持ち、針葉樹林（タイガ）が広がり紙パルプ工業や小麦栽培が盛んな国はどこですか？",
    choices: ["カナダ", "アメリカ合衆国", "ロシア連邦", "メキシコ"],
    answer: "カナダ",
    targetCountries: ["124"],
    highlightCountries: ["124"],
    focus: { lon: -102, lat: 56, scale: 2.3 },
    point: "カナダは英語とフランス語が公用語で、ケベック州などではフランス語が主に話されています。"
  }
];