export function normalizeYaw(v){return ((v+180)%360+360)%360-180;}
export function directionFromAngles(yaw,pitch,radius=1){const y=yaw*Math.PI/180,p=pitch*Math.PI/180;return [radius*Math.cos(p)*Math.sin(y),radius*Math.sin(p),-radius*Math.cos(p)*Math.cos(y)];}
export function validateConfig(config){
 if(!config||config.schema!=="lenur.vr-tour/1")throw Error("Unsupported tour schema");
 if(!Array.isArray(config.scenes)||config.scenes.length<2)throw Error("At least two rooms are required");
 const ids=new Set(); for(const s of config.scenes){
  if(!/^[a-z][a-z0-9_-]*$/.test(s.id)||ids.has(s.id))throw Error("Invalid or duplicate room id");ids.add(s.id);
  for(const key of ["panorama","preview","mobilePanorama"]){if(s[key]&&(!/^[a-zA-Z0-9_./-]+$/.test(s[key])||s[key].startsWith("/")||s[key].includes("..")))throw Error("Only safe relative asset paths are allowed");}
  if(!s.panorama||!s.label?.ru||!s.label?.en)throw Error("Room is missing panorama or label");
  if(!Number.isFinite(s.cameraHeight)||s.cameraHeight<1.2||s.cameraHeight>1.5)throw Error("Camera height must be 1.2–1.5 m");
  for(const h of s.hotspots||[]){if(!Number.isFinite(h.yaw)||h.yaw< -180||h.yaw>180||!Number.isFinite(h.pitch)||h.pitch< -90||h.pitch>90)throw Error("Invalid hotspot angle");}
 }
 if(!ids.has(config.firstScene))throw Error("Missing first room");
 for(const s of config.scenes)for(const h of s.hotspots||[])if(!ids.has(h.target)||h.target===s.id)throw Error("Invalid hotspot target");
 const visited=new Set([config.firstScene]),todo=[config.firstScene];
 while(todo.length){const id=todo.pop();const s=config.scenes.find(x=>x.id===id);for(const h of s.hotspots||[])if(!visited.has(h.target)){visited.add(h.target);todo.push(h.target);}}
 if(visited.size!==ids.size)throw Error("Tour graph contains unreachable rooms");
 return config;
}
export function makeViewerConfig(config,lang,small){
 const scenes={};for(const s of config.scenes)scenes[s.id]={type:"equirectangular",panorama:small&&s.mobilePanorama?s.mobilePanorama:s.panorama,preview:s.preview,title:s.label[lang],pitch:s.pitch||0,yaw:s.yaw||0,hfov:small?100:95,hotSpots:(s.hotspots||[]).map(h=>({pitch:h.pitch,yaw:h.yaw,type:"scene",text:config.scenes.find(r=>r.id===h.target).label[lang],sceneId:h.target,targetYaw:h.targetYaw??"same",targetPitch:h.targetPitch??0}))};
 return {escapeHTML:true,default:{firstScene:config.firstScene,autoLoad:true,sceneFadeDuration:config.reduceMotion?0:650,showFullscreenCtrl:false,showZoomCtrl:false,mouseZoom:"fullscreenonly",orientationOnByDefault:false,minHfov:45,maxHfov:115,backgroundColor:[.10,.09,.08],author:"Lenur Studio"},scenes};
}