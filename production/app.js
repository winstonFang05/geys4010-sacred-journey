import {renderStoryAlbum, bindStoryAlbum} from '../story-album.js?v=20261129-activity';
import {albumPhotos} from '../story-album-photos.js?v=20261119-album';
import {stories as sampleStories, copy} from './data.js?v=20261201-warm';
import {fieldStories} from '../new-territories-stories.js?v=20261201-warm';
import {config} from './config.js?v=20261201-traffic';
import {urbanStories} from './urban-stories.js?v=20261201-warm';
import {tsingShanActivity} from './tsing-shan-activity.js?v=20261129-activity';
import {lauFauShanFieldwork} from './lau-fau-shan-fieldwork.js?v=20261201';

const app = document.getElementById('app');
const theme = 'trevonelle';
const traffic = createTrafficTracker(config.trafficEndpoint);
const sitePath = new URL('../', import.meta.url).pathname;
const assetPath = new URL('./assets/', import.meta.url).pathname;
const ourActivities = [tsingShanActivity, lauFauShanFieldwork];
const stories = [...ourActivities, ...sampleStories, ...fieldStories, ...urbanStories];
const categories = ['all','school','village','waterfront','faith','craft','infrastructure'];
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
let search = '', category = 'all', previousRoute = '', savedScroll = 0, map;
let atlasLoader;
let mapView = 'map';
let archiveExpanded = false;
const seenViews = new Set();
const key = 'sacred-journey-production-v1';
const persisted = (()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}})();
persisted.ratings ||= {}; persisted.events ||= [];
const save = ()=>{try{localStorage.setItem(key,JSON.stringify(persisted))}catch{}};
const t = (zh,en)=>lang === 'zh' ? zh : en;
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = '<span aria-hidden="true">↗</span>';
const link = (hash='') => `${sitePath}${lang==='en'?'?lang=en':''}${hash}`;
const fmt = s=>s[lang];
const activityDate = date=>new Intl.DateTimeFormat(t('zh-HK','en-GB'), {
 dateStyle: 'long', timeZone: 'UTC',
}).format(new Date(date));
function activityMapLinks() {
 return `<div class="map-activity-links">${ourActivities.map(s=>`<a class="map-activity-link" href="${link('#explore/'+s.id)}"><span aria-hidden="true">★</span> ${t('我們的活動','Our activity')} · ${esc(s.activity.shortTitle?.[lang] ?? fmt(s).title)}</a>`).join('')}</div>`;
}
function fieldFindings(entries) {
 if (!entries) return '';
 return `<section id="findings"><h2>${t('我們的發現','What we found')}</h2>${entries.map(({heading,text})=>`<h3>${esc(heading)}</h3><p class="body-text">${esc(text)}</p>`).join('')}</section>`;
}
const heritageImages = {
 'tin-chun': 'tang-chung-ling.jpg',
 'ngau-chi-wan': 'wah-chi-path.jpg',
 'ap-lei-chau': 'hung-shing-temple.jpg',
};
const img = (s, thumbnail=false) => s.photo
  ? new URL('../assets/' + (((thumbnail ? s.photo.thumbnailSrc : undefined) ?? s.photo.previewSrc ?? s.photo.src)), import.meta.url).href
  : assetPath + 'heritage/' + heritageImages[s.id];
const heritageNote=(s, withContext=true)=>s?.id==='ngau-chi-wan'?t('牛池灣村 · 華地徑，2026 · AromaticWaffle / CC BY 4.0','Wah Chi Path, Ngau Chi Wan Village, 2026 · AromaticWaffle / CC BY 4.0'):s?.id==='ap-lei-chau'?t('鴨脷洲洪聖古廟，2010 · Keka410 / CC BY-SA 3.0'+(withContext?' · 地區配圖，非舊碼頭':''),'Hung Shing Temple, Ap Lei Chau, 2010 · Keka410 / CC BY-SA 3.0'+(withContext?' · Area context, not the old pier':'')):t('龍躍頭松嶺鄧公祠，2017 · ystsoi / CC BY 2.0'+(s?' · 文物主題配圖，非天真幼稚園舊址':''),'Tang Chung Ling Ancestral Hall, Lung Yeuk Tau, 2017 · ystsoi / CC BY 2.0'+(s?' · Heritage context, not Tin Chun Kindergarten':''));
const figureNote = s => heritageNote(s);
const imageAlt = s => s.photo ? s.photo.alt[lang] : figureNote(s);
function urbanCover(s) {
  return `<div class="urban-record-cover" aria-hidden="true"><svg viewBox="0 0 120 80" fill="none"><path d="M6 59C26 59 35 37 55 37s29 22 49 22M6 49c20 0 29-22 49-22s29 22 49 22M6 69c20 0 29-22 49-22s29 22 49 22" stroke="currentColor" opacity=".46"/><path d="M62 21a10 10 0 0 0-20 0c0 10 10 20 10 20s10-10 10-20Z" stroke="currentColor"/><circle cx="52" cy="21" r="3" stroke="currentColor"/></svg><span>${esc(fmt(s).area)}</span></div>`;
}
function note(s) {
  const photo = theme==='trevonelle' ? s?.photo : null;
  if (!photo) return `<p class="image-note">${figureNote(s)}</p>`;
  return `<p class="image-note story-photo-credit">${esc(photo.caption[lang])} ·
    <a href="${esc(photo.source)}" target="_blank" rel="noopener">${t('圖片','Photo')}: ${esc(photo.credit)}</a> ·
    <a href="${esc(photo.licenseUrl)}" target="_blank" rel="noopener">${esc(photo.license)}</a>${photo.adapted ? ' · '+t('網頁縮圖','Web resize') : ''}</p>`;
}
function locationRecord(s) {
  const p = s.location;
  const notice = s.visitNotice?.[lang];
  return `<p>${esc(p.label[lang])}</p>${notice ? `<p class="small-note">${esc(notice)}</p>` : ''}`;
}
function supplementarySources(s) {
  const sources = s.relatedSources || [];
  return sources.length ? `<ul class="story-reference-list">${sources.map(ref =>
    `<li><a href="${esc(ref.url)}" target="_blank" rel="noopener">${esc(ref.title[lang])} ↗</a></li>`).join('')}</ul>` : '';
}
const button = (href,text,cls='primary')=>`<a class="btn ${cls}" href="${href}">${text}${arrow}</a>`;
function event(name,id=''){persisted.events.push({event:name,id,theme,at:new Date().toISOString()});persisted.events=persisted.events.slice(-400);save();}
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3500);}
function sampleLabel(){return `<span class="sample">${t('地方故事','Place story')}</span>`;}
function header(){return `<div class="announcement">${t('沿着地方，讀懂香港。','A closer look at the places we call home.')} <a href="${link('#about')}">${t('認識尋聖之旅','Meet Sacred Journey')} ↗</a></div>
 <header class="site-header"><a class="brand" href="${link()}"><span class="brand-symbol" aria-hidden="true">${theme==='trevonelle'?'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m3 18 5-8 4 6 3-4 6 6H3Z"/><circle cx="16" cy="6" r="2"/></svg>':'✳'}</span><span>${t('尋聖之旅','Sacred Journey')}<small>${theme==='accession'?'A COMMUNITY ARCHIVE':'SACRED JOURNEY · HONG KONG'}</small></span></a><nav aria-label="${t('主要導覽','Main navigation')}"><a href="${link('#explore')}">${t('故事地圖','Story map')}</a><a href="${link('#stories')}">${t('故事檔案','Stories')}</a><a href="${link('#about')}">${t('關於計劃','About')}</a><a class="nav-cta" href="${link('#submit')}">${t('分享線索','Share a lead')} ${arrow}</a></nav><div class="header-actions"><button class="language" aria-label="${t('Read in English','閱讀繁體中文')}">${t('EN','繁中')}</button><button class="menu-toggle" aria-expanded="false" aria-label="${t('開啟選單','Open menu')}"><span></span><span></span></button></div></header>`;}
