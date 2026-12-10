// Named places preserved from the supplied itinerary. Search links intentionally use
// name + city: no coordinates or branches are asserted unless the source named them.
window.LOFOTEN_POIS = [
  [1,'transport','北京首都国际机场 / Beijing Capital International Airport','北京 Beijing'],
  [1,'hotel','凯盛兴丰国际酒店（国展店） / Kaiseng Xingfeng International Hotel','北京 Beijing','候選飯店；住宿與接駁待最終確認'],
  [2,'attraction','798艺术区 / 798 Art Zone','北京 Beijing','替代方案 A'],
  [2,'attraction','中国电影博物馆 / China National Film Museum','北京 Beijing','替代方案 A'],
  [2,'attraction','温榆河公园 / Wenyu River Park','北京 Beijing','替代方案 B'],
  [2,'attraction','望京 SOHO / Wangjing SOHO','北京 Beijing','替代方案 B'],
  [2,'restaurant','南门涮肉 / Nanmen Hotpot','北京 Beijing','替代方案 B；分店、菜單、價格與營業待查'],
  [2,'attraction','罗红摄影艺术馆 / Luo Hong Art Museum','北京 Beijing','替代方案 C'],
  [2,'attraction','簋街 / Guijie','北京 Beijing','替代方案 C；通常不適合午前返飯店限制'],
  [2,'attraction','中国工艺美术馆／中国非物质文化遗产馆 / China National Arts and Crafts Museum','北京 Beijing','替代方案 D'],
  [2,'shop','新奥购物中心 / Xin’ao Shopping Mall','北京 Beijing','替代方案 D'],
  [2,'hotel','Thon Hotel Kungsbron','Stockholm','暫定飯店'],
  [2,'transport','Stockholms centralstation / Stockholm Central Station','Stockholm'],
  [2,'attraction','Drottninggatan','Stockholm'],[2,'attraction','Sergels torg','Stockholm'],[2,'shop','Åhléns City','Stockholm'],
  [3,'attraction','Stortorget','Gävle'],[3,'attraction','Drottninggatan','Gävle'],[3,'attraction','Berggrenska gården','Gävle'],
  [3,'attraction','Stenstan','Sundsvall'],[3,'shop','Made in Medelpad','Sundsvall','分店與營業待查'],[3,'shop','Kaisa-Marja','Sundsvall','分店與營業待查'],[3,'shop','IDO','Sundsvall','分店與營業待查'],[3,'cafe','Stenstans bageri','Sundsvall','分店、菜單、價格與營業待查'],
  [3,'restaurant','Restaurant S:ta Clara','Sundsvall','Trädgårdsgatan 22；主餐候選；官方菜單證據'],
  [4,'attraction','于默奧市政廳大道 / Rådhusesplanaden','Umeå','1888 年大火後，白樺成為重建市區的特色，也有助阻隔火勢。若領隊安排市中心停留，從行人步道沿白樺大道朝市政廳拍攝，不必另繞路；人行道結冰時不勉強前往。'],[4,'shop','Livli Sundsvall（行程表：Birsta City）','Sundsvall'],[4,'shop','Hemslöjden','Umeå','實際店名、分店與營業待查'],[4,'shop','DUÅ','Umeå','實際店名、分店與營業待查'],[4,'shop','Eljest','Umeå','實際店名、分店與營業待查'],[4,'shop','Costas','Umeå','實際店名、分店與營業待查'],[4,'restaurant','Orangeriet Boule & Bistro','Umeå','Kungsgatan 71；官方菜單價格與 Visit Umeå 地址證據；當週菜色、自由用餐時間與 12 月營業仍需行前重查'],
  [5,'attraction','Västerbottens museum','Umeå'],[5,'attraction','Sara kulturhus','Skellefteå'],[5,'restaurant','Restaurang Mandel','Skellefteå','Sara Kulturhus／The Wood Hotel 4 樓；官方 2026 聖誕分享菜單；需訂位且團體時程優先'],[5,'attraction','Nordanå','Skellefteå','時間足夠且領隊允許才前往'],[5,'attraction','Bonnstan','Skellefteå','時間足夠且領隊允許才前往'],
  [6,'attraction','Gammelstads kyrkstad / Gammelstad Church Town','Luleå'],[6,'shop','Arctic Collection','Luleå','候選；分店與營業待查'],[6,'shop','Lapland Heartwork','Luleå','候選；分店與營業待查'],[6,'shop','Wild Design','Luleå','候選；分店與營業待查'],
  [7,'shop','Karin Vasara','Kiruna','自由時間候選；營業待查'],[7,'shop','Ateljénord','Kiruna','自由時間候選；營業待查'],[7,'shop','JW Lindgren','Kiruna','自由時間候選；營業待查'],[7,'attraction','Abisko nationalpark / Abisko National Park','Abisko'],[7,'restaurant','Brasserie Fjällköket','Abisko','Abisko Mountain Lodge, Lapportsvägen 30；官方冬季菜單；需訂位且是否有自由用餐時間未確認'],
  [8,'attraction','Lofotr Vikingmuseum / Lofotr Viking Museum','Borg'],[8,'attraction','Svinøya','Svolvær'],[8,'attraction','Gunnar Berg Gallery','Svolvær'],[8,'shop','Krambua','Svolvær'],[8,'attraction','Galleri Dagfinn Bakke','Svolvær'],[8,'attraction','Torget 18 tourist information','Svolvær','營業待查'],[8,'restaurant','Svolvær Restaurant','Svolvær','Vestfjordgata 1；官方菜單證據；是否有自由用餐時間與 12 月營業仍需確認'],
  [9,'attraction','Å i Lofoten','Moskenes'],[9,'attraction','Reine','Moskenes'],[9,'activity','RIB／螃蟹活動','Stamsund','活動與晚餐；不宣稱蟹種'],
  [10,'attraction','Engelskmannsbrygga','Henningsvær'],[10,'attraction','Galleri Lofoten','Henningsvær'],[10,'attraction','Kaviarfabrikken','Henningsvær'],[10,'cafe','Trevarefabrikken','Henningsvær','菜單、價格與營業待查'],[10,'restaurant','Henningsvær Bryggehotell','Henningsvær','Misværveien 22；官方菜單證據；是否有自由用餐時間與 12 月營業仍需確認'],
  [11,'attraction','Polar Park','Bardu'],[11,'attraction','Tromsøbrua / Tromsø Bridge','Tromsø'],[11,'attraction','Ishavskatedralen / Arctic Cathedral','Tromsø'],[11,'restaurant','McDonald’s','Tromsø','行程午餐；分店價格必須在挑選實際分店後由官方 App 查看'],[11,'attraction','Storgata','Tromsø'],[11,'shop','Tromsø Gift & Souvenir Shop','Tromsø','Strandgata 36；營業待查'],[11,'restaurant','Epic Restaurant & Bar','Tromsø','Grønnegata 76；替代餐廳；官方菜單證據'],[11,'restaurant','Skirri','Tromsø','Stortorget 1；替代餐廳；官方 2026 冬季午餐菜單與價格'],
  [12,'attraction','Tromsø domkirke / Tromsø Cathedral','Tromsø'],[12,'attraction','Storgata','Tromsø'],[12,'attraction','Tromsø harbour','Tromsø'],[12,'attraction','Polarmuseet / The Polar Museum','Tromsø','僅在領隊允許時'],[12,'restaurant','Epic Restaurant & Bar','Tromsø','Grønnegata 76；替代餐廳；官方菜單證據'],[12,'restaurant','Skirri','Tromsø','Stortorget 1；官方 2026 冬季午餐菜單與價格；週二開門但仍需行前重查'],
  [13,'attraction','Københavns Rådhus / Copenhagen City Hall','København'],[13,'attraction','Christiansborg Slot','København'],[13,'attraction','Amalienborg','København'],[13,'attraction','Nyhavn','København'],[13,'attraction','Den Lille Havfrue / The Little Mermaid','København'],[13,'attraction','Gefionspringvandet','København'],[13,'shop','Illums Bolighus','København','Amagertorv 10'],[13,'shop','HAY House','København','Østergade 61'],[13,'shop','Royal Copenhagen','København','分店與營業待查'],[13,'cafe','Conditori La Glace','København','Skoubogade 3-5；官方即時菜單價格已查；營業與當日庫存仍需行前重查'],
  [14,'attraction','北京鼓楼 / Beijing Drum Tower','北京 Beijing','胡同替代方案 A'],[14,'attraction','宏恩观 / Hong’en Guan','北京 Beijing','豆腐池胡同21号；胡同替代方案 A'],[14,'attraction','宝钞胡同 / Baochao Hutong','北京 Beijing','胡同替代方案 A'],[14,'cafe','Metal Hands','北京 Beijing','胡同替代方案 A；分店、菜單、價格與營業待查'],[14,'cafe','Berry Beans','北京 Beijing','胡同替代方案 A；分店、菜單、價格與營業待查'],[14,'cafe','Fusan Cafe','北京 Beijing','胡同替代方案 A；分店、菜單、價格與營業待查'],
  [14,'attraction','妙应寺白塔 / White Pagoda of Miaoying Temple','北京 Beijing','阜成门内大街171号；胡同替代方案 B'],[14,'attraction','宫门口东岔 / Gongmenkou Dongcha','北京 Beijing','胡同替代方案 B'],[14,'attraction','东夹道 / Dongjiadao','北京 Beijing','胡同替代方案 B'],[14,'attraction','安平巷 / Anpingxiang','北京 Beijing','胡同替代方案 B'],[14,'cafe','Yao Coffee','北京 Beijing','胡同替代方案 B；分店、菜單、價格與營業待查'],[14,'cafe','JM Cafe','北京 Beijing','胡同替代方案 B；分店、菜單、價格與營業待查'],[14,'restaurant','El Nido','北京 Beijing','胡同替代方案 B；分店、菜單、價格與營業待查'],[14,'cafe','White Pagoda Light','北京 Beijing','胡同替代方案 B；分店、菜單、價格與營業待查'],
  [15,'transport','北京首都国际机场 / Beijing Capital International Airport','北京 Beijing'],[15,'transport','桃園國際機場 / Taiwan Taoyuan International Airport','桃園 Taoyuan']
].map(([day,type,name,city,note=''])=>({day,type,name,city,note}));

