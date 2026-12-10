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

const travelerNotes={"Drottninggatan": "皇后大街是斯德哥爾摩主要步行購物街。站在行人區順街取景，以店窗燈光與街道消失點構圖；不要走遠。", "Sergels torg": "賽格爾廣場的玻璃方尖碑與黑白幾何廣場是現代都市設計代表。由廣場公共邊緣取景，利用幾何地面與夜間燈光。", "Stortorget": "耶夫勒中央廣場是城市公共生活核心；從廣場外緣拍建築立面，避開積雪車道。", "Berggrenska gården": "傳統木造庭院呈現瑞典地方城市尺度；從允許通行的入口取景，木窗與門框作前景。", "Stenstan": "1888年大火後松茲瓦爾以石造建築重建。沿公共人行道仰拍華麗立面，選街角構圖。", "Västerbottens museum": "于默奧地方博物館呈現北瑞典生活與文化；室內留意生活器物與傳統工藝，拍攝依館規。", "Sara kulturhus": "文化中心以大型木構造聞名，欣賞木材與現代城市建築的結合。從公共廣場仰拍木構立面，保留街道尺度。", "Nordanå": "地方文化園區，從公共步道欣賞木造建築；時間不足不另前往。", "Bonnstan": "歷史教堂村的木屋反映遠地居民赴教堂聚會的生活。以屋列形成透視，尊重住宅私域。", "Gammelstads kyrkstad / Gammelstad Church Town": "世界文化遺產教堂村，昔日遠方居民赴教堂時住在小木屋。從公開巷道拍紅屋與白雪，勿進私人院落。", "Abisko nationalpark / Abisko National Park": "北極圈山谷與托訥湖景觀值得觀察，冬日天光低。只在領隊允許的平坦區域，將山脈與天空並置；不踏湖冰。", "Lofotr Vikingmuseum / Lofotr Viking Museum": "博物館以維京時代大型長屋遺址及重建長屋呈現北方首領生活。從入口公共空間拍長屋輪廓，室內欣賞火塘、工藝及生活展示。", "Svinøya": "斯沃爾韋爾漁業歷史島區，紅色漁屋與港灣是重點。從公共岸邊以漁屋為前景、海山為背景，不上濕滑碼頭。", "Gunnar Berg Gallery": "以羅浮敦漁業及地方景觀畫作為觀察重點；開放未確認，不繞路。", "Galleri Dagfinn Bakke": "地方藝術家的北方景觀與海岸題材值得看；若開放再入內，攝影先詢問。", "Å i Lofoten": "道路末端的漁村保存鱈魚漁業生活痕跡。站在村內平坦公共步道拍紅漁屋與山峰，勿走結冰岸邊。", "Reine": "漁村依海灣與尖峰山體展開。由領隊指定的公共停留點朝港灣拍攝，紅屋作前景；不登 Reinebringen。", "Engelskmannsbrygga": "歷史港邊建築中的工藝及地方藝術選物。從公共港邊拍木造外觀，入內前確認開門。", "Galleri Lofoten": "欣賞北方光線、漁民及海岸風景的藝術表現；冬季開放先查，勿特意繞行。", "Kaviarfabrikken": "舊魚卵加工廠轉型為當代藝術空間。從公共路面拍工業建築與海岸對比；展覽與開放待查。", "Polar Park": "觀察北方動物及其環境，保持距離、遵守園方指示。隔著允許的觀察區拍攝，不敲玻璃、不引誘動物。", "Tromsøbrua / Tromsø Bridge": "跨海橋連接市區與對岸。由安全的市中心公共岸邊拍橋線與山景，不為取景走入車道。", "Ishavskatedralen / Arctic Cathedral": "三角形現代教堂是特羅姆瑟地標。從入口公共區域或市區對岸取景，利用三角輪廓與藍調天空。", "Storgata": "市中心商業街，留意木屋、櫥窗與冬季燈光。由人行區順街拍攝，注意冰面。", "Tromsø domkirke / Tromsø Cathedral": "市中心木造教堂，與北極教堂不同。從公共廣場拍木造尖塔與周邊街景，入內依開放。", "Tromsø harbour": "北方海運與漁業城市的港灣。從市區公共岸邊看船、海峽與山景；不踏結冰碼頭。", "Polarmuseet / The Polar Museum": "從北極狩獵、探險與海洋歷史理解城市；僅在時間充足時參觀，館內依攝影規則。", "Københavns Rådhus / Copenhagen City Hall": "市政廳廣場的紅磚建築與鐘塔反映丹麥城市歷史。從廣場公共區域取全景。", "Christiansborg Slot": "王宮建築群也是丹麥國會等機構所在地。從公開廣場欣賞立面與塔樓，勿進管制區。", "Amalienborg": "王室宮殿環繞八角廣場。從公共開放區取對稱構圖，不靠近警衛。", "Nyhavn": "昔日商港的彩色屋列與運河是經典景觀。沿公共岸邊斜拍屋列及船隻，注意自行車。", "Den Lille Havfrue / The Little Mermaid": "安徒生童話衍生的城市雕像。從平坦公共岸邊以雕像與海面構圖，不攀岩。", "Gefionspringvandet": "噴泉雕塑呈現北歐神話中的葛菲昂。從公共步道拍群像與水池；冬季可能停水。", "北京鼓楼 / Beijing Drum Tower": "北京中軸線的報時建築。由公開廣場拍紅色立面與屋檐，避免穿越車流。", "宏恩观 / Hong’en Guan": "胡同中的歷史院落，觀察屋檐與街巷尺度；入內及攝影依現場開放。", "宝钞胡同 / Baochao Hutong": "老城生活街巷，沿公共路面拍門樓、灰磚及街景，不拍私人院內。", "妙应寺白塔 / White Pagoda of Miaoying Temple": "元代藏式白塔是北京重要歷史地標。由公開街巷以灰磚與白塔形成對比，不進私人屋頂。", "宫门口东岔 / Gongmenkou Dongcha": "白塔周邊胡同，沿公共道路找白塔與灰磚屋檐同框；不要阻塞居民通行。", "东夹道 / Dongjiadao": "白塔周邊小巷，觀察老城屋檐與塔身的空間關係；不進私人院落。", "安平巷 / Anpingxiang": "以胡同街景與生活細節為主，若未能看見白塔不必繞路。", "Åhléns City": "瑞典百貨，適合比較生活用品、家居及設計選物；營業以店方為準。", "Hemslöjden": "留意瑞典手工藝、紡織及木器；分店與營業需確認。", "DUÅ": "以地方食材及食品選物為主；可看果醬、零食與可攜帶伴手禮，入境限制先確認。", "Eljest": "地方設計選物候選，留意北瑞典風格；分店及營業先查。", "Illums Bolighus": "丹麥設計百貨，適合看燈具、餐瓷及家居；不必購買大型商品。", "HAY House": "當代丹麥設計選物，留意色彩、文具與小型家用品。", "Royal Copenhagen": "丹麥瓷器品牌，欣賞手繪藍白花紋；分店與營業先確認。", "Krambua": "漁村選物候選，優先小型地方工藝或紀念品；開放未確認。"};
for(const p of window.LOFOTEN_POIS){if(travelerNotes[p.name])p.note=[p.note,travelerNotes[p.name]].filter(Boolean).join("｜");}

