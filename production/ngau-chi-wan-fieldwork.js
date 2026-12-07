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