window.LOFOTEN_ORIENTATION = {
  2:[['Stockholms centralstation','Drottninggatan','Sergels torg','Åhléns City']],
  14:[['北京鼓楼','宏恩观（豆腐池胡同21号）','宝钞胡同'],['妙应寺白塔（阜成门内大街171号）','宫门口东岔','东夹道','安平巷']]
};

// Only dishes with supplied menu evidence are priced. Other restaurant cards
// explicitly remain price-less rather than guessing.
window.LOFOTEN_MENUS = {
  'Restaurant S:ta Clara': {id:'sta-clara-seafood-stew',zh:'魚類與海鮮燉湯',local:'Fisk- och skaldjursgryta',en:'Fish and seafood stew',price:245,currency:'SEK',source:'官方菜單，2026-12-02 查核',sourceUrl:'https://sundsvall.staclara.se/meny.html'},
  'Epic Restaurant & Bar': {id:'epic-fish-soup',zh:'挪威魚湯',local:'Norsk fiskesuppe',en:'Norwegian fish soup',price:255,currency:'NOK',source:'官方菜單，2026-12-02 查核',sourceUrl:'https://www.epictromso.no/no/meny-epic-restaurant-tromso/'},
  'Skirri': {id:'skirri-fish-soup',zh:'魚湯',local:'FISHSOUP',en:'Fish soup',price:229,currency:'NOK',source:'官方 2026 冬季午餐菜單 PDF，2026-12-05 查核',sourceUrl:'https://kystensmathus.no/wp-content/uploads/2026/02/Lunsj-vinter-26.pdf'},
  'Conditori La Glace': {id:'la-glace-hot-chocolate',zh:'熱巧克力',local:'Varm Chokolade',en:'Hot chocolate',price:95,currency:'DKK',source:'官方即時菜單，2026-12-05 查核',sourceUrl:'https://laglace.dk/menukort/'}
  ,'Svolvær Restaurant': {id:'svolvaer-bacalao',zh:'葡式番茄燉鱈魚',local:'Bacalao',en:'Bacalao (cod, potato, tomato, onion and chili)',price:290,currency:'NOK',source:'餐廳官方菜單，2026-12-06 查核',sourceUrl:'https://www.svolvaer-restaurant.com/'}
  ,'Henningsvær Bryggehotell': {id:'henningsvaer-fish-soup',zh:'魚湯',local:'Fiskesuppe',en:'Fish soup with salmon and catch of the day',price:295,currency:'NOK',source:'餐廳官方菜單，2026-12-06 查核',sourceUrl:'https://henningsvaer.no/en/menu/'}
  ,'Orangeriet Boule & Bistro': {id:'orangeriet-lunch',zh:'當日午餐（含自製佛卡夏）',local:'Dagens lunch med hembakad focaccia',en:'Lunch of the day with house-baked focaccia',price:145,currency:'SEK',source:'餐廳官方菜單頁，2026-12-06 查核；每週菜色會更換',sourceUrl:'https://orangerietumea.se/restaurangen/'}
  ,'Restaurang Mandel': {id:'mandel-jul-five',zh:'五道式聖誕分享菜單',local:'Jul på bordet – 5 rätter',en:'Christmas sharing menu – five courses',price:595,currency:'SEK',source:'Sara Kulturhus 官方 2026/11/30–12/24 活動菜單，2026-12-06 查核',sourceUrl:'https://www.sarakulturhus.se/sv/evenemang/jul-pa-bordet-en-smak-av-jul-hos-mandel/'}
  ,'Brasserie Fjällköket': {id:'fjallkoket-arctic-char',zh:'北極紅點鮭',local:'Fjällröding',en:'Arctic char with glazed Amandine potatoes, Sandefjord sauce and winter vegetables',price:415,currency:'SEK',source:'Abisko Mountain Lodge 官方 2026/11 冬季菜單 PDF，2026-12-06 查核',sourceUrl:'https://abiskomountainlodge.se/wp/wp-content/uploads/2026/11/Abisko-Mountain-Lodge-Menu.pdf'}
};