function instagramBlock(){const account='https://www.instagram.com/sacredjourney_wys.fyp/';return `<section class="footer-instagram" aria-labelledby="footer-instagram-title"><div class="ig-copy"><p class="eyebrow">THE JOURNEY CONTINUES / INSTAGRAM</p><h2 id="footer-instagram-title">${t('在 Instagram 繼續尋聖','The journey continues on Instagram.')}</h2><p>${t('把地方故事帶進日常。掃碼或點擊，與我們一起留下香港的社區記憶。','Bring local stories into everyday life. Scan or tap to keep exploring Hong Kong’s community memories with us.')}</p><a class="ig-account" href="${account}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/></svg><span>@sacredjourney_wys.fyp</span><span aria-hidden="true">↗</span></a></div><a class="ig-qr-card" href="${account}" target="_blank" rel="noopener noreferrer" aria-label="${t('開啟尋聖之旅 Instagram 帳號','Open Sacred Journey on Instagram')}"><span class="ig-qr-panel"><img src="${assetPath}instagram-qr.svg?v=original-color" width="180" height="180" loading="lazy" alt="${t('掃描以關注 Instagram：sacredjourney_wys.fyp','Scan to follow sacredjourney_wys.fyp on Instagram')}"><strong>@SACREDJOURNEY_WYS.FYP</strong></span><span>${t('掃碼關注我們','SCAN TO FOLLOW')}</span></a></section>`;}
function footer(){
 return `<footer class="site-footer">${instagramBlock()}<div class="footer-bottom">
  <div class="footer-project"><a href="${link()}">© 2026 ${t('尋聖之旅','Sacred Journey')}</a><span>GEYS4010 · CUHK · Group A09</span></div>
  <button class="text-button" data-action="credits">${t('圖片與資料來源','Image and source credits')}</button>
 </div></footer>`;
}
function sectionHead(eyebrow,title,body='',action=''){return `<div class="section-head"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div><div>${body?`<p>${body}</p>`:''}${action}</div></div>`;}
function rating(s){const r=persisted.ratings[s.id];return r?`<span class="rating">★ ${r.stars.toFixed(1)} <small>${t('你的評分','Your rating')}</small></span>`:`<span class="rating unrated">☆ <small>${t('尚未評分','Not yet rated')}</small></span>`;}
function card(s,i,feature=false){const c=fmt(s);return `<article class="story-card ${feature?'featured':''}${s.activity?' activity-card':''}"><a class="card-photo" href="${link('#story/'+s.id)}" aria-label="${esc(c.title)}">${s.urbanRecord && !s.photo ? urbanCover(s) : `<img src="${img(s,true)}" alt="${esc(imageAlt(s))}" loading="lazy" fetchpriority="low" decoding="async">`}<span class="photo-number">${s.activity?'★':s.number}</span><span class="photo-arrow">↗</span></a><div class="card-body">${theme==='trevonelle'&&!s.photo&&!s.urbanRecord?note(s):''}<div class="card-meta"><span>${esc(copy[lang][s.category])}</span><span>${esc(c.area)}${theme==='trevonelle'&&s.photo&&s.photo.kind!=='site'?' · '+t('背景或歷史圖','Context or archive photo'):''}</span></div><h3><a href="${link('#story/'+s.id)}">${esc(c.title)}</a></h3><p>${esc(c.summary)}</p><div class="card-bottom">${rating(s)}<a href="${link('#story/'+s.id)}">${t('閱讀故事','Read story')} ↗</a></div></div></article>`;}
function filtered(){const q=search.normalize('NFKC').trim().toLowerCase();return stories.filter(s=>(category==='all'||s.category===category)&&(!q||[s.zh.title,s.en.title,s.zh.area,s.en.area,copy.zh[s.category],copy.en[s.category],s[lang].summary,...(s.searchTerms ?? [])].join(' ').normalize('NFKC').toLowerCase().includes(q))).sort((a,b)=>(persisted.ratings[b.id]?.stars||0)-(persisted.ratings[a.id]?.stars||0)||a.id.localeCompare(b.id));}
function archive(){return `<section class="archive section" id="stories">${sectionHead('THE LOCAL RECORD / 01',t('沿着地方讀故事','Stories rooted in place.'),t('從一份檔案、一段街坊回憶開始，重新看見日常的地方。','Begin with a record, a recollection, a different way of seeing.'),`<a class="under-link" href="${link('#explore')}">${t('在地圖找故事','Find stories on the map')} ↗</a>`)}<div class="archive-tools"><div class="filter-chips" role="group" aria-label="${t('故事分類','Story categories')}">${categories.map(c=>`<button class="chip ${category===c?'active':''}" data-category="${c}" aria-pressed="${category===c}">${copy[lang][c]}</button>`).join('')}</div><label class="search"><span aria-hidden="true">⌕</span><span class="sr-only">${copy[lang].search}</span><input id="search" type="search" placeholder="${copy[lang].placeholder}" value="${esc(search)}"></label></div><div class="result-line"><span id="results-count" aria-live="polite"></span></div><div id="story-grid" class="story-grid"></div>${theme==='trevonelle'?'<button id="archive-expand" class="btn outline archive-expand" data-action="expand-archive" aria-controls="story-grid" aria-expanded="false" hidden></button>':`<p class="image-note">${figureNote()}</p>`}</section>`;}
function updateCards() {
 const matches = filtered();
 const grid = document.getElementById('story-grid');
 if (!grid) return;
 const visible = archiveExpanded ? matches : matches.slice(0, theme === 'trevonelle' ? 6 : 3);
 grid.innerHTML = visible.length ? visible.map((story,index)=>card(story,index)).join('') : `<div class="empty"><span>⌕</span><h3>${t('暫時找不到這段故事','No stories found')}</h3><p>${t('試試另一個地名，或選擇「全部故事」。','Try another place name or choose All stories.')}</p><button class="btn outline" data-action="reset-search">${t('查看全部故事','Show all stories')}</button></div>`;
 document.getElementById('results-count').textContent = t(`共 ${matches.length} 處符合，顯示 ${visible.length} 處`,`Showing ${visible.length} of ${matches.length} matching places`);
 const more = document.getElementById('archive-expand');
 if (more) {
  more.hidden = matches.length <= 6;
  more.setAttribute('aria-expanded', String(archiveExpanded));
  more.textContent = archiveExpanded ? t('收起故事','Show fewer stories') : t(`顯示全部 ${matches.length} 則故事`, `Show all ${matches.length} stories`);
 }
 setupTrevMotion();
}
function about(){return `<section class="about-section section" id="about"><p class="eyebrow">PLACES. PEOPLE. MEMORY.</p><div class="about-grid"><h2>${t('地方因記憶而留下','Places live on because people remember.')}</h2><div><p class="lead">${t('一條小巷、一座村校、一段往返海岸的日常，都藏着一座城市的故事。','A lane, a village school, an everyday crossing. Each holds a piece of the city.')}</p><p>${copy[lang].aboutBody}</p><a href="${link('#submit')}" class="under-link">${t('一起留下地方記憶','Help preserve a local memory')} ↗</a></div></div></section>`;}

