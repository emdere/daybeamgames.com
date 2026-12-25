'use strict';
// Packwild Wiki. No dependencies. Texts and numbers come from data-<lang>.js (written by tools/build.cjs).
// Addresses: #/  #/topics  #/<article>[/s2|/q3]  #/list-<list>  #/<list>/<item>  #/search?q=   and ?lang=tr|en before the #.
(()=>{
const $=id=>document.getElementById(id),main=$('main'),version=document.body.dataset.v;
const store={get(k){try{return localStorage.getItem('packwildWiki.'+k)}catch{return null}},set(k,v){try{localStorage.setItem('packwildWiki.'+k,v)}catch{}}};
const words={
 tr:{home:'Ana sayfa',topics:'Konular',creatures:'Yaratıklar',search:'Ara',ph:'Ara: şans, kömür, yaratık adı',popular:'Sık aranan sorular',lists:'Listeler',open:'Açılış',all:'Tümü',
  sorts:{def:'Nadirliğe göre',name:'Ada göre',pow:'Güçlüden zayıfa'},results:n=>n+' sonuç',clear:'Filtreyi temizle',none:'Sonuç bulunamadı.',tryIt:'Daha kısa bir kelime dene ya da konulara göz at.',
  suggest:'Bunları deneyebilirsin',related:'İlgili konular',updated:(d,v)=>'Oyun sürümü '+v+' · Güncelleme: '+d,privacy:'Gizlilik',site:'Daybeam Games',seeAll:'Listenin tamamı',how:'Nasıl çalışır',
  luck:'Şans seviyen',chance:'Bu kartın çıkma şansı',never:'Bu Şans seviyesinde çıkmaz.',from:n=>'Şans '+n+' seviyesinden itibaren çıkar.',one:n=>'Yaklaşık '+n+' pakette 1',avg:'Ortalama değerdir, garanti değildir. Şapkan ve şans iksirin dahil değildir.',
  sameTier:(n,t)=>t+' sınıfında '+n+' yaratık var, hepsinin şansı eşittir.',event:'Etkinlik yaratığıdır, paketten çıkmaz.',less:'Azalt',more:'Artır',lv:'Sv. ',kinds:{page:'Konu',sec:'Bölüm',faq:'Soru'},
  load:'Sayfa yüklenemedi. Bağlantını kontrol edip yeniden dene.',retry:'Yeniden dene',missing:'Bu sayfa bulunamadı.',skip:'İçeriğe geç',other:'English',langBtn:'EN',allTypes:'Bütün yerler',
  cardNote:'Kart, oyundaki kartın aynısıdır: yaratığın kendi gücü ve taktığın eşya. Alan Kartları ve takım bonusları dahil değildir.',
  stages:'Evrim kartları',slot:'Eşya seç',slotOn:n=>n+' takılı. Değiştir',pickTitle:'Karta eşya tak',gearRule:'Her kart tek eşya taşır. Her eşya her karta takılır, ama bir eşya aynı anda yalnızca bir kartta durur.',
  gearHow:'Kart Ekipmanı nasıl çalışır',gearLv:'Eşya seviyesi',remove:'Eşyayı çıkar',close:'Kapat',about:n=>n+' sayfası',onCard:'Kartta görünüşü',
  example:n=>n+' bu eşyayı takınca. Seviyeyi değiştirip bonusun nasıl büyüdüğüne bak.',tryOn:'Bu eşyayı yaratık kartlarında dene'},
 en:{home:'Home',topics:'Topics',creatures:'Creatures',search:'Search',ph:'Search: luck, coal, creature name',popular:'Popular questions',lists:'Lists',open:'Unlocks',all:'All',
  sorts:{def:'By rarity',name:'By name',pow:'Strongest first'},results:n=>n+(n===1?' result':' results'),clear:'Clear filters',none:'No results.',tryIt:'Try a shorter word or browse the topics.',
  suggest:'You could try these',related:'Related topics',updated:(d,v)=>'Game version '+v+' · Updated '+d,privacy:'Privacy',site:'Daybeam Games',seeAll:'See the full list',how:'How it works',
  luck:'Your Luck level',chance:'Chance of this card',never:'Does not drop at this Luck level.',from:n=>'Drops from Luck '+n+'.',one:n=>'About 1 in '+n+' packs',avg:'This is an average, not a guarantee. Your hat and Luck potion are not included.',
  sameTier:(n,t)=>'There are '+n+' '+t+' creatures, all with the same chance.',event:'An event creature. It does not come from packs.',less:'Less',more:'More',lv:'Lv. ',kinds:{page:'Topic',sec:'Section',faq:'Question'},
  load:'The page could not load. Check your connection and try again.',retry:'Try again',missing:'This page was not found.',skip:'Skip to content',other:'Türkçe',langBtn:'TR',allTypes:'All slots',
  cardNote:'This is the game\'s card: the creature\'s own power and the item you put on. Field Cards and team bonuses are not included.',
  stages:'Evolution cards',slot:'Choose an item',slotOn:n=>n+' equipped. Change',pickTitle:'Put an item on the card',gearRule:'A card holds one item. Every item fits every card, but an item sits on only one card at a time.',
  gearHow:'How Card Gear works',gearLv:'Item level',remove:'Take the item off',close:'Close',about:n=>n+' page',onCard:'On a card',
  example:n=>n+' wearing this item. Change the level to see the bonus grow.',tryOn:'Try this item on creature cards'}
};
const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const icons={home:svg('<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10"/>'),topics:svg('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>'),
 creatures:svg('<circle cx="6" cy="11" r="1.7"/><circle cx="10" cy="6.5" r="1.7"/><circle cx="14.5" cy="6.5" r="1.7"/><circle cx="18.3" cy="11" r="1.7"/><path d="M12 12c-3 0-5.4 3.2-5 5.4.4 2 2.600 1.900 5 1.900s4.600.1 5-1.900c.4-2.200-2-5.400-5-5.400z"/>'),search:svg('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>')};
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const data={};let lang,w,D,index=null;
window.WIKI_DATA=(l,d)=>{data[l]=d};

/* language */
function pickLang(){
 const asked=new URLSearchParams(location.search).get('lang')||store.get('lang');
 if(asked==='tr'||asked==='en')return asked;
 return (navigator.languages?.[0]||navigator.language||'en').toLowerCase().startsWith('tr')?'tr':'en'
}
const pending={};
const load=l=>data[l]?Promise.resolve():pending[l]??=new Promise((ok,bad)=>{const e=document.createElement('script');e.src='data-'+l+'.js?v='+version;e.onload=ok;e.onerror=()=>{e.remove();delete pending[l];bad(Error('load'))};document.head.append(e)});
async function setLang(l,save){
 lang=l;w=words[l];document.documentElement.lang=l;
 if(save){store.set('lang',l);const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',l);try{history.replaceState(history.state,'',u)}catch{}}}
 $('skip').textContent=w.skip;$('lang').textContent=w.langBtn;$('lang').setAttribute('aria-label',w.other);$('topSearch').innerHTML=icons.search+w.search;
 try{await load(l)}catch{main.innerHTML='<p class="none">'+w.load+'</p><button class="chip" id="retry">'+w.retry+'</button>';$('retry').onclick=()=>setLang(l,save);return}
 if(lang!==l)return;
 D=data[l];index=null;nav();route(false)
}
$('lang').onclick=()=>setLang(lang==='tr'?'en':'tr',true);
$('skip').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()};

/* number format */
const num=(n,d=2)=>n.toLocaleString(lang==='tr'?'tr-TR':'en-US',{maximumFractionDigits:d});
const pct=(v,d=2)=>lang==='tr'?'%'+num(v,d):num(v,d)+'%';
const chance=v=>v===0?pct(0):pct(v,v<.01?4:v<.1?3:2);
const date=s=>new Date(s+'T12:00:00').toLocaleDateString(lang==='tr'?'tr-TR':'en-GB',{day:'numeric',month:'long',year:'numeric'});

/* frame */
const pageOf=id=>D.pages.find(p=>p.id===id),groupName=id=>D.groups.find(g=>g.id===id)?.name||'';
function nav(){
 $('side').setAttribute('aria-label',w.topics);
 $('side').innerHTML=D.groups.map(g=>'<h2>'+g.name+'</h2>'+D.pages.filter(p=>p.group===g.id).map(p=>'<a href="#/'+p.id+'">'+p.title+'</a>').join('')).join('')+
  '<h2>'+w.lists+'</h2>'+Object.entries(D.lists).map(([id,l])=>'<a href="#/list-'+id+'">'+l.title+'</a>').join('');
 $('tabs').setAttribute('aria-label',w.home);
 $('tabs').innerHTML=[['home',''],['topics','topics'],['creatures','list-creatures'],['search','search']].map(([k,h])=>'<a href="#/'+h+'" data-tab="'+k+'">'+icons[k]+w[k]+'</a>').join('')
}
const foot=()=>'<footer class="foot"><p>'+w.updated(date(D.built),D.version)+'</p><a href="https://daybeamgames.com/">'+w.site+'</a><a href="https://daybeamgames.com/'+lang+'/privacy/">'+w.privacy+'</a></footer>';
const pageRow=p=>'<li><a href="#/'+p.id+'"><img src="'+p.icon+'" alt="" loading="lazy"><span>'+p.title+'<small>'+p.summary+'</small></span></a></li>';

/* home and topics */
function home(){
 const faces=(l,ids)=>'<span class="faces">'+ids.map(i=>'<img alt="" src="'+(D.lists[l].wideIcon||D.lists[l].items[i].img)+'">').join('')+'</span>';
 const picks={creatures:[0,100,142],'captain-gear':[0,20,66],'card-gear':[3,10,20],'field-cards':[0,12],regions:[0]};
 return ['Packwild Wiki','<div class="home"><div class="hero" role="img" aria-label="Packwild"></div><h1>Packwild Wiki</h1><p class="lead">'+D.home.lead+'</p>'+
  '<a class="bigSearch" href="#/search">'+icons.search+w.ph+'</a>'+
  '<h2 class="sec">'+w.popular+'</h2><ul class="rows">'+D.home.popular.map(p=>'<li><a href="#/'+p.page+'">'+p.text+'</a></li>').join('')+'</ul>'+
  '<h2 class="sec">'+w.topics+'</h2><div class="tiles">'+D.groups.map(g=>{const own=D.pages.filter(p=>p.group===g.id);return own.length?'<a class="tile" href="#/topics/'+g.id+'"><img src="'+own[0].icon+'" alt=""><span>'+g.name+'</span><small>'+own.map(p=>p.title).slice(0,3).join(', ')+'</small></a>':''}).join('')+'</div>'+
  '<h2 class="sec">'+w.lists+'</h2><div class="tiles">'+Object.entries(D.lists).map(([id,l])=>'<a class="tile" href="#/list-'+id+'">'+faces(id,picks[id]||[0])+'<span>'+l.title+'</span><small>'+l.items.length+'</small></a>').join('')+'</div></div>'+foot()]
}
const topics=()=>[w.topics,'<h1>'+w.topics+'</h1>'+D.groups.map(g=>{const own=D.pages.filter(p=>p.group===g.id);return own.length?'<h2 class="sec" id="'+g.id+'">'+g.name+'</h2><ul class="rows">'+own.map(pageRow).join('')+'</ul>':''}).join('')+
 '<h2 class="sec">'+w.lists+'</h2><ul class="rows">'+Object.entries(D.lists).map(([id,l])=>pageRow({id:'list-'+id,title:l.title,summary:l.summary,icon:l.items[0].img})).join('')+'</ul>'+foot()];

/* article: sections get ids s1, s2.. and questions q1, q2.. (same in both languages, so links survive a language change) */
function parse(p){
 if(p.dom)return p.dom;
 const t=document.createElement('template');t.innerHTML=p.body;
 t.content.querySelectorAll('h2').forEach((e,i)=>e.id='s'+(i+1));
 t.content.querySelectorAll('details.faq').forEach((e,i)=>e.id='q'+(i+1));
 return p.dom=t
}
function article(p){
 const heads=[...parse(p).content.querySelectorAll('h2')],info=[...(p.unlock?[[w.open,p.unlock]]:[]),...p.info];
 const lists=Object.entries(D.lists).filter(([,l])=>l.page===p.id);
 const near=[...new Set([...p.links.filter(l=>pageOf(l)),...D.pages.filter(x=>x.links.includes(p.id)).map(x=>x.id)])].map(pageOf).slice(0,5);
 return [p.title,'<p class="crumb"><a href="#/">'+w.home+'</a> › <a href="#/topics/'+p.group+'">'+groupName(p.group)+'</a></p>'+
  '<div class="head"><img src="'+p.icon+'" alt=""><h1>'+p.title+'</h1></div><p class="sum">'+p.summary+'</p>'+
  (info.length?'<dl class="facts">'+info.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>':'')+
  (heads.length>2?'<nav class="toc" aria-label="'+w.topics+'">'+heads.map(e=>'<a href="#/'+p.id+'/'+e.id+'">'+e.textContent+'</a>').join('')+'</nav>':'')+
  '<article class="art"></article>'+
  (lists.length?'<ul class="rows">'+lists.map(([id,l])=>pageRow({id:'list-'+id,title:l.title,summary:l.summary,icon:l.items[0].img})).join('')+'</ul>':'')+
  (near.length?'<h2 class="sec">'+w.related+'</h2><ul class="rows">'+near.map(pageRow).join('')+'</ul>':'')+foot(),()=>{
   main.querySelector('.art').append(document.importNode(parse(p).content,true));
   main.querySelectorAll('[data-widget="luck-odds"]').forEach(luckBox)
  }]
}

/* Luck level, remembered between pages */
const maxLuck=()=>D.luck.length,clampLuck=n=>Math.max(1,Math.min(maxLuck(),Math.round(n)||1));
let myLuck=+store.get('luck')||20;
function luckControl(el,draw){
 myLuck=clampLuck(myLuck);
 el.querySelector('.luckIn').innerHTML='<div class="luckTop"><label for="luckRange">'+w.luck+'</label><button type="button" data-d="-1" aria-label="'+w.less+'">−</button><output>'+myLuck+'</output><button type="button" data-d="1" aria-label="'+w.more+'">+</button></div><input type="range" id="luckRange" min="1" max="'+maxLuck()+'" value="'+myLuck+'">';
 const range=el.querySelector('input'),set=n=>{myLuck=clampLuck(n);store.set('luck',myLuck);range.value=myLuck;el.querySelector('output').textContent=myLuck;draw()};
 range.oninput=()=>set(+range.value);
 el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>set(myLuck+ +b.dataset.d));
 draw()
}
const oneIn=v=>{const n=100/v;return w.one(num(n<10?Math.round(n*10)/10:Math.round(n)))};
function luckBox(el){
 el.className='luck';el.innerHTML='<div class="luckIn"></div><ul class="odds"></ul><p>'+w.avg+'</p>';
 luckControl(el,()=>{const o=D.luck[myLuck-1],top=Math.max(...o);
  el.querySelector('.odds').innerHTML=o.map((v,i)=>'<li'+(v?'':' class="off"')+' style="--c:'+(i===10?'#6b7a96':D.colors[i])+'"><span>'+D.tiers[i]+'</span><span class="bar"><i style="width:'+(v?Math.max(1,v/top*100):0)+'%"'+(v?'':' hidden')+'></i></span><b>'+chance(v)+'</b></li>').join('')})
}

/* game cards: the markup of the game's card (hatch.js characterBoosterCard), album card (guide.js guideCard) and evolution strip.
   Texts, numbers and positions come from the game (lists.cjs cards, cardWords); the styles are the game's own, read by tools/cardkit.cjs.
   The wrappers copy the game's parent elements, so its selectors match. */
const deck={gear:-1,lv:1};
const scope=(page,cls,inner,html)=>'<div class="gcScope '+cls+'"><div class="gc-game"><div class="gc-scrim"><div class="gc-panel '+(page==='slot'?'dialogPanel':'pageView')+' routeWindow" data-page="'+page+'"><div class="gc-content">'+inner.replace('></',()=>'>'+html+'</')+'</div></div></div></div></div>';
const nfs={},nf=o=>nfs[D.card.locale+JSON.stringify(o)]??=new Intl.NumberFormat(D.card.locale,o);
// hatch.js hatchPower: compact from 1000 (app.js routeAmount), one decimal below
const power=v=>v>=1000?nf({notation:'compact',maximumFractionDigits:1}).format(v).replace(/\s/g,''):nf({minimumFractionDigits:1,maximumFractionDigits:v>0&&v<.1?2:1}).format(v);
const lvText=n=>D.card.lv.replace('{n}',n),gearOf=j=>D.lists['card-gear'].items[j],isEvent=x=>x.id===D.card.tanyeli;
const pc=v=>+(v*100).toFixed(3)+'%';
// The first idle frame, cut to its bounds, sits in the square where the game centres those bounds.
function framed(x,lazy,size=1){
 const [,l,t,r,b]=x.cd.sb,w=r-l,h=b-t,m=Math.max(w,h),o=(1-size)/2;
 return '<img class="pet" src="'+x.img+'" alt=""'+(lazy?' loading="lazy" decoding="async"':'')+' style="left:'+pc(o+size*(m-w)/2/m)+';top:'+pc(o+size*(m-h)/2/m)+';width:'+pc(size*w/m)+';height:'+pc(size*h/m)+'">'
}
function picture(x,k,lazy,size){
 const f=x.cd.st[k][4];
 if(f>0)return '<img class="pet evolved" src="img/c/'+x.id+'-'+f+'.webp" alt=""'+(lazy?' loading="lazy" decoding="async"':'')+' style="object-fit:contain'+(size?';left:1%;top:1%;width:98%;height:98%':'')+'">';
 if(f<0)return '<i class="pet '+(f===-1?'moonDrake':'sparkBadger')+'"></i>';
 return framed(x,lazy,size)
}
// gear-effects.js wearGear, with the anchor the game computed for this card
function worn(st,j){
 if(j<0)return '';
 const e=st[3],pos=st.length===8?'left:'+st[6]*e+'px;top:'+st[7]*e+'px':'left:calc(50% + min(100cqw,100cqh * '+st[6]+') * '+st[7]+');top:calc(50% + min(100cqh,100cqw / '+st[6]+') * '+st[8]+')';
 return '<img class="wornGear" alt="" src="img/k/'+j+'.webp" style="'+pos+'">'
}
function badge(j,lv){const g=gearOf(j);return '<span class="coachBadge '+g.rar+'"><img alt="" class="gearImg" src="'+g.img+'">'+(lv?'<small>'+lvText(lv)+'</small>':'')+'</span>'}
function gameCard(x,k,j,lv,tap,head){
 const c=D.card,st=x.cd.st[k],ev=isEvent(x),g=j>=0?gearOf(j):null;
 const item=g?badge(j,lv)+'<span><b>'+g.skill+'</b><em>'+g.name+'</em></span><strong>'+g.bt[lv-1]+c.dps+'</strong>':'<strong>＋</strong><span><b>'+c.skill+'</b><em>'+c.equip+'</em></span>';
 return '<div class="arrival'+(ev?' vjPrint dawn'+k:'')+'" data-phase="'+k+'" style="--rim:'+D.colors[x.k]+'">'+(ev?c.dawn[k][0]:'')+
  '<div class="cardTitle">'+(head?'<h1>':'')+'<b style="font-size:'+x.cd.fs+'px">'+x.name+'</b>'+(head?'</h1>':'')+'<span class="cardHp">'+c.hp+'<strong>'+st[0]+'</strong>'+c.heart+'</span></div>'+
  '<div class="cardWindow">'+(ev?c.dawn[k][1]:'')+'<span class="hatchArt" style="width:'+st[3]+'px;height:'+st[3]+'px">'+picture(x,k)+worn(st,j)+'</span></div>'+
  '<div class="cardRibbon"><span>'+lvText(1+20*k)+'</span><b>'+(ev?c.phases[k]:D.tiers[x.k])+'</b><span>#'+x.code+'</span></div>'+
  '<div class="cardAttack"><img alt="" class="ic" src="'+c.fist+'"><b>'+c.dmg+'</b><strong>'+(g?power(st[2]*(1+g.b[lv-1])):st[1])+'</strong> '+c.per+'</div>'+
  '<div class="cardSkill'+(g?' enabled':'')+'">'+item+(tap?'<u aria-hidden="true">›</u><button type="button" class="slotTap" aria-haspopup="dialog" aria-label="'+esc(g?w.slotOn(g.name):w.slot)+'"></button>':'')+'</div></div>'
}
const bigCard=(x,k,j,lv,tap,head)=>scope('slot','gcBig','<div class="upgradePreview"><div class="hatchStage evoStage foilFrame"></div></div>',gameCard(x,k,j,lv,tap,head));
// evolution.js decorate: the foil layers and sparkles of the card, lit as the game first lights it (light(.44,.5,0,0))
const seeded=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
let starPath;
function foil(card){
 const k=+card.dataset.phase,lit=.44;
 Object.entries({'--x':lit*100+'%','--y':'50%','--beam':123-146*lit+'%','--rx':'0deg','--ry':'0deg'}).forEach(([p,v])=>card.style.setProperty(p,v));
 if(card.classList.contains('vjPrint'))return;
 card.classList.add('type'+k);
 if(!k)return;
 if(k===3)card.insertAdjacentHTML('beforeend','<div class="glass">'+(D.card.gems?'<img alt="" class="foilGems" src="'+D.card.gems+'">':'')+'</div><div class="corners"><i></i><i></i><i></i><i></i></div>');
 const bed=k===3?card.querySelector('.glass'):card.querySelector('.cardWindow');
 bed.insertAdjacentHTML('beforeend','<div class="glaze"></div><canvas class="sparkfield" aria-hidden="true"></canvas>');
 if(k>1)card.insertAdjacentHTML('beforeend','<div class="foilSheen"></div>');
 const field=bed.querySelector('canvas'),rand=seeded(k*573),tints=['#fffdda','#adfeff','#ffe6ff','#c4fff6','#fff'],list=[];
 for(let j=0;j<D.card.particles[k];j++){
  const burst=j%7===0;let x=rand()*100,y=rand()*(k===3?75:100);
  if(burst&&x>24&&x<76)x=x<50?x*.38:100-(100-x)*.38;
  list.push({x,y,d:burst?7+rand()*12:rand()*3+.75,color:tints[j%5],phase:rand()*6.28,burst,square:j%4===0})
 }
 const wd=field.offsetWidth,ht=field.offsetHeight,scale=Math.min(3,(devicePixelRatio||1)*1.25),ctx=field.getContext('2d');
 if(!wd||!ht||!ctx)return;
 field.width=Math.round(wd*scale);field.height=Math.round(ht*scale);ctx.scale(scale,scale);
 starPath??=new Path2D('M0 -50L9 -15L17 -7L50 0L16 8L8 16L0 50L-9 15L-17 7L-50 0L-16 -7L-8 -16Z');
 for(const a of list){
  const glint=(1+Math.cos(a.phase+a.x*.065+lit*8))/2,r=a.d/2;
  ctx.save();ctx.translate(wd*a.x/100+r,ht*a.y/100+r);ctx.globalAlpha=.12+.88*glint**2;ctx.fillStyle=a.burst?'white':a.color;
  if(a.burst){const u=a.d*(.37+glint*.8)/100;ctx.scale(u,u);ctx.fill(starPath)}
  else if(a.square){ctx.rotate(Math.PI/4);ctx.fillRect(-r,-r,a.d,a.d)}
  else{ctx.shadowBlur=3*scale;ctx.shadowColor='#caffffbf';ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.fill()}
  ctx.restore()
 }
}
// guide.js guideCard for a discovered card at evolution k
function albumCard(x,k,lazy){
 const c=D.card,st=x.cd.st[k],f=st[4];
 return '<span class="tc stage'+k+(k?' holo':'')+'" style="--tint:'+D.colors[x.k]+'"><span class="inner"><span class="name"><b>'+x.name+'</b><span class="hp">'+st[0]+' ♥</span></span>'+
  '<span class="window"><span class="arenaArt">'+picture(x,k,lazy,.98)+'</span><span class="spark"></span></span>'+
  '<span class="tag"><span>'+lvText(1+20*k)+'</span><b>'+D.tiers[x.k]+'</b><span>'+x.code+'</span></span>'+
  '<span class="power"><span><img alt="" class="ic" src="'+c.fist+'">'+c.dmg+'</span><b>'+st[5]+' '+c.per+'</b></span>'+
  '<span class="skill">'+c.padlock+c.skill+'</span></span></span>'
}
const strip=(x,k)=>scope('species','gcStrip','<div class="evoDetail"><div class="evolutions"></div></div>',
 D.card.types.map((type,i)=>'<button type="button" class="evoCell guideForm" data-stage="'+i+'" aria-pressed="'+(i===k)+'">'+albumCard(x,i)+'<strong>'+lvText(1+20*i)+'</strong><small>'+type+'</small></button>').join(''));
// item level control shared by the picker and the item pages
const lvControl=lv=>'<div class="gearLv"><span>'+w.gearLv+'</span><button type="button" data-lv="-1" aria-label="'+w.less+'">−</button><output>'+lvText(lv)+'</output><button type="button" data-lv="1" aria-label="'+w.more+'">+</button></div>';
const maxGearLv=()=>gearOf(0).b.length,clampLv=n=>Math.max(1,Math.min(maxGearLv(),n));
function picker(){
 const l=D.lists['card-gear'];
 return '<dialog class="pick" aria-labelledby="pickH"><div class="pickHead"><h2 id="pickH">'+w.pickTitle+'</h2><button type="button" class="pickX" aria-label="'+w.close+'">×</button></div>'+
  '<p class="pickRule">'+w.gearRule+' <a href="#/card-gear">'+w.gearHow+'</a></p>'+lvControl(deck.lv)+
  '<button type="button" class="pickNone" data-j="-1">'+w.remove+'</button>'+
  l.filters.map((f,r)=>'<h3 style="--c:'+f[1]+'">'+f[0]+'</h3><ul class="pickList">'+l.items.filter(g=>g.k===r).map(g=>'<li><button type="button" data-j="'+g.id+'" aria-pressed="false"><span class="gcScope">'+badge(g.id)+'</span><span class="pn"><b>'+g.name+'</b><small>'+g.skill+'</small></span><strong></strong></button>'+
   '<a href="#/card-gear/'+g.id+'" aria-label="'+esc(w.about(g.name))+'">›</a></li>').join('')+'</ul>').join('')+'</dialog>'
}

/* collection lists */
const views={};
const colour=(l,x)=>{const c=l.filters?.[x.k]?.[1];return c==='#1f2937'?'#5b6b8c':c||'var(--line)'};
function listView(id){
 const l=D.lists[id],v=views[id]??={q:'',k:-1,ty:-1,sort:'def'},album=id==='creatures';
 const sorts=l.filters?Object.entries(w.sorts).filter(([k])=>k!=='pow'||['creatures','card-gear'].includes(id)):[];
 return [l.title,'<p class="crumb"><a href="#/">'+w.home+'</a> › <a href="#/'+l.page+'">'+(pageOf(l.page)?.title||'')+'</a></p><h1>'+l.title+'</h1><p class="sum">'+l.summary+'</p>'+
  '<div class="tools"><div class="find"><input type="search" id="find" enterkeyhint="search" autocomplete="off" placeholder="'+w.search+'" aria-label="'+w.search+'" value="'+esc(v.q)+'">'+
  (l.types?'<select id="types" aria-label="'+w.allTypes+'"><option value="-1">'+w.allTypes+'</option>'+l.types.map((t,i)=>'<option value="'+i+'"'+(v.ty===i?' selected':'')+'>'+t+'</option>').join('')+'</select>':
   sorts.length?'<select id="sort" aria-label="'+w.sorts.def+'">'+sorts.map(([k,t])=>'<option value="'+k+'"'+(v.sort===k?' selected':'')+'>'+t+'</option>').join('')+'</select>':'')+'</div>'+
  (l.filters?'<div class="chips">'+[[w.all],...l.filters].map((f,i)=>'<button type="button" class="chip" data-k="'+(i-1)+'" aria-pressed="'+(v.k===i-1)+'">'+(i?'<i style="--c:'+colour(l,{k:i-1})+'"></i>':'')+f[0]+'</button>').join('')+'</div>':'')+'</div>'+
  '<div class="count"><span role="status"></span><button type="button" id="clear" hidden>'+w.clear+'</button></div>'+
  (album?scope('book','gcAlbum','<div class="guideGrid albumGrid"></div>',''):'<div class="grid'+(l.items[0].tall?' tall':'')+(l.items[0].wide?' wideGrid':'')+'"></div>')+foot(),()=>{
   const grid=main.querySelector(album?'.albumGrid':'.grid');
   const draw=()=>{
    const q=fold(v.q.trim()),items=l.items.filter(x=>(v.k<0||x.k===v.k)&&(v.ty<0||x.ty===v.ty)&&(!q||fold(x.name+' '+x.sub+' '+x.rows.map(r=>r[1]).join(' ')).includes(q)));
    if(v.sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name,lang));else if(v.sort==='pow')items.sort((a,b)=>b.n-a.n);else items.sort((a,b)=>(a.k??0)-(b.k??0)||a.id-b.id);
    v.order=items.map(x=>x.id);
    grid.innerHTML=items.map(x=>album?'<a class="tcLink" href="#/creatures/'+x.id+'">'+albumCard(x,0,true)+'</a>':
     '<a class="card" style="--c:'+colour(l,x)+'" href="#/'+id+'/'+x.id+'"><img src="'+x.img+'" alt="" loading="lazy"'+(x.inv?' class="inv"':'')+'><b>'+x.name+'</b><small>'+x.sub+'</small></a>').join('');
    main.querySelector('.count span').textContent=w.results(items.length);
    $('clear').hidden=!(v.q||v.k>=0||v.ty>=0);
    main.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===v.k))
   };
   $('find').oninput=e=>{v.q=e.target.value;draw()};
   $('find').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
   if($('types'))$('types').onchange=e=>{v.ty=+e.target.value;draw()};
   if($('sort'))$('sort').onchange=e=>{v.sort=e.target.value;draw()};
   main.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{v.k=+b.dataset.k;draw()});
   $('clear').onclick=()=>{v.q='';v.k=v.ty=-1;$('find').value='';if($('types'))$('types').value='-1';draw()};
   draw()
  }]
}
// Creature page: the big card, the evolution strip that switches it and the item picker behind the slot row.
function creatureCard(x){
 const slot=main.querySelector('.bigSlot'),dlg=main.querySelector('dialog.pick'),cells=[...main.querySelectorAll('.evoCell')];let k=0;
 const draw=focus=>{slot.innerHTML=bigCard(x,k,deck.gear,deck.lv,true,true);foil(slot.querySelector('.arrival'));const tap=slot.querySelector('.slotTap');tap.onclick=open;if(focus)tap.focus()};
 const rows=()=>{dlg.querySelector('output').textContent=lvText(deck.lv);
  dlg.querySelectorAll('[data-j]').forEach(b=>{const j=+b.dataset.j;b.setAttribute('aria-pressed',j===deck.gear);if(j>=0)b.querySelector('strong').textContent=gearOf(j).bt[deck.lv-1]+D.card.dps});
  dlg.querySelector('.pickNone').disabled=deck.gear<0;dlg.classList.toggle('has',deck.gear>=0)};
 function open(){rows();dlg.showModal();(dlg.querySelector('[aria-pressed=true]')||dlg.querySelector('.pickX')).focus()}
 cells.forEach(b=>b.onclick=()=>{k=+b.dataset.stage;cells.forEach(o=>o.setAttribute('aria-pressed',o===b));draw()});
 dlg.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{deck.gear=+b.dataset.j;dlg.close();draw(true)});
 dlg.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{deck.lv=clampLv(deck.lv+ +b.dataset.lv);rows();draw()});
 dlg.querySelector('.pickX').onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 dlg.onclose=()=>slot.querySelector('.slotTap')?.focus({preventScroll:true});
 draw()
}
// Card Gear page: the first creature wearing this item, at a level the reader picks
function gearExample(ex,j,lv){
 const slot=main.querySelector('.bigSlot'),out=main.querySelector('.gearLv output');
 const draw=()=>{slot.innerHTML=bigCard(ex,0,j,lv,false,false);foil(slot.querySelector('.arrival'));out.textContent=lvText(lv)};
 main.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=clampLv(lv+ +b.dataset.lv);draw()});
 main.querySelector('.tryOn').onclick=()=>{deck.gear=j;deck.lv=lv};
 draw()
}
function item(id,n){
 const l=D.lists[id],x=l.items.find(y=>y.id===n);if(!x)return;
 const order=views[id]?.order?.includes(n)?views[id].order:[...l.items].sort((p,q)=>(p.k??0)-(q.k??0)||p.id-q.id).map(y=>y.id),at=order.indexOf(n),near=[order[at-1],order[at+1]].map(i=>l.items.find(y=>y.id===i));
 const facts='<dl class="facts">'+x.rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>',beast=id==='creatures',tier=l.filters?.[x.k]?.[0];
 const link=(y,k)=>y?'<a href="#/'+id+'/'+y.id+'">'+(k?y.name+(x.wide?'':'<img src="'+y.img+'" alt="">'):(x.wide?'':'<img src="'+y.img+'" alt="">')+y.name)+'</a>':'<span style="flex:1"></span>';
 let top=x.wide?'<div class="scene"><img class="bg'+(x.inv?' inv':'')+'" src="'+x.img+'" alt=""><img class="who" src="'+x.leaderImg+'" alt="'+esc(x.rows[1][1])+'"></div>':
  beast?'<div class="cardCol"><div class="bigSlot">'+bigCard(x,0,deck.gear,deck.lv,true,true)+'</div><h2 class="sec stripH">'+w.stages+'</h2>'+strip(x,0)+'<p class="cardNote">'+w.cardNote+'</p>'+picker()+'</div>':
  '<div><div class="big'+(x.tall?' tall':'')+'" style="--c:'+colour(l,x)+'"><div class="name"><h1>'+x.name+'</h1><span class="pill">'+tier+'</span></div><div class="pic"><img id="pic" src="'+x.img+'" alt="'+esc(x.name)+'"></div></div></div>';
 let info=(x.wide?'<h1>'+x.name+'</h1>':'')+facts;
 if(beast){
  const same=l.items.filter(y=>y.k===x.k&&!y.ev).length;
  info+=x.ev?'<p>'+w.event+' <a href="#/adventure">'+(pageOf('adventure')?.title||'')+'</a></p>':'<div class="luck"><b>'+w.chance+'</b><div class="luckIn"></div><div class="luckTop"><output class="res" style="text-align:left"></output></div><p class="say"></p><p>'+w.sameTier(same,tier)+'</p></div>';
  info+='<div class="tableWrap"><table><caption>'+(lang==='tr'?'Seviyeye göre hasar (saniyede)':'Damage by level (per second)')+'</caption><tbody>'+x.lv.map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td></tr>').join('')+'</tbody></table></div>'
 }
 const ex=D.lists.creatures.items[0],gearLv=id==='card-gear'?clampLv(deck.gear===n?deck.lv:1):0;
 if(gearLv)info+='<h2 class="sec">'+w.onCard+'</h2><p>'+w.example(ex.name)+'</p><div class="bigSlot">'+bigCard(ex,0,n,gearLv,false,false)+'</div>'+lvControl(gearLv)+
  '<ul class="rows"><li><a href="#/creatures/'+ex.id+'" class="tryOn">'+w.tryOn+'</a></li></ul>';
 if(x.note)info+='<p>'+x.note+'</p>';
 if(x.wild)info+='<h2 class="sec">'+D.wild+'</h2><p>'+D.wildNote+'</p><div class="grid">'+x.wild.map(i=>D.lists.creatures.items[i]).map(y=>'<a class="card" style="--c:'+colour(D.lists.creatures,y)+'" href="#/creatures/'+y.id+'"><img src="'+y.img+'" alt="" loading="lazy"><b>'+y.name+'</b><small>'+y.sub+'</small></a>').join('')+'</div>';
 return [x.name,'<p class="crumb"><a href="#/list-'+id+'">'+l.title+'</a> › '+(pageOf(l.page)?'<a href="#/'+l.page+'">'+w.how+'</a>':'')+'</p><div class="show">'+top+'<div>'+info+'</div></div><div class="pair">'+link(near[0],0)+link(near[1],1)+'</div>'+foot(),()=>{
  if(beast)creatureCard(x);
  if(gearLv)gearExample(ex,n,gearLv);
  const box=main.querySelector('.luck');
  if(box)luckControl(box,()=>{
   const same=l.items.filter(y=>y.k===x.k&&!y.ev).length,v=D.luck[myLuck-1][x.k]/same,first=D.luck.findIndex(o=>o[x.k]>0)+1;
   box.querySelector('.res').textContent=v?chance(v):'–';
   box.querySelector('.say').textContent=v?oneIn(v):(myLuck<first?w.never+' '+w.from(first):w.never)
  })
 }]
}