// Daily gate ledger. "supported" means this project contains a named official
// menu URL and a priced dish. It does not imply a booking, opening-hours check,
// exact dish photo, or enough free time to visit.
window.LOFOTEN_DINING_EVIDENCE = Array.from({length:15},(_,i)=>({
  day:i+1,
  status:[3,4,5,7,8,10,11,12,13].includes(i+1)?'supported':'missing',
  detail:i+1===3?'Restaurant S:ta Clara：官方菜單連結、菜名與 245 SEK。':
    [11,12].includes(i+1)?'Epic：挪威魚湯 255 NOK；Skirri：魚湯 229 NOK（官方 2026 冬季菜單）。是否有時間前往未確認。':
    i+1===8?'Svolvær Restaurant：Bacalao 290 NOK（官方菜單）；是否有自由用餐時間與 12 月營業未確認。':
    i+1===4?'Orangeriet：當日午餐 145 SEK（官方菜單；每週菜色會更換）；自由用餐時間未確認。':
    i+1===5?'Restaurang Mandel：五道式聖誕分享菜單 595 SEK（官方 2026/11/30–12/24 菜單）；需訂位且團體時程優先。':
    i+1===7?'Brasserie Fjällköket：Fjällröding 415 SEK（官方 2026 冬季菜單）；需訂位且是否有自由用餐時間未確認。':
    i+1===10?'Henningsvær Bryggehotell：Fiskesuppe 295 NOK（官方菜單）；是否有自由用餐時間與 12 月營業未確認。':
    i+1===13?'Conditori La Glace：官方菜單的 Varm Chokolade 95 DKK；當日航班與集合緩衝優先。':
    i+1===9?'行程只寫螃蟹活動含晚餐；餐廳、菜單、價格與蟹種均無證據。':
    '現有專案來源沒有本日可驗證的餐廳＋菜單＋價格組合。'
}));
window.LOFOTEN_POIS=window.LOFOTEN_POIS.filter(p=>!(p.day===2&&p.city.includes('北京'))).concat([
 {day:2,type:'attraction',name:'故宫午门外 / Meridian Gate exterior',city:'北京 Beijing',note:'拍城牆、午門與筒子河外圍；是否可停留依當日安檢與管制。'},
 {day:2,type:'attraction',name:'故宫西北角楼外 / Forbidden City northwest corner tower exterior',city:'北京 Beijing',note:'外圍拍照點；不安排入宮，預留叫車返回飯店時間。'}
]);

