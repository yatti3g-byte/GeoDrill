// 変更理由: 単元ごとの保守性を高めるため、南アメリカ州の問題群を独立ファイルへ分離
const southAmerica = [
  {
    id: "SA1",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "choice",
    question: "南アメリカ大陸の太平洋岸に沿って南北約7,000kmにわたり連なる山脈は何ですか？",
    choices: ["アンデス山脈", "ロッキー山脈", "アルプス山脈", "ヒマラヤ山脈"],
    answer: "アンデス山脈",
    pool: "mountain",
    highlightCountries: ["604", "152", "068", "032"],
    overlays: [{ type: "mountain", coords: [[-76, -5], [-70, -18], [-70, -33], [-71, -46]], label: "アンデス山脈" }],
    focus: { lon: -70, lat: -22, scale: 2.3 },
    point: "アンデス山脈は環太平洋造山帯に属し、標高が高い地域ではリャマやアルパカの放牧、じゃがいもの栽培が行われます。"
  },
  {
    id: "SA2",
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "choice",
    question: "流域面積が世界最大で、周辺に「セルバ」と呼ばれる広大な熱帯雨林が広がる川（青線）は何ですか？",
    choices: ["アマゾン川", "ナイル川", "ミシシッピ川", "ラプラタ川"],
    answer: "アマゾン川",
    pool: "river",
    highlightCountries: ["076", "604"],
    overlays: [{ type: "river", coords: [[-73, -4], [-63, -3], [-55, -2], [-50, -0.5]], label: "アマゾン川" }],
    focus: { lon: -60, lat: -5, scale: 2.8 },
    point: "アマゾン川流域の熱帯雨林（セルバ）は、多くの生物のすみかであり、大量の炭素を蓄え、水の循環や地域の気候にも重要な役割を果たしています。一方、農地開発や森林伐採による減少が問題です。"
  },
  {
    id: "SA3",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "map-tap",
    question: "南アメリカ最大の面積と人口を持ち、コーヒー豆や大豆・鉄鉱石の生産が盛んな国はどこですか？",
    choices: ["ブラジル", "アルゼンチン", "チリ", "ペルー"],
    answer: "ブラジル",
    targetCountries: ["076"],
    highlightCountries: ["076"],
    focus: { lon: -53, lat: -12, scale: 2.6 },
    point: "南米の多くの国はスペイン語を公用語としますが、ブラジルはポルトガル領だったためポルトガル語が公用語です。"
  },
  {
    id: "SA4",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "map-tap",
    question: "南北に細長い国土を持ち、銅の生産量が世界第1位である南アメリカの国はどこですか？",
    choices: ["チリ", "ペルー", "コロンビア", "アルゼンチン"],
    answer: "チリ",
    targetCountries: ["152"],
    highlightCountries: ["152"],
    focus: { lon: -71, lat: -30, scale: 2.6 },
    point: "チリは日本と季節が逆になるため、日本の冬にぶどうやさくらんぼなどの農産物を輸出しています。"
  },
  {
    id: "SA5",
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    unit: "southAmerica",
    unitName: "南アメリカ州",
    type: "map-tap",
    question: "「パンパ」と呼ばれる温帯草原が広がり、牛の放牧や小麦の栽培が盛んな国はどこですか？",
    choices: ["アルゼンチン", "ブラジル", "ベネズエラ", "ボリビア"],
    answer: "アルゼンチン",
    targetCountries: ["032"],
    highlightCountries: ["032"],
    focus: { lon: -64, lat: -35, scale: 2.7 },
    point: "アルゼンチンを中心に広がる「パンパ」は肥沃な草原地帯で、世界有数の食料供給地域となっています。"
  },
  {
    id: "SA6", unit: "southAmerica", unitName: "南アメリカ州",
    type: "choice",
    question: "南アメリカでは、ブラジルを除く多くの国で、どの言語が公用語になっていますか？",
    choices: ["スペイン語", "ポルトガル語", "英語", "フランス語"],
    answer: "スペイン語",
    targetRegion: "SOUTH_AMERICA",
    focus: { lon: -62, lat: -20, scale: 1.8 },
    point: "南アメリカは16世紀以降、多くの地域がスペインの植民地となりました。ブラジルはポルトガルの植民地だったため、ポルトガル語が公用語です。キリスト教（カトリック）を信仰する人が多いのも植民地時代の影響です。"
  },
  {
    id: "SA7", unit: "southAmerica", unitName: "南アメリカ州",
    type: "choice",
    question: "ブラジルで、さとうきびなどの植物を原料に作られ、自動車の燃料として使われているものは何ですか？",
    choices: ["バイオエタノール（バイオ燃料）", "石油", "天然ガス", "シェールガス"],
    answer: "バイオエタノール（バイオ燃料）",
    highlightCountries: ["076"],
    focus: { lon: -52, lat: -12, scale: 2.6 },
    point: "原料の植物は成長するときに二酸化炭素を吸収するため、バイオエタノールは燃やしても大気中の二酸化炭素を増やしにくいとされます。ただし、原料の栽培や輸送・製造でも排出があり、森林を切り開いて畑を広げると、かえって排出が増えることもあります。"
  },
  {
    id: "SA8", unit: "southAmerica", unitName: "南アメリカ州",
    type: "choice",
    question: "アマゾン川流域の熱帯林（セルバ）で問題になっている環境問題は何ですか？",
    choices: ["牧場や畑の開発による森林の減少", "酸性雨による森林の枯死", "海面上昇による島の水没", "永久凍土の融解"],
    answer: "牧場や畑の開発による森林の減少",
    highlightCountries: ["076"],
    overlays: [{ type: "river", coords: [[-73, -4], [-65, -3.5], [-60, -3], [-55, -2.5], [-50, -1]], label: "アマゾン川" }],
    focus: { lon: -60, lat: -5, scale: 3 },
    point: "アマゾンの熱帯林は、牧場や大豆畑の開発、道路の建設などによって減少しています。熱帯林は多くの二酸化炭素を吸収するため、地球温暖化への影響も心配されています。"
  },
  {
    // 変更理由: 地図から国名を答える逆向き問題を実行時に生成する対象として指定するため
    reverse: true,
    id: "SA9", unit: "southAmerica", unitName: "南アメリカ州",
    type: "map-tap",
    question: "国土を赤道が通り、国名がスペイン語で「赤道」を意味する国はどこですか？",
    choices: ["エクアドル", "コロンビア", "ペルー", "ボリビア"],
    answer: "エクアドル",
    targetCountries: ["218"],
    focus: { lon: -78, lat: -1.5, scale: 5 },
    point: "エクアドルは赤道直下の国ですが、首都キトはアンデス山脈の標高約2,800mにあるため一年中涼しい高山気候です。太平洋にはガラパゴス諸島もあります。"
  },
  {
    id: "SA10", unit: "southAmerica", unitName: "南アメリカ州",
    type: "choice",
    question: "南アメリカで、先住民とスペイン人などヨーロッパ系の人々との混血の人々を何といいますか？",
    choices: ["メスチーソ", "ヒスパニック", "アボリジニ（アボリジナルピープル）", "マオリ"],
    answer: "メスチーソ",
    pool: "people",
    targetRegion: "SOUTH_AMERICA",
    focus: { lon: -62, lat: -20, scale: 1.8 },
    point: "南アメリカには、先住民、ヨーロッパ系、アフリカから連れてこられた人々の子孫、そして混血の人々など、多様な人々が暮らしています。ブラジルには日系人も多く住んでいます。"
  }
];
