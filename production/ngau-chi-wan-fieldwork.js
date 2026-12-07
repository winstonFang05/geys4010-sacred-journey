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
  activity: { date: '2026-12-07', shortTitle: { zh: '雨後牛池灣', en: 'Ngau Chi Wan after rain' } },
  searchTerms: ['牛池湾村','牛池湾街市','三山国王庙','彩石里','彩雲道','坪石里'],
  photo: album[0], album, source,
  location: {
    status: 'verified', publish: true, precision: 'area', lat: 22.33546, lng: 114.20815,
    source: 'https://mapcarta.com/N7428926979',
    label: { zh: '圖釘標示牛池灣村一帶。相冊另收錄周邊街市、住宅區及坪石里的廟宇。', en: 'The pin marks the village area. The album also covers the market, nearby housing and the temple by Ping Shek Lane.' },
  },
  relatedSources: [
    { url: 'https://thecollectivehk.com/告別牛池灣鄉/', title: {zh:'集誌社 · 告別牛池灣鄉（2026 年 11 月 28 日）',en:'The Collective · Farewell to Ngau Chi Wan Village (28 November 2026)'} },
    { url: 'https://hk.epochtimes.com/news/2026-11-27/32444242', title: {zh:'大紀元時報 · 牛池灣鄉鄉公所告別儀式（展品記錄）',en:'The Epoch Times · Village association farewell and exhibition objects'} },
    { url: 'https://www.tlb.gov.hk/eng/publications/transport/gazette/SGMTS-EK-T01.pdf#page=1', title: {zh:'運輸及物流局 · 彩虹站與牛池灣街市位置圖',en:'Transport and Logistics Bureau · Choi Hung Station and market location plan'} },
    { url: 'https://www.legco.gov.hk/yr2023/english/fc/pwsc/papers/p22-35e.pdf#page=20', title: {zh:'立法會工務文件 · 坪石里及彩雲道一帶位置圖',en:'Legislative Council · Location plan around Ping Shek Lane and Choi Wan Road'} },
    { url: 'https://www.news.gov.hk/chi/2026/03/20260302/20260302_173302_365.html', title: {zh:'香港政府新聞網 · 彩石里舊校舍改建',en:'Hong Kong Government News · School conversion on Choi Shek Lane'} },
    { url: 'https://www.aab.gov.hk/filemanager/aab/common/202meeting/HIA_Report_NCWV.pdf', title: {zh:'古物諮詢委員會 · 牛池灣村文物影響評估',en:'Antiquities Advisory Board · Ngau Chi Wan Village heritage impact assessment'} },
  ],
  zh: {
    title: '雨後牛池灣：從村口牌樓經三山國王廟到彩雲道', area: '九龍 · 牛池灣及坪石里',
    summary: "2026 年 12 月 7 日，雨後的街市還是熱鬧。我們從彩虹站走入牛池灣村，經坪石里的廟宇，再沿彩石里和有蓋行人通道，走到彩雲道的石桌旁。",
    body: "據《集誌社》報道，2026 年 11 月 22 日，牛池灣鄉公所舉行告別儀式，展出逾五十件鄉村文物，已遷出的鄉民也回來看展。舊物留下了從前的村事，我們也想趁村落面貌改變之際，記下今天穿過牌樓還能遇見的人和店。\n\n2026 年 12 月 7 日，我們按實地走拍路線卡從彩虹站 C1 出口出發，穿過「牛池灣鄉」牌樓。往村內走，肉檔的紅光映在濕地上。路線卡把龍池徑街口列為村內折返點；相冊這一段記下的是露天檔口和清水灣道 11 號牛池灣市政大廈的街市。從門外的報攤走到裏面的燒味櫃，鏡頭從整條街收進一張手寫價牌。（相片 1–10）\n\n從村口往坪石走，到「坪石里」路牌旁，先在欄杆和樹葉之間看見一角綠瓦。走近三山國王廟，黃旗上的「風調雨順」和門楣上的「三山國王」才逐一看清，廟前香爐旁還留着一片積水。（相片 11–13）\n\n我們把當天的路線再走長了一段。離開廟宇後，先到九龍灣彩石里的簡約公屋；這排白牆和窗戶屬於由前聖若瑟英文中學校舍改建的住宅。接着走進有蓋行人通道，沿途行人在淡綠色斜柱間迎面而過。最後到彩雲道 3 號的彩雲道休憩處，入口的方向牌指向屋邨和港鐵天橋。相冊以一張亭下圍桌的照片作結。（相片 14–17）",
    sourceLabel: '小組實地考察', citation: '民政事務總署 · 牛池灣三山國王廟',
    findings: [
      {"heading": "站在牌樓兩邊看牛池灣", "text": "站在石階下，牌樓框住的是低矮店篷和提着餸袋的人。穿過去回頭望，同一個門洞裏出現了高架路上的車，再往上是密密的住宅窗戶。只移動幾步，便能讀出村口的兩種尺度：腳下是可以慢慢行、逐檔看的街巷，頭頂是讓車輛快速通過的道路。"},
      {"heading": "從買餸到買鞋，一路有甚麼可買？", "text": "從露天肉檔行到街市門口，先遇到把刊物排到柱邊的成安報社，再見到一排掛起的衣服。走入較窄的通道，頭頂又換成玉器和鞋店的招牌。平面圖上「街市」只佔一格，實際走一遍，才看得見食物、衣物和讀物怎樣在同一段路上相鄰。"},
      {"heading": "一張手寫價牌留下甚麼？", "text": "相片 10 裏，燒味櫃前的小牌寫着「雞翼 $18 3隻」。三隻是一份，十八元是這一檔當天開的價。據《大紀元時報》的展覽報道，鄉公所告別日也展出了一張百年前的地租收據。收據記下一筆已繳的租，價牌記下一份等人來買的餸；兩張紙原本各有用處，今天卻讓人讀到兩個年代的牛池灣。"},
      {"heading": "雨後，哪裏方便走，哪裏容得下人停？", "text": "露天街口的燈光映在濕地上，有人拎着收起的傘，有人拉着買餸車從檔前經過。有蓋天橋讓兩股人流迎面通過，亭裏的一張石桌卻讓幾個人或坐或站，聚在同一處。比較這兩個有瓦遮頭的地方，才留意到一張桌、幾個座位，已能改變人們使用空間的方式。"},
      {"heading": "沿路讀到的地方名字", "text": "牌樓橫匾寫「牛池灣鄉」，街市入口的藍牌寫「牛池灣街市」，彩石里簡約公屋則把名字直排在窗戶之間。把三張照片放在一起，地方名字有了具體的位置和讀法：入村時抬頭、買餸時迎面看、過馬路時隔街望。這些字也能幫後來重走路線的人認出自己走到了哪裏。"},
      {"heading": "從路牌走近三山國王廟", "text": "在坪石里路牌旁，先映入眼簾的是欄杆、樹葉和一角綠瓦。走近才讀到黃旗上的「風調雨順」，最後在兩盞紅燈籠之間認出「三山國王」的廟額。把遠景和近景一同留下，既記下這座廟供奉誰，也保留行人在尋常街道上如何一步步發現它的經過。"},
    ],
  },
  en: {
    title: 'Ngau Chi Wan after rain: from the village arch to Choi Wan Road via the temple', area: 'Kowloon · Ngau Chi Wan and Ping Shek Lane',
    summary: "On 7 December 2026, the market was still busy after the rain. We walked from Choi Hung Station through Ngau Chi Wan Village to the temple by Ping Shek Lane, then continued past Choi Shek Lane and along a covered walkway to Choi Wan Road.",
    body: "The Collective reported that on 22 November 2026, the Ngau Chi Wan village association held a farewell gathering and displayed more than fifty objects from village life. Former residents returned to see the exhibition. As the village changes, we wanted to record the people and shops a walker could still encounter beyond the arch.\n\nOn 7 December 2026 we followed our fieldwork route card from Exit C1 of Choi Hung Station through the Ngau Chi Wan village arch. Red stall lights reflected on the wet ground. The card marked the Lung Chi Path junction as the village turnaround. Our photographs of this stretch follow the outdoor stalls and the market in the Ngau Chi Wan Municipal Services Building at 11 Clear Water Bay Road, from the newsstand outside to a handwritten price card at the roast-meat counter. (Photos 1–10)\n\nFrom the village entrance we headed towards Ping Shek. Beside the Ping Shek Lane sign, a strip of green roof appeared between railings and leaves. Closer to Sam Shan Kwok Wong Temple we could read the wish for favourable winds and timely rain on a flag, then the temple name above the door. Water still lay beside the incense burner. (Photos 11–13)\n\nWe extended the walk beyond the temple to the light public housing on Choi Shek Lane in Kowloon Bay, converted from the former St Joseph’s Anglo-Chinese School. We then followed a covered pedestrian walkway, passing people between its pale green braces. Our last stop was Choi Wan Road Sitting-out Area at 3 Choi Wan Road. The signs point towards the estate and the MTR footbridge. The album closes with people gathered around a table under shelter. (Photos 14–17)",
    sourceLabel: 'Team field visit', citation: 'Home Affairs Department · Sam Shan Kwok Wong Temple, Ngau Chi Wan',
    findings: [
      {"heading": "Two views through the village arch", "text": "From the foot of the steps, the arch frames low awnings and people carrying groceries. A few steps through it, the same opening frames a vehicle on the elevated road, with rows of apartment windows above. The two views put the scale of the village lane, where a shopper can stop at each stall, alongside the scale of the road overhead."},
      {"heading": "What can you buy on a market walk?", "text": "Between the outdoor butchers and the market entrance, the newsstand spreads its publications as far as a pillar. Clothes hang beside it, and signs for jade and shoes appear further down a narrow aisle. A map gives the market a single label. Walking through it reveals how closely food, clothing and reading material sit together."},
      {"heading": "What a handwritten price card preserves", "text": "In photo 10, a handwritten card at the roast-meat counter offers three chicken wings for HK$18. It tells us both the portion and the asking price at this stall on the day we visited. The Epoch Times reported that the farewell exhibition included a century-old land-rent receipt. One slip recorded rent already paid. The other offered food for sale. Read together, they preserve details of everyday exchange a century apart, right down to what each piece of paper was for."},
      {"heading": "Where does shelter invite a pause?", "text": "Stall lights reflect on wet paving as people pass with folded umbrellas and shopping trolleys. On the covered bridge, walkers move in opposite directions. Under the pavilion, several people sit or stand around a stone table. Both places offer cover, but the table and seats give people a reason to stay together."},
      {"heading": "Reading place names along the way", "text": "The village name runs across the arch, the market name faces shoppers on a blue sign, and the housing name runs vertically between windows on Choi Shek Lane. The three photographs preserve where to look as well as what to read: overhead, straight ahead, or across the road. Each inscription can help a later walker recognise the spot."},
      {"heading": "How the temple comes into view", "text": "Beside the Ping Shek Lane sign, railings, leaves and a corner of green roof are the first things visible. Closer in, the yellow flag carries a wish for favourable winds and timely rain. Finally, between red lanterns, the inscription names the Three Mountain Kings. The sequence records both whom the temple honours and how a pedestrian first encounters it from an ordinary street."},
    ],
  },
};
