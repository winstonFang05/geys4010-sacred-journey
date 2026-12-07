const photographs = [
  [
    "village-gate",
    "雨後，買餸的人沿石階穿過「牛池灣鄉」牌樓。",
    "After the rain, shoppers pass under the Ngau Chi Wan village arch."
  ],
  [
    "gate-looking-out",
    "從村內回望，牌樓框住高架路上的一輛車。",
    "Looking out through the arch, a vehicle crosses the elevated road."
  ],
  [
    "wet-market-street",
    "肉檔的粉紅燈光映在濕路上，顧客沿着店篷揀餸。",
    "Pink light from a butcher’s stall spills onto the wet street as shoppers browse beneath the awnings."
  ],
  [
    "market-corner",
    "街角的攤檔撐起大傘。",
    "An umbrella shelters a stall at the corner."
  ],
  [
    "butcher-row",
    "顧客拉着買餸車經過肉檔。",
    "A shopper wheels a trolley past the butcher’s stall."
  ],
  [
    "market-front",
    "牛池灣街市的招牌下，報攤和衣檔並排開市。",
    "A newsstand and a clothing stall trade side by side beneath the Ngau Chi Wan Market sign."
  ],
  [
    "market-door",
    "顧客提着購物袋走過街市入口的「小心地滑」牌。",
    "Shoppers carry their bags past a wet-floor sign at the market entrance."
  ],
  [
    "escalators",
    "街市地下的扶手電梯旁，人們提着購物袋交錯而過。",
    "Shoppers cross paths beside the ground-floor escalators."
  ],
  [
    "side-aisle",
    "「啟昌玉器」和「彩虹鞋店」的招牌懸在街市的窄通道上。",
    "Signs for a jade shop and a shoe shop hang above a narrow market aisle."
  ],
  [
    "roast-counter",
    "燒味櫃裏，切好的雞件和燒肉旁插着手寫價牌。",
    "Handwritten price cards stand beside trays of chicken and roast pork."
  ],
  [
    "choi-shek-lane",
    "「彩石里簡約公屋」七個字沿白色外牆從上往下排列。",
    "The name of Choi Shek Lane Light Public Housing runs down its white façade."
  ],
  [
    "covered-walkway",
    "行人在有蓋天橋的淡綠色斜柱之間來往。",
    "Pedestrians pass between pale green braces on the covered footbridge."
  ],
  [
    "sitting-out-sign",
    "彩雲道休憩處入口的路牌指向屋邨和通往港鐵的天橋。",
    "Signs at Choi Wan Road Sitting-out Area point towards the estate and the footbridge to the MTR."
  ],
  [
    "sheltered-table",
    "亭外的地面還濕着，亭內已有幾個人圍着石桌。",
    "The ground outside is still wet as people gather around a stone table under the pavilion."
  ],
  [
    "ping-shek-lane",
    "從坪石里路牌旁望過去，樹葉間露出三山國王廟的紅牆綠瓦。",
    "Beyond the Ping Shek Lane sign, the temple’s red walls and green tiles appear through the trees."
  ],
  [
    "temple-flag",
    "灰天下，廟前的黃旗上寫着「風調雨順」。",
    "Against the grey sky, a yellow temple flag carries a wish for favourable winds and timely rain."
  ],
  [
    "temple-courtyard",
    "三山國王廟門前亮着兩盞紅燈籠，香爐旁的紅桶倒映在積水裏。",
    "Two red lanterns glow at the temple entrance, and a puddle reflects the red bucket beside the incense burner."
  ]
];