/* search: folded letters (ş=s, ı=i ..), word starts first, then shorter stems for Turkish suffixes, then one wrong letter */
const map={'ı':'i','İ':'i','I':'i','ş':'s','ğ':'g','ü':'u','ö':'o','ç':'c','â':'a','î':'i','û':'u'};
const fold=s=>{let o='';for(const c of s){const m=map[c]||map[c.toLowerCase()]||c.toLowerCase();o+=m.length===c.length?m:c}return o};
const skipWords=new Set('nasil nedir ne neden nerede nereden icin mi mu bir ve ile bu how to the is what do does i a an of in get where when my can'.split(' '));
function build(){
 const docs=[],add=(kind,url,title,sub,text,tags,img,base)=>docs.push({kind,url,title,sub,text,img,base,ft:fold(title),fx:fold(text),fg:fold(tags||'')});
 for(const p of D.pages){
  const t=parse(p).content,intro=[];let sec=null;const secs=[];
  for(const e of t.children){
   if(e.matches('details.faq'))add('faq','#/'+p.id+'/'+e.id,e.querySelector('summary').textContent,p.title,e.querySelector('p')?.textContent||'','',p.icon,4);
   else if(e.tagName==='H2')secs.push(sec={id:e.id,title:e.textContent,text:[]});
   else (sec?sec.text:intro).push([...e.querySelectorAll('td,th,li,p,summary')].filter(x=>!x.querySelector('td,th,li,p')).map(x=>x.textContent).join(' · ')||e.textContent)
  }
  add('page','#/'+p.id,p.title,groupName(p.group),[p.summary,p.unlock,...p.info.map(r=>r.join(': ')),...intro].join(' ').replace(/<[^>]+>/g,''),p.tags,p.icon,26);
  for(const x of secs)if(x.text.length)add('sec','#/'+p.id+'/'+x.id,x.title,p.title,x.text.join(' '),p.title,p.icon,0)
 }
 for(const id in D.lists){const l=D.lists[id];
  add('page','#/list-'+id,l.title,w.lists,l.summary,'',l.items[0].img,6);
  for(const x of l.items)add('item','#/'+id+'/'+x.id,x.name,l.title.split(' ').length>4?x.sub:l.title+' · '+x.sub,x.rows.map(r=>r.join(': ')).join(' · '),'',x.img,1)
 }
 return docs
}
const starts=(text,q)=>{let i=-1;while((i=text.indexOf(q,i+1))>=0)if(!i||!/[a-z0-9]/.test(text[i-1]))return i;return -1};
function score(d,q){
 let i=starts(d.ft,q),n=0;
 if(i>=0){const end=d.ft[i+q.length];n=(i===0?70:50)+(end===undefined||!/[a-z0-9]/.test(end)?35:0)}
 else if(q.length>2&&d.ft.includes(q))n=22;
 const g=starts(d.fg,q);
 if(g>=0)n=Math.max(n,d.kind!=='page'?6:/[a-z0-9]/.test(d.fg[g+q.length]||'')?40:80);
 if(!n){if(starts(d.fx,q)>=0)n=8;else if(q.length>3&&d.fx.includes(q))n=3}
 return n
}
function near(a,b){ // one wrong, missing, extra or swapped letter
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function find(text){
 index??=build();
 let q=fold(text).split(/[^a-z0-9×+%]+/).filter(Boolean);const useful=q.filter(x=>!skipWords.has(x));if(useful.length)q=useful;
 if(!q.length)return {hits:[],q};
 const run=(terms,all)=>index.map(d=>{let n=0,miss=0;for(const t of terms){const v=Math.max(...t.map((x,i)=>score(d,x)*(i?.6:1)));if(v)n+=v;else miss++}return {d,n:miss&&(all||miss===terms.length)?0:n/(1+miss*2)+d.base}}).filter(x=>x.n>d0(x)).sort((a,b)=>b.n-a.n);
 const d0=x=>x.d.base;
 const stems=t=>{const o=[t];for(let k=1;k<=4&&t.length-k>=4;k++)o.push(t.slice(0,-k));return o};
 let hits=run(q.map(t=>[t]),true),used=q;
 if(hits.length<3){const more=run(q.map(stems),true);if(more.length>hits.length){hits=more;used=q.flatMap(stems)}}
 if(!hits.length){
  const all=new Set(index.flatMap(d=>(d.ft+' '+d.fg).split(/[^a-z0-9]+/)));
  const fixed=q.map(t=>t.length<4?[t]:[t,...[...all].filter(x=>near(t,x)||x.length>t.length&&near(t,x.slice(0,t.length)))]);
  hits=run(fixed,true);used=fixed.flat()
 }
 if(!hits.length&&q.length>1){hits=run(q.map(stems),false);used=q.flatMap(stems)}
 return {hits,q:used}
}
function light(text,q,room){
 const f=fold(text);let at=-1;
 for(const t of q){at=starts(f,t);if(at>=0)break}
 let from=0;if(room&&text.length>room&&at>40){from=text.lastIndexOf(' ',at-28)+1}
 const part=room?text.slice(from,from+room):text,pf=fold(part),marks=[];
 for(const t of q){if(t.length<2)continue;let i=-1;while((i=pf.indexOf(t,i+1))>=0)if((!i||!/[a-z0-9]/.test(pf[i-1]))&&!marks.some(m=>i<m[1]&&i+t.length>m[0]))marks.push([i,i+t.length])}
 let o='',p=0;for(const [a,b] of marks.sort((x,y)=>x[0]-y[0])){o+=esc(part.slice(p,a))+'<mark>'+esc(part.slice(a,b))+'</mark>';p=b}
 return (from?'… ':'')+o+esc(part.slice(p))+(room&&from+room<text.length?' …':'')
}
function searchView(q){
 return [w.search,'<div class="searchBox"><div class="find"><input type="search" id="q" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+w.ph+'" aria-label="'+w.search+'" value="'+esc(q)+'"></div></div><div id="found"></div>',()=>{
  const input=$('q'),draw=()=>{
   const text=input.value.trim();
   if(!text){$('found').innerHTML='<h2 class="sec">'+w.suggest+'</h2><ul class="rows">'+D.home.popular.map(p=>'<li><a href="#/'+p.page+'">'+p.text+'</a></li>').join('')+'</ul>';return}
   const r=find(text),hits=r.hits.slice(0,40);
   $('found').innerHTML=hits.length?'<p class="count" role="status" style="margin:4px 0 0">'+w.results(r.hits.length)+'</p><ul class="results">'+hits.map(({d})=>'<li><a href="'+d.url+'"><img src="'+d.img+'" alt="" loading="lazy"><span><b>'+light(d.title,r.q)+'</b><em>'+(w.kinds[d.kind]?w.kinds[d.kind]+' · ':'')+d.sub+'</em><small>'+light(d.text,r.q,d.kind==='item'?90:120)+'</small></span></a></li>').join('')+'</ul>':
    '<p class="none" role="status">'+w.none+'</p><p>'+w.tryIt+'</p><ul class="rows">'+D.groups.map(g=>'<li><a href="#/topics/'+g.id+'">'+g.name+'</a></li>').join('')+'</ul>'
  };
  let wait;
  input.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>{replaceHash('#/search'+(input.value.trim()?'?q='+encodeURIComponent(input.value.trim()):''));draw();scrollTo(0,0)},90)};
  input.onkeydown=e=>{if(e.key==='Enter')input.blur()};
  draw();if(!q)input.focus({preventScroll:true})
 }]
}

