(function(root){
  const KEY='lofoten-reality-archive-v1';
  const emptyDay=()=>({spending:[],steps:'',weather:'',waiting:'',impression:'',updatedAt:''});
  const read=()=>{try{const value=JSON.parse(localStorage.getItem(KEY)||'{}');return value&&typeof value==='object'?value:{}}catch{return {}}};
  const write=value=>localStorage.setItem(KEY,JSON.stringify(value));
  function day(number){const all=read();return {...emptyDay(),...(all[number]||{})}}
  function saveDay(number,value){const all=read();all[number]={...emptyDay(),...value,updatedAt:new Date().toISOString()};write(all);return all[number]}
  function archive(days,pois,maps){const reality=read();return {schemaVersion:1,exportedAt:new Date().toISOString(),trip:{title:'挪威羅浮敦｜15日手機旅行手帳',dates:'2026-12-11/2026-12-25'},routes:days.map(({d,date,place,title,plan})=>({day:d,date:`2026-${date.replace('/','-')}`,place,title,route:plan})),hotels:pois.filter(x=>x.type==='hotel'),restaurants:pois.filter(x=>['restaurant','cafe'].includes(x.type)),maps:Object.values(maps||{}).map(({title,days,points})=>({title,days,points:points.map(({zh,label,lat,lon})=>({zh,label,lat,lon}))})),budgets:Object.entries(reality).map(([day,value])=>({day:Number(day),spending:Array.isArray(value.spending)?value.spending:[]})),reality}}
  function download(payload){const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='lofoten-trip-archive.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0)}
  root.LofotenTripData={KEY,read,day,saveDay,archive,download};
})(typeof window==='undefined'?globalThis:window);
