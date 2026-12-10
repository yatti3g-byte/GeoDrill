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
    pool: "mountain",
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
    pool: "river",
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
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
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
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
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
  },
  {
    id: "NA6", unit: "northAmerica", unitName: "北アメリカ州",
    type: "choice",
    question: "アメリカ合衆国の北緯37度付近より南の地域で、温暖な気候と安い土地・労働力をいかしてICT産業や航空宇宙産業が発達した地域を何といいますか？",
    choices: ["サンベルト", "コーンベルト", "シリコンバレー", "ラストベルト"],
    answer: "サンベルト",
    highlightCountries: ["840"],
    overlays: [{ type: "line", coords: [[-124, 37], [-75.5, 37]], color: "#f59e0b" }],
    focus: { lon: -98, lat: 36, scale: 3 },
    point: "サンベルトには、かつて工業の中心だった五大湖周辺から多くの工場が移ってきました。シリコンバレーはサンベルトの中の、サンフランシスコ郊外にあるICT企業の集まる地域です。"
  },
  {
    id: "NA7", unit: "northAmerica", unitName: "北アメリカ州",
    type: "choice",
    question: "アメリカ合衆国で、メキシコ・プエルトリコ・キューバなど、スペイン語圏にルーツを持つ人々を指す言葉は何ですか？",
    choices: ["ヒスパニック", "アボリジニ（アボリジナルピープル）", "マオリ", "イヌイット"],
    answer: "ヒスパニック",
    pool: "people",
    highlightCountries: ["840", "484"],
    focus: { lon: -100, lat: 30, scale: 2.6 },
    point: "ヒスパニックは、スペイン語圏の国や地域にルーツを持つ人々を指す言葉で、人種や生まれた場所は問いません。移民だけでなく、アメリカ合衆国で生まれた人も含まれます。メキシコ系、プエルトリコ系、キューバ系など、さまざまな背景を持つ人々がいます。メキシコと接する南西部の州などに多く住み、アメリカ合衆国の人口に占める割合は増え続けています。"
  },
  {
    id: "NA8", unit: "northAmerica", unitName: "北アメリカ州",
    type: "choice",
    question: "アメリカ合衆国の農業のように、地域の気候や土地の条件に合った農作物を選んで栽培することを何といいますか？",
    choices: ["適地適作", "混合農業", "地中海式農業", "焼畑農業"],
    answer: "適地適作",
    pool: "farming",
    highlightCountries: ["840"],
    focus: { lon: -98, lat: 39, scale: 2.8 },
    point: "アメリカ合衆国では、降水量の多い東部でとうもろこしや大豆、少ない西部で小麦や牛の放牧、温暖な南部で綿花というように、地域ごとに作物が分かれています。大型機械を使う企業的な農業で、「世界の食料庫」と呼ばれます。"
  },
  {
    id: "NA9", unit: "northAmerica", unitName: "北アメリカ州",
    type: "choice",
    question: "ロッキー山脈の東側のふもとに広がる乾燥した大平原で、センターピボットによるかんがい農業や肉牛の飼育が行われている地域を何といいますか？",
    choices: ["グレートプレーンズ", "プレーリー", "パンパ", "セルバ"],
    answer: "グレートプレーンズ",
    pool: "regionName",
    highlightCountries: ["840"],
    overlays: [{ type: "mountain", coords: [[-115, 48], [-108, 42], [-106, 36]] }],
    focus: { lon: -103, lat: 40, scale: 3.4 },
    point: "西から順に「ロッキー山脈 → グレートプレーンズ → プレーリー → 中央平原」と並びます。センターピボットは地下水をくみ上げ、回転するアームで散水するかんがい方式で、上空から見ると円形の畑になります。"
  },
  {
    id: "NA10",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true, unit: "northAmerica", unitName: "北アメリカ州",
    type: "map-tap",
    question: "カリブ海で最大の島国で、さとうきびやたばこの栽培が盛んな国はどこですか？",
    choices: ["キューバ", "ジャマイカ", "ハイチ", "ドミニカ共和国"],
    answer: "キューバ",
    targetCountries: ["192"],
    tapFocus: { lon: -78, lat: 20, scale: 4 },
    focus: { lon: -79, lat: 21.5, scale: 6 },
    point: "カリブ海の島々では、植民地時代に始まったさとうきびなどのプランテーション農業が行われてきました。現在は美しい海をいかした観光業も重要な産業です。"
  }
];