const uncaptioned = new Set(['gate-looking-out', 'market-corner', 'butcher-row', 'market-door']);
const album = photographs.map(([file, zh, en]) => ({
  src: `ngau-chi-wan-fieldwork/${file}.webp`,
  kind: uncaptioned.has(file) ? undefined : 'site',
  caption: uncaptioned.has(file) ? { zh: '', en: '' } : { zh, en }, alt: { zh, en },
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
      {"heading": "站在牌樓兩邊看牛池灣", "text": "站在石階下，牌樓框住的是低矮店篷和提着餸袋的人。穿過去回頭望，同一個門洞裏出現了高架路上的車，再往上是密密的住宅窗戶。只移動幾步，便能讀出村口的兩種尺度：腳下是可以慢慢行、逐檔看的街巷，頭頂是讓車輛快速通過的道路。"},
      {"heading": "從買餸到買鞋，一路有甚麼可買？", "text": "從露天肉檔行到街市門口，先遇到把刊物排到柱邊的成安報社，再見到一排掛起的衣服。走入較窄的通道，頭頂又換成玉器和鞋店的招牌。平面圖上「街市」只佔一格，實際走一遍，才看得見食物、衣物和讀物怎樣在同一段路上相鄰。"},
      {"heading": "一張手寫價牌留下甚麼？", "text": "燒味櫃前有一張牌寫着「雞翼 $18 3隻」。只拍食物，日後還看得出賣的是雞翼；把價牌和砧板也收入鏡頭，就連當天怎樣分量、如何標價都留了下來。這些會隨生意更換的小紙牌，也是值得收進地方檔案的街市記憶。"},
      {"heading": "雨後，哪裏方便走，哪裏容得下人停？", "text": "露天街口的燈光映在濕地上，有人拎着收起的傘，有人拉着買餸車從檔前經過。有蓋天橋讓兩股人流迎面通過，亭裏的一張石桌卻讓幾個人或坐或站，聚在同一處。比較這兩個有瓦遮頭的地方，才留意到一張桌、幾個座位，已能改變人們使用空間的方式。"},
      {"heading": "沿路讀到的地方名字", "text": "牌樓橫匾寫「牛池灣鄉」，街市入口的藍牌寫「牛池灣街市」，彩石里簡約公屋則把名字直排在窗戶之間。把三張照片放在一起，地方名字有了具體的位置和讀法：入村時抬頭、買餸時迎面看、過馬路時隔街望。這些字也能幫後來重走路線的人認出自己走到了哪裏。"},
      {"heading": "從路牌走近三山國王廟", "text": "在坪石里路牌旁，先映入眼簾的是欄杆、樹葉和一角綠瓦。走近才讀到黃旗上的「風調雨順」，最後在兩盞紅燈籠之間認出「三山國王」的廟額。把遠景和近景一同留下，既記下這座廟供奉誰，也保留行人在尋常街道上如何一步步發現它的經過。"},
    ],
  },
  en: {
    title: 'Ngau Chi Wan after rain: from the village arch to the Temple of the Three Mountain Kings', area: 'Kowloon · Ngau Chi Wan and Ping Shek Lane',
    summary: 'The sky is still grey, but pink butcher’s lights already colour the wet street. Seventeen field photographs lead from the village arch through the market to the incense burner by Ping Shek Lane.',
    body: 'We photographed Ngau Chi Wan after the rain. The album opens with two views of the arch: awnings and shoppers on the way in, an elevated road framed by the same pillars on looking back. Trolleys and shopping bags lead the eye from open-air stalls to a newsstand, a shoe-shop sign and a roast-meat counter. The second half takes in Choi Shek Lane, a covered walkway and places to pause around Choi Wan Road. At the Sam Shan Kwok Wong Temple by Ping Shek Lane, rainwater returns to the frame. Where the market pavement caught the lights from a butcher’s stall, the temple courtyard reflects a red bucket beside the incense burner.',
    sourceLabel: 'Team field visit', citation: 'Home Affairs Department · Sam Shan Kwok Wong Temple, Ngau Chi Wan',
    findings: [
      {"heading": "Two views through the village arch", "text": "From the foot of the steps, the arch frames low awnings and people carrying groceries. A few steps through it, the same opening frames a vehicle on the elevated road, with rows of apartment windows above. The two views put the scale of the village lane, where a shopper can stop at each stall, alongside the scale of the road overhead."},
      {"heading": "What can you buy on a market walk?", "text": "Between the outdoor butchers and the market entrance, the newsstand spreads its publications as far as a pillar. Clothes hang beside it, and signs for jade and shoes appear further down a narrow aisle. A map gives the market a single label. Walking through it reveals how closely food, clothing and reading material sit together."},
      {"heading": "What a handwritten price card preserves", "text": "At the roast-meat counter, a handwritten card offers three chicken wings for $18. A photograph of the food alone would identify the dish. Including the card and the chopping block preserves the portion and the price on that particular visit. Even a slip of paper that may be replaced tomorrow has a place in a neighbourhood archive."},
      {"heading": "Where does shelter invite a pause?", "text": "Stall lights reflect on wet paving as people pass with folded umbrellas and shopping trolleys. On the covered bridge, walkers move in opposite directions. Under the pavilion, several people sit or stand around a stone table. Both places offer cover, but the table and seats give people a reason to stay together."},
      {"heading": "Reading place names along the way", "text": "The village name runs across the arch, the market name faces shoppers on a blue sign, and the housing name runs vertically between windows on Choi Shek Lane. The three photographs preserve where to look as well as what to read: overhead, straight ahead, or across the road. Each inscription can help a later walker recognise the spot."},
      {"heading": "How the temple comes into view", "text": "Beside the Ping Shek Lane sign, railings, leaves and a corner of green roof are the first things visible. Closer in, the yellow flag carries a wish for favourable winds and timely rain. Finally, between red lanterns, the inscription names the Three Mountain Kings. The sequence records both whom the temple honours and how a pedestrian first encounters it from an ordinary street."},
    ],
  },
};
