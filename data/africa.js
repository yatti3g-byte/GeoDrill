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
    pool: "desert",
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
    pool: "river",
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
    question: "ギニア湾岸に位置し、カカオ豆の生産がコートジボワールに次いで世界有数である国はどこですか？",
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
    point: "19世紀末から20世紀初めにかけて、ヨーロッパ諸国は自国の都合や列強どうしの取り決めを優先し、民族や地域社会の分布を考えずに、緯線や経線などを利用して境界を引きました。そのため、アフリカには直線的な国境が多く見られます。独立後もこの国境が引き継がれ、民族の対立の原因になった地域もあります。"
  },
  {
    id: "AF6", unit: "africa", unitName: "アフリカ州",
    type: "map-tap",
    question: "アフリカで人口が最も多く、ギニア湾岸で石油の産出が多い国はどこですか？",
    choices: ["ナイジェリア", "エジプト", "エチオピア", "ガーナ"],
    answer: "ナイジェリア",
    targetCountries: ["566"],
    focus: { lon: 8, lat: 9, scale: 4 },
    point: "ナイジェリアは人口が2億人を超えるアフリカ最大の人口大国で、輸出の多くを原油に頼っています。特定の資源の輸出に頼るモノカルチャー経済は、価格変動の影響を受けやすい課題があります。"
  },
  {
    id: "AF7", unit: "africa", unitName: "アフリカ州",
    type: "choice",
    question: "地図で示した、サハラ砂漠の南の縁に沿って広がり、砂漠化が深刻な地域を何といいますか？",
    choices: ["サヘル", "パンパ", "セルバ", "プレーリー"],
    answer: "サヘル",
    pool: "regionName",
    highlightCountries: ["478", "466", "562", "148", "729"],
    overlays: [{ type: "line", coords: [[-16, 15], [0, 15], [15, 14], [33, 13]], color: "#b45309" }],
    focus: { lon: 8, lat: 15, scale: 2.6 },
    point: "サヘルでは、干ばつに加え、人口増加にともなう過放牧やまきの採りすぎによって砂漠化が進んでいます。植林などの対策が行われています。"
  },
  {
    id: "AF8", unit: "africa", unitName: "アフリカ州",
    type: "choice",
    question: "アフリカの国々が、政治的・経済的な結びつきを強めるために結成した地域協力機構は何ですか？",
    choices: ["AU（アフリカ連合）", "ASEAN（東南アジア諸国連合）", "EU（ヨーロッパ連合）", "USMCA（米国・メキシコ・カナダ協定）"],
    answer: "AU（アフリカ連合）",
    targetRegion: "AFRICA",
    focus: { lon: 18, lat: 2, scale: 1.8 },
    point: "AU（アフリカ連合）は2002年に発足し、アフリカの55の国・地域が加盟しています。紛争の解決や経済の発展に向けた協力を進めています。"
  },
  {
    id: "AF9", unit: "africa", unitName: "アフリカ州",
    type: "map-tap",
    question: "首都ナイロビがあり、高原で茶の栽培やバラなどの花の生産・輸出が盛んな東アフリカの国はどこですか？",
    choices: ["ケニア", "タンザニア", "エチオピア", "ウガンダ"],
    answer: "ケニア",
    targetCountries: ["404"],
    focus: { lon: 38, lat: 0.5, scale: 4.5 },
    point: "ケニアは赤道直下にありますが、標高の高い高原は涼しく、茶の栽培や切り花の生産に適しています。茶はイギリスの植民地時代に始まったプランテーション作物です。"
  },
  {
    id: "AF10", unit: "africa", unitName: "アフリカ州",
    type: "choice",
    question: "コバルトなど、アフリカで産出が多く、スマートフォンや電気自動車の電池に使われる希少な金属をまとめて何といいますか？",
    choices: ["レアメタル", "ボーキサイト", "化石燃料", "石灰石"],
    answer: "レアメタル",
    highlightCountries: ["180", "710", "894"],
    focus: { lon: 25, lat: -15, scale: 2.6 },
    point: "レアメタル（希少金属）は、コンゴ民主共和国（コバルト）や南アフリカ共和国（プラチナなど）で多く産出します。ハイテク製品に欠かせないため、世界的に需要が高まっています。"
  }
];
