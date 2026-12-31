/* STONE BUILDER in the Ring Builder, version 2026-12-31c: the "Add stones" card on the Inlays step and on the Summary, and the kept stones in the 3D ring.
   Adds only: reads the ring through the Ring Builder's own record (window.__V2_BACK__), and changes nothing for a ring without stones.
   For a customer's ring with stones it hides the Ring Builder's own price range and engraving price: BUILDER.price_display is 'off' while there are stones (put back after), __NB_S7__.engPrices answers
   null, and the engraving price is put back into __NB_S7__.eng only while the quote is written, so staff get it. The quote gets the stones in its note and design link. If anything here
   fails, or the stone price service does not answer, the Ring Builder works exactly as without this file.
   The stones are kept on the customer's device in localStorage "jbj-stones-1" = { v, t, q: the ring's design link, st: the stones }. */
(function(){
  'use strict';
  var W=window, D=document, me=D.currentScript, KEY='jbj-stones-1', SVC=/^(127\.|localhost$)/.test(location.hostname)?location.origin:me&&me.getAttribute('data-service');
  if(!SVC||W.__JBJ_ADD_STONES__||!W.JBJ_STONES) return;
  var A=W.__JBJ_ADD_STONES__={ state:{ on:false, price:null } }, cfg=null, J=null, T=null, st=null, NET=W.__JBJ_STONES_NET__||null, sig='', cards={}, seq=0, timer=0, ptimer=0, ask='', price=null, lastModel='';
  function store(){ try{ return W.localStorage||null; }catch(e){ return null; } }
  function rec(){ try{ var o=JSON.parse(store().getItem(KEY)||'null'); return o&&o.v===1&&typeof o.q==='string'&&typeof o.t==='number'?o:null; }catch(e){ return null; } }
  function forget(){ st=null; if(NET) NET.st=null; try{ store().removeItem(KEY); }catch(e){} }
  function first(){ try{ return new URL(performance.getEntriesByType('navigation')[0].name).searchParams; }catch(e){ return new URLSearchParams(location.search); } }
  function back(){ var B=W.__V2_BACK__; return B&&B.state&&B.state.ready?B:null; }
  /* the ring on the page, as the design link writes it; null = not complete enough for stones */
  function ring(){ try{ var s=state, d=Number(BUILDER.ring_size.default); if(!s.baseMetal||!(s.ringWidth>0)||!s.profile||!s.finish) return null;
    var l=(s.strips||[]).map(function(x){ return { material:x.material, width:Number(x.width) }; }); if(l.some(function(x){ return !Object.prototype.hasOwnProperty.call(cfg.groups,x.material)||!(x.width>0); })) return null;
    return { bm:s.baseMetal, w:Number(s.ringWidth), p:s.profile, st:l, sl:s.sleeve||s.baseMetal, f:s.finish, sz:Number(s.ringSize)||d }; }catch(e){ return null; } }
  function keep(){ var o=rec(); try{ if(st) store().setItem(KEY,JSON.stringify({ v:1, t:o?o.t:Date.now(), q:o?o.q:'', d:cfg.set.keep_stones_days, st:J.pack(st) })); }catch(e){} }

  /* ---------- the stones in the 3D ring (the renderer data/stone-ring-3d.js asks this before every ring it draws) ---------- */
  W.__JBJ_STONE_MODEL__=function(){ var r=st&&J&&ring(); return r?J.modelAll(r,st):null; };
  function redraw(){ try{ var P=W.__NB_R3P__, g=P&&P.ring(), m=P&&P.state.model; if(!g||!m) return; var k=JSON.stringify(W.__JBJ_STONE_MODEL__()); if(k===lastModel) return; lastModel=k; g.set(m).catch(function(){}); }catch(e){} }

  /* ---------- going to the stone builder ---------- */
  function go(){
    var B=back(), o; if(!B) return; try{ B.save(); o=B.saved(); }catch(e){} if(!o||!o.q) return;
    var u='stones.html'+o.q, L=''; try{ L=W.__NB_LISTING__&&W.__NB_LISTING__.get()||''; }catch(e){} if(L) u+='&listing='+encodeURIComponent(L);
    if(st) u+='&stones='+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(J.pack(st))))));
    if(staff()) u+='&staff';
    A.go(u);
  }
  A.go=function(u){ location.href=u; };

  /* staff (?staff): the Ring Builder's own staff sign-in; its price service checks it with every request */
  function staff(){ try{ return _staffMode===true; }catch(e){ return false; } }
  function token(){ try{ return staff()&&(_staffToken||staffStoredToken())||''; }catch(e){ return ''; } }
  function usd(n){ return n===null?cfg.set.staff_texts.missing:'$'+Number(n).toLocaleString('en-US',{ minimumFractionDigits:2, maximumFractionDigits:2 }); }
  function staffLines(){ var s=price&&price.staff, Z=cfg.set.staff_texts; if(!s||!token()) return []; var o=[[Z.title,'p']]; if(s.missing) o.push([J.say(Z.missing_note,{ n:s.missing }),'p']); if(cfg.placeholder_prices) o.push([Z.test,'n']); o.push([Z.ring+': '+usd(s.ring_total)]);
    s.sets.forEach(function(x){ o.push([x.place+': '+usd(x.total)]); x.rows.forEach(function(y){ o.push([y.label+': '+usd(y.price),'n']); }); }); if(s.setup) o.push([Z.setup+': '+usd(s.setup)]); o.push([s.markup.label+': '+usd(s.markup.price)],[Z.overhead+': '+usd(s.overhead.total)]); s.overhead.rows.forEach(function(y){ o.push([y.label+': '+usd(y.price),'n']); }); o.push([(s.missing?Z.total_missing:Z.total)+': '+usd(s.total),'p']); return o; }

  /* ---------- the price of the ring with these stones: for staff, and for customers only when the settings say so (customer_prices) ---------- */
  function money(n){ return '$'+Number(n).toLocaleString('en-US'); }
  function wantPrice(r){
    if(cfg.customer_prices!==true&&!token()){ price=null; ask=''; A.state.price=null; return; }
    var k=JSON.stringify({ design:{ baseMetal:r.bm, ringWidth:r.w, profile:r.p, finish:r.f, sleeve:r.sl, ringSize:r.sz, strips:r.st }, stones:J.pack(st) }), tok=token(); if(k+tok===ask) return; ask=k+tok; price=null; var my=++seq; clearTimeout(ptimer);
    ptimer=setTimeout(function(){ fetch(SVC+'/stone-estimate',{ method:'POST', headers:Object.assign({ 'Content-Type':'application/json' },tok?{ Authorization:'Bearer '+tok }:{}), body:k }).then(function(x){ return x.json(); }).then(function(a){ if(my!==seq) return; price=a&&a.ok&&a.with_stones?a:null; A.state.price=price; later(); },function(){ if(my===seq) ask=''; }); },450);
  }

  /* ---------- a customer sees no price of a ring with stones (Johan, 2026-12-30): not the Ring Builder's own price range and no engraving price either, on no step ----------
     The rule that hides the range stands in data/stones-start.js, so it works before this file is here. What stands in its place comes from the settings (no_price). */
  function np(){ return !!st&&cfg.customer_prices!==true&&!staff(); }
  var npOn=null, disp=null;
  function real(){ var S=W.__NB_S7__, f=S&&S.engPrices; return f?(f._jbj||f).call(S):null; }
  function noPrice(){
    var on=np(), S=W.__NB_S7__, f=S&&S.engPrices;
    if(NET) NET.set(st?J.pack(st):null,on);
    if(f&&!f._jbj){ S.engPrices=function(){ return np()?null:f.call(S); }; S.engPrices._jbj=f; npOn=null; }
    try{ if(on&&BUILDER.price_display!=='off'){ disp=[BUILDER.price_display]; BUILDER.price_display='off'; } else if(!on&&disp){ BUILDER.price_display=disp[0]; disp=null; } }catch(e){}
    if(on!==npOn){ npOn=on; try{ D.dispatchEvent(new CustomEvent('nb-s7-change',{ detail:{ from:'stones' } })); }catch(e){} }
  }

  /* ---------- the card ---------- */
  function el(t,c,x){ var e=D.createElement(t); if(c) e.className=c; if(x) e.textContent=x; return e; }
  function css(){ if(D.getElementById('jbjStCss')) return; var s=el('style'); s.id='jbjStCss';
    s.textContent='.jbj-st{margin-top:14px;padding:14px 0 2px;border-top:1px solid rgba(128,138,160,.35);font-size:15px;line-height:1.45}'
      +'.jbj-st-np .nb-rd-price::after,.jbj-st-np .nb-sr-w::after{content:'+JSON.stringify(cfg.set.screen_texts.no_price).replace(/</g,'')+'}'
      +'.jbj-st.c{margin:16px 0;padding:16px;border:1px solid rgba(128,138,160,.45);border-radius:14px}'
      +'.jbj-st h3{margin:0 0 4px;font-size:16px;font-weight:600;line-height:1.3}.jbj-st p{margin:0 0 8px}.jbj-st .p{font-weight:600}.jbj-st .n{font-size:13px;opacity:.8}.jbj-st .r{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 6px}'
      +'.jbj-st button{font:inherit;font-weight:600;min-height:44px;padding:8px 16px;border-radius:12px;border:1px solid #4a59dc;background:#4a59dc;color:#fff;cursor:pointer}.jbj-st button.l{background:transparent;color:inherit;border-color:rgba(128,138,160,.6)}.jbj-st button:focus-visible{outline:3px solid #98a3ff;outline-offset:2px}';
    D.head.appendChild(s); }
  function btn(t,l,f){ var b=el('button',l?'l':'',t); b.type='button'; b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); f(); }); return b; }
  function draw(c,v){
    c.textContent=''; if(!v) { c.hidden=true; return; } c.hidden=false; c.appendChild(el('h3','',v.h)); v.p.forEach(function(x){ if(x[0]) c.appendChild(el('p',x[1]||'',x[0])); });
    if(v.b.length){ var r=el('div','r'); v.b.forEach(function(x){ r.appendChild(btn(x[0],x[1],x[2])); }); c.appendChild(r); } if(v.n) c.appendChild(el('p','n',v.n));
  }
  function low(x){ return x.charAt(0).toLowerCase()+x.slice(1); }
  function moved(r,t,b){ if(J.side(J.lay(t.layout))) return false; var a=J.zoneOf(r,t), z=J.zoneOf(r,b); return !a||a.id!==z.id; }
  function drop(){ forget(); price=null; ask=''; later(); }
  function view(){
    var r=ring(); if(!r) return null; var why, b;
    if(st){ var F=J.faults(r,st), i=0; while(i<F.length&&!F[i]) i++; why=F[i]||''; var bad=st[i];
      if(why){ b=J.best(r,bad,J.rest(st,bad)); return { h:T.bad_title, p:[[why]], b:(b?[[J.say(moved(r,bad,b)?T.fix_place:T.fix,{ ct:b.ct, place:low(J.zoneOf(r,b).name) }),0,function(){ st[i]=b; keep(); later(); }]]:[]).concat([[T.drop,1,drop]]), n:'' }; }
      wantPrice(r); return { h:T.has_title, p:st.map(function(t){ return [st.length>1?J.where(r,t)+': '+J.line(r,t):J.line(r,t)]; }).concat([[price&&price.low>0?J.say(T.price,{ low:money(price.low), high:money(price.high) }):'','p']],staffLines()), b:[[T.change,0,go],[T.drop,1,drop]], n:T.quote_info }; }
    if(J.start(r)) return { h:T.title, p:[[T.text]], b:[[T.add,0,go]], n:'' };
    why=J.ringWhy(r)||J.zones(r).map(J.zoneWhy).filter(Boolean)[0]||''; return { h:T.title, p:[[why]], b:[], n:'' };
  }
  function host(k){ if(k==='sum') return D.querySelector('#acc-body-summary .nb-s7r')||null; return D.querySelector('#acc-body-compose'); }
  function paint(){
    timer=0; if(!J) return; noPrice(); if(!back()) return; var v=null; try{ v=view(); }catch(e){ v=null; }
    var s=v?JSON.stringify([v.h,v.p,v.n,v.b.map(function(x){ return x[0]; })]):'';
    ['cmp','sum'].forEach(function(k){ var h=host(k), c=cards[k]; if(!h){ return; } if(!c){ c=cards[k]=el('section','jbj-st'+(k==='cmp'?' c':'')); c.setAttribute('aria-live','polite'); c.setAttribute('data-jbj-stones',k); }
      if(c.parentNode!==h||h.lastElementChild!==c) h.appendChild(c); if(c._s!==s){ c._s=s; draw(c,v); } });
    A.state.on=!!st; redraw();
  }
  function later(){ if(!timer) timer=setTimeout(paint,120); }

  /* ---------- the quote: the stones go along in the customer's note and in the design link, both of which the quote already has ---------- */
  function quoteText(){
    var r=st&&J&&ring(); if(!r) return ''; if(J.checkAll(r,st)) return T.quote_bad;
    return st.map(function(t,i){ return J.say(st.length>1?T.quote_many:T.quote_stones,{ n:i+1, of:st.length, line:J.line(r,t), place:J.where(r,t), bezel:t.set==='Bezel'?' '+J.say(T.quote_bezel,{ metal:J.name(t.bezel) }):'' }); }).concat([price&&price.low>0&&ask.indexOf(JSON.stringify(J.pack(st)))>0?J.say(T.quote_price,{ low:money(price.low), high:money(price.high) }):'', cfg.placeholder_prices&&cfg.customer_prices===true?T.quote_test:'']).filter(Boolean).join(' ');
  }
  var nf=W.fetch;
  W.fetch=function(u,i){
    var en=null;   /* staff still get the engraving price that was kept from the customer: it is put back for the moment in which the Ring Builder writes the quote */
    try{ if(st&&i&&typeof i.body==='string'&&typeof SERVICES!=='undefined'&&SERVICES&&u===SERVICES.quote_url){ var b=JSON.parse(i.body), x=quoteText();
      if(x){ var own=typeof b.notes==='string'&&b.notes?T.quote_note+' '+b.notes:'', mx=Number(BUILDER.limits.notes_max_length)||1e6; if(own&&x.length+own.length+1>mx) x=x.slice(0,Math.max(0,mx-own.length-1));   /* the customer's own note is never cut: the stones are in the design link too */
        b.notes=(x+(own?' '+own:'')).slice(0,mx);
        var e=encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(J.pack(st)))))); if(typeof b.shareUrl==='string'&&b.shareUrl.indexOf('?design=')>0&&b.shareUrl.length+e.length<3900) b.shareUrl+='&stones='+e;
        i=Object.assign({},i,{ body:JSON.stringify(b) }); }
      var g=np()&&W.__NB_S7__&&W.__NB_S7__.eng, pr=g&&g.cents==null&&real(), c=pr&&(g.type==='text'?pr.text:pr[g.kind]); if(c>0){ g.cents=c; en=g; } } }catch(err){}
    try{ return nf.call(this,u,i); }finally{ if(en) en.cents=null; }
  };
  /* the 3D ring with stones, when this page was opened without it (a quote's link) and the 3D ring has not started yet */
  function core3(){ if(W.__NB_R3__) return; var u=me.getAttribute('data-ring'); if(!u) return; var x=el('script'); x.src=u; x.async=false; x.onload=later; D.head.appendChild(x); }

  /* ---------- start ---------- */
  function start(c){
    cfg=c; J=W.JBJ_STONES.make(cfg); T=cfg.set.ring_builder_card; css();
    var o=rec(), q=first(), d=q.get('design'), has=false; try{ has=!!store().getItem('nb-ring-design'); }catch(e){}
    /* a link from a quote carries the stones beside the ring: ?design=...&stones=... */
    var ls=null; try{ if(d&&q.get('stones')) ls=J.cleanAll(JSON.parse(decodeURIComponent(escape(atob(q.get('stones').replace(/ /g,'+')))))); }catch(e){}
    if(ls){ st=ls; try{ store().setItem(KEY,JSON.stringify({ v:1, t:Date.now(), q:'?design='+encodeURIComponent(d.replace(/ /g,'+')), d:cfg.set.keep_stones_days, st:J.pack(st) })); }catch(e){}
      if(!W.__NB_R3__||!W.__NB_R3__._jbj) core3(); }
    else if(o){ /* the stones belong to the ring they were chosen for: another design link, a new design or too long ago = no stones */
      var od=''; try{ od=new URLSearchParams(o.q).get('design'); }catch(e){}
      if(Date.now()-o.t>cfg.set.keep_stones_days*864e5||(d?d.replace(/ /g,'+')!==od:!has)) forget(); else st=J.cleanAll(o.st); if(!st) forget(); }
    noPrice();
    ['click','change','keyup'].forEach(function(n){ D.addEventListener(n,later,true); });
    new MutationObserver(function(l){ for(var i=0;i<l.length;i++){ var x=l[i].target; if(!(x.closest&&x.closest('.jbj-st'))){ later(); return; } } }).observe(D.getElementById('v2-acc-stack')||D.body,{ childList:true, subtree:true });
    W.addEventListener('pagehide',function(){ try{ var n=W.__V2_NEW_DESIGN__; if(n&&n.leaving) forget(); }catch(e){} });
    var n=0, iv=setInterval(function(){ if(back()||++n>120){ clearInterval(iv); later(); } },250);
  }
  /* asked with a time limit, and again after a while. Without an answer the safety net in data/stones-start.js looks after a ring with stones; a ring without stones is as without this file */
  var tries=0, busy=false;
  function get(){
    if(cfg||busy) return; busy=true; var c=W.AbortController?new AbortController():null, x=setTimeout(function(){ if(c) c.abort(); },7000);
    nf.call(W,SVC+'/stone-config',c?{ signal:c.signal }:{}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); }).then(function(o){ if(!o||!o.set) throw new Error('settings'); try{ start(o); }catch(e){ cfg=J=T=st=null; tries=9; if(NET) NET.ready=false; throw e; } })
      .then(function(){ clearTimeout(x); busy=false; },function(){ clearTimeout(x); busy=false; if(NET) NET.fail(); if(++tries<4) setTimeout(get,[0,4000,15000,45000][tries]); });
  }
  if(NET) NET.retry=function(){ tries=0; get(); };
  get();
})();