/* router: remembers the scroll position of each history entry, so Back returns to the same place */
let current=null,places={},entry=null,stamp=0;
const key=()=>history.state?.wiki;
function replaceHash(h){try{history.replaceState(history.state,'',h)}catch{}current=h}
function route(isMove=true){
 if(!D)return;
 const hash=location.hash||'#/',[path,query='']=hash.slice(1).split('?'),parts=path.split('/').filter(Boolean),[a,b]=parts;
 if(isMove&&current!==null&&entry)places[entry]=scrollY0;
 let id=key(),back=!!id;
 if(!id){id=Date.now().toString(36)+(++stamp);try{history.replaceState({wiki:id},'')}catch{}}
 entry=id;current=hash;
 let v,p;
 if(!a)v=home();
 else if(a==='topics')v=topics();
 else if(a==='search')v=searchView(new URLSearchParams(query).get('q')||'');
 else if(a.startsWith('list-')&&D.lists[a.slice(5)])v=listView(a.slice(5));
 else if(D.lists[a]&&/^\d+$/.test(b||''))v=item(a,+b);
 else if(D.lists[a]&&!pageOf(a))v=listView(a);
 else if(p=pageOf(a))v=article(p);
 v??=[w.missing,'<h1>'+w.missing+'</h1><ul class="rows">'+D.home.popular.map(x=>'<li><a href="#/'+x.page+'">'+x.text+'</a></li>').join('')+'</ul>'];
 const [title,html,ready]=v;
 document.title=a?title+' · Packwild Wiki':'Packwild Wiki';
 main.innerHTML=html;ready?.();
 const tab=!a?'home':a==='search'?'search':a==='list-creatures'||a==='creatures'?'creatures':'topics';
 document.querySelectorAll('.tabs a').forEach(e=>e.dataset.tab===tab?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
 document.querySelectorAll('.side a').forEach(e=>e.getAttribute('href')==='#/'+a?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
 const target=b&&(p||a==='topics')&&document.getElementById(b);
 if(target)target.open=target.tagName==='DETAILS'?true:undefined;
 if(isMove&&back&&places[id]!==undefined)scrollTo(0,places[id]);
 else if(target){target.scrollIntoView();target.classList.add('flash')}
 else if(isMove)scrollTo(0,0);
 scrollY0=scrollY;
 if(isMove&&a!=='search')main.focus({preventScroll:true})
}
let scrollY0=0;
addEventListener('scroll',()=>{scrollY0=scrollY},{passive:true});
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('hashchange',()=>{if(location.hash!==current||key()!==entry)route()});
setLang(pickLang(),!!new URLSearchParams(location.search).get('lang'))
})();
