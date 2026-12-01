import './assets/vendor/leaflet.js';
import {createAtlas as createOverview} from './geographic-fallback.js?v=20261129-activity';

// Load Leaflet before initialization; public OSM street tiles need no API key.
export function createAtlas(host,stories,options={}){
 const pinSize=stories.length>3?30:44;
 const {lang='zh',preview=false,focusId,storyUrl,accent='#b85436',ink='#283d31'}=options;
 const zh=lang==='zh';const L=globalThis.L;
 if(!L)return createOverview(host,stories,options);
 let map,timer,usingOverview=false;
 const mappedStories=stories.filter(s=>s.location.publish);
 const bounds=mappedStories.map(s=>[s.location.lat,s.location.lng]);
 const focusedStory=mappedStories.find(s=>s.id===focusId);
 host.innerHTML=`<div class="street-map-frame">
  <div class="street-map-canvas" inert></div>
  <div class="street-fallback-view"></div>
  <div class="street-fallback-notice"><span role="status"></span><button type="button" hidden></button></div>
 </div>`;
 const frameElement=host.firstElementChild;
 const canvas=frameElement.querySelector('.street-map-canvas');
 const overviewHost=frameElement.querySelector('.street-fallback-view');
 const notice=frameElement.querySelector('.street-fallback-notice');
 const status=notice.querySelector('span');
 const switchButton=notice.querySelector('button');
 let overview=createOverview(overviewHost,stories,options);
 function keepOverview(){usingOverview=true;}
 for(const event of ['pointerdown','wheel','focusin']) overviewHost.addEventListener(event,keepOverview);

 function fitStreet(){
  map?.invalidateSize({pan:false});
  map?.fitBounds(bounds,{padding:preview?[50,50]:[75,65],maxZoom:11,animate:false});
 }
 function stopStreet(){
  clearTimeout(timer);
  map?.remove();
  map=null;
 }
 function showStreet(){
  const returnFocus=document.activeElement===switchButton;
  overview.remove();
  overview=null;
  overviewHost.remove();
  notice.hidden=true;
  canvas.inert=false;
  frameElement.classList.add('street-map-ready');
  map.invalidateSize({pan:false});
  if(returnFocus) canvas.focus({preventScroll:true});
 }
 function streetUnavailable(){
  stopStreet();
  status.textContent=zh?'街道底圖暫未載入，已顯示地理概覽。':'Street tiles are unavailable. The geographic overview is ready.';
  switchButton.textContent=zh?'重試街道地圖':'Retry street map';
  switchButton.onclick=startStreet;
  switchButton.hidden=false;
 }
 function startStreet(){
  status.textContent=zh?'街道底圖載入中…':'Loading street tiles…';
  switchButton.hidden=true;
  let tileCount=0,errorCount=0;
  function finishStreet(){
   clearTimeout(timer);
   if(!tileCount){streetUnavailable();return;}
   if(!usingOverview&&!errorCount){showStreet();return;}
   status.textContent=zh?'可切換至街道地圖。':'The street map is available.';
   switchButton.textContent=zh?'切換街道地圖':'Switch to street map';
   switchButton.onclick=showStreet;
   switchButton.hidden=false;
  }
  try{
   map=L.map(canvas,{scrollWheelZoom:!preview,dragging:true,touchZoom:true,zoomControl:true,attributionControl:true,minZoom:9,maxZoom:19,maxBounds:[[21.8,113.5],[23,114.9]],maxBoundsViscosity:.7});
   const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:9,maxZoom:19,detectRetina:false,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'});
   tiles.on('tileload',()=>{tileCount++;});
   tiles.on('tileerror',()=>{errorCount++;});
   const streetMap=map;
   function settleInitialView(){
    tiles.off('load',settleInitialView);
    // Leaflet still reads the map after dispatching its tile load event.
    queueMicrotask(()=>{
     if(map===streetMap) finishStreet();
    });
   }
   tiles.on('load',settleInitialView);
   tiles.addTo(map);
   mappedStories.forEach(s=>{
    const focused=s===focusedStory;
    const activityLabel=zh?'我們的活動':'Our activity';
    const markerLabel=s.activity ? `${s[lang].title} · ${activityLabel}` : s[lang].title;
    const size=s.activity?42:pinSize;
    L.circle([s.location.lat,s.location.lng],{radius:stories.length>3?400:preview?1800:1200,color:accent,weight:1,dashArray:'4 5',fillColor:accent,fillOpacity:.07}).addTo(map);
    const marker=L.marker([s.location.lat,s.location.lng],{keyboard:true,zIndexOffset:focused?1000:s.activity?500:0,title:markerLabel,alt:markerLabel,icon:L.divIcon({className:`story-marker${focused?' is-focused':''}${s.activity?' is-activity':''}`,html:`<span aria-hidden="true" style="background:${s.activity?'#f6d365':focused?accent:ink};width:${size}px;height:${size}px">${s.activity?'★':s.number}</span>`,iconSize:[size,size],iconAnchor:[size/2,size/2]})});
    const open=()=>{location.href=storyUrl(s.id)};
    const title=document.createElement('span');title.textContent=markerLabel;
    marker.bindTooltip(title,{direction:'top',offset:[0,-size/2],permanent:focused});
    marker.on('click',open);
    marker.on('add',()=>{
     const element=marker.getElement();
     element?.setAttribute('aria-label',markerLabel);
     element?.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){event.preventDefault();open()}
     });
    });
    marker.addTo(map);
   });
   if(focusedStory) map.setView([focusedStory.location.lat,focusedStory.location.lng],15,{animate:false});
   else fitStreet();
   timer=setTimeout(()=>{
    if(tiles.isLoading()&&tileCount) errorCount++;
    settleInitialView();
   },4000);
  }catch{
   streetUnavailable();
  }
 }
 const frame=requestAnimationFrame(startStreet);
 const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>map?.invalidateSize({pan:false})):null;
 observer?.observe(host);
 return {
  fitBounds(){
   if(overview){keepOverview();overview.fitBounds();}
   fitStreet();
  },
  invalidateSize(){
   overview?.invalidateSize();
   map?.invalidateSize({pan:false});
  },
  remove(){
   cancelAnimationFrame(frame);
   observer?.disconnect();
   stopStreet();
   overview?.remove();
   host.replaceChildren();
  }
 };
}
