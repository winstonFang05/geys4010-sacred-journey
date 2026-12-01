const districtGuide = 'https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Lau+Fau+Shan';
const heritageOffice = 'https://www.icho.hk/tc/web/icho/2025-fun-in-ich.html';
const areaPlan = 'https://www.tpb.gov.hk/uploads/page/meetings/RNTPC/A_YL-LFS_528/A_YL-LFS_528_Appendix.pdf#page=15';

const album = [
  ['deep-bay-waterfront', '流浮山海旁泊有小船，后海灣對岸可見深圳的樓群。', 'Small boats at the Lau Fau Shan waterfront, with Shenzhen across Deep Bay.'],
  ['sha-kiu-east-bay-sign', '村口路牌指向沙橋村東灣。', 'A village sign points towards Sha Kiu Tsuen East Bay.'],
  ['sha-kiu-village-houses', '從村路望見植被和低層村屋。', 'Low-rise village houses and vegetation seen from the village path.'],
  ['roadside-shrine', '村路旁的小型供奉空間。', 'A small place of worship beside a village path.'],
  ['wan-fau-road-sign', '深灣路一帶的雲浮仙觀指示牌。', 'A roadside sign for Wan Fau Sin Koon in the Deep Bay Road area.'],
  ['wan-fau-entrance', '沿路上行後所見的雲浮仙觀入口與台階。', 'The entrance and steps of Wan Fau Sin Koon at the end of the uphill approach.'],
  ['wan-fau-temple', '雲浮仙觀的殿宇入口與屋簷。', 'The entrance and tiled eaves of a hall at Wan Fau Sin Koon.'],
  ['lau-fau-shan-lane', '流浮山海旁一帶的街巷。', 'A lane near the Lau Fau Shan waterfront.'],
  ['waterfront-mudflat', '流浮山岸邊可見水道、泥灘和低層建築。', 'A channel, mudflats and low-rise buildings along the Lau Fau Shan shore.'],
].map(([file, zh, en]) => ({
  src: `lau-fau-shan-fieldwork/${file}.webp`,
  caption: { zh, en },
  alt: { zh, en },
  credit: '尋聖之旅 · Sacred Journey',
  license: '© GEYS4010 Group A09',
}));
album[0].previewSrc = 'lau-fau-shan-fieldwork/deep-bay-waterfront-720.webp';

export const lauFauShanFieldwork = {
  id: 'lau-fau-shan-fieldwork',
  number: '33',
  category: 'waterfront',
  activity: {
    date: '2026-11-29',
    shortTitle: { zh: '沙橋村與流浮山', en: 'Sha Kiu Tsuen & Lau Fau Shan' },
  },
  searchTerms: ['沙桥村', '云浮仙观', '流浮山', '蠔鄉', '蚝乡'],
  photo: album[0],
  album,
  location: {
    status: 'verified',
    publish: true,
    precision: 'area',
    lat: 22.468,
    lng: 113.983,
    verifiedAt: '2026-12-01',
    source: districtGuide,
    label: { zh: '圖釘標示流浮山海旁一帶。考察另及沙橋村和雲浮仙觀。', en: 'The pin marks the Lau Fau Shan waterfront area. The field visit also covered Sha Kiu Tsuen and Wan Fau Sin Koon.' },
  },
  source: districtGuide,
  reviewedAt: '2026-12-01',
  relatedSources: [
    { url: areaPlan, title: { zh: '城市規劃委員會 · 雲浮仙觀一帶位置圖', en: 'Town Planning Board · Location plan for the Wan Fau Sin Koon area' } },
    { url: heritageOffice, title: { zh: '非物質文化遺產辦事處 · 流浮山養蠔技藝', en: 'Intangible Cultural Heritage Office · Oyster farming in Lau Fau Shan' } },
  ],
  zh: {
    title: '沙橋村、流浮山與雲浮仙觀',
    area: '新界元朗 · 后海灣',
    summary: '我們沿村路、道觀和海旁考察，記錄村落的供奉空間、雲浮仙觀的上行路徑，以及流浮山靠海形成的生活景觀。',
    sourceLabel: '小組實地考察',
    citation: '民政事務總署 · 流浮山',
    body: '2026 年 11 月 29 日，尋聖之旅兩位組員到沙橋村、雲浮仙觀及流浮山海旁考察。我們拍下沿途的路牌、村屋、供奉空間、道觀建築與水邊景物，記錄步行時能看到的地方細節。',
    findings: [
      { heading: '村路也有信仰痕跡', text: '在沙橋村，我們拍到指向東灣的路牌、沿路的村屋，以及路旁一處小型供奉空間。這提醒我們，記錄鄉村信仰時，也要留意村民日常走過的地方。' },
      { heading: '雲浮仙觀從路口就開始可見', text: '我們先看到深灣路一帶的雲浮仙觀指示牌，沿路上行後看見入口、台階和殿宇。這段步行讓我們看清楚，道觀與附近村路和山坡的關係。' },
      { heading: '海旁把街市、船隻和泥灘連起來', text: '到流浮山海旁，我們看到岸邊街巷、泊船、泥灘與后海灣對岸的樓群。非遺辦記錄了流浮山沿岸泥灘的養蠔傳統。把現場所見與這段歷史放在一起，較容易理解海灣如何影響地方生計。' },
    ],
  },
  en: {
    title: 'Sha Kiu Tsuen, Lau Fau Shan and Wan Fau Sin Koon',
    area: 'New Territories · Yuen Long · Deep Bay',
    summary: 'We walked through village lanes, a Taoist temple and the waterfront to document local worship, the approach to Wan Fau Sin Koon, and life by Deep Bay.',
    sourceLabel: 'Team field visit',
    citation: 'Home Affairs Department · Lau Fau Shan',
    body: 'On 29 November 2026, two Sacred Journey team members visited Sha Kiu Tsuen, Wan Fau Sin Koon and the Lau Fau Shan waterfront. We photographed road signs, village houses, a roadside place of worship, temple buildings and features along the shore.',
    findings: [
      { heading: 'Signs of worship along the village paths', text: 'In Sha Kiu Tsuen, we photographed the sign for East Bay, houses along the path and a small roadside place of worship. Everyday routes can tell us something about village religious life.' },
      { heading: 'The approach to Wan Fau Sin Koon is part of the visit', text: 'We first noticed the sign near Deep Bay Road. Walking uphill revealed the entrance, steps and temple halls. Following the approach made it easier to see how the temple sits among the village roads and hills.' },
      { heading: 'The shoreline connects the market, boats and mudflats', text: 'At Lau Fau Shan, we saw lanes near the water, moored boats, mudflats and buildings across Deep Bay. The Intangible Cultural Heritage Office records the tradition of growing oysters on these coastal mudflats. That history helps explain how the bay has shaped local livelihoods.' },
    ],
  },
};