function coverPhoto(file, photo, names=photo.caption){
 const title = ()=>t(names.zh,names.en);
 return {...photo, file, title, creditLine:()=>`${title()} · ${photo.credit} / ${photo.license}`};
}

function coverFromStory(id, zh, en){
 return coverPhoto(id, fieldStories.find(story=>story.id===id).photo, {zh,en});
}

const trevHeroAlbumPhotos = Object.values(albumPhotos).flat();
const trevHeroPhotos = [
 {file:'tang-chung-ling', creditLine:()=>heritageNote()},
 coverFromStory('tse-hall','西貢市鎮及沿岸航拍','Sai Kung town and coastline from the air'),
 {file:'wah-chi-path', creditLine:()=>heritageNote({id:'ngau-chi-wan'})},
 coverFromStory('dragon-boat','城門河龍舟競賽，2017','Dragon boat races on the Shing Mun River, 2017'),
 coverFromStory('cham-shan','清水灣湛山寺','Cham Shan Monastery, Clear Water Bay'),
 coverFromStory('sing-hing','坪洲永東街','Wing Tung Street, Peng Chau'),
 coverFromStory('yi-o','二澳平原農地','Farmland on the Yi O plain'),
 {file:'hung-shing-temple', creditLine:()=>heritageNote({id:'ap-lei-chau'}, false)},
 coverFromStory('sin-hing','大埔泰亨善慶書室','Sin Hing Study Hall, Tai Hang, Tai Po'),
 coverFromStory('seven-sisters','坪洲仙姊廟','Seven Sisters Temple, Peng Chau'),
 ...[
  'ap-lei-chau-03', 'tin-chun-02', 'yi-o-04',
  'yuen-yuen-04', 'shrimp-sauce-01', 'shrimp-sauce-04',
  'kwok-kam-kee-05', 'sing-hing-01', 'sam-shing-04',
  'lau-hall-02',
 ].map(file=>coverPhoto(file, trevHeroAlbumPhotos.find(photo=>photo.src===`story-albums/${file}.webp`))),
];
const trevHeroAsset = assetPath + 'heritage/';
const trevHeroStorageKey = 'sacred-journey-production-last-cover';
let stopTrevHero = () => {};
let trevHeroPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let trevHeroIndex;
let trevHeroQueue = [];