window.LOFOTEN_POIS.push(...[{"day": 1, "type": "restaurant", "name": "凱盛興豐國際酒店中餐廳", "city": "北京 順義區天竺鎮天柱東路2號", "note": "若入住此飯店，優先詢問前台中餐廳晚餐；營業時間及菜價未公開確認，預留每人30–80元。", "source": "https://s.visitbeijing.com.cn/index.php/hotel/101009647"}, {"day": 1, "type": "restaurant", "name": "牛肉板麵·香河肉餅（天柱東路店）", "city": "北京 順義區天竺地區天柱東路12號", "note": "牛肉板麵、香河肉餅；預留每人20–40元，非店價；營業時間未確認，請前台核對後再出門。", "source": "https://hk.trip.com/restaurant/china/beijing/detail/restaurant-133776339/"}, {"day": 2, "type": "restaurant", "name": "大海碗·京菜炸醬麵（故宮店）", "city": "北京 東華門大街52號", "note": "炸醬麵、糖油餅；北京旅遊網2025年6月資料：10:30–21:30，人均約60元，兩人約120元；當天若需繞路或排隊則取消。", "source": "https://www.visitbeijing.com.cn/article/4MyOFNG978q"}, {"day": 2, "type": "restaurant", "name": "河沿肉餅（東華門店）", "city": "北京 北河沿大街159-2號", "note": "烤鴨肉餅、酸辣湯；北京旅遊網2025年6月資料：10:30–21:00，人均約60元，兩人約120元；只在返程時間足夠時選用。", "source": "https://www.visitbeijing.com.cn/article/4MyOFNG978q"}, {"day": 2, "type": "cafe", "name": "故宮角樓咖啡（神武門店）", "city": "北京 景山前街4號神武門西圍房", "note": "宮廷風熱飲與甜點；北京旅遊網2025年6月資料：08:30–17:30，人均約40元；營業以現場為準。", "source": "https://www.visitbeijing.com.cn/article/4MyOFNG978q"}]);

