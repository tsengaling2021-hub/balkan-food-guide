(function(root){
  const KEY='lofoten-auto-rates-v2', CURRENCIES=['SEK','NOK','DKK','CNY'];
  const valid=r=>r&&CURRENCIES.every(c=>Number.isFinite(Number(r.rates?.[c]))&&Number(r.rates[c])>0)&&/^\d{4}-\d{2}-\d{2}$/.test(r.date||'');
  const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'null');return valid(x)?x:null}catch{return null}};
  const save=x=>{if(valid(x))localStorage.setItem(KEY,JSON.stringify(x))};
  async function fetchRates(fetcher=fetch){
    const response=await fetcher('https://open.er-api.com/v6/latest/TWD',{cache:'no-store'});
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    const body=await response.json();
    const date=new Date((body.time_last_update_unix||0)*1000).toISOString().slice(0,10);
    const rates=Object.fromEntries(CURRENCIES.map(c=>[c,1/Number(body.rates?.[c])]));
    const next={rates,date,retrievedAt:new Date().toISOString(),provider:'ExchangeRate-API'};
    if(!valid(next))throw new Error('匯率回應不完整');
    save(next);return next;
  }
  async function latest(fetcher=fetch){const cached=read();try{return {data:await fetchRates(fetcher),source:'online'}}catch(error){return {data:cached,source:cached?'cache':'missing',error}}}
  root.LofotenCurrency={KEY,CURRENCIES,valid,read,save,fetchRates,latest};
})(typeof window==='undefined'?globalThis:window);
