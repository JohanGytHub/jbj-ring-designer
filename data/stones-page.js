/* STONE BUILDER, version 2026-12-31d: the screens of stones.html. No values here: names, rules and words come from /stone-config, prices from /stone-estimate. Customers see no price;
   staff (?staff, signed in) see every price. A setting of the price service (customer_prices) can show customers a price range.
   The ring arrives as the Ring Builder's own design link (?design=..., unchanged) and goes back the same way. The stones travel beside it: ?stones= in this page's address
   and localStorage "jbj-stones-1", which data/add-stones.js reads in the Ring Builder. */
(async function(){
'use strict';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),KEY='jbj-stones-1',LOOK=window.JBJ_STONE_LOOKS,W=window;
const API=/^(127\.|localhost$)/.test(location.hostname)?location.origin:document.querySelector('meta[name=stone-service]').content;
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))),dec=s=>JSON.parse(decodeURIComponent(escape(atob(String(s).replace(/ /g,'+')))));
const clone=o=>JSON.parse(JSON.stringify(o)),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
let cfg;
const timed=(u,ms,o)=>{const w=new AbortController(),x=setTimeout(()=>w.abort(),ms);return fetch(u,{...o,signal:w.signal}).then(async r=>{const a=await r.json().catch(()=>({}));return{status:r.status,json:async()=>a}}).finally(()=>clearTimeout(x))};   // a request that hangs counts as no answer
try{cfg=await(await timed(API+'/stone-config',10000)).json();if(!cfg.set)throw 0}
catch(e){$('body').innerHTML='<div class="start" role="alert"><div><p>The stone builder did not load. Please try again.</p><button class="btn" id="re">Try again</button></div></div>';$('re').addEventListener('click',()=>location.reload());return}
const C=cfg.set,U=C.screen_texts,X=C.texts,R=C.rules,SI=R.stones_may_sit_in,J=W.JBJ_STONES.make(cfg),say=J.say,f1=J.f,mm=J.mm;
// ---- the ring and the stones we start with
const MARKS=['ps','su','sg','listing'];
function goodRing(z){return!!z&&typeof z==='object'&&!Array.isArray(z)&&own(cfg.groups,z.bm)&&typeof z.w==='number'&&z.w>0&&z.w<30&&typeof z.p==='string'&&typeof z.f==='string'&&typeof z.sz==='number'&&z.sz>0&&z.sz<30&&(z.sl==null||own(cfg.groups,z.sl))&&Array.isArray(z.st)&&z.st.length<=20&&z.st.every(s=>s&&own(cfg.groups,s.material)&&typeof s.width==='number'&&s.width>0&&s.width<30)}
function fromQuery(q){try{const p=new URLSearchParams(q),z=dec(p.get('design')||'');if(!goodRing(z))return null;const m={};for(const k of MARKS)if(p.has(k))m[k]=p.get(k).slice(0,300);return{z,m}}catch(e){return null}}
function saved(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');return o&&o.v===1&&typeof o.q==='string'&&Date.now()-o.t<C.keep_stones_days*864e5?o:null}catch(e){return null}}
// the Ring Builder's own saved ring (its record, only read here): opened again as the customer left it when the ring did not change on this page
function rbSaved(){try{const o=JSON.parse(localStorage.getItem('nb-ring-design')||'null'),x=o&&o.v===1&&typeof o.q==='string'&&typeof o.t==='number'?fromQuery(o.q):null;return x?{...x,t:o.t,nul:Array.isArray(o.nul)?o.nul:[],step:o.step}:null}catch(e){return null}}
const old=saved(),P0=new URLSearchParams(location.search),linked=fromQuery(location.search),rb=rbSaved(),mine=old&&fromQuery(old.q),kept=linked?null:mine&&(!rb||old.t>rb.t)?mine:rb||mine;
// the same metal, width, shape, sleeve, finish and inlays = the same ring; stones kept for another ring are not used
const ringId=z=>z?JSON.stringify([z.bm,z.w.toFixed(2),z.p,z.sl||z.bm,z.f,z.st.map(s=>[s.material,s.width.toFixed(2)])]):'';
const same=()=>!!rb&&JSON.stringify(rb.z)===JSON.stringify(r)&&['su','sg','ps'].every(k=>rb.m[k]===marks[k]);
let ringIn=linked||kept,example=!ringIn;if(!ringIn)ringIn={z:C.start_ring,m:{}};
let r=clone(ringIn.z),marks={...ringIn.m},t=null,sets=[],cur=0,step=0,fam=U.all,ring3=null,tt=0;
{let s=null;try{if(P0.get('stones'))s=dec(P0.get('stones'))}catch(e){}if(!s&&old&&!linked&&mine&&(kept===mine||[old.q,old.r||''].some(q=>ringId((fromQuery(q)||{}).z)===ringId(kept.z))))s=old.st;sets=J.cleanAll(s)||[]}
if(!sets.length)sets=[J.start(r)].filter(Boolean);
t=sets[0]||null;
// sets = the stones of every place on the ring, t = the ones being chosen now
const put=x=>{if(x)sets[cur]=x;else sets.splice(cur,1);cur=Math.max(0,Math.min(cur,sets.length-1));t=sets[cur]||null},pick=i=>{cur=i;t=sets[i]},fault=()=>sets.length?J.faults(r,sets).findIndex(Boolean):-1;
// staff (?staff): the Ring Builder's own staff sign-in, kept by the Ring Builder in this browser; checked by its price service with every request
const meta=n=>(document.querySelector('meta[name='+n+']')||{}).content||'',STAFF=P0.has('staff'),SK=meta('staff-store'),RAPI=/^(127\.|localhost$)/.test(location.hostname)?location.origin:meta('ring-service'),Z=C.staff_texts;
function token(){if(!STAFF)return'';try{const o=JSON.parse(localStorage.getItem(SK)||'null');return o&&typeof o.t==='string'&&o.exp>Date.now()+6e4?o.t:''}catch(e){return''}}
const names=m=>J.name(m),query=()=>{const p=new URLSearchParams();p.set('design',enc(r));for(const k in marks)p.set(k,marks[k]);return'?'+p};
function keep(){try{if(t)localStorage.setItem(KEY,JSON.stringify({v:1,d:C.keep_stones_days,t:Date.now(),q:query(),st:J.pack(sets)}));else localStorage.removeItem(KEY)}catch(e){}
  try{const p=new URLSearchParams(query());if(t)p.set('stones',enc(J.pack(sets)));if(STAFF)p.set('staff','');history.replaceState(null,'',location.pathname+'?'+p)}catch(e){}}
function toRing(where){keep();const s=same();location.href=s&&(rb.nul.includes('ringSize')||(where&&rb.step===where))?'index.html'+(STAFF?'?staff':''):'index.html'+query()+(where?'&step='+where:'')+(STAFF?'&staff':'')}
const unsized=()=>marks.su==='1'||(same()&&rb.nul.includes('ringSize'));
// ---- the price: always asked of the price service, and only for who may see it
let P={k:'',wait:false,a:null,err:''},seq=0,pt=0;
const SHOW=()=>cfg.customer_prices===true||!!token(),exact=()=>P.a&&P.a.staff||null;
function price(now){if(!SHOW()){clearTimeout(pt);seq++;P={k:'',wait:false,a:null,err:''};return paintPrice()}const body={design:{baseMetal:r.bm,ringWidth:r.w,profile:r.p,finish:r.f,sleeve:r.sl||r.bm,ringSize:r.sz,strips:r.st.map(s=>({material:s.material,width:s.width}))},stones:t&&!J.checkAll(r,sets)?J.pack(sets):null},k=JSON.stringify(body),tok=token();
  if(k===P.k&&!now)return paintPrice();P.k=k;P.wait=true;paintPrice();clearTimeout(pt);const my=++seq;
  pt=setTimeout(async()=>{let a=null,err='';try{const x=await timed(API+'/stone-estimate',10000,{method:'POST',headers:{'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})},body:k});a=await x.json();if(x.status===401){try{localStorage.removeItem(SK)}catch(e){}signIn(Z.session);err='staff'}else if(!a.ok)err=a.error||'x'}catch(e){err='net'}if(my!==seq)return;P.wait=false;P.err=err;if(!err)P.a=a;paintPrice();if(step===2&&$('prow'))$('prow').textContent=words();staffPaint()},now?0:220)}
const cash=n=>'$'+Number(n).toLocaleString('en-US'),words=()=>!SHOW()?U.no_price:P.err?(P.err==='ring_not_priced'?U.price_none:P.err==='price_missing'?U.price_missing:U.price_retry):exact()?usd(exact().total):P.a?say(U.range,{low:cash(P.a.low),high:cash(P.a.high)}):U.price_wait;
function paintPrice(){if(!SHOW()){$('price').innerHTML=`<span>${esc(U.no_price)}</span>`;return}const e=P.err&&!P.wait,x=exact();$('price').innerHTML=e?`<span>${esc(words())}</span>${P.err==='ring_not_priced'||P.err==='price_missing'?'':`<button class="btn l" data-a="reprice">${esc(U.retry)}</button>`}`:`<b class="${P.wait?'old':''}">${esc(P.a?words():'…')}</b><small>${esc(P.wait?U.price_wait:x&&x.missing?Z.total_missing:x&&P.a.with_stones?Z.total:P.a&&P.a.with_stones?U.price_with:U.price_without)}</small>`}
const usd=n=>n===null?Z.missing:'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function staffPaint(){const d=$('staff');if(!d)return;const s=!P.err&&P.a&&P.a.staff;d.hidden=!s;if(!s)return;const row=(a,b,c)=>`<div class="${c||''}"><dt>${esc(a)}</dt><dd>${esc(usd(b))}</dd></div>`;
  d.innerHTML=`<h2>${esc(Z.title)}</h2>${s.missing?`<div class="msg w" role="status">${esc(say(Z.missing_note,{n:s.missing}))}</div>`:''}${cfg.placeholder_prices?`<p>${esc(Z.test)}</p>`:''}<dl>${row(Z.ring,s.ring_total)}${s.ring.map(x=>row(x.label,x.price,'sub')).join('')}${s.sets.map(x=>row(x.place,x.total)+x.rows.map(y=>row(y.label,y.price,y.price===null?'sub gone':'sub')).join('')).join('')}${s.sets.length?(s.setup?row(Z.setup,s.setup):'')+row(s.markup.label,s.markup.price)+row(Z.overhead,s.overhead.total)+s.overhead.rows.map(y=>row(y.label,y.price,'sub')).join(''):''}${row(s.missing?Z.total_missing:Z.total,s.total,'tot')}</dl>`}
function signIn(m){if($('signin'))return;const o=document.createElement('div');o.id='signin';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');const Y=Z.sign_in;
  o.innerHTML=`<form><h2>${esc(Y.title)}</h2><p>${esc(m||Y.text)}</p><input id="skey" type="password" autocomplete="current-password" aria-label="${esc(Y.key)}" placeholder="${esc(Y.key)}"><p id="serr" role="alert"></p><button class="btn">${esc(Y.go)}</button><button class="btn l" type="button" id="sno">${esc(Y.no)}</button></form>`;document.body.append(o);$('skey').focus();
  $('sno').addEventListener('click',()=>{const u=new URL(location.href);u.searchParams.delete('staff');location.replace(u)});
  o.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const k=$('skey').value.trim();if(!k)return;let a={},st=0;try{const x=await timed(RAPI+'/staff/session',15000,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:k})});st=x.status;a=await x.json()}catch(e){}
    if(!a.ok||typeof a.token!=='string'){$('serr').textContent=st===401?Y.wrong:Y.failed;$('skey').select();return}try{localStorage.setItem(SK,JSON.stringify({t:a.token,exp:Date.now()+Math.max(60,Number(a.expiresIn)||0)*1000}))}catch(e){}o.remove();price(true)})}
// ---- the 3D ring
const metal=k=>['Metals','Metals Precious'].includes(cfg.groups[k]);
const tone=k=>{const c=(!metal(k)&&LOOK.shade[k])||cfg.colors[k]||cfg.colors[metal(k)?'_default_metal':'_default_organic'];return/^#[0-9a-f]{6}$/i.test(c)?c:'#888888'},pic=k=>k==='Damascus'?'data/stone-damascus.jpg':own(LOOK.tex,k)?'swatches-tex/'+LOOK.tex[k]+'.jpg':null;
function model(){let at=0;const l=[];for(const s of r.st){const n=Math.min(s.width,r.w-at);if(n>0&&s.material!==r.bm)l.push({key:s.material,start:Math.round(at*1000)/1000,width:Math.round(n*1000)/1000});at+=s.width}
  const m={size:r.sz,width:r.w,profile:r.p,finish:r.f,base:r.bm,sleeve:r.sl||r.bm,strips:l,corner:null},s=J.modelAll(r,sets);if(s)m.stones=s;return m}
function draw(){if(ring3){const m=model();W.__model=m;ring3.set(m).catch(()=>{})}}
let wait3=0,tries=0;
function note3(m,again){let d=$('no3d');if(!d){d=document.createElement('p');d.id='no3d';d.setAttribute('role','status');$('cv').after(d)}d.className=again?'no3d':'no3d low';d.textContent=m;if(again){const b=document.createElement('button');b.className='dark';b.dataset.a='retry3d';b.textContent=U.again_3d;d.append(document.createElement('br'),b)}d.hidden=!m}
function lost(){$('cv').style.visibility='hidden';clearTimeout(wait3);wait3=setTimeout(()=>{if(tries<1){tries++;again3()}else note3(U.no_3d_stopped,true)},2500)}
function back3(){clearTimeout(wait3);$('cv').style.visibility='';note3('')}
function again3(){const why=ring3&&ring3.noGem;try{if(ring3)ring3.destroy()}catch(e){}const o=$('cv'),n=o.cloneNode(false);n.style.visibility='';n.hidden=false;o.replaceWith(n);note3('');boot3();if(ring3){if(why)ring3.dropGems(why);draw()}}
function boot3(){const c=$('cv');try{ring3=W.__NB_R3__.create(c,{dark:true,textureUrl:pic,colorOf:tone,groupOf:k=>cfg.groups[k]||'',onLost:lost,onRestored:back3,onNoStones:()=>note3(U.no_3d_stones),onSlow:()=>{}})}catch(e){ring3=null}
  if(!ring3){c.hidden=true;note3(U.no_3d,true);return}
  const fit=()=>ring3.resize(c.clientWidth,c.clientHeight,devicePixelRatio||1);new ResizeObserver(fit).observe(c);let p=null;
  c.addEventListener('pointerdown',e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(!p)return;ring3.drag(e.clientX-p[0],e.pointerType==='touch'?0:e.clientY-p[1]);p=[e.clientX,e.clientY]});
  for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{if(p){p=null;ring3.release()}});W.__ring=ring3}
// ---- pictures for the choices
const sw=k=>`<span class="sw" style="${pic(k)?`background-image:url(${pic(k)})`:`background:linear-gradient(135deg,#fff8,#0000 45%,#0003),${tone(k)}`}"></span>`;
const gemSvg=(k,cut)=>{const c=k.screen_color,cl=k.screen_look==='cloudy'||k.screen_look==='opal';return`<svg class="gem" viewBox="-17 -17 34 34" aria-hidden="true">${cut==='Princess'?`<rect x="-13" y="-13" width="26" height="26" fill="${c}" stroke="#0005"/><path d="M-13-13L13 13M13-13L-13 13M-7-7H7V7H-7Z" stroke="#fff9" fill="#fff2"/>`:`<circle r="15" fill="${c}" stroke="#0005"/>${cl?'<ellipse cx="-4" cy="-5" rx="6" ry="4" fill="#fffc"/><circle cx="5" cy="4" r="5" fill="#a9d8ff66"/>':'<path d="M0-8.5L6-6 8.5 0 6 6 0 8.5-6 6-8.5 0-6-6Z" fill="#fff4" stroke="#fff9"/><path d="M0-15V-8.5M10.6-10.6L6-6M15 0H8.5M10.6 10.6L6 6M0 15V8.5M-10.6 10.6L-6 6M-15 0H-8.5M-10.6-10.6L-6-6" stroke="#fff8"/>'}`}</svg>`};
const layMini=l=>{const W=150,c=l.stone_count,rows=l.rows,r=rows>1?16/rows/1.1:6.5,p=2.15*r,y0=J.side(l)?31:J.off(l)?11:19;let o='';const n=c.type==='fixed'?c.value:c.type==='choice'?1:Math.ceil(W*(c.share===1?1.1:.55)/p),q=c.type==='around_ring'?p:p*1.15;for(let j=0;j<rows;j++)for(let i=0;i<n;i++)o+=`<circle cx="${(75+(i-(n-1)/2)*q).toFixed(1)}" cy="${(y0+(j-(rows-1)/2)*p).toFixed(1)}" r="${(J.side(l)?3.4:r).toFixed(1)}"/>`;
  return`<svg class="lay" viewBox="0 0 ${W} 38" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${W}" height="38" fill="#9aa1ad"/><rect width="${W}" height="${J.side(l)?25:38}" fill="#b9bfca"/><g fill="#fff" stroke="#5b6270" stroke-width=".9">${o}</g></svg>`};
// ---- pieces of a screen
const opt=(a,v,on,html,why,cls='')=>`<button class="o ${cls}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}" ${why?'disabled':''}>${html}</button>`;
const card=(h,p,b)=>`<section class="q"><h2>${esc(h)}</h2>${p?`<p>${esc(p)}</p>`:''}${b}</section>`,grid=(w,h,c='')=>`<div class="g ${c}" style="--w:${w}px">${h}</div>`,txt=(a,b)=>`<span>${esc(a)}${b?`<small>${esc(b)}</small>`:''}</span>`;
const low1=x=>x[0].toLowerCase()+x.slice(1),zoneNow=()=>t&&J.zoneOf(r,t);
function bandWords(){const i=[...new Set(r.st.filter(s=>s.material!==r.bm).map(s=>names(s.material)))];return`${f1(r.w)} mm ${r.p==='Round'?U.round:r.p==='Flat'?U.flat:r.p} ${names(r.bm)}, ${r.f.toLowerCase()}, ${i.length?say(U.with_inlays,{list:i.join(', ')}):U.plain}`}
function trouble(){const i=fault();if(i<0)return'';if(i!==cur)pick(i);const y=J.faults(r,sets)[i],b=J.best(r,t,J.rest(sets,t));return`<section class="alert" role="alert"><h2>${esc(U.trouble_title)}</h2><p>${esc(y)}</p><div class="row">${b?`<button class="btn" data-a="fix">${esc(J.zoneOf(r,t)&&J.zoneOf(r,t).id===J.zoneOf(r,b).id?say(U.use_fit,{ct:b.ct}):say(U.use_place,{ct:b.ct,place:low1(J.zoneOf(r,b).name)}))}</button>`:''}${J.start(r,t,J.rest(sets,t))?`<button class="btn l" data-a="again">${esc(U.again)}</button>`:''}<button class="btn l" data-a="toBand">${esc(U.change_metal)}</button><button class="btn l" data-a="${sets.length>1?'less':'drop'}">${esc(sets.length>1?U.less:U.drop)}</button></div></section>`}
function sizeCard(){const z=cfg.ring_size,l=[];for(let v=z.min;v<=z.max+1e-9;v+=z.step)l.push(Math.round(v*100)/100);if(!l.includes(r.sz))l.push(r.sz);
  return card(U.ring_size_title,unsized()?say(U.ring_size_unknown,{size:f1(r.sz)}):U.ring_size_help,`<select id="size" aria-label="${esc(U.ring_size_title)}">${l.map(v=>`<option ${v===r.sz?'selected':''}>${v}</option>`).join('')}</select>`)}
function summary(){const Y=U.rows,full=sets.some(t=>J.full(J.lay(t.layout)));const rows=[[Y.band,bandWords()],[Y.size,f1(r.sz)]];for(const t of sets){const l=J.lay(t.layout),z=J.zoneOf(r,t),n=J.total(r,t);rows.push([Y.stones,`${n} ${J.stoneName(t.stone)}`],[Y.layout,l.name+(J.off(l)?', '+(t.pos==='Right'?X.right:X.left):'')],[Y.place,J.side(l)?J.where(r,t):`${z.name}, ${names(z.mat)}`],[Y.cut,`${t.cut}, ${t.ct} ct each (${f1(mm(t.ct))} mm)`],[Y.setting,t.set+(t.set==='Bezel'?' in '+names(t.bezel):'')])}
  return card(U.summary_title,'',`<dl>${rows.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}<div><dt>${esc(Y.price)}</dt><dd id="prow">${esc(words())}</dd></div></dl>${full&&!R.full_eternity_can_be_resized?`<div class="msg w">${esc(X.full_eternity_notice)}</div>`:''}<div class="row" style="margin-top:12px"><button class="btn l" data-a="copy">${esc(U.copy)}</button><button class="btn l" data-a="drop">${esc(U.drop)}</button></div>`)}
const short=(x,i)=>{const z=J.zoneOf(r,x);const s=J.lay(x.layout);return`${J.side(s)?J.where(r,x):z?z.name:''}: ${s.name}`};
function places(){const m=J.more(r,sets,t);if(sets.length<2&&!m)return'';
  return card(U.places_title,sets.length>1?U.places_help:U.places_one,(sets.length>1?grid(210,sets.map((x,i)=>opt('cur',i,i===cur,gemSvg(J.stone(x.stone),x.cut)+txt(short(x),J.stoneName(x.stone)))).join(''),'one'):'')+`<div class="row"${sets.length>1?' style="margin-top:12px"':''}>${m?`<button class="btn l" data-a="more">${esc(U.more)}</button>`:''}${sets.length>1?`<button class="btn l" data-a="less">${esc(U.less)}</button>`:''}</div>`)}
function screen(){
  if(!t||fault()>=0){if(!t){const z=J.zones(r)[0];return card(U.none_fit_title,J.ringWhy(r)||J.zoneWhy(z)||X.no_size_fits,`<button class="btn" data-a="toBand">${esc(U.change_metal)}</button>`)}return trouble()}
  const zs=J.zones(r),z=zoneNow(),l=J.lay(t.layout),others=J.rest(sets,t),sd=J.side(l);
  if(step===0)return places()+card(U.where_title,say(U.where_help,{mm:f1(Math.max(SI.min_metal_each_side_mm.inlay,SI.min_metal_each_side_mm.base_metal))}),grid(210,zs.map((x,i)=>{const w=J.zoneWhy(x),has=others.some(o=>J.holds(r,o).includes(x.id));return opt('zone',i,sd?J.sideZones(r,t.pos).some(y=>y.id===x.id):x.id===z.id,sw(x.mat)+txt(x.name,w||say(U.zone_line,{material:names(x.mat),mm:f1(x.b-x.a)})+(has?', '+U.has_stones:'')),w)}).join(''),'one'))
    +card(U.layout_title,'',grid(158,C.layouts.map(x=>{const w=l===x?'':J.putWhy(r,z,x,t,others);return opt('layout',x.name,l===x,layMini(x)+txt(x.name,w),w,'c')}).join(''),'two'))
    +(l.stone_count.type==='choice'?card(U.count_title,U.count_help,grid(52,l.stone_count.options.map(n=>opt('n',n,t.n===n,String(n),'','m')).join(''))):'')
    +(J.side(l)?card(U.side_title,'',grid(130,l.sides.map(p=>{const w=J.posWhy(r,l,p)||(J.settle(r,{...t,pos:p},others,true)?'':others.some(o=>J.clash(r,{...t,pos:p},o)===X.side_too_close)?X.side_too_close:X.place_taken);return opt('pos',p,t.pos===p,txt(X.sides[p][0].toUpperCase()+X.sides[p].slice(1),w),w,'m')}).join(''),'two')):'')
    +(J.off(l)?card(U.side_title,'',grid(130,[['Left',X.left],['Right',X.right]].map(p=>{const w=J.settle(r,{...t,pos:p[0]},others)?'':X.side_too_close;return opt('pos',p[0],t.pos===p[0],txt(p[1][0].toUpperCase()+p[1].slice(1),w),w,'m')}).join(''),'two')):'');
  if(step===1){const F=[U.all,...new Set(C.stones.map(s=>s.color_family))];return(sets.length>1?places():'')+card(U.stone_title,say(U.stone_help,{n:C.stones.filter(s=>!s.quality_of).length}),`<div class="row" style="gap:6px;margin-bottom:10px">${F.map(f=>opt('fam',f,fam===f,esc(f),'','m')).join('')}</div>`+grid(168,C.stones.filter(s=>!s.quality_of&&(fam===U.all||s.color_family===fam)).map(s=>{const q=grades(s.name),w=q.some(x=>swap({stone:x.name}))?'':X.stone_not_here;return opt('stone',s.name,base(t.stone)===s.name,gemSvg(s,t.cut)+txt(s.name,w||s.about),w)}).join(''),'two'))
    +(grades(t.stone).length>1?card(U.quality_title,U.quality_help,grid(130,grades(t.stone).map(s=>{const w=swap({stone:s.name})?'':X.stone_not_here;return opt('grade',s.name,t.stone===s.name,txt(s.grade,w||(s.better_quality?U.quality_better:'')),w,'m')}).join(''),'two')):'')
    +card(U.cut_title,'',grid(130,C.stone_cuts.map(c=>{const w=!l.cuts.includes(c.name)?U.cut_no:!J.comes(t.stone,c.name)?U.cut_none:swap({cut:c.name},true)?'':U.cut_no_size;return opt('cut',c.name,t.cut===c.name,gemSvg(J.stone(t.stone),c.name)+txt(c.name,w),w)}).join(''),'two'))
    +card(U.size_title,J.side(l)?U.size_help_side:say(U.size_help,{mm:f1(z.b-z.a)}),grid(98,C.stone_sizes.filter(c=>l.sizes_ct.includes(c.carat)).map(c=>{const w=!J.comes(t.stone,t.cut,c.carat)?U.size_none:J.fits(r,{...t,ct:c.carat},J.rest(sets,t))?'':U.too_big;return opt('ct',c.carat,t.ct===c.carat,txt(c.carat+' ct',w||f1(c.mm)+' mm'),w,'m')}).join('')))
    +card(U.setting_title,'',grid(120,C.settings.filter(x=>l.settings.includes(x.name)).map(x=>opt('set',x.name,t.set===x.name,esc(x.name),'','m')).join('')))
    +(t.set==='Bezel'?card(U.bezel_title,'',grid(136,C.bezel_metals.map(b=>opt('bezel',b.name,t.bezel===b.name,sw(b.name)+txt(names(b.name)))).join(''),'two')):'')}
  return sizeCard()+summary()}
function render(focus,stay){const b=$('body'),y=b.scrollTop,bad=!t||fault()>=0,L=C.links_to_ring_builder;if(bad)step=0;
  $('top').innerHTML=`<div class="note">${esc([cfg.placeholder_prices?U.test_note:'',example?U.start_note:''].filter(Boolean).join(' '))}</div><div class="where"><b>${esc(U.title)}</b><button class="btn l" data-a="toBand">${esc(L.back_to_band_button)}</button></div><div class="steps">${U.steps.map((x,i)=>`<button data-a="goto" data-v="${i}" ${bad&&i?'disabled':''} ${i===step?'aria-current="step"':''}><small>${esc(say(U.step,{n:i+1}))}</small><b>${esc(x)}</b></button>`).join('')}</div>`;
  b.innerHTML=screen()+(STAFF?'<section class="q" id="staff" hidden></section>':'');b.scrollTop=stay?y:0;
  $('nav').hidden=false;$('nav').innerHTML=`<button class="dark" data-a="back">${esc(U.back)}</button><span>${esc(U.steps[step])}</span>${step<2?`<button class="btn" data-a="next" ${bad?'disabled':''}>${esc(U.steps[step+1])}</button>`:`<button class="btn" data-a="done">${esc(U.finish)}</button>`}`;
  draw();price();staffPaint();keep();
  if(focus){const e=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===focus[0]&&(x.dataset.v||'')===focus[1]);if(e)e.focus({preventScroll:true})}}
// quality: AA and AAA of one stone are two stones in the settings; the second names the first in quality_of. swap = these stones with something else chosen, in the nearest size that stone comes in
const base=n=>(J.stone(n)||{}).quality_of||n,grades=n=>C.stones.filter(s=>s.name===base(n)||s.quality_of===base(n)),swap=(x,cut)=>{const o=J.settle(r,{...t,...x},J.rest(sets,t),true);return o&&(!cut||o.cut===x.cut)?o:null};
function take(x){const a=t,o=swap(x);if(!o)return;put(o);if(o.ct!==a.ct||(!x.cut&&o.cut!==a.cut))toast(say(U.moved_stone,{ct:o.ct,cut:low1(o.cut)}))}
function toast(m){clearTimeout(tt);$('toast').textContent=m;tt=setTimeout(()=>$('toast').textContent='',4200)}
function place(z,lname){let l=J.lay(lname),note='';const others=J.rest(sets,t);if(J.putWhy(r,z,l,t,others)){l=C.layouts.find(x=>!J.putWhy(r,z,x,t,others));if(!l)return;note=say(U.moved_layout,{layout:lname,now:l.name})+' '}const was=t.ct;put(J.settle(r,J.defaults(r,z,l,t),others)||J.start(r,null,others));if(t&&t.ct!==was)note+=say(U.moved_size,{ct:t.ct});if(note)toast(note)}
const A={zone:v=>{const z=J.zones(r)[+v],i=sets.findIndex(x=>J.holds(r,x).includes(z.id));if(i>=0)pick(i);else place(z,t.layout)},cur:v=>pick(+v),layout:v=>{if(v!==t.layout)place(zoneNow(),v)},n:v=>{t.n=+v},pos:v=>{const was=t.ct,o=J.settle(r,{...t,pos:v},J.rest(sets,t),true);if(o){put(o);if(o.ct!==was)toast(say(U.moved_size,{ct:o.ct}))}},stone:v=>{const q=grades(v),g=(J.stone(t.stone)||{}).better_quality,l=[...q].sort((a,b)=>(!!b.better_quality===!!g)-(!!a.better_quality===!!g));take({stone:(l.find(x=>J.fits(r,{...t,stone:x.name},J.rest(sets,t)))||l.find(x=>swap({stone:x.name}))||q[0]).name})},grade:v=>take({stone:v}),cut:v=>take({cut:v}),ct:v=>{t.ct=v},set:v=>{t.set=v},bezel:v=>{t.bezel=v},fam:v=>{fam=v}};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,v=b.dataset.v||'';
  if(own(A,a)){A[a](v);return render([a,v],true)}
  if(a==='goto')step=+v;else if(a==='next')step++;else if(a==='back'){if(!step)return toRing('compose');step--}
  else if(a==='toBand')return toRing('compose');else if(a==='done')return toRing('');
  else if(a==='fix')put(J.best(r,t,J.rest(sets,t))||t);else if(a==='again')put(J.start(r,t,J.rest(sets,t)));else if(a==='more'){const m=J.more(r,sets,t);if(m){sets.push(m);pick(sets.length-1);toast(say(U.added,{place:low1(J.side(J.lay(m.layout))?X.zone_side:J.zoneOf(r,m).name)}))}}else if(a==='less')put(null);else if(a==='drop'){sets=[];t=null;return toRing(step===2?'':'compose')}
  else if(a==='reprice')return price(true);else if(a==='retry3d')return again3();else if(a==='reset'){if(ring3)ring3.resetView();return}
  else if(a==='copy'){keep();const v=new URL(location.href);v.searchParams.delete('staff');const u=v.href;try{await navigator.clipboard.writeText(u);toast(U.copied)}catch(x){toast(say(U.copy_no,{link:u}))}return}else return;
  render()});
document.addEventListener('change',e=>{if(e.target.id==='size'){if(rb)rb.nul=[];r.sz=+e.target.value;delete marks.su;delete marks.sg;render(null,true);$('size')&&$('size').focus({preventScroll:true})}});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
$('bsmall').textContent=U.brand_small;$('bname').textContent=U.brand;$('drag').textContent=U.drag;$('reset').textContent=U.reset;$('reset').hidden=false;
W.__stones={ring:()=>r,stones:()=>t,sets:()=>sets,price:()=>P,rules:J};
boot3();render();if(STAFF&&!token())signIn('');
})();