function shuffleTrevHero(lastFile){
 trevHeroQueue = trevHeroPhotos.map((_,index)=>index);
 for(let i=trevHeroQueue.length-1; i>0; i--){
  const j = Math.floor(Math.random()*(i+1));
  [trevHeroQueue[i],trevHeroQueue[j]] = [trevHeroQueue[j],trevHeroQueue[i]];
 }
 // Avoid repeating the last photo when starting a fresh sequence.
 if(trevHeroPhotos[trevHeroQueue[0]].file===lastFile) trevHeroQueue.push(trevHeroQueue.shift());
}

function rememberTrevHero(index){
 trevHeroIndex = index;
 try{localStorage.setItem(trevHeroStorageKey,trevHeroPhotos[index].file);}catch{}
}

function trevHeroImages(){
 if(trevHeroIndex===undefined){
  let lastFile;
  try{lastFile = localStorage.getItem(trevHeroStorageKey);}catch{}
  const firstFile = document.documentElement.dataset.firstCover;
  const firstIndex = trevHeroPhotos.findIndex(photo=>photo.file===firstFile);
  shuffleTrevHero(lastFile);
  if(firstIndex<0) rememberTrevHero(trevHeroQueue.shift());
  else {
   trevHeroQueue = trevHeroQueue.filter(index=>index!==firstIndex);
   rememberTrevHero(firstIndex);
  }
 }
 return trevHeroPhotos.map(({file, creditLine}, i)=>{
  const active = i===trevHeroIndex;
  return `<picture>
   <source media="(max-width: 760px)" ${active?'srcset':'data-srcset'}="${trevHeroAsset}${file}-cover-mobile.webp">
   <img class="hero-image${active?' is-current':''}" data-photo="${file}"
    ${active?'src':'data-src'}="${trevHeroAsset}${file}-cover.webp"
    alt="${esc(creditLine())}" decoding="async" fetchpriority="${active?'high':'low'}"${active?'':' aria-hidden="true"'}>
  </picture>`;
 }).join('');
}

function setupTrevHero(){
 stopTrevHero();
 const toggle = app.querySelector('.hero-rotation-toggle');
 if(!toggle) return;
 const photos = [...app.querySelectorAll('.trev-hero .hero-image')];
 const credit = app.querySelector('.hero-photo-credit');
 const controller = new AbortController();
 const {signal} = controller;
 let current = photos[trevHeroIndex];
 let timer, cycle = 0, warmupStarted = false, resumeIfReady = () => {};
 stopTrevHero = () => {
  clearTimeout(timer);
  controller.abort();
 };

 function preparePhoto(photo){
  if(!photo.hasAttribute('src')){
   const source = photo.previousElementSibling;
   source.srcset = source.dataset.srcset;
   photo.src = photo.dataset.src;
  }
  return photo.decode().then(()=>true,()=>false);
 }

 function canWarmHomepage(){
  const connection = navigator.connection;
  return !signal.aborted && !document.hidden && !connection?.saveData
   && !['slow-2g','2g'].includes(connection?.effectiveType);
 }

 async function warmHomepage(){
  if(warmupStarted || !canWarmHomepage()) return;
  warmupStarted = true;
  await current.decode().catch(()=>{});
  if(!canWarmHomepage()){
   warmupStarted = false;
   return;
  }

  // Warm the site's map assets without creating a tile layer.
  void loadAtlas().catch(()=>{});
  const limited = navigator.connection?.effectiveType === '3g';
  const upcoming = trevHeroQueue.slice(0, limited ? 2 : 4);
  for(const index of upcoming){
   if(trevHeroPaused || !canWarmHomepage()) break;
   await preparePhoto(photos[index]);
  }
  const thumbnails = [...app.querySelectorAll('#story-grid .card-photo img')].slice(0, limited ? 1 : 3);
  for(const image of thumbnails){
   if(!canWarmHomepage() || !image.isConnected) break;
   image.loading = 'eager';
   await image.decode().catch(()=>{});
  }
  if(!document.hidden || signal.aborted) return;
  warmupStarted = false;
 }

 async function prepareNext(){
  clearTimeout(timer);
  const round = ++cycle;
  if(trevHeroPaused) return;

  // Keep the first request independent of every later slide.
  await current.decode().catch(()=>{});
  const isCurrentCycle = ()=>round===cycle && !signal.aborted;
  if(!isCurrentCycle()) return;

  if(!trevHeroQueue.length) shuffleTrevHero(current.dataset.photo);
  const nextIndex = trevHeroQueue[0];
  const next = photos[nextIndex];

  let due = false, ready;
  function advanceIfReady(){
   if(!isCurrentCycle() || !due || ready===undefined || document.hidden) return;
   trevHeroQueue.shift();
   if(ready){
    current.classList.remove('is-current');
    current.setAttribute('aria-hidden','true');
    next.classList.add('is-current');
    next.removeAttribute('aria-hidden');
    next.dataset.visibleSince = performance.now();
    credit.textContent = next.alt;
    current = next;
    rememberTrevHero(nextIndex);
   } else {
    current.dataset.visibleSince = performance.now();
   }
   void prepareNext();
  }

  const shownFor = current.dataset.visibleSince ? performance.now()-Number(current.dataset.visibleSince) : 0;
  timer = setTimeout(()=>{
   due = true;
   advanceIfReady();
  }, Math.max(0, 10000-shownFor));
  resumeIfReady = advanceIfReady;
  ready = await preparePhoto(next);
  advanceIfReady();
 }

 function updateRotation(){
  toggle.textContent = trevHeroPaused ? t('播放輪播','Play slideshow') : t('暫停輪播','Pause slideshow');
  void prepareNext();
 }

 toggle.hidden = false;
 document.addEventListener('visibilitychange',()=>{
  resumeIfReady();
  void warmHomepage();
 },{signal});
 toggle.addEventListener('click',()=>{
  trevHeroPaused = !trevHeroPaused;
  current.dataset.visibleSince = performance.now();
  updateRotation();
 },{signal});
 updateRotation();
 void warmHomepage();
}

