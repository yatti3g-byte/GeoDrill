// 変更理由: 高校入試で頻出の「時差の計算」と「地図の図法」を扱う単元を新設
// type: "projection" は問題パネルに図法の異なる世界地図を描く（projection: mercator / azimuthal / equalEarth）
const TP_UNIT = { unit: "timeProjection", unitName: "時差と地図の図法" };
const TOKYO = { lon: 139.7, lat: 35.7 };

const timeProjection = [
  {
    id: "T1", ...TP_UNIT,
    type: "choice",
    question: "地球は1日（24時間）で1回転（360度）します。経度が何度違うと、1時間の時差が生じますか？",
    choices: ["15度", "30度", "10度", "24度"],
    answer: "15度",
    traps: { "30度": "time-15-degrees", "10度": "time-15-degrees", "24度": "time-15-degrees" },
    overlays: [
      { type: "line", coords: [[0, -80], [0, 80]], color: "#3b82f6" },
      { type: "line", coords: [[15, -80], [15, 80]], color: "#3b82f6" },
      { type: "arrow", from: [0, 20], to: [15, 20], label: "経度差 ？度", color: "#0284c7" }
    ],
    focus: { lon: 8, lat: 20, scale: 2.2 },
    point: "360度 ÷ 24時間 ＝ 15度。経度が15度違うごとに1時間の時差が生じます。時差の計算は「経度差 ÷ 15」が基本です。"
  },
  {
    id: "T2", ...TP_UNIT,
    type: "choice",
    question: "日本は東経135度、イギリスは経度0度の経線を標準時子午線としています。日本とイギリスの時差は何時間ですか？",
    choices: ["9時間", "6時間", "12時間", "15時間"],
    answer: "9時間",
    traps: { "15時間": "time-15-degrees" },
    overlays: [
      { type: "line", coords: [[0, -60], [0, 75]], color: "#3b82f6" },
      { type: "line", coords: [[135, -60], [135, 75]], color: "#ef4444" },
      { type: "label", lon: 135, lat: 35, text: "東経135度" },
      { type: "label", lon: 0, lat: 51.5, text: "経度0度" }
    ],
    focus: { lon: 68, lat: 40, scale: 1.4 },
    point: "経度差は 135 − 0 ＝ 135度。135 ÷ 15 ＝ 9時間です。東にある日本のほうが9時間進んでいます。"
  },
  {
    id: "T3", ...TP_UNIT,
    type: "choice",
    question: "日本（東経135度）が1月1日午前9時のとき、イギリス（経度0度）は何月何日の何時ですか？",
    choices: ["1月1日午前0時", "1月1日午後6時", "12月31日午後6時", "1月1日午前9時"],
    answer: "1月1日午前0時",
    traps: { "1月1日午後6時": "time-direction", "1月1日午前9時": "time-not-applied" },
    overlays: [
      { type: "line", coords: [[0, -60], [0, 75]], color: "#3b82f6" },
      { type: "line", coords: [[135, -60], [135, 75]], color: "#ef4444" },
      { type: "label", lon: 135, lat: 35, text: "1月1日 午前9時" },
      { type: "label", lon: 0, lat: 51.5, text: "？" }
    ],
    focus: { lon: 68, lat: 40, scale: 1.4 },
    point: "時差は9時間。西にあるイギリスは日本より時刻が遅れているので、9時 − 9時間 ＝ 1月1日午前0時になります。「東ほど時刻が進んでいる」と覚えましょう。"
  },
  {
    id: "T4", ...TP_UNIT,
    type: "choice",
    question: "日本の標準時子午線（東経135度）と、ニューヨークの標準時子午線（西経75度）の時差は何時間ですか？",
    choices: ["14時間", "4時間", "10時間", "9時間"],
    answer: "14時間",
    traps: { "4時間": "time-subtract-ew" },
    overlays: [
      { type: "line", coords: [[135, -60], [135, 75]], color: "#ef4444" },
      { type: "line", coords: [[-75, -60], [-75, 75]], color: "#3b82f6" },
      { type: "label", lon: 135, lat: 35, text: "東経135度" },
      { type: "label", lon: -75, lat: 40.7, text: "西経75度" }
    ],
    focus: { lon: 30, lat: 35, scale: 1.1 },
    point: "東経と西経の経度差は「足し算」です。135 ＋ 75 ＝ 210度、210 ÷ 15 ＝ 14時間。引き算（135 − 75）をして4時間とするのはよくある間違いです。"
  },
  {
    id: "T5", ...TP_UNIT,
    type: "choice",
    question: "太平洋上の経度180度付近にある日付変更線を、西から東へ（例：日本からハワイへ）越えるとき、日付はどうしますか？",
    choices: ["日付を1日遅らせる（戻す）", "日付を1日進める", "時刻を1時間進める", "日付も時刻も変えない"],
    answer: "日付を1日遅らせる（戻す）",
    traps: { "日付を1日進める": "date-line-direction" },
    overlays: [
      { type: "line", coords: [[180, -70], [180, 70]], color: "#a855f7" },
      { type: "arrow", from: [150, 25], to: [-160, 22], label: "西から東へ", color: "#0284c7" }
    ],
    focus: { lon: 180, lat: 20, scale: 2 },
    point: "日付変更線を西から東へ越えるときは日付を1日遅らせ、東から西へ越えるときは1日進めます。日付変更線のすぐ西側が、世界で最も早く新しい日を迎える地域です。"
  },
  {
    id: "T6", ...TP_UNIT,
    type: "choice",
    question: "東京を1月1日午前10時に出発した飛行機が、14時間かけてロンドンに着きました。到着したときのロンドンの現地時刻は？（日本とイギリスの時差は9時間）",
    choices: ["1月1日午後3時", "1月2日午前0時", "1月1日午前5時", "1月2日午前9時"],
    answer: "1月1日午後3時",
    traps: { "1月2日午前0時": "time-not-applied", "1月2日午前9時": "time-direction", "1月1日午前5時": "time-skip-step" },
    overlays: [
      { type: "arrow", from: [139.7, 35.7], to: [-0.1, 51.5], label: "14時間", color: "#0284c7" },
      { type: "label", lon: 139.7, lat: 35.7, text: "東京" },
      { type: "label", lon: -0.1, lat: 51.5, text: "ロンドン" }
    ],
    focus: { lon: 70, lat: 45, scale: 1.4 },
    point: "到着は日本時間で 1月1日午前10時 ＋ 14時間 ＝ 1月2日午前0時。ロンドンは9時間遅れているので、1月2日午前0時 − 9時間 ＝ 1月1日午後3時です。「日本時間で計算してから現地時刻に直す」と間違えにくくなります。"
  },
  {
    id: "P1", ...TP_UNIT,
    type: "projection",
    projection: "mercator",
    question: "緯線と経線が直角に交わる、この地図の図法の名前は何ですか？",
    choices: ["メルカトル図法", "正距方位図法", "モルワイデ図法", "グード図法"],
    answer: "メルカトル図法",
    place: "メルカトル図法",
    figureNote: "図法の名前は解答後に表示されます",
    point: "メルカトル図法は緯線と経線が直角に交わり、角度が正しく表されるため、航海図に使われてきました。ただし高緯度ほど面積が拡大されます。"
  },
  {
    id: "P2", ...TP_UNIT,
    type: "projection",
    projection: "mercator",
    insetHighlight: ["304"],
    question: "この図法の地図では、オレンジ色のグリーンランドが実際よりずっと大きく見えます。その理由として正しいものはどれですか？",
    choices: [
      "高緯度ほど、実際より拡大されて表されるから",
      "赤道付近ほど、実際より拡大されて表されるから",
      "中心からの距離が正しく表されるから",
      "面積が正しく表されるから"
    ],
    answer: "高緯度ほど、実際より拡大されて表されるから",
    traps: { "赤道付近ほど、実際より拡大されて表されるから": "proj-mercator-scale" },
    place: "メルカトル図法",
    figureNote: "オレンジ色：グリーンランド",
    highlightCountries: ["304"],
    focus: { lon: -42, lat: 72, scale: 2.2 },
    point: "メルカトル図法ではグリーンランドがオーストラリアより大きく見えますが、実際の面積はオーストラリアの約3分の1しかありません。面積を比べるときは正積図法を使います。"
  },
  {
    id: "P3", ...TP_UNIT,
    type: "projection",
    projection: "azimuthal",
    projectionCenter: [TOKYO.lon, TOKYO.lat],
    insetMarks: [{ lon: TOKYO.lon, lat: TOKYO.lat, text: "東京" }],
    question: "東京を中心に描かれたこの地図で、正しく表されているものはどれですか？",
    choices: ["東京からの距離と方位", "陸地の面積", "どの2地点の間の距離も", "経線と緯線が交わる角度"],
    answer: "東京からの距離と方位",
    traps: { "どの2地点の間の距離も": "proj-azimuthal-scope" },
    place: "正距方位図法（東京中心）",
    figureNote: "図の中心は東京です",
    point: "正距方位図法は、中心からの距離と方位が正しい地図です。中心から各地への最短コース（大圏航路）が直線で表されるため、航空図に使われます。中心以外の2地点間の距離や方位は正しくありません。"
  },
  {
    id: "P4", ...TP_UNIT,
    type: "projection",
    projection: "azimuthal",
    projectionCenter: [TOKYO.lon, TOKYO.lat],
    insetMarks: [{ lon: TOKYO.lon, lat: TOKYO.lat, text: "東京" }],
    insetArrowEast: true,
    question: "東京を中心とした正距方位図法の地図です。東京から真東に進むと、最初にたどり着く大陸はどこですか？",
    choices: ["南アメリカ大陸", "北アメリカ大陸", "アフリカ大陸", "オーストラリア大陸"],
    answer: "南アメリカ大陸",
    traps: { "北アメリカ大陸": "proj-azimuthal-east" },
    place: "正距方位図法（東京中心）",
    figureNote: "中心＝東京。この地図では上が北、右が東です",
    point: "正距方位図法では中心からの方位が正しいので、東京の真東は図の右方向です。メルカトル図法の地図を見て「北アメリカ」と答えるのはよくある間違いです。"
  },
  {
    id: "P5", ...TP_UNIT,
    type: "projection",
    projection: "equalEarth",
    question: "この地図は面積が正しく表される図法（正積図法）で描かれています。このような地図が最も適している使い方はどれですか？",
    choices: [
      "世界の人口や農作物の分布を表す",
      "船で進む方位を決める航海図にする",
      "東京からの最短コースを調べる",
      "東京から見た方位を調べる"
    ],
    answer: "世界の人口や農作物の分布を表す",
    traps: { "船で進む方位を決める航海図にする": "proj-purpose", "東京からの最短コースを調べる": "proj-purpose", "東京から見た方位を調べる": "proj-purpose" },
    place: "正積図法（イコールアース図法。モルワイデ図法などと同じなかま）",
    figureNote: "面積が正しく表される図法です",
    point: "モルワイデ図法やグード図法などの正積図法は、面積が正しいため分布図に向いています。航海図にはメルカトル図法、最短コースや方位を調べるには正距方位図法を使います。"
  }
];
