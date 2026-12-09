(function(root){
  const KEY='lofoten-route-recovery-v1';
  const validCoord=n=>Number.isFinite(Number(n))&&Math.abs(Number(n))<=180;
  const read=()=>{try{const value=JSON.parse(localStorage.getItem(KEY)||'{}');return value&&typeof value==='object'?value:{}}catch{return {}}};
  const write=value=>localStorage.setItem(KEY,JSON.stringify(value));
  const dayState=day=>({...{completed:[],hotel:null,confirmedStop:null,updatedAt:''},...(read()[day]||{})});
  function saveDay(day,patch){const all=read(),next={...dayState(day),...patch,updatedAt:new Date().toISOString()};all[day]=next;write(all);return next}
  function distanceKm(a,b){const rad=x=>x*Math.PI/180,R=6371,dLat=rad(b.lat-a.lat),dLon=rad(b.lon-a.lon),v=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(v))}
  function forwardCandidates(points,state,origin){const completed=new Set(state.completed||[]);return points.map((point,index)=>({...point,index,id:`p${index}`})).filter(p=>!completed.has(p.id)).map(p=>({...p,distanceKm:origin&&validCoord(origin.lat)&&validCoord(origin.lon)?distanceKm(origin,p):null}))}
  function mapDirections(origin,destination){const dest=`${destination.lat},${destination.lon}`;return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${origin.lat},${origin.lon}`)}&destination=${encodeURIComponent(dest)}&travelmode=walking`}
  root.LofotenRouteRecovery={KEY,read,dayState,saveDay,validCoord,distanceKm,forwardCandidates,mapDirections};
})(typeof window==='undefined'?globalThis:window);