function createTrafficTracker(endpoint) {
  if (!endpoint) return null;

  let counts;
  let unavailable = false;
  let onMap = false;
  let started = false;
  let earlyMapOpens = 0;
  let queue = Promise.resolve();
  let language = 'zh';

  function display() {
    const panel = document.querySelector('[data-traffic]');
    if (!panel) return;

    const formatter = new Intl.NumberFormat(language === 'zh' ? 'zh-HK' : 'en');
    for (const node of panel.querySelectorAll('[data-count]')) {
      const count = counts?.[node.dataset.count];
      node.textContent = Number.isSafeInteger(count) ? formatter.format(count) : '—';
    }
    panel.querySelector('[data-traffic-unavailable]').hidden = !unavailable;
  }

  function send(event) {
    queue = queue.then(async () => {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: event,
          credentials: 'omit',
          keepalive: true,
          signal: AbortSignal.timeout(4000),
        });
        if (!response.ok) throw Error('Traffic request failed');
        counts = await response.json();
        unavailable = false;
      } catch {
        unavailable = true;
      }
      display();
    });
  }

  function start() {
    started = true;
    send(earlyMapOpens ? 'view-map' : 'view');
    for (let i = 1; i < earlyMapOpens; i++) send('map');
  }

  function schedule() {
    if ('requestIdleCallback' in window) requestIdleCallback(start, {timeout: 1200});
    else setTimeout(start, 0);
  }

  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, {once: true});

  return {
    route(isMap, lang) {
      language = lang;
      if (isMap && !onMap) {
        if (started) send('map');
        else earlyMapOpens++;
      }
      onMap = isMap;
      display();
    },
  };
}

function trafficPanel(){
 if(!traffic)return '';
 return `<section class="site-traffic section" data-traffic aria-labelledby="traffic-title">
  <div>
   <h2 id="traffic-title">${t('網站瀏覽紀錄','Website activity')}</h2>
   <p>${t('每次開啟或重新載入網站計一次；開啟地圖另計。','Opening or reloading the site counts as one view. Map opens are counted separately.')}</p>
   <p data-traffic-unavailable hidden>${t('暫未能讀取最新數據。','Current counts are unavailable.')}</p>
  </div>
  <dl class="traffic-counts" aria-live="polite">
   <div><dt>${t('累計瀏覽次數','Total views')}</dt><dd data-count="views">—</dd></div>
   <div><dt>${t('地圖開啟次數','Map opens')}</dt><dd data-count="map_opens">—</dd></div>
  </dl>
 </section>`;
}

function trevonelleHome(){return `<section class="trev-hero">${trevHeroImages()}<div class="hero-shade"></div><div class="trev-hero-copy"><p class="eyebrow glass-label">HONG KONG · STORIES WORTH FINDING</p><h1>${t('尋一段故事<br>走近一座城','GO BEYOND<br>THE FAMILIAR.')}</h1><p>${t('慢下來，看見街角的信仰、村落的記憶，<br class="desktop">以及讓地方成為地方的人。','Local stories, everyday places, and the people who give a city its character.')}</p><div class="hero-buttons">${button(link('#explore'),t('探索故事地圖','Explore the map'))}${button(link('#stories'),t('沿着地方讀故事','Read the stories'),'light')}</div></div></section><div class="hero-caption"><p class="hero-photo-credit">${trevHeroPhotos[trevHeroIndex].creditLine()}</p><button class="hero-rotation-toggle" type="button" hidden></button></div>${archive()}${about()}${trafficPanel()}`;}

function mapPage(){return `<main id="main" class="explore-page"><section class="explore-heading"><div><p class="eyebrow">THE COMMUNITY ATLAS</p><h1>${t('沿着地圖尋故事','Find a story on the map.')}</h1></div>${activityMapLinks()}</section><div class="mobile-map-toggle" role="group" aria-label="${t('探索方式','Explore view')}"><button data-mapview="map" aria-pressed="${mapView==='map'}">${t('地圖','Map')}</button><button data-mapview="list" aria-pressed="${mapView==='list'}">${t('列表','List')}</button></div><div class="explore-layout ${mapView==='list'?'list-view':''}"><aside class="map-sidebar"><div class="sidebar-top"><p>${t('故事檔案','Story archive')} <span>${String(stories.length).padStart(2,'0')}</span></p></div><div class="map-story-list" role="region" aria-label="${t('地點列表','List of places')}" tabindex="0">${stories.map(s=>`<a class="map-list-item" href="${link('#story/'+s.id)}"><span class="map-list-no${s.activity?' map-list-star':''}"${s.activity?` aria-label="${t('我們的活動','Our activity')}"`:''}>${s.activity?'★':s.number}</span><div><small>${fmt(s).area}</small><h3>${fmt(s).title}</h3><p>${copy[lang][s.category]}</p></div><span>↗</span></a>`).join('')}</div></aside><div class="map-stage"><div id="full-map" class="leaflet-canvas" aria-label="${t('香港互動故事地圖','Interactive Hong Kong story map')}"></div><div class="map-toolbar"><span>${t('香港 / 故事地圖','HONG KONG / STORY MAP')}</span><button data-action="fit-map" aria-label="${t('顯示所有點位','Show all places')}">⌖ ${t('全部點位','All places')}</button></div><div class="map-legend"><span class="area-marker"></span>${t('大致區域','Approximate area')}<small>${t('點選標記閱讀故事','Select a marker to read')}</small></div></div></div><a class="back-link" href="${link('#stories')}">← ${t('返回故事檔案','Back to the archive')}</a></main>`;}
function loadAtlas(){
 if(atlasLoader) return atlasLoader;
 const sheet=document.createElement('link');
 sheet.rel='stylesheet';
 sheet.href=assetPath+'vendor/leaflet.css';
 const css=new Promise((resolve,reject)=>{
  sheet.onload=resolve;
  sheet.onerror=reject;
 });
 document.head.append(sheet);
 atlasLoader=Promise.all([import('./atlas.js?v=20261201-warm'),css])
  .then(([atlas])=>atlas.createAtlas)
  .catch(()=>{
   sheet.remove();
   atlasLoader=undefined;
   return import('./geographic-fallback.js?v=20261129-activity').then(atlas=>atlas.createAtlas);
  });
 return atlasLoader;
}

