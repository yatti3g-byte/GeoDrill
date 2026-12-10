// 変更理由: 単元ごとの保守性を高めるため、世界の姿・緯度経度の問題群を独立ファイルへ分離
const basics = [
  {
    id: "B1",
    unit: "basics",
    unitName: "世界の姿・緯度経度",
    type: "map-tap",
    question: "世界で最も面積が大きい大陸はどれですか？地図上でタップするか選択肢から選んでください。",
    choices: ["ユーラシア大陸", "アフリカ大陸", "北アメリカ大陸", "南アメリカ大陸"],
    answer: "ユーラシア大陸",
    targetRegion: "EURASIA",
    focus: { lon: 85, lat: 48, scale: 1.5 },
    point: "世界の陸地と海洋の面積比は約3：7です。6つの大陸の中で最大がユーラシア大陸、最小がオーストラリア大陸です。"
  },
  {
    id: "B2",
    unit: "basics",
    unitName: "世界の姿・緯度経度",
    type: "choice",
    question: "地図上に赤線で示された、緯度0度の基準となる線は何ですか？",
    choices: ["赤道", "本初子午線", "北回帰線", "日付変更線"],
    answer: "赤道",
    pool: "line",
    overlays: [{ type: "line", coords: [[-180, 0], [180, 0]], color: "#ef4444", label: "緯度 0°" }],
    focus: { lon: 15, lat: 0, scale: 1.5 },
    point: "赤道は北半球と南半球を分ける緯度0度の線です。エクアドル、ケニア、インドネシアなどを通ります。"
  },
  {
    id: "B3",
    unit: "basics",
    unitName: "世界の姿・緯度経度",
    type: "choice",
    question: "イギリスのロンドン（旧グリニッジ天文台）を通る、経度0度の基準線は何ですか？",
    choices: ["本初子午線", "赤道", "南回帰線", "日付変更線"],
    answer: "本初子午線",
    pool: "line",
    highlightCountries: ["826"],
    overlays: [{ type: "line", coords: [[0, -85], [0, 85]], color: "#3b82f6", label: "経度 0°" }],
    focus: { lon: 0, lat: 48, scale: 2.8 },
    point: "経度は本初子午線（0度）を基準に東経・西経それぞれ180度まであり、経度15度ごとに1時間の時差が生じます。"
  },
  {
    id: "B4",
    unit: "basics",
    unitName: "世界の姿・緯度経度",
    type: "choice",
    question: "地図上に示された、3つの大洋の中で最も面積が大きい海はどれですか？",
    choices: ["太平洋", "大西洋", "インド洋", "北極海"],
    answer: "太平洋",
    overlays: [{ type: "label", lon: -145, lat: 5, text: "★ 最大の大洋", color: "#0284c7" }],
    focus: { lon: -145, lat: 5, scale: 1.5 },
    point: "3大洋は大きい順に「太平洋 ＞ 大西洋 ＞ インド洋」です。日本の東側に広がるのが太平洋です。"
  },
  {
    id: "B5",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    unit: "basics",
    unitName: "世界の姿・緯度経度",
    type: "map-tap",
    question: "面積が世界第1位の国はどこですか？地図上でタップするか選択肢から選んでください。",
    choices: ["ロシア連邦", "カナダ", "アメリカ合衆国", "中華人民共和国"],
    answer: "ロシア連邦",
    targetCountries: ["643"],
    highlightCountries: ["643"],
    focus: { lon: 95, lat: 62, scale: 1.8 },
    point: "面積上位は「1位 ロシア連邦 ＞ 2位 カナダ ＞ 3位 アメリカ合衆国 ＞ 4位 中国」の順で、テストの定番です。"
  },
  {
    id: "B6",
    reverse: true, unit: "basics", unitName: "世界の姿・緯度経度",
    type: "map-tap",
    question: "6つの大陸のうち、最も面積が小さい大陸はどれですか？地図上でタップするか選択肢から選んでください。",
    choices: ["オーストラリア大陸", "南極大陸", "南アメリカ大陸", "アフリカ大陸"],
    answer: "オーストラリア大陸",
    targetCountries: ["036"],
    focus: { lon: 134, lat: -25, scale: 2.2 },
    point: "6大陸の面積は「ユーラシア ＞ アフリカ ＞ 北アメリカ ＞ 南アメリカ ＞ 南極 ＞ オーストラリア」の順です。オーストラリア大陸は1つの大陸を1つの国が占めています。"
  },
  {
    id: "B7", unit: "basics", unitName: "世界の姿・緯度経度",
    type: "choice",
    question: "地図上に示された、ユーラシア大陸・アフリカ大陸・オーストラリア大陸に囲まれた大洋は何ですか？",
    choices: ["インド洋", "太平洋", "大西洋", "北極海"],
    answer: "インド洋",
    overlays: [{ type: "label", lon: 78, lat: -18, text: "この大洋", color: "#0284c7" }],
    focus: { lon: 78, lat: -10, scale: 1.6 },
    point: "3大洋は面積の大きい順に「太平洋 ＞ 大西洋 ＞ インド洋」です。インド洋は3つの大陸に囲まれています。"
  },
  {
    id: "B8", unit: "basics", unitName: "世界の姿・緯度経度",
    type: "choice",
    question: "世界を6つの州に分けたとき、人口が最も多い州はどこですか？",
    choices: ["アジア州", "アフリカ州", "ヨーロッパ州", "北アメリカ州"],
    answer: "アジア州",
    point: "世界の人口（約80億人）のおよそ6割がアジア州に住んでいます。中国とインドはそれぞれ14億人ほどの人口をかかえています。近年はアフリカ州の人口増加も急速です。"
  },
  {
    id: "B9", unit: "basics", unitName: "世界の姿・緯度経度",
    type: "choice",
    question: "国土が海に囲まれ、陸地で他の国と国境を接していない国を何といいますか？（例：ニュージーランド）",
    choices: ["島国（海洋国）", "内陸国", "都市国家", "連邦国家"],
    answer: "島国（海洋国）",
    highlightCountries: ["554", "352"],
    focus: { lon: 174, lat: -41, scale: 3 },
    point: "まわりを海に囲まれた国を島国（海洋国）、海に面していない国を内陸国といいます。内陸国にはモンゴルやスイス、ボリビアなどがあります。"
  },
  {
    id: "B10",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true, unit: "basics", unitName: "世界の姿・緯度経度",
    type: "map-tap",
    question: "ロシアと中国にはさまれた内陸国で、遊牧民が移動式住居の「ゲル」で暮らしてきた国はどこですか？",
    choices: ["モンゴル", "カザフスタン", "ネパール", "スイス"],
    answer: "モンゴル",
    targetCountries: ["496"],
    tapFocus: { lon: 95, lat: 45, scale: 1.7 },
    focus: { lon: 103, lat: 47, scale: 3 },
    point: "モンゴルは海に面していない内陸国です。乾燥したステップが広がり、羊や馬などを連れて移動する遊牧が行われてきました。"
  }
];
