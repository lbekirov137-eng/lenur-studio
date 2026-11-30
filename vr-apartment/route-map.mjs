// Room positions and links come from the scene's pinned camera manifest.
const NS="http://www.w3.org/2000/svg";
const e=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
const p=xyz=>[40+xyz[0]*50,350-xyz[1]*50];
export function mountRouteMap(container,config,lang,onSelect){
 container.replaceChildren();const svg=e("svg",{viewBox:"0 0 680 390",role:"img","aria-label":lang==="ru"?"Маршрут между комнатами":"Room route map"});
 const outline=e("rect",{x:40,y:50,width:600,height:300,rx:7,class:"map-outline"});svg.append(outline);
 const done=new Set();
 for(const s of config.scenes)for(const h of s.hotspots){
  const key=[s.id,h.target].sort().join(":");if(done.has(key))continue;done.add(key);
  const a=p(s.position),b=p(config.scenes.find(x=>x.id===h.target).position);
  svg.append(e("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:"map-link"}));
 }
 for(const [index,s] of config.scenes.entries()){
  const [x,y]=p(s.position),g=e("g",{class:"map-room","data-map-room":s.id,role:"button",tabindex:0,"aria-label":s.label[lang]});
  g.append(e("circle",{cx:x,cy:y,r:17,class:"map-dot"}));
  const t=e("text",{x,y:y+5,"text-anchor":"middle",class:"map-number"});t.textContent=String(index+1);g.append(t);
  const label=e("text",{x,y:y+34,"text-anchor":"middle",class:"map-label"});label.textContent=s.label[lang];g.append(label);
  const select=()=>onSelect(s.id);g.onclick=select;g.onkeydown=event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();select();}};
  svg.append(g);
 }
 container.append(svg);
 const nav=document.createElement("nav");nav.className="map-room-list";nav.setAttribute("aria-label",lang==="ru"?"Выбор комнаты":"Choose room");
 for(const [index,s] of config.scenes.entries()){const b=document.createElement("button");b.type="button";b.dataset.mapChoice=s.id;b.textContent=String(index+1)+" · "+s.label[lang];b.onclick=()=>onSelect(s.id);nav.append(b);}container.append(nav);
 return id=>{for(const n of container.querySelectorAll("[data-map-room],[data-map-choice]")){const active=(n.dataset.mapRoom||n.dataset.mapChoice)===id;n.classList.toggle("active",active);n.setAttribute("aria-current",String(active));}};
}
