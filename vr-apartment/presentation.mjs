export function tourPresentation(config,lang="ru"){
 const preview=config.delivery?.preview===true;
 const credits=lang==="ru"
  ? (preview?"Панорамы: Lenur Studio, CPU-превью 1024 × 512. ":"Панорамы Lenur Studio, 4096 × 2048. ")+"Pannellum 2.5.7 и Three.js r187 — MIT; лицензии прилагаются."
  : (preview?"Panoramas: Lenur Studio, 1024 × 512 CPU previews. ":"Panoramas by Lenur Studio, 4096 × 2048. ")+"Pannellum 2.5.7 and Three.js r187 — MIT; licenses included.";
 return {preview,title:config.title||"Lenur Studio · Quiet Luxury 72",credits};
}