async function setupMap(host,focusId){
 host.innerHTML=`<div class="street-map-frame"><div class="street-map-loading" role="status">${t('正在載入故事地圖…','Loading the story map…')}</div></div>`;
 try {
  const createAtlas=await loadAtlas();
  if(!host.isConnected) return;
  const palette=getComputedStyle(document.body);
  map=createAtlas(host,stories,{lang,focusId,storyUrl:id=>link('#story/'+id),accent:palette.getPropertyValue('--accent').trim()||'#b85436',ink:palette.getPropertyValue('--ink').trim()||'#283d31'});
 } catch {
  if(host.isConnected) host.textContent=t('地圖暫未載入。可從故事列表閱讀。','The map could not load. Stories are still available in the list.');
 }
}

function storyCover(s){
 if(s.urbanRecord && !s.photo){
  return `<div class="story-cover urban-story-cover">${urbanCover(s)}<span class="cover-number">${s.number}</span></div>`;
 }
 if(theme==='trevonelle'){
  const album=renderStoryAlbum(s,lang,app.querySelector('[data-story-album]'));
  if(album) return album;
 }
 return `<div class="story-cover${s.urbanRecord?' urban-story-photo':''}"><img src="${img(s)}" alt="${esc(imageAlt(s))}" decoding="async"><span class="cover-number">${s.number}</span>${note(s)}</div>`;
}

