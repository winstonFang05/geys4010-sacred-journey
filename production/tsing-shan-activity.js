const meetup = 'https://www.meetup.com/hong-kong-sacred-spaces/events/316957990/';
const heritage = 'https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Tsing+Shan+Monastery';

const album = [
  ['courtyard-conversations', '小組成員在禪院平台與參加者交流。', 'Team members talk with participants on the monastery terrace.'],
  ['one-to-one-conversation', '小組成員在禪院與參加者一對一交談。', 'A team member speaks one-to-one with a participant at the monastery.'],
  ['interview-by-the-railing', '小組成員在欄杆旁與參加者交談，記錄現場訪談。', 'A team member speaks with a participant by the railing during an on-site interview.'],
  ['group-exchange', '小組成員與參加者在平台圍聚交談。', 'Team members and participants gather in conversation on the terrace.'],
  ['light-rail-stop', '小組成員與參加者在青山村輕鐵站旁交流。', 'A team member talks with participants by the Tsing Shan Tsuen Light Rail stop.'],
  ['meeting-at-siu-hong', '小組成員與參加者在兆康站集合。', 'Team members and participants meet at Siu Hong Station.'],
  ['walking-to-the-monastery', '小組成員與參加者沿山路步行前往禪院。', 'A team member and other participants walk up to the monastery.'],
  ['team-members-at-the-courtyard', '小組成員在禪院平台互相交流。', 'Team members talk together on the monastery terrace.'],
  ['main-hall', '青山禪院大雄寶殿，攝於活動當日。', 'The Main Hall of Tsing Shan Monastery, photographed on the day of the visit.'],
].map(([file, zh, en]) => ({
  src: `tsing-shan-activity/${file}.webp`,
  caption: { zh, en },
  alt: { zh, en },
  credit: '尋聖之旅 · Sacred Journey',
  license: '© GEYS4010 Group A09',
}));
album[0].previewSrc = 'tsing-shan-activity/courtyard-conversations-720.webp';

export const tsingShanActivity = {
  id: 'tsing-shan-monastery',
  number: '32',
  category: 'faith',
  activity: { date: '2026-11-22' },
  photo: album[0],
  album,
  location: {
    status: 'verified',
    publish: true,
    precision: 'area',
    lat: 22.391956,
    lng: 113.959470,
    verifiedAt: '2026-11-29',
    source: meetup,
    label: { zh: '屯門青山禪院建築群', en: 'Tsing Shan Monastery complex, Tuen Mun' },
  },
  source: meetup,
  reviewedAt: '2026-11-29',
  relatedSources: [
    { url: heritage, title: { zh: '民政事務總署 · 青山禪院', en: 'Home Affairs Department · Tsing Shan Monastery' } },
  ],
  zh: {
    title: '青山禪院',
    area: '新界屯門 · 青山',
    summary: '在青山禪院，我們向來自不同地方的參加者介紹香港歷史，也透過現場訪談和交流，記錄大家怎樣認識這座古剎。',
    sourceLabel: '小組活動紀錄',
    citation: 'Justin · Meetup 活動簡介及行程',
    body: [
      '2026 年 11 月 22 日，尋聖之旅小組參與了 Justin 在 Meetup 發布的青山禪院導賞。按活動安排，參加者由兆康站集合，乘 610 號輕鐵到青山村站，再沿山路走到禪院。',
      '我們向國際參加者介紹香港的地方歷史與宗教文化，也在途中及禪院與參加者訪談、交流。杯渡禪師的傳說、佛寺與道教青雲觀並存的格局，以及廟宇的石灣陶飾，讓大家可以從眼前的建築談起，認識屯門的歷史。',
      '這次活動讓小組有機會在古蹟現場，向不同文化背景的人直接分享香港歷史。相冊保留了小組成員沿途參與及與參加者交談的片段。',
    ].join('\n\n'),
  },
  en: {
    title: 'Tsing Shan Monastery',
    area: 'New Territories · Tuen Mun',
    summary: 'At Tsing Shan Monastery, we introduced Hong Kong history to international participants and interviewed and spoke with people during the visit.',
    sourceLabel: 'Project activity record',
    citation: 'Justin · Meetup event description and itinerary',
    body: [
      'On 22 November 2026, the Sacred Journey team joined the visit to Tsing Shan Monastery that Justin announced on Meetup. The published itinerary began at Siu Hong Station, followed by a ride on Light Rail route 610 to Tsing Shan Tsuen and a walk up to the monastery.',
      'We introduced international participants to Hong Kong’s local history and religious heritage and spoke with and interviewed participants during the visit. The legend of the monk Pui To, the Buddhist temple alongside the Taoist Tsing Wan Koon, and the temple’s Shiwan ceramic decoration gave us tangible ways to discuss the history of Tuen Mun.',
      'The visit gave us a chance to share Hong Kong history on site with people from different cultural backgrounds. The album records team members taking part along the route and in conversations at the monastery.',
    ].join('\n\n'),
  },
};
