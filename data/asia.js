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
    pool: "mountain",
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
    pool: "wind",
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
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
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
    pool: "river",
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
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    unit: "asia",
    unitName: "アジア州",
    type: "map-tap",
    question: "アラビア半島の大部分を占め、イスラム教の聖地メッカがある、世界有数の石油産出国はどこですか？",
    choices: ["サウジアラビア", "トルコ", "イラン", "イラク"],
    answer: "サウジアラビア",
    targetCountries: ["682"],
    highlightCountries: ["682"],
    focus: { lon: 45, lat: 24, scale: 3.2 },
    point: "西アジアのペルシャ湾沿岸には世界最大の油田地帯があり、イスラム教を信仰する国が多く分布しています。"
  },
  {
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    id: "A6", unit: "asia", unitName: "アジア州",
    type: "map-tap",
    question: "国民の多くがイスラム教を信仰し、世界で最もイスラム教徒の人口が多い東南アジアの島国はどこですか？",
    choices: ["インドネシア", "タイ", "フィリピン", "ベトナム"],
    answer: "インドネシア",
    targetCountries: ["360"],
    focus: { lon: 118, lat: -2, scale: 2.8 },
    point: "インドネシアは1万を超える島々からなり、人口は世界有数で、その約9割がイスラム教徒です。東南アジアでは国によって信仰される宗教が異なり、フィリピンではキリスト教、タイでは仏教が多く信仰されています。"
  },
  {
    id: "A7", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "タイやミャンマーなど、東南アジアの大陸部の国々で最も多く信仰されている宗教は何ですか？",
    choices: ["仏教", "イスラム教", "キリスト教", "ヒンドゥー教"],
    answer: "仏教",
    pool: "religion",
    highlightCountries: ["764", "104", "116", "418"],
    focus: { lon: 101, lat: 16, scale: 3 },
    point: "タイでは男性が一時的に出家する習慣があるなど、仏教が人々の暮らしに深く根づいています。仏教・キリスト教・イスラム教は「三大宗教」と呼ばれます。"
  },
  {
    id: "A8", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "インドで最も多くの人が信仰し、牛を神聖視する伝統がある宗教は何ですか？",
    choices: ["ヒンドゥー教", "仏教", "イスラム教", "キリスト教"],
    answer: "ヒンドゥー教",
    pool: "religion",
    highlightCountries: ["356"],
    focus: { lon: 80, lat: 22, scale: 3 },
    point: "インドでは国民の約8割がヒンドゥー教徒です。ヒンドゥー教では牛を神聖な動物と考える伝統があり、牛肉を避ける人が多くいます。ただし、信仰や食習慣には個人差や地域差があります。ガンジス川は聖なる川とされ、沐浴（もくよく）が行われます。なお、イスラム教では豚肉を食べることが禁じられています。"
  },
  {
    id: "A9", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "中国が外国の企業や技術を受け入れるために、シェンチェン（深圳）など沿岸部に設けた地域を何といいますか？",
    choices: ["経済特区", "一国二制度", "人民公社", "自由貿易協定"],
    answer: "経済特区",
    highlightCountries: ["156"],
    overlays: [{ type: "label", lon: 114.1, lat: 22.5, text: "シェンチェン" }],
    focus: { lon: 114, lat: 26, scale: 4 },
    point: "経済特区には外国企業が多く進出し、中国は「世界の工場」と呼ばれるほど工業が発展しました。一方で、沿岸部と内陸部の経済格差が課題になっています。"
  },
  {
    id: "A10", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "東南アジアの国々が加盟し、経済・政治・安全保障などで協力している地域協力機構は何ですか？",
    choices: ["ASEAN（東南アジア諸国連合）", "EU（ヨーロッパ連合）", "APEC（アジア太平洋経済協力）", "AU（アフリカ連合）"],
    answer: "ASEAN（東南アジア諸国連合）",
    targetRegion: "SOUTHEAST_ASIA",
    focus: { lon: 112, lat: 8, scale: 2.4 },
    point: "ASEANは1967年に結成され、加盟国間の関税を引き下げるなど経済的な結びつきを強めています。2025年には東ティモールが加盟しました。"
  },
  // 変更理由: 定期テストでよく出る農業・民族・作物・工業化の問題が、アジア州になかったため追加（Brief #28）
  {
    id: "A11", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "タイやベトナムの大きな川の下流などで見られる、同じ田で1年に2回、稲（米）をつくることを何といいますか？",
    choices: ["二期作", "二毛作", "輪作", "焼畑農業"],
    answer: "二期作",
    highlightCountries: ["764", "704"],
    focus: { lon: 104, lat: 14, scale: 3.6 },
    point: "二期作は、同じ田で同じ作物（米）を1年に2回つくることです。高温で雨の多い東南アジアでは、季節風（モンスーン）がもたらす雨を利用して稲作が盛んです。二毛作は、同じ耕地で1年に2種類の作物をつくることなので、二期作とはちがいます。"
  },
  {
    id: "A12", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "マレーシアやインドネシアなどで、植民地の時代に開かれ、天然ゴムや油やしなどを大規模に栽培している大農園を何といいますか？",
    choices: ["プランテーション", "オアシス農業", "混合農業", "酪農"],
    answer: "プランテーション",
    highlightCountries: ["458", "360"],
    focus: { lon: 108, lat: 1, scale: 3.2 },
    point: "プランテーションは、ヨーロッパの国々が植民地の時代に開いた大農園で、輸出用の作物を大規模に栽培します。マレーシアやインドネシアでは、天然ゴムから油やし（パーム油の原料）への転換が進みました。オアシス農業は乾燥地のわき水などを使う農業、混合農業は作物の栽培と家畜の飼育を組み合わせた農業です。"
  },
  {
    id: "A13", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "中国の人口の約9割をしめる民族は何ですか？",
    choices: ["漢民族", "ウイグル族", "チベット族", "モンゴル族"],
    answer: "漢民族",
    highlightCountries: ["156"],
    focus: { lon: 104, lat: 35, scale: 2.6 },
    point: "中国は多くの民族が暮らす国で、人口の約9割を漢民族がしめています。ウイグル族・チベット族・モンゴル族などは少数民族で、主に西部や北部に暮らしています。"
  },
  {
    id: "A14", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "インド北東部のアッサム地方やダージリン、スリランカの高地で栽培が盛んな作物は何ですか？",
    choices: ["茶", "カカオ豆", "天然ゴム", "なつめやし"],
    answer: "茶",
    highlightCountries: ["356", "144"],
    focus: { lon: 84, lat: 18, scale: 3.0 },
    point: "茶は、雨が多く、水はけのよい土地で栽培されます。インドやスリランカは世界有数の産地です。カカオ豆はギニア湾岸、天然ゴムは東南アジアの低地、なつめやしは西アジアや北アフリカの乾燥地のオアシスで多く栽培されています。"
  },
  {
    id: "A15", unit: "asia", unitName: "アジア州",
    type: "choice",
    question: "韓国・台湾・ホンコン（香港）・シンガポールのように、1970年代ごろから急速に工業化が進んだ国や地域をまとめて何といいますか？",
    choices: ["アジアNIES", "BRICS", "ASEAN", "OPEC"],
    answer: "アジアNIES",
    highlightCountries: ["410", "158", "702"],
    focus: { lon: 115, lat: 20, scale: 2.4 },
    point: "アジアNIES（新興工業経済地域）は、外国の資本や技術を取り入れ、輸出向けの工業で急成長した国や地域です。BRICSは、ブラジル・ロシア・インド・中国・南アフリカ共和国の頭文字をとった呼び名です。ASEANは東南アジア諸国連合、OPECは石油輸出国機構です。"
  }
];