function storyPage(id){const s=stories.find(x=>x.id===id);if(!s)return `<main class="not-found section" id="main"><p class="eyebrow">404 / STORY NOT FOUND</p><h1>${t('這段故事暫時未能翻開','This story is not available.')}</h1><p>${t('連結可能已變更，或內容正在整理。','The link may have changed, or the record is being reviewed.')}</p>${button(link('#stories'),t('返回故事檔案','Back to the archive'))}</main>`;const c=fmt(s);return `<main class="story-page" id="main"><div class="story-topline"><a href="${previousRoute.split('/')[0]==='#explore'?link(previousRoute):link('#stories')}" class="back-link">← ${previousRoute.split('/')[0]==='#explore'?t('返回地圖','Back to map'):t('返回故事檔案','Back to stories')}</a>${(s.urbanRecord || s.activity) ? '' : `<button class="text-button" data-action="share" data-id="${s.id}">↓ ${t('下載分享圖片','Download share image')}</button>`}</div><section class="story-intro">${storyCover(s)}<div class="story-intro-copy">${s.activity ? `<p class="activity-label"><span aria-hidden="true">★</span> ${t('我們的活動','Our activity')} · <time datetime="${s.activity.date}">${activityDate(s.activity.date)}</time></p>` : ''}<p class="eyebrow">${esc(c.area)} / ${copy[lang][s.category]}</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.summary)}</p><div class="record-fields"><div><small>${t('資料性質','RECORD TYPE')}</small><span>${esc(c.sourceLabel)}</span></div><div><small>${t('位置精度','LOCATION PRECISION')}</small><span>${s.location.publish?t('大致區域','Approximate area'):t('地區資料見下方','See area information below')}</span></div></div><a class="btn outline" href="${link('#explore/'+s.id)}">${t('在故事地圖查看','View on the story map')} ↗</a></div></section><div class="story-reading"><aside class="story-toc"><p class="eyebrow">IN THIS RECORD</p><a href="#story/${s.id}/history">01 ${t('地方故事','The story')}</a>${c.findings ? `<a href="#story/${s.id}/findings">${t('我們的發現','What we found')}</a>` : ''}<a href="#story/${s.id}/visit">02 ${t('位置與到訪','Location & visits')}</a><a href="#story/${s.id}/sources">03 ${t('資料來源','Sources')}</a><a href="#story/${s.id}/reviews">04 ${t('閱讀回饋','Reader feedback')}</a></aside><div class="story-content"><section id="history"><p class="eyebrow">${s.photo?t('尋聖之旅 · 地方故事','SACRED JOURNEY · PLACE STORIES'):'01 / THE STORY'}</p><h2>${s.photo?t('地方故事','The story'):t('從記錄走進日常','From the record to everyday life.')}</h2>${c.body.split('\n\n').map(paragraph=>`<p class="body-text">${esc(paragraph)}</p>`).join('')}</section>${fieldFindings(c.findings)}<section class="visit-panel" id="visit"><p class="eyebrow">02 / BEFORE YOU VISIT</p><h2>${t('關於位置與到訪','Location and visiting')}</h2>${locationRecord(s)}</section><section id="sources"><p class="eyebrow">03 / SOURCES</p><h2>${t('讓每段故事有出處','A source behind every story.')}</h2><a class="source-record" href="${esc(s.source)}" target="_blank" rel="noopener"><span>↗</span><div><p class="source-title">${esc(c.citation)}</p><p>${esc(c.sourceLabel)}</p></div></a>${supplementarySources(s)}<a class="under-link" href="${link('#submit/'+s.id)}">${t('我想補充這個地點的資料','Contribute to this record')} ↗</a></section><section class="review-section" id="reviews"><p class="eyebrow">04 / READER FEEDBACK</p><h2>${t('這段故事讓你想起甚麼','What does this story bring to mind?')}</h2><div class="rating-current">${rating(s)}</div><form id="review-form" data-id="${s.id}"><fieldset><legend>${t('選擇 1–5 星','Choose 1–5 stars')}</legend><div class="star-input">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="stars" value="${v}" required ${persisted.ratings[s.id]?.stars===v?'checked':''}><span aria-hidden="true">★</span><span class="sr-only">${v} ${t('星','stars')}</span></label>`).join('')}</div></fieldset><label class="field-label">${t('留下你的想法（選填）','Your thoughts (optional)')}<textarea name="comment" rows="3" maxlength="1000" placeholder="${t('請勿填寫私人資料或未經證實的指控。','Please omit private information or unverified allegations.')}">${esc(persisted.ratings[s.id]?.comment||'')}</textarea></label><p class="small-note">${t('回饋只儲存在此裝置。','Feedback is saved on this device.')}</p><button class="btn primary" type="submit">${t('儲存回饋','Save feedback')} ↗</button><p class="form-status" role="status"></p></form></section></div></div><section class="related section">${sectionHead('KEEP EXPLORING',t('還有一些地方等你翻開','There are more stories to uncover.'))}<div class="story-grid">${stories.filter(x=>x.id!==s.id).sort((a,b)=>Number(b.category===s.category)-Number(a.category===s.category)).slice(0,3).map((story,index)=>card(story,index)).join('')}</div></section></main>`;}

function submitPage(id=''){const current=stories.find(s=>s.id===id);return `<main class="submit-page section" id="main"><a class="back-link" href="${current?link('#story/'+id):link()}">← ${t('返回','Back')}</a><div class="submission-grid"><div><p class="eyebrow">A MEMORY WORTH KEEPING</p><h1>${t('你記得的<br>可能正是<br><em>缺少的那一頁</em>','Your memory<br>might be<br><em>the missing page.</em>')}</h1><p>${t('一張舊照片，一段童年回憶，或一份可以查閱的資料。讓地方故事，從你開始繼續。','An old photograph, a childhood memory, a record we can trace. Help a local story continue.')}</p></div><div class="submission-card"><h2>${t('分享地區故事','Share a local story')}</h2><p>${t('把你記得的地方寫下來，下載一份記錄留存。','Write down what you remember about a place and download a copy.')}</p>${config.contributionFormUrl?button(esc(config.contributionFormUrl),t('分享你的故事','Share your story')):''}<form id="lead-form"><fieldset><legend>${t('我希望','I would like to')}</legend><div class="submission-types"><label><input type="radio" name="type" value="new" ${!current?'checked':''}>${t('新增地點','Add a place')}</label><label><input type="radio" name="type" value="addition" ${current?'checked':''}>${t('補充資料','Add to a record')}</label></div></fieldset><label class="field-label">${t('地點名稱','Place name')}<input name="place" required maxlength="150" value="${current?esc(fmt(current).title):''}" placeholder="${t('你想分享哪個地方？','Which place would you like to share?')}"></label><label class="field-label">${t('線索與故事','Your story or lead')}<textarea name="description" required rows="5" maxlength="5000" placeholder="${t('你在那裏見過甚麼？有甚麼故事想記下來？','What did you see there? What would you like to remember?')}"></textarea></label><label class="field-label">${t('資料來源','Sources')}<textarea name="sources" required rows="2" maxlength="2000" placeholder="${t('例如到訪日期、書名頁碼、公開網頁連結。','Visit date, publication and page number, or a public link.')}"></textarea></label><label class="checkbox-label"><input type="checkbox" required>${t('我已略去未經同意的私人資料與敏感位置。','I have omitted unconsented private details and sensitive locations.')}</label><button class="btn primary" type="submit">↓ ${t('下載線索草稿','Download your draft')}</button><p class="small-note">${t('這份記錄會下載到你的裝置。','Your record is downloaded to your device.')}</p><p class="form-status" role="status"></p></form></div></div></main>`;}
function creditsPage() {
 return `<main class="credits-page section" id="main">
  <h1>${t('圖片與資料來源','Image and source credits')}</h1>
  <div class="credits-prose">
   <p>${t('各篇故事下方附有圖片署名、授權及參考資料。','Each story lists its photo credits, licences and sources.')}</p>
   ${theme==='trevonelle'?`<h2>${t('香港實景照片','Hong Kong photography')}</h2><ul><li>ystsoi · <a href="https://commons.wikimedia.org/wiki/File:Lung_Yeuk_Tau_-_Tang_Chung_Ling_Ancestral_Hall.jpg">Tang Chung Ling Ancestral Hall (2017)</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Commons revision by Underwaterbuffalo</li><li>AromaticWaffle · <a href="https://commons.wikimedia.org/wiki/File:Wah_Chi_Path.jpg">Wah Chi Path (2026)</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li><li>Keka410 · <a href="https://commons.wikimedia.org/wiki/File:Ap_Lei_Chau_Hung_Shing_Temple.JPG">Ap Lei Chau Hung Shing Temple (2010)</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>${trevHeroPhotos.filter(photo=>photo.source).map(photo=>`<li>${esc(photo.credit)} · <a href="${esc(photo.source)}">${esc(photo.title())}</a> · <a href="${esc(photo.licenseUrl)}">${esc(photo.license)}</a> · ${t('網頁縮圖','Web resize')}</li>`).join('')}</ul>`:''}
   <h2>${t('地圖','Map')}</h2>
   <p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a></p>
  </div>
 </main>`;
}


async function downloadShare(id){const s=stories.find(x=>x.id===id);if(!s)return;try{const path=`${assetPath}share/${theme}-${id}-${lang}.png`;const res=await fetch(path);if(!res.ok)throw Error('missing');const blob=await res.blob();downloadBlob(blob,`${id}-${lang}-share.png`);event('share-image-download',id);let fallback=document.getElementById('share-save-link');if(!fallback){fallback=document.createElement('p');fallback.id='share-save-link';fallback.className='share-save-link';document.querySelector('.story-topline')?.after(fallback);}fallback.innerHTML=`<a href="${path}" target="_blank" rel="noopener">${t('未能下載？打開分享圖並長按儲存','Download unavailable? Open the image to save it')} ↗</a>`;toast(t('分享圖已準備下載；手機亦可長按儲存。','Your share image is ready. You can also save it on mobile.'));}catch{toast(t('分享圖暫未載入，請稍後重試。','Share image unavailable. Please try again.'));}}
function downloadBlob(blob,name){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);}
function bind(){document.querySelector('.language')?.addEventListener('click',()=>{lang=lang==='zh'?'en':'zh';const u=new URL(location.href);lang==='en'?u.searchParams.set('lang','en'):u.searchParams.delete('lang');history.replaceState(null,'',u);render(false)});
 document.querySelector('.menu-toggle')?.addEventListener('click',e=>{const el=e.currentTarget;const open=el.getAttribute('aria-expanded')==='true';el.setAttribute('aria-expanded',String(!open));document.querySelector('.site-header').classList.toggle('menu-open',!open)});
 document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;archiveExpanded=false;document.querySelectorAll('[data-category]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});updateCards()}));
 document.getElementById('search')?.addEventListener('input',e=>{search=e.target.value;archiveExpanded=false;updateCards()});
 document.querySelectorAll('[data-mapview]').forEach(b=>b.addEventListener('click',()=>{mapView=b.dataset.mapview;document.querySelector('.explore-layout').classList.toggle('list-view',mapView==='list');document.querySelectorAll('[data-mapview]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));map?.invalidateSize()}));
 document.getElementById('review-form')?.addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;const d=new FormData(f);persisted.ratings[f.dataset.id]={stars:Number(d.get('stars')),comment:String(d.get('comment')||'').trim().slice(0,1000)};save();event('feedback',f.dataset.id);document.querySelector('.rating-current').innerHTML=rating(stories.find(s=>s.id===f.dataset.id));f.querySelector('.form-status').textContent=t('回饋已儲存在此裝置。','Feedback saved on this device.');});
 document.getElementById('lead-form')?.addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;const data=Object.fromEntries(new FormData(f));data.status='local-draft-not-submitted';data.createdAt=new Date().toISOString();downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'sacred-journey-lead-draft.json');f.querySelector('.form-status').textContent=t('線索記錄已準備下載。','Your draft is ready to download. No information was sent.');});
}
app.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(!el)return;switch(el.dataset.action){case 'credits':location.hash='#credits';break;case 'share':downloadShare(el.dataset.id);break;case 'fit-map':if(location.hash.split('/')[1])location.hash='#explore';else map?.fitBounds();break;case 'reload-map':render(false);break;case 'reset-search':search='';category='all';archiveExpanded=false;render(false);break;case 'expand-archive':archiveExpanded=!archiveExpanded;updateCards();if(!archiveExpanded)document.getElementById('archive-expand')?.scrollIntoView({block:'nearest'});break;}});
let trevRevealObserver;
function setupTrevMotion(){
 trevRevealObserver?.disconnect();
 if(theme!=='trevonelle'||typeof IntersectionObserver==='undefined'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const items=[...document.querySelectorAll('main .section-head, main .story-card, main .about-grid, main .contribute')];
 trevRevealObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-revealed');trevRevealObserver.unobserve(entry.target);}},{threshold:0.1,rootMargin:'0px 0px -30px 0px'});
 for(const el of items){if(el.classList.contains('is-revealed'))continue;const rect=el.getBoundingClientRect();el.classList.add('trev-reveal');if(rect.top<window.innerHeight-35&&rect.bottom>0){el.classList.add('is-revealed');continue;}if(el.matches('.story-card'))el.style.setProperty('--reveal-delay',`${Math.min([...el.parentElement.children].indexOf(el),2)*65}ms`);trevRevealObserver.observe(el);}
}
function render(scroll=true){document.documentElement.lang=lang==='zh'?'zh-Hant':'en';document.body.className=theme;const hash=location.hash;const route=hash.split('/')[0];const id=hash.split('/')[1];const sub=hash.split('/')[2];if(map){map.remove();map=null;}let content;
 if(route==='#explore'||route==='#map'){if(id&&scroll)mapView='map';content=mapPage();}else if(route==='#story')content=storyPage(id);else if(route==='#submit'||route==='#contribute')content=submitPage(id);else if(route==='#credits')content=creditsPage();else content=`<main id="main">${trevonelleHome()}</main>`;
 const firstPicture=app.querySelector('.hero-start picture');
 app.innerHTML=header()+content+footer();
 if(firstPicture){
  const firstPhoto=firstPicture.querySelector('img');
  const currentPhoto=app.querySelector('.hero-image.is-current');
  if(currentPhoto?.dataset.photo===firstPhoto.dataset.photo){
   firstPhoto.alt=currentPhoto.alt;
   currentPhoto.closest('picture').replaceWith(firstPicture);
  }
 }
 bind();updateCards();
 const album=app.querySelector("[data-story-album]");
 if(album)bindStoryAlbum(album,stories.find(story=>story.id===id),lang);
 const fullMap=document.getElementById('full-map');
 if(fullMap)void setupMap(fullMap,id);
 if(scroll){if(sub)document.getElementById(sub)?.scrollIntoView({block:'start'});else if(['#stories','#about'].includes(hash))document.querySelector(hash)?.scrollIntoView({block:'start'});else window.scrollTo(0,0);}
 setupTrevHero();
 setupTrevMotion();
 traffic?.route(Boolean(fullMap),lang);
 if(!seenViews.has(hash)){seenViews.add(hash);event('page-view',hash||'home');}
}
window.addEventListener('hashchange',e=>{const old=new URL(e.oldURL).hash;const now=location.hash;if(old.startsWith('#story/')&&now.startsWith(old.split('/').slice(0,2).join('/')+'/')){document.getElementById(now.split('/')[2])?.scrollIntoView();return;}if(!old.startsWith('#story/')){previousRoute=old;savedScroll=window.scrollY;}const returning=old.startsWith('#story/')&&(now==='#stories'||now==='#explore');render();if(returning&&previousRoute===now)requestAnimationFrame(()=>window.scrollTo(0,savedScroll));});
render();
