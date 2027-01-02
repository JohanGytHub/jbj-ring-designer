/* STONE BUILDER in the Ring Builder, version 2027-01-02x: the "Add stones" card on the Inlays step and on the Summary, and the kept stones in the 3D ring.
   Adds only: reads the ring through the Ring Builder's own record (window.__V2_BACK__), and changes nothing for a ring without stones.
   Which stones belong to the ring on this page, showing or hiding its price range, and putting the stones into the quote is the work of the safety net (window.__JBJ_STONES_NET__, made in
   part 369zo or data/stones-start.js); this file gives it the checked stones and the words. If anything here fails, or the stone price service does not answer, the Ring Builder works as without it.
   Stones that the settings no longer offer are not dropped: the ring stays a ring with stones (no range with the stones in it), the card says so, and a quote names them for staff. The same when a link names stones that cannot be read.
   The stones are kept on the customer's device in localStorage "jbj-stones-1" = { v, t, q: the ring's design link, r: that ring as it is now, st: the stones, l: 1 = from a link, not checked yet }. */
(function(){
  'use strict';
  var W=window, D=document, me=D.currentScript, SVC=/^(127\.|localhost$)/.test(location.hostname)?location.origin:me&&me.getAttribute('data-service');
  if(!SVC||W.__JBJ_ADD_STONES__||!W.JBJ_STONES||!W.__JBJ_STONES_NET__) return;
  var A=W.__JBJ_ADD_STONES__={ state:{ on:false, price:null } }, cfg=null, J=null, T=null, st=null, NET=W.__JBJ_STONES_NET__, off=false, sig='', cards={}, seq=0, timer=0, ptimer=0, ask='', price=null, lastModel='';
  function forget(){ st=null; off=false; NET.out(); }
  function back(){ var B=W.__V2_BACK__; return B&&B.state&&B.state.ready?B:null; }
  /* the ring on the page, as the design link writes it; null = not complete enough for stones */
  function ring(){ try{ var s=state, d=Number(BUILDER.ring_size.default); if(!s.baseMetal||!(s.ringWidth>0)||!s.profile||!s.finish) return null;
    var l=(s.strips||[]).map(function(x){ return { material:x.material, width:Number(x.width) }; }); if(l.some(function(x){ return !Object.prototype.hasOwnProperty.call(cfg.groups,x.material)||!(x.width>0); })) return null;
    return { bm:s.baseMetal, w:Number(s.ringWidth), p:s.profile, st:l, sl:s.sleeve||s.baseMetal, f:s.finish, sz:Number(s.ringSize)||d }; }catch(e){ return null; } }
  function keep(){ if(st) NET.set(J.pack(st)); }
  /* the same ring, with the size its stones are counted for: another one only while the size is unknown with a size group and the Ring Builder's answer named the size it used. The 3D ring keeps its own size, and so its own stones */
  function counted(){ var r=ring(); if(r&&typeof NET.countSize==='function') r.sz=NET.countSize(r.sz); return r; }
  /* the stones are counted for another size than the page has AND at least one set has another number of stones there: one more sentence for the customer (owner, 2027-01-01; a fixed number, such as 3 stones together, is the same at every size: no sentence). Words: settings, screen_texts.count_for_size */
  function forSize(q){ var r=ring(), w=cfg.set.screen_texts.count_for_size; return !r||r.sz===q.sz||!st.some(function(t){ return J.total(q,t)!==J.total(r,t); })?[]:[[J.say(typeof w==='string'&&w.trim()?w:SPARE.count_for_size,{ size:J.f(q.sz) })]]; }
  function listing(){ try{ return W.__NB_LISTING__&&W.__NB_LISTING__.get()||''; }catch(e){ return ''; } }
  /* words that an older stone-settings.json does not have yet; used only then */
  var SPARE={ count_for_size:'This number of stones is for ring size {size}, the size we use for your price until we know your exact size.',
    off_title:'Please look at your stones', off_text:'A stone you chose is no longer offered. Pick another stone or take the stones out.', off_pick:'Pick another stone', quote_off:'STONES: the customer chose stones that are no longer offered: {stones}. Please offer another stone.',
    lost_title:'Your stones', lost_text:'We could not read the stones in this link. Pick them again, or request your quote and we will ask you about them.', lost_pick:'Pick the stones again', quote_lost:'STONES: the design link named stones that could not be read. Ask the customer which stones.' };
  function word(k){ return typeof T[k]==='string'&&T[k]?T[k]:SPARE[k]; }
  function chosen(){ return [].concat(NET.st||[]).map(function(t){ return [t.stone,t.cut,t.ct+' ct',t.set,t.layout].join(', '); }).join(' | '); }

  /* ---------- the stones in the 3D ring (the renderer data/stone-ring-3d.js asks this before every ring it draws) ---------- */
  W.__JBJ_STONE_MODEL__=function(){ var r=st&&J&&ring(); return r?J.modelAll(r,st):null; };
  function redraw(){ try{ var P=W.__NB_R3P__, g=P&&P.ring(), m=P&&P.state.model; if(!g||!m) return; var k=JSON.stringify(W.__JBJ_STONE_MODEL__()); if(k===lastModel) return; lastModel=k; g.set(m).catch(function(){}); }catch(e){} }

  /* ---------- going to the stone builder ---------- */
  function go(){
    var B=back(), o; if(!B) return; try{ B.save(); o=B.saved(); }catch(e){} if(!o||!o.q) return;
    var u='stones.html'+o.q, L=listing(); if(L) u+='&listing='+encodeURIComponent(L);
    if(st) u+='&stones='+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(J.pack(st))))));
    if(staff()) u+='&staff';
    /* the price is hidden first and the page left only after the browser has drawn that (two frames; 200 ms at most): a browser that brings this page back from its memory shows the last drawn picture for a moment */
    var gone=false, leave=function(){ if(!gone){ gone=true; A.go(u); } };
    try{ if(typeof NET.hide==='function'){ NET.hide(); requestAnimationFrame(function(){ requestAnimationFrame(leave); }); setTimeout(leave,200); return; } }catch(e){}
    leave();
  }
  A.go=function(u){ location.href=u; };

  /* staff (?staff): the Ring Builder's own staff sign-in; its price service checks it with every request */
  function staff(){ try{ return _staffMode===true; }catch(e){ return false; } }
  function token(){ try{ return staff()&&(_staffToken||staffStoredToken())||''; }catch(e){ return ''; } }
  function usd(n){ return n===null?cfg.set.staff_texts.missing:'$'+Number(n).toLocaleString('en-US',{ minimumFractionDigits:2, maximumFractionDigits:2 }); }
  /* a confirmed made-to-order band (the Ring Builder keeps this key only while there is one): our ring line is the price of a plain ring, so it is left out */
  function band(){ try{ return JSON.parse(sessionStorage.getItem('nb-sb-handover')||'null').solidBand===true; }catch(e){ return false; } }
  function staffLines(){ var s=price&&price.staff, Z=cfg.set.staff_texts; if(!s||!token()) return []; var o=[[Z.title,'p']]; if(s.missing) o.push([J.say(Z.missing_note,{ n:s.missing }),'p']); if(cfg.placeholder_prices) o.push([Z.test,'n']); if(band()) o.push([Z.made_to_order||'Made-to-order band: the price of the ring itself is in the Ring Builder\'s own lines.','n']); else o.push([Z.ring+': '+usd(s.ring_total)]);
    s.sets.forEach(function(x){ o.push([x.place+': '+usd(x.total)]); x.rows.forEach(function(y){ o.push([y.label+': '+usd(y.price),'n']); }); }); if(s.setup) o.push([Z.setup+': '+usd(s.setup)]); if(s.multiplier&&s.multiplier.on) o.push([s.multiplier.label+': '+usd(s.multiplier.price)]); o.push([s.markup.label+': '+usd(s.markup.price)],[Z.overhead+': '+usd(s.overhead.total)]); s.overhead.rows.forEach(function(y){ o.push([y.label+': '+usd(y.price),'n']); }); return o; }   /* no total of our own here: the Ring Builder's total on this page holds the stones, and ours is the stand-alone calculation */

  /* ---------- staff only: every stone line with its price. Customers get their price range from the Ring Builder itself, with the stones in it (contract D10); this card shows them no amount ---------- */
  function money(n){ return '$'+Number(n).toLocaleString('en-US'); }
  function timed(ms){ var c=W.AbortController?new AbortController():null; if(c) setTimeout(function(){ c.abort(); },ms); return c?{ signal:c.signal }:{}; }
  function wantPrice(r){
    if(!token()){ price=null; ask=''; A.state.price=null; return; }
    var L=listing(), k=JSON.stringify(Object.assign({ design:{ baseMetal:r.bm, ringWidth:r.w, profile:r.p, finish:r.f, sleeve:r.sl, ringSize:r.sz, strips:r.st }, stones:J.pack(st) },L?{ listing:L }:{})), tok=token(); if(k+tok===ask) return; ask=k+tok; price=null; var my=++seq; clearTimeout(ptimer);
    ptimer=setTimeout(function(){ fetch(SVC+'/stone-estimate',Object.assign(timed(10000),{ method:'POST', headers:Object.assign({ 'Content-Type':'application/json' },tok?{ Authorization:'Bearer '+tok }:{}), body:k })).then(function(x){ return x.json(); }).then(function(a){ if(my!==seq) return; price=a&&a.ok&&a.with_stones?a:null; A.state.price=price; later(); },function(){ if(my===seq) ask=''; }); },450);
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
    var r=counted(); if(!r) return null; var why, b;
    if(NET.lost) return { h:word('lost_title'), p:[[word('lost_text')]], b:[[word('lost_pick'),0,go],[T.drop,1,drop]], n:'' };   /* no 'your stones go along': they could not be read */
    if(off) return { h:word('off_title'), p:[[word('off_text')]], b:[[word('off_pick'),0,go],[T.drop,1,drop]], n:T.quote_info };
    if(st){ var F=J.faults(r,st), i=0; while(i<F.length&&!F[i]) i++; why=F[i]||''; var bad=st[i];
      if(why){ b=J.best(r,bad,J.rest(st,bad)); return { h:T.bad_title, p:[[why]], b:(b?[[J.say(moved(r,bad,b)?T.fix_place:T.fix,{ ct:b.ct, place:low(J.zoneOf(r,b).name) }),0,function(){ st[i]=b; keep(); later(); }]]:[]).concat([[T.drop,1,drop]]), n:'' }; }
      wantPrice(r); return { h:T.has_title, p:st.map(function(t){ return [st.length>1?J.where(r,t)+': '+J.line(r,t):J.line(r,t)]; }).concat(forSize(r),staffLines()), b:[[T.change,0,go],[T.drop,1,drop]], n:T.quote_info }; }
    if(J.start(r)) return { h:T.title, p:[[T.text]], b:[[T.add,0,go]], n:'' };
    why=J.ringWhy(r)||J.zones(r).map(J.zoneWhy).filter(Boolean)[0]||''; return { h:T.title, p:[[why]], b:[], n:'' };
  }
  function host(k){ if(k==='sum') return D.querySelector('#acc-body-summary .nb-s7r')||null; return D.querySelector('#acc-body-compose'); }
  function paint(){
    timer=0; if(!J) return; NET.look(); if(!back()) return; var v=null; try{ v=view(); }catch(e){ v=null; }
    var s=v?JSON.stringify([v.h,v.p,v.n,v.b.map(function(x){ return x[0]; })]):'';
    ['cmp','sum'].forEach(function(k){ var h=host(k), c=cards[k]; if(!h){ return; } if(!c){ c=cards[k]=el('section','jbj-st'+(k==='cmp'?' c':'')); c.setAttribute('aria-live','polite'); c.setAttribute('data-jbj-stones',k); }
      if(c.parentNode!==h||h.lastElementChild!==c) h.appendChild(c); if(c._s!==s){ c._s=s; draw(c,v); } });
    A.state.on=!!st; A.state.off=off; A.state.lost=!!NET.lost; redraw();
  }
  function later(){ if(!timer) timer=setTimeout(paint,120); }

  /* ---------- the quote: the stones go along in the customer's note and in the design link, both of which the quote already has ---------- */
  function quoteText(){
    if(NET.lost) return word('quote_lost'); if(off) return J.say(word('quote_off'),{ stones:chosen() });
    var r=st&&J&&counted(); if(!r) return ''; if(J.checkAll(r,st)) return T.quote_bad;
    return st.map(function(t,i){ return J.say(st.length>1?T.quote_many:T.quote_stones,{ n:i+1, of:st.length, line:J.line(r,t), place:J.where(r,t), bezel:t.set==='Bezel'?' '+J.say(T.quote_bezel,{ metal:J.name(t.bezel) }):'' }); }).join(' ');   /* no range in the note: the quote's own range holds the stones */
  }
  /* the 3D ring with stones, when this page was opened without it (a quote's link) and the 3D ring has not started yet */
  function core3(){ if(W.__NB_R3__) return; var u=me.getAttribute('data-ring'); if(!u) return; var x=el('script'); x.src=u; x.async=false; x.onload=later; D.head.appendChild(x); }

  /* ---------- start ---------- */
  function start(c){
    cfg=c; J=W.JBJ_STONES.make(cfg); T=cfg.set.ring_builder_card; css();
    if(typeof cfg.set.screen_texts.not_in==='string'&&cfg.set.screen_texts.not_in.trim()) NET.notInText=cfg.set.screen_texts.not_in; NET.days=cfg.set.keep_stones_days; NET.note=T.quote_note; NET.text=quoteText; NET.resized=later;
    NET.when(function(){ try{ if(NET.st){ var a=[].concat(NET.st); st=J.cleanAll(a);
        if(!st||st.length<a.length){ off=true; NET.ready=true; NET.failed=false; NET.look(); }   /* a stone is no longer offered: the stones stay with the ring as they were chosen */
        else NET.set(J.pack(st)); if(st) core3(); } else NET.ready=true; later(); }catch(e){ J=st=null; NET.text=null; NET.ready=false; NET.fail(); } });
    ['click','change','keyup'].forEach(function(n){ D.addEventListener(n,later,true); });
    new MutationObserver(function(l){ for(var i=0;i<l.length;i++){ var x=l[i].target; if(!(x.closest&&x.closest('.jbj-st'))){ later(); return; } } }).observe(D.getElementById('v2-acc-stack')||D.body,{ childList:true, subtree:true });
    var n=0, iv=setInterval(function(){ if(back()||++n>120){ clearInterval(iv); later(); } },250);
  }
  /* asked with a time limit, and again after a while. Without an answer the safety net in data/stones-start.js looks after a ring with stones; a ring without stones is as without this file */
  var tries=0, busy=false;
  function get(){
    if(cfg||busy) return; busy=true; var c=W.AbortController?new AbortController():null, x=setTimeout(function(){ if(c) c.abort(); },7000);
    W.fetch(SVC+'/stone-config',c?{ signal:c.signal }:{}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); }).then(function(o){ if(!o||!o.set) throw new Error('settings'); try{ start(o); }catch(e){ cfg=J=T=st=null; tries=9; NET.text=null; NET.ready=false; throw e; } })
      .then(function(){ clearTimeout(x); busy=false; },function(){ clearTimeout(x); busy=false; NET.fail(); if(++tries<4) setTimeout(get,[0,4000,15000,45000][tries]); });
  }
  NET.again=function(){ tries=0; get(); };
  get();
})();
