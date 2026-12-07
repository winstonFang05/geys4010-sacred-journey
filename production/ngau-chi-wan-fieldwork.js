const photographs = [
  [
    "village-gate",
    "雨後，磚地的顏色深了一層。從石階下望進牌樓，兩邊的綠色店篷之間，已有人提着袋子往來。",
    "Rain has darkened the brick paving. Through the village arch, shoppers carrying bags pass between green awnings."
  ],
  [
    "gate-looking-out",
    "穿過牌樓再回頭，「牛池灣鄉」四字下剛好框住高架路上的一輛車。石柱這一邊，行人從店前疊起的白色泡沫箱旁擦身而過。",
    "Looking back, the arch frames a vehicle on the elevated road. On this side of its stone pillars, pedestrians pass a stack of white foam boxes outside a shop."
  ],
  [
    "wet-market-street",
    "街上最亮的一抹粉紅來自右邊的肉檔。燈光一路映到濕地上；抬頭越過低矮的簷篷，才看見灰天下的高樓。",
    "A butcher’s pink lights spill onto the wet pavement. Above the low awnings, towers rise into a grey sky."
  ],
  [
    "market-corner",
    "路口撐着一把大傘，腳邊的渠蓋旁還有積水。一名行人把收起的雨傘垂在身旁，前面的人已停下來揀貨。",
    "A large umbrella covers the corner stall. Water lingers beside the drain as a passer-by carries a folded umbrella past shoppers choosing produce."
  ],
  [
    "butcher-row",
    "鮮肉檔前站了一排人。拉着買餸車的、提着膠袋的，從隊伍旁邊穿過；濕路上留下紅燈的倒影。",
    "Customers gather at the fresh-meat counter. Others steer shopping trolleys or carry bags past the queue, crossing the red light reflected on the pavement."
  ],
  [
    "market-front",
    "「牛池灣街市」的大字下面，「成安報社」把刊物一路排到柱邊。再隔一個檔口，懸着的已是一排衣服。",
    "Under the Ngau Chi Wan Market sign, a newsstand spreads its publications right up to a pillar. A few steps further along the frontage, clothes hang in rows."
  ],
  [
    "market-door",
    "藍色街市名牌下面，顧客提着剛買的東西走出來。一袋橙紅色的果實隔着膠袋也看得清；門檻旁立着黃色「小心地滑」牌。",
    "Shoppers emerge beneath the blue market sign, orange-red fruit visible through one clear bag. A yellow wet-floor sign stands at the threshold."
  ],
  [
    "escalators",
    "到了地下扶手電梯口，走向出口的人和從攤檔過來的人在「G/F」指示牌下交會。有人手扶欄杆，身後的鮮貨櫃仍亮着燈。",
    "Beneath the G/F sign, people heading for the exit cross paths with shoppers coming from the stalls. One hand rests on the escalator rail beside the lit counters."
  ],
  [
    "side-aisle",
    "轉入窄通道，「啟昌玉器」的黃牌和「彩虹鞋店」的橫招一前一後。近處的鐵閘落下，裏頭的貨袋卻掛得滿滿，只留一條路給客人側身看貨。",
    "A yellow jade-shop sign and the sign for Choi Hung Shoe Shop hang one behind the other. Past closed shutters, bags of goods crowd a narrow aisle where a customer pauses to look."
  ],
  [
    "roast-counter",
    "玻璃櫃裏，黃皮雞件、燒肉和雞翼分盤排好。手寫價牌插在肉旁，櫃後還看得到一塊厚圓砧板。",
    "Behind glass, yellow-skinned chicken, sliced pork and wings sit on separate trays. Handwritten price cards face the customer, with a thick round chopping block just visible behind them."
  ],
  [
    "choi-shek-lane",
    "彩石里的白色外牆上，「彩石里簡約公屋」從窗戶之間直排下來。鏡頭下方，過路處的「望左」又把視線拉回行人的腳邊。",
    "The Chinese name of Choi Shek Lane Light Public Housing runs down the white wall between windows. At street level, the crossing asks pedestrians to look left."
  ],
  [
    "covered-walkway",
    "有蓋行人通道裏，淡綠色斜柱一支接一支。近處兩人並肩走，遠處迎面而來的人沿另一側通過。",
    "Pale green braces repeat along the covered walkway. Two people walk side by side in the foreground while others approach along the opposite side."
  ],
  [
    "sitting-out-sign",
    "彩雲道休憩處的名稱刻在梯級旁，左邊樹下還有較小的方向牌，指向屋邨和通往港鐵的天橋。沿途稍一停步，便能讀到幾條不同的去路。",
    "The name of Choi Wan Road Sitting-out Area runs along the wall beside the steps. Smaller arrows under the trees point towards the estate and the footbridge to the MTR."
  ],
  [
    "sheltered-table",
    "亭外的水窪映着白色支柱。亭內幾個人圍着一張石桌，有人坐，有人站着俯身看；再往後是紅色滑梯。",
    "A puddle catches the reflection of a white pavilion post. Around a stone table, some sit while others lean in for a look. A red slide stands just behind them."
  ],
  [
    "ping-shek-lane",
    "從馬路這邊望過去，「坪石里」路牌比廟門還要搶眼。欄杆和樹葉之間露出一截綠瓦和紅牆，廟宇就在車路旁。",
    "From across the road, the Ping Shek Lane sign catches the eye before the temple does. Green tiles and a red wall appear between the railings and the trees."
  ],
  [
    "temple-flag",
    "屋脊上方，一面紅邊黃旗襯着灰天展開。「風調雨順」的字隨着布面的摺痕時隱時現，雨後抬頭看，格外應景。",
    "A red-edged yellow flag opens against the grey sky. The folds reveal parts of a wish for favourable winds and timely rain, an apt detail to notice after a shower."
  ],
  [
    "temple-courtyard",
    "走到廟前，才看清門楣上「三山國王」四字。兩盞紅燈籠亮着，香爐腳下的積水映出廟前的紅桶。一路從街市走來，最後把鏡頭留在這片水光上。",
    "At the entrance, the inscription names the Three Mountain Kings. Two red lanterns glow, and the puddle below the incense burner reflects a red bucket. The walk ends with this small patch of reflected colour."
  ]
];

