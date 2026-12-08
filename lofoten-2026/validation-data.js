(function(root){
  const grades={A:'官方來源',B:'Google Maps',C:'Tripadvisor',D:'部落格'};
  const records=(root.LOFOTEN_POIS||[]).map((poi,index)=>({id:`poi-${index+1}`,day:poi.day,name:poi.name,type:poi.type,grade:poi.sourceUrl?'A':poi.type==='transport'?'A':'B',source:poi.sourceUrl||null,checkedAt:poi.sourceUrl?'2026-12-06':null,status:poi.sourceUrl?'checked':'needs-live-check'}));
  root.LOFOTEN_VALIDATION={schemaVersion:1,backstageOnly:true,grades,records};
})(typeof window==='undefined'?globalThis:window);
