// 変更理由: 雨温図を読み取る問題を追加するため、気候単元を独立ファイルとして新設
// climate.temp: 月平均気温（℃）1〜12月 / climate.precip: 月降水量（mm）1〜12月
// 数値は各都市の平年値（おおむね1991〜2020年）をもとにした概数。教材として使う前に理科年表などで確認してください。
// place / answerFocus / answerOverlays は「解答後」にだけ表示する（解答前に都市名や位置を見せないため）。
const climate = [
  {
    id: "C1",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "この雨温図にあてはまる気候はどれですか？",
    choices: ["熱帯雨林気候", "サバナ気候", "温暖湿潤気候", "西岸海洋性気候"],
    answer: "熱帯雨林気候",
    traps: { "サバナ気候": "climate-rain-season", "温暖湿潤気候": "climate-annual-range", "西岸海洋性気候": "climate-annual-range" },
    pool: "climate",
    place: "シンガポール（北緯1度）",
    climate: {
      temp: [26.5, 27.1, 27.6, 28.0, 28.4, 28.4, 28.0, 27.9, 27.6, 27.6, 27.0, 26.4],
      precip: [246, 115, 170, 179, 171, 162, 159, 175, 169, 194, 257, 318]
    },
    answerFocus: { lon: 103.8, lat: 1.35, scale: 4 },
    answerOverlays: [{ type: "label", lon: 103.8, lat: 1.35, text: "シンガポール" }],
    point: "一年中気温が25℃以上で、毎月たくさんの雨が降るのが熱帯雨林気候です。赤道付近に分布し、午後にスコールが降ります。気温の年較差がとても小さいことに注目しましょう。"
  },
  {
    id: "C2",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "一年中暑い地域の雨温図です。降水量のグラフに注目すると、あてはまる気候はどれですか？",
    choices: ["サバナ気候", "熱帯雨林気候", "ステップ気候", "地中海性気候"],
    answer: "サバナ気候",
    traps: { "熱帯雨林気候": "climate-rain-season" },
    pool: "climate",
    place: "バンコク（タイ・北緯14度）",
    climate: {
      temp: [27.0, 28.3, 29.5, 30.4, 30.0, 29.5, 29.1, 28.8, 28.4, 28.2, 27.8, 26.6],
      precip: [21, 20, 43, 78, 228, 176, 182, 204, 323, 242, 55, 14]
    },
    answerFocus: { lon: 100.5, lat: 13.75, scale: 3.5 },
    answerOverlays: [{ type: "label", lon: 100.5, lat: 13.75, text: "バンコク" }],
    point: "同じ熱帯でも、雨の多い「雨季」と雨の少ない「乾季」がはっきり分かれるのがサバナ気候です。東南アジアでは夏の季節風（モンスーン）が雨季をもたらし、稲作が盛んです。"
  },
  {
    id: "C3",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "この雨温図にあてはまる気候はどれですか？",
    choices: ["砂漠気候", "ステップ気候", "地中海性気候", "サバナ気候"],
    answer: "砂漠気候",
    traps: { "ステップ気候": "climate-dry-amount", "地中海性気候": "climate-rain-season" },
    pool: "climate",
    place: "カイロ（エジプト・北緯30度）",
    climate: {
      temp: [14.0, 15.3, 17.9, 21.6, 25.3, 27.6, 28.4, 28.5, 26.8, 24.1, 19.5, 15.6],
      precip: [5, 4, 3, 1, 0, 0, 0, 0, 0, 1, 3, 6]
    },
    answerFocus: { lon: 31.24, lat: 30.04, scale: 3.5 },
    answerOverlays: [
      { type: "label", lon: 31.24, lat: 30.04, text: "カイロ" },
      { type: "river", coords: [[32.9, 24.1], [32.6, 25.7], [31.2, 27.2], [31.2, 30.0]], label: "ナイル川", color: "#0284c7" }
    ],
    point: "年降水量がほとんどなく、草木もほとんど育たないのが砂漠気候です。カイロのあるエジプトでは、ナイル川の水を使った農業が古くから行われてきました。わずかに雨が降り、短い草が生えるのはステップ気候です。"
  },
  {
    id: "C4",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "夏に雨が少なく、冬に雨が多いこの雨温図にあてはまる気候はどれですか？",
    choices: ["地中海性気候", "西岸海洋性気候", "温暖湿潤気候", "サバナ気候"],
    answer: "地中海性気候",
    traps: { "西岸海洋性気候": "climate-rain-season", "温暖湿潤気候": "climate-rain-season" },
    pool: "climate",
    place: "ローマ（イタリア・北緯42度）",
    climate: {
      temp: [7.6, 8.4, 10.9, 13.6, 17.9, 22.0, 24.9, 25.1, 21.0, 16.8, 11.8, 8.4],
      precip: [67, 73, 58, 81, 53, 34, 19, 37, 73, 113, 112, 81]
    },
    answerFocus: { lon: 12.5, lat: 41.9, scale: 4 },
    answerOverlays: [{ type: "label", lon: 12.5, lat: 41.9, text: "ローマ" }],
    point: "夏は高温で乾燥し、冬に雨が多いのが地中海性気候です。乾燥に強いオリーブやぶどう、オレンジなどの栽培が盛んです（地中海式農業）。"
  },
  {
    id: "C5",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "この雨温図は、次のどの都市のものですか？（ヒント：冬の気温と、降水量の季節変化に注目）",
    choices: ["ロンドン", "ローマ", "モスクワ", "カイロ"],
    answer: "ロンドン",
    traps: { "ローマ": "climate-rain-season", "モスクワ": "climate-winter-temp", "カイロ": "climate-dry-amount" },
    place: "ロンドン（イギリス・北緯52度）",
    climate: {
      temp: [5.8, 6.2, 8.1, 10.4, 13.7, 16.6, 18.9, 18.6, 15.9, 12.6, 8.7, 6.2],
      precip: [55, 41, 42, 44, 49, 45, 45, 50, 49, 69, 59, 55]
    },
    answerFocus: { lon: -0.12, lat: 51.5, scale: 4 },
    answerOverlays: [
      { type: "label", lon: -0.12, lat: 51.5, text: "ロンドン" },
      { type: "arrow", from: [-30, 45], to: [-8, 52], label: "偏西風＋暖流", color: "#0284c7" }
    ],
    point: "ロンドンは北海道より高緯度ですが、暖流の北大西洋海流と偏西風の影響で冬も0℃を下回りません。一年を通して少しずつ雨が降る西岸海洋性気候です。冬に0℃を大きく下回るならモスクワ（亜寒帯）、夏に雨が少ないならローマ（地中海性）です。"
  },
  {
    id: "C6",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "冬の寒さが厳しいこの雨温図にあてはまる気候はどれですか？",
    choices: ["亜寒帯（冷帯）気候", "ツンドラ気候", "西岸海洋性気候", "ステップ気候"],
    answer: "亜寒帯（冷帯）気候",
    traps: { "ツンドラ気候": "climate-warmest-10", "西岸海洋性気候": "climate-winter-temp" },
    pool: "climate",
    place: "モスクワ（ロシア・北緯56度）",
    climate: {
      temp: [-6.2, -5.9, -0.7, 6.9, 13.6, 17.3, 19.7, 17.6, 11.9, 5.8, -0.5, -4.4],
      precip: [53, 44, 39, 37, 61, 78, 84, 78, 66, 70, 52, 51]
    },
    answerFocus: { lon: 37.6, lat: 55.75, scale: 3 },
    answerOverlays: [{ type: "label", lon: 37.6, lat: 55.75, text: "モスクワ" }],
    point: "冬は氷点下になるが夏は気温が上がり、気温の年較差が大きいのが亜寒帯（冷帯）気候です。タイガと呼ばれる針葉樹林が広がります。夏でも10℃に届かないのは寒帯のツンドラ気候です。"
  },
  {
    id: "C7",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "一年の大半が氷点下で、最も暖かい月でも10℃に届かないこの雨温図にあてはまる気候はどれですか？",
    choices: ["ツンドラ気候", "亜寒帯（冷帯）気候", "高山気候", "砂漠気候"],
    answer: "ツンドラ気候",
    traps: { "亜寒帯（冷帯）気候": "climate-warmest-10", "高山気候": "climate-annual-range" },
    pool: "climate",
    place: "ウトキアグヴィク（旧バロー／アメリカ・アラスカ州・北緯71度）",
    climate: {
      temp: [-25.6, -27.2, -25.9, -17.7, -6.1, 2.2, 5.0, 3.6, -0.3, -8.9, -17.5, -23.4],
      precip: [5, 4, 4, 5, 5, 9, 28, 29, 18, 13, 7, 5]
    },
    answerFocus: { lon: -156.8, lat: 71.3, scale: 2.5 },
    answerOverlays: [{ type: "label", lon: -156.8, lat: 71.3, text: "ウトキアグヴィク" }],
    point: "最暖月の平均気温が0〜10℃のわずかな夏に、こけ類などが育つのがツンドラ気候です。地下には一年中凍った永久凍土が広がり、イヌイットなどの人々が暮らしてきました。"
  },
  {
    id: "C8",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "低緯度にあるのに一年中涼しく、気温の変化が小さいこの雨温図にあてはまる気候はどれですか？",
    choices: ["高山気候", "ツンドラ気候", "西岸海洋性気候", "熱帯雨林気候"],
    answer: "高山気候",
    traps: { "ツンドラ気候": "climate-annual-range", "熱帯雨林気候": "climate-altitude" },
    pool: "climate",
    place: "ラパス（ボリビア・南緯17度・標高約4,000m）",
    climate: {
      temp: [8.6, 8.5, 8.4, 7.6, 5.7, 4.1, 3.9, 5.1, 6.5, 8.0, 9.0, 9.0],
      precip: [130, 105, 72, 30, 9, 5, 7, 13, 30, 38, 50, 95]
    },
    answerFocus: { lon: -68.15, lat: -16.5, scale: 3.5 },
    answerOverlays: [
      { type: "label", lon: -68.15, lat: -16.5, text: "ラパス" },
      { type: "mountain", coords: [[-78, -2], [-75, -12], [-69, -18], [-70, -30]], label: "アンデス山脈" }
    ],
    point: "標高が100m上がるごとに気温は約0.6℃下がるため、アンデス山脈の高地は低緯度でも一年中涼しい高山気候です。リャマやアルパカの放牧、じゃがいもの栽培が行われています。"
  },
  {
    id: "C9",
    unit: "climate",
    unitName: "世界の気候（雨温図）",
    type: "climate",
    question: "気温のグラフに注目してください。この雨温図の都市はどこですか？",
    choices: ["パース（オーストラリア）", "ローマ（イタリア）", "カイロ（エジプト）", "ロンドン（イギリス）"],
    answer: "パース（オーストラリア）",
    traps: { "ローマ（イタリア）": "climate-hemisphere", "カイロ（エジプト）": "climate-hemisphere", "ロンドン（イギリス）": "climate-hemisphere" },
    place: "パース（オーストラリア・南緯32度）",
    climate: {
      temp: [24.5, 24.9, 23.0, 19.8, 16.4, 14.0, 13.1, 13.4, 14.8, 17.3, 20.3, 22.7],
      precip: [15, 10, 20, 35, 90, 130, 140, 110, 70, 40, 25, 10]
    },
    answerFocus: { lon: 115.86, lat: -31.95, scale: 3 },
    answerOverlays: [{ type: "label", lon: 115.86, lat: -31.95, text: "パース" }],
    point: "6〜8月の気温が低く、12〜2月が高いのは南半球の特徴です（北半球と季節が逆）。パースは南半球の地中海性気候で、気温の低い冬（6〜8月）に雨が多くなります。"
  }
];