window.LOFOTEN_POIS.push({day:4,type:'restaurant',name:'Hello Kebab / 烤肉餐',city:'Livli Sundsvall',note:'商場入口樓層；若領隊確認在商場午餐才前往。官方每週午餐菜單，當日價格與外帶待確認。'},{day:4,type:'restaurant',name:'Huckleberry / 雞肉午餐',city:'Livli Sundsvall',note:'商場入口樓層；午餐 10:00–14:00（當地時間），當日菜單及營業須確認。'});
window.LOFOTEN_MENUS['Hello Kebab / 烤肉餐']={id:'livli-kebab',zh:'烤肉盤（含飲料）',local:'Gyrostallrik',en:'Gyros plate',price:110,currency:'SEK',source:'Livli 官方每週午餐菜單；當日價格待確認',sourceUrl:'https://www.livli.com/sundsvall/sv/veckans-luncher'};
window.LOFOTEN_MENUS['Huckleberry / 雞肉午餐']={id:'livli-huckleberry',zh:'雞胸配煎馬鈴薯',local:'Kycklingfilé med stekt potatis',en:'Chicken breast with fried potatoes',price:119,currency:'SEK',source:'Livli 官方每週午餐菜單；當日價格待確認',sourceUrl:'https://www.livli.com/sundsvall/sv/veckans-luncher'};
window.LOFOTEN_DINING_EVIDENCE[3].detail='Livli 商場午餐候選：Hello Kebab 110 SEK（雙人220）、Huckleberry 119 SEK（雙人238）；須領隊確認。于默奧 Orangeriet 145 SEK。';