const album = photographs.map(([file, zh, en]) => ({
  src: `ngau-chi-wan-fieldwork/${file}.webp`,
  kind: 'site', caption: { zh, en }, alt: { zh, en },
  credit: '尋聖之旅 · Sacred Journey', license: '© GEYS4010 Group A09',
}));
album[0].previewSrc = 'ngau-chi-wan-fieldwork/village-gate-720.webp';

const source = 'https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Sam+Shan+Kwok+Wong+Temple%2C+Ngau+Chi+Wan';
export const ngauChiWanFieldwork = {
  id: 'ngau-chi-wan-fieldwork', number: '34', category: 'village',
  activity: { shortTitle: { zh: '雨後牛池灣', en: 'Ngau Chi Wan after rain' } },
  searchTerms: ['牛池湾村','牛池湾街市','三山国王庙','彩石里','彩雲道','坪石里'],
  photo: album[0], album, source,
  location: {
    status: 'verified', publish: true, precision: 'area', lat: 22.33546, lng: 114.20815,
    source: 'https://mapcarta.com/N7428926979',
    label: { zh: '圖釘標示牛池灣村一帶。相冊另收錄周邊街市、住宅區及坪石里的廟宇。', en: 'The pin marks the village area. The album also covers the market, nearby housing and the temple by Ping Shek Lane.' },
  },
  relatedSources: [
    { url: 'https://www.aab.gov.hk/filemanager/aab/common/202meeting/HIA_Report_NCWV.pdf', title: {zh:'古物諮詢委員會 · 牛池灣村文物影響評估',en:'Antiquities Advisory Board · Ngau Chi Wan Village heritage impact assessment'} },
  ],
  zh: {
    title: '雨後牛池灣：從村口牌樓走到三山國王廟', area: '九龍 · 牛池灣及坪石里',
    summary: '天色仍灰，肉檔的粉紅燈光已映上濕路。跟着這十七張現場照片，從「牛池灣鄉」牌樓走進街市，再到坪石里看廟前的一爐香。',
    body: '我們用照片記下雨後的牛池灣。相冊從牌樓的兩面開始：向裏看，是買餸的人和店篷；回頭看，高架路正好穿過門框。再往街市，鏡頭跟着手推車和購物袋，從露天肉檔移到室內的報攤、鞋店招牌和燒味櫃。後半程轉向彩石里、有蓋行人通道及彩雲道一帶的休憩空間，最後收在坪石里旁的三山國王廟。街上和廟前都有積水，一處映着肉檔的燈，一處映着香爐旁的紅桶。',
    sourceLabel: '小組實地考察', citation: '民政事務總署 · 牛池灣三山國王廟',
    findings: [
      {heading:'一座牌樓，兩個方向',text:'從村外看，門洞把視線引向低層商舖；從村內回望，同一門洞卻框着高架路。把兩張照片並讀，就能看出村口跟城市道路挨得有多近。'},
      {heading:'街市的邊界在屋簷下延伸',text:'室外檔前的購物車、門口的報刊和衣架、室內通道的玉器和鞋店招牌，記下了同一次步行裏能遇見的不同買賣。'},
      {heading:'雨後，人在哪裏停下來？',text:'有蓋通道裏的人沿兩側往來，到了亭下，幾個人卻圍着同一張石桌。濕地上的兩段短短路程，讓通行和停留的分別清楚可見。'},
    ],
  },
  en: {
    title: 'Ngau Chi Wan after rain: from the village arch to the Temple of the Three Mountain Kings', area: 'Kowloon · Ngau Chi Wan and Ping Shek Lane',
    summary: 'The sky is still grey, but pink butcher’s lights already colour the wet street. Seventeen field photographs lead from the village arch through the market to the incense burner by Ping Shek Lane.',
    body: 'We photographed Ngau Chi Wan after the rain. The album opens with two views of the arch: awnings and shoppers on the way in, an elevated road framed by the same pillars on looking back. Trolleys and shopping bags lead the eye from open-air stalls to a newsstand, a shoe-shop sign and a roast-meat counter. The second half takes in Choi Shek Lane, a covered walkway and places to pause around Choi Wan Road. At the Sam Shan Kwok Wong Temple by Ping Shek Lane, rainwater returns to the frame. Where the market pavement caught the lights from a butcher’s stall, the temple courtyard reflects a red bucket beside the incense burner.',
    sourceLabel: 'Team field visit', citation: 'Home Affairs Department · Sam Shan Kwok Wong Temple, Ngau Chi Wan',
    findings: [
      {heading:'One gateway, two views',text:'Looking in, the arch frames low shops. Looking out, the same opening frames an elevated road. The paired views show how closely the village entrance and the city’s traffic sit together.'},
      {heading:'The market stretches across the threshold',text:'Shopping trolleys stand by outdoor stalls. Newspapers and clothing fill the frontage, while jade and shoe-shop signs hang deeper inside. The photographs trace the range of trades along a single walk.'},
      {heading:'Where people pause after rain',text:'People pass in opposite directions under the covered walkway. Under a pavilion, several gather around one stone table. The pictures show two uses of shelter within the same neighbourhood.'},
    ],
  },
};
