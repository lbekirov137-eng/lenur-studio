// Permission starts in the original click stack, before any await/import/network operation.
export function canOfferOrientation(env,viewer){return Boolean(env.DeviceOrientationEvent||viewer.isOrientationSupported());}
export function requestOrientationFromClick(env,viewer){
 if(viewer.isOrientationActive()){viewer.stopOrientation();return Promise.resolve({active:false});}
 if(!env.isSecureContext)return Promise.resolve({active:false,reason:"insecure"});
 let permission;
 try{permission=typeof env.DeviceOrientationEvent?.requestPermission==="function"?env.DeviceOrientationEvent.requestPermission():"granted";}
 catch(error){return Promise.resolve({active:false,reason:"permission-error"});}
 return Promise.resolve(permission).then(async grant=>{
  if(grant!=="granted")return {active:false,reason:"denied"};
  if(!viewer.isOrientationSupported())return {active:false,reason:"unsupported"};
  // Pannellum may finish its own already-granted permission promise asynchronously.
  viewer.startOrientation();await new Promise(resolve=>setTimeout(resolve,0));
  return {active:viewer.isOrientationActive(),reason:viewer.isOrientationActive()?null:"unavailable"};
 });
}