const cultureStories={"Stortorget": "耶夫勒在中世紀取得城市地位，後來依波羅的海貿易與工業發展。中央廣場連接商業與市民生活，冬季可留意瑞典聖誕布置。", "Stenstan": "木材貿易使松茲瓦爾在十九世紀富裕起來，1888年火災促成以石材重建市中心，富商留下的立面裝飾記錄了工業時代。", "Sergels torg": "廣場以瑞典雕塑家 Johan Tobias Sergel 命名，黑白幾何地面及玻璃方尖碑是戰後城市改造的代表。", "Sara kulturhus": "2021年啟用的文化中心將圖書館、劇院及酒店整合進大型木構建築，反映當地林業與當代永續建築的關係。", "Gammelstads kyrkstad / Gammelstad Church Town": "1996年列入世界遺產。遠地信徒因長途交通困難在教堂旁設置小木屋，宗教節日才集中居住，形成北瑞典獨特聚落。", "Abisko nationalpark / Abisko National Park": "1909年設立的瑞典早期國家公園之一，湖泊、峽谷與山地景觀呈現北方冰川地貌，也是薩米文化所在的廣大地區。", "Lofotr Vikingmuseum / Lofotr Viking Museum": "博格發現大型維京長屋遺址，重建長屋展示北方首領的生活、工藝和宴飲文化，讓旅人理解漁業之外的農耕與貿易歷史。", "Å i Lofoten": "漁村過去依冬季鱈魚捕撈和風乾魚貿易維生，紅色漁屋與加工設施反映季節性漁業的聚落結構。", "Reine": "港灣庇護漁船，周邊山勢限制住宅與道路的分布。傳統漁屋與現代旅遊並存，展現羅浮敦從捕魚到觀光的轉變。", "Ishavskatedralen / Arctic Cathedral": "1965年落成，由 Jan Inge Hovig 設計，三角形結構與彩色玻璃形成鮮明的現代北方地標。", "Nyhavn": "十七世紀開鑿的運河曾是商船停靠地，彩色排屋記錄港口生活。安徒生曾在新港居住，今日成為城市休憩場所。", "妙应寺白塔 / White Pagoda of Miaoying Temple": "元代白塔由尼泊爾工匠阿尼哥參與設計建造，是北京元代都城及跨地域佛教藝術交流的重要見證。"};
for(const p of window.LOFOTEN_POIS){if(cultureStories[p.name])p.history=cultureStories[p.name];if(p.day===3&&p.name==='Drottninggatan'){p.note='耶夫勒市中心街道，沿公共人行道觀察街景與櫥窗；不是斯德哥爾摩皇后大街。';}}
