/* STONE BUILDER, version 2027-01-02x: starts "Add stones" in the Ring Builder. Asked for by the Ring Builder's late file data/redesign-inlays.js (part 369zo), so the page itself holds nothing of it.
   This small file is the only one without a version mark (asked for anew by the browser within minutes); it carries the marks of the others, so the Ring Builder needs no new build when they change.
   Asked for as "?3d" (a ring with stones): the 3D ring with stones first, then the Ring Builder's own 3D file (window.__JBJ_R3F__), also when the first one fails. */
(function(){
  'use strict';
  var W=window, D=document, me=D.currentScript, B='data/', R3=B+'stone-ring-3d.js?v=cece5d126bb6';
  function add(u,a,then){ var s=D.createElement('script'), k; s.async=false; for(k in a) s.setAttribute(k,a[k]); s.src=u; if(then) s.onload=s.onerror=then; (D.head||D.documentElement).appendChild(s); }
  if(me&&/[?&]3d/.test(me.src)){ if(W.__JBJ_R3F__&&!W.__NB_R3P__) add(R3,{},function(){ add(W.__JBJ_R3F__,{}); }); return; }
  if(W.__JBJ_STONES_START__||W.__JBJ_ADD_STONES__) return; W.__JBJ_STONES_START__='2027-01-02x';
  /* ---------- THE SAFETY NET of a ring with stones (one text, in part 369zo and in data/stones-start.js; whichever runs first makes it). It needs no other file and no service. ----------
     It knows which stones belong to the ring on this page, puts them into every price request and every quote, and says so when the stones cannot be loaded.
     The price range (contract D10 with the Ring Builder, 2026-12-31): what shows follows the mark in the answer of the Ring Builder's price service.
     "in": the range, with the stones in it. "not_in": the range of the ring alone, always together with the sentence that it does not include the stones. "no_size": nothing of ours, that page has no range then.
     While the answer is on its way, and with any other answer or none, every amount stays hidden, with one exception: after "not_in" because the stone prices came too late ("late"),
     the price is asked once more; when the ring page can ask quietly, the range of the ring alone and its sentence stay on screen, on purpose, until that new answer is here. Signed-in staff see every amount.
     A link that names stones which cannot be read (N.lost) counts as a ring with stones: no range, and staff are told to ask.
     A ring without stones: it does nothing at all. */
  function net(){
    var W=window, D=document, N=W.__JBJ_STONES_NET__; if(N&&N.v) return N;
    var KEY='jbj-stones-1', SPENT='jbj-stones-link', DAY=864e5, H=D.documentElement.classList;
    /* the words for when the settings (stone-settings.json) are not here; used only then */
    var WORDS={ price:'We email you a quote with the price.', notin:'This price range does not include your stones. We email you a quote for the complete ring.', down:'We could not load your stones, but they go along with your quote.', lost:'We could not read the stones in this link. We will ask you about them when you request a quote.', again:'Try again', out:'Take the stones out' };
    function store(n){ try{ return W[n]||null; }catch(e){ return null; } }
    function get(s,k){ try{ return JSON.parse(store(s).getItem(k)||'null'); }catch(e){ return null; } }
    function dec(x){ return JSON.parse(decodeURIComponent(escape(atob(String(x).replace(/ /g,'+'))))); }
    function enc(o){ return btoa(unescape(encodeURIComponent(JSON.stringify(o)))); }
    /* what makes a ring the same ring: metal, width, shape, sleeve, finish and inlays (not its size or engraving). '' = no ring */
    function id(q){ try{ var z=dec(new URLSearchParams(q).get('design')), n=function(x){ return Number(x).toFixed(2); }, st; st=z&&z.bm?(z.st||[]).map(function(s){ return [s.material,n(s.width)]; }):[]; while(st.length&&st[st.length-1][0]===z.bm) st.pop();   /* base-metal strips at the end say nothing: the Ring Builder writes the same ring with and without them */ return z&&z.bm?JSON.stringify([z.bm,n(z.w),z.p,z.sl||z.bm,z.f,st]):''; }catch(e){ return ''; } }
    /* stones as our own pages write them: only the known parts, names as the staff page allows them, at most 8 places. Anything else is not ours. null = none */
    function pick(x){
      var o=[].concat(x).slice(0,8).map(function(t){ var a=t&&t.at, r={}, ok=!!t&&typeof t==='object'&&!!a&&typeof a==='object'&&a.mid>=0&&a.mid<=1; if(!ok) return null;
        ['layout','stone','cut','set','ct','bezel','pos'].forEach(function(k){ if(typeof t[k]==='string'&&/^[^<>"\\{}|\u0000-\u001f]{1,60}$/.test(t[k])) r[k]=t[k]; else ok=false; });
        r.n=t.n>=0&&t.n<100?Number(t.n):0; r.at={ inlay:!!a.inlay, mid:Number(a.mid) }; return ok?r:null; });
      if(o.indexOf(null)>=0) return null;   /* one place that cannot be read = none can be trusted: the link then counts as 'stones that could not be read', not as the readable part alone */
      return o.length?o.length>1?o:o[0]:null;
    }
    var nv={}, q0, L='', D0=null, raw='', ls=null, R0=get('localStorage','nb-ring-design');   /* the ring the Ring Builder kept, as it was when this page opened */
    try{ nv=performance.getEntriesByType('navigation')[0]||nv; }catch(e){}
    try{ q0=new URL(nv.name).searchParams; }catch(e){ q0=new URLSearchParams(location.search); }
    if(q0.get('design')) L='?design='+encodeURIComponent(q0.get('design')); raw=L&&q0.get('stones')||''; if(raw) try{ ls=pick(dec(raw)); }catch(e){}
    if(!(R0&&typeof R0.q==='string'&&Date.now()-R0.t<30*DAY)) R0=null;
    /* the stones in the page's link count when the link is opened; after that (reload, back) the kept stones do, because the customer may have changed or removed them */
    var spent=nv.type!=='navigate'&&get('sessionStorage',SPENT)===raw, fresh=false, t0=Date.now();
    function rec(){ var o=get('localStorage',KEY); return o&&o.v===1&&typeof o.q==='string'&&typeof o.t==='number'&&Date.now()-o.t<(o.d>0?o.d:30)*DAY?o:null; }
    /* B = the Ring Builder's own record: which ring it opened, the one of the link (B.link) or the one it had kept (B.restored) */
    function builder(){ var B=W.__V2_BACK__, s=B&&B.state; return s&&(s.ready||s.sent)?s:null; }
    function find(){
      var s=builder(), rings, o=rec(), k=null, mine; N.own=false; N.lost=false;
      if(ls&&!spent&&(!s||s.link)){ fresh=true; return ls; } fresh=false;
      rings=(s?[s.link?L:s.restored?s.restored.q:'']:[L,R0?R0.q:'']).map(id).filter(Boolean);
      mine=!!o&&rings.some(function(r){ return r===id(o.q)||r===id(o.r||''); });
      if(mine&&!o.x){ k=pick(o.st); N.own=!!k&&!o.l; if(!k&&o.st!=null) N.lost=true; }   /* stones kept for this ring that cannot be read any more: still a ring with stones, never silently one without */
      /* the link names stones that cannot be read (also "x": they did not fit in the link), and this browser kept none for this ring: still a ring with stones */
      if(!k){ if(raw&&!ls&&!spent&&(!s||s.link)){ N.lost=true; fresh=true; } else if(mine&&o.x) N.lost=true; }
      return k;
    }
    N=W.__JBJ_STONES_NET__={ v:'2027-01-02x', st:null, lost:false, own:false, ready:false, failed:false, decided:false, show:false, text:null, note:'CUSTOMER NOTE:', retry:null, days:0,
      /* data/add-stones.js: the stones as the settings allow them (null = none), and later changes */
      set:function(st){ N.ready=true; N.failed=false; if(!st){ N.out(); return; } N.st=st; N.lost=false; N.own=true; write(); look(); card(); },
      out:function(){ N.st=null; N.lost=false; mark(); try{ store('localStorage').removeItem(KEY); }catch(e){} clean(); look(); card(); },
      fail:function(){ if(!N.ready&&!N.text&&(N.st||N.lost)){ N.failed=true; card(); } },
      when:function(f){ if(N.decided) f(); else wait.push(f); }, hidden:function(){ return state()==='np'; }, notInText:WORDS.notin, state:function(){ return state(); }, look:function(){ look(); } };
    var wait=[], hid=null, was=null, had=false, box=null, iv=0, nf=W.fetch;
    /* the kept record: q = the ring the stones were chosen for, r = that ring as it is now, l = 1 while the stones come from a link and were not checked yet, x = 1: stones named by a link that could not be read */
    function write(){ if(stale||(!N.st&&!N.lost)) return; try{ var o=rec()||{}, k=get('localStorage','nb-ring-design'), s=builder(), r=k&&typeof k.q==='string'&&s&&(s.restored||k.t>=t0)?k.q:'', c=JSON.stringify(o);
      if(fresh||!o.q){ o={ v:1, t:Date.now(), q:fresh?L:r||L, d:o.d }; fresh=false; } if(N.st){ o.st=N.st; delete o.x; } else { delete o.st; o.x=1; } if(N.days>0) o.d=N.days; if(N.own) delete o.l; else o.l=1; if(r) o.r=r; if(o.q&&JSON.stringify(o)!==c) store('localStorage').setItem(KEY,JSON.stringify(o)); }catch(e){} }
    /* the stones are out: the page's address no longer names them either, so a reload or a copied address cannot bring them back */
    function clean(){ try{ var u=new URL(location.href); if(u.searchParams.has('stones')){ u.searchParams.delete('stones'); history.replaceState(history.state,'',u.pathname+u.search+u.hash); } }catch(e){} }
    function mark(){ if(raw) try{ store('sessionStorage').setItem(SPENT,JSON.stringify(raw)); }catch(e){} }
    /* staff see prices only when they are signed in, not by adding ?staff to the link */
    function staff(){ try{ return _staffMode===true&&!!(_staffToken||staffStoredToken()); }catch(e){ return false; } }
    /* the size the stones are counted for. Size unknown with a size group: the size the Ring Builder's program used for the stones, which its /estimate answer names (SIZE_FIELD, the one place for that name; 0 = no answer yet,
       or an answer that names none: the size the page has). A size the customer picked always rules. Only the number of stones shown follows it: the stones in the request, in the link and in the kept record do not change */
    var SIZE_FIELD='stonesSize', used=0, asks=0;
    function group(){ try{ var z=W.__V2_SIZE__.state; return !!z.unknown&&z.group>0; }catch(e){ return false; } }
    N.countSize=function(sz){ return used&&group()?used:sz; };
    function sized(n,a){ if(n!==asks||!a||a.ok!==true) return; var v=a[SIZE_FIELD]; v=typeof v==='number'&&v>0&&v<30?v:0; if(v!==used){ used=v; if(N.resized) N.resized(); } }
    function real(){ var S=W.__NB_S7__, f=S&&S.engPrices; return f?(f._jbj||f).call(S):null; }
    /* ---- the range of a ring with stones. E.sent: the stones text of the last price request that left through this net (null = none yet); E.first: when the first such request
       left that is still unanswered; E.ans: the answer for it; E.called: the stones text for which the Ring Builder was last told to price again; E.since: since when these stones are held */
    /* E.quiet: the answer on screen while the Ring Builder asks again quietly; E.next: the good quiet answer that waits until the Ring Builder has drawn it; E.page: the mark of the range the Ring Builder drew last */
    var E={ sent:null, first:0, ans:null, called:null, late:'', since:Date.now(), cur:null, can:false, quiet:null, next:null, page:null };
    /* the stones as they go into a price request and into the quote's link. 'x' = stones that cannot be read or are too long to send; '' = no stones */
    /* one text for the same stones, however they reached this page (link, kept record, settings): the parts always in the same order */
    function text(){ var f=function(t){ return { layout:t.layout, stone:t.stone, cut:t.cut, set:t.set, ct:t.ct, bezel:t.bezel, n:t.n, pos:t.pos, at:{ inlay:!!t.at.inlay, mid:t.at.mid } }; }; try{ return enc(Array.isArray(N.st)?N.st.map(f):f(N.st)); }catch(e){ return enc(N.st); } }
    function key(){ var t; if(N.lost) return 'x'; if(!N.st) return ''; t=text(); return t.length>3000?'x':t; }
    /* none = nothing of ours on screen; wait = every amount hidden until the answer for these stones is here; in = the range holds the stones; np = no price: the sentence */
    function state(){
      var k=key(), a=E.ans; if(!k||staff()) return 'none';
      if(a&&a.k===k) return a.m==='in'?'in':a.m==='not_in'?'notin':a.m==='no_size'?'none':'np';   /* notin (owner, 2026-12-31): the range of the ring WITHOUT the stones stays on screen, with the sentence that says so */
      return (E.sent===k&&E.first?Date.now()-E.first>45000:!E.can&&Date.now()-E.since>45000)?'np':'wait';   /* no answer in 45 s, or a Ring Builder page that cannot price again */
    }
    /* the Ring Builder's own 'price again' (its part 369w). false = not there (yet) */
    function again(q){ var S=W.__NB_S7__; try{ if(S&&typeof S.priceAgain==='function'){ E.can=true; if(q) S.priceAgain({ quiet:true }); else S.priceAgain(); return true; } }catch(e){} return false; }
    /* whenever the stones held now are not those of the last price request: price again. Once per change, never on a redraw */
    function ask(){
      if(!N.decided) return; var k=key(); if(E.cur!==k){ E.cur=k; E.since=Date.now(); } if(E.called===k) return;
      if(E.sent===k||(E.sent===null&&!k)){ E.called=k; return; }   /* a request with exactly these stones has left already; or no stones and nothing sent with stones */
      E.called=k; E.ans=null; E.first=0; if(!again()) E.called=null;   /* not there yet: asked again at the next look */
    }
    function got(k,a){
      if(k!==key()) return; var m=a&&typeof a.stones==='string'?a.stones:''; E.ans={ k:k, m:m }; E.first=0;
      /* the stone prices came too late: one more try after 5 seconds, then it stays at 'no price' */
      if((m==='no_price'||m==='not_in')&&a.stonesWhy==='late'&&E.late!==k){ E.late=k; setTimeout(function(){ try{ if(key()===k&&E.ans&&E.ans.k===k&&E.ans.m===m){
        if(m==='not_in'&&W.__NB_S7__&&W.__NB_S7__.priceAgainQuiet===true){ E.quiet=E.ans; again(true); look(); return; }   /* the customer is reading this range and its sentence: both stay until the new answer is here */
        E.ans=null; E.first=0; if(!again()) E.ans={ k:k, m:m }; look(); } }catch(e){} },5000); }
      look();
    }
    /* the answer to a quiet request; was = our answer when it left. Only a good answer counts, and only while 'was' is still our answer: otherwise what is on screen stays */
    function gotQuiet(k,a,was){ var m=a&&a.ok===true&&/^(in|not_in)$/.test(a.stones)?a.stones:''; if(m&&k===key()&&E.ans===was){ E.next={ k:k, m:m, was:was, t:Date.now() }; look(); } }
    /* the Ring Builder changes its range in one step and then says so (nb-s7-change): the sentence goes in that same step, so the range without the stones never stands there without it */
    function swap(){ var n=E.next, S=W.__NB_S7__; if(!n) return; if(E.ans!==n.was){ E.next=null; return; }
      if(n.m===n.was.m||E.page===n.m||(Date.now()-n.t>1500&&S&&S.stonesMark===n.m)){ E.ans={ k:n.k, m:n.m }; E.next=null; } }
    /* the sentence under the range while the range does not hold the stones. The Ring Builder's page looks for the attribute data-jbj-st-notin: without it, it hides that range again */
    var ni=null;
    D.addEventListener('nb-s7-change',function(ev){ try{ var d=ev&&ev.detail; if(d&&d.from==='stones') return; if(d&&d.stones!==undefined) E.page=d.stones;
      if(d&&d.stones===null&&E.quiet&&E.ans===E.quiet){ E.ans=null; E.first=0; }   /* not honoured: the Ring Builder cleared its range after all, so wait as after a plain 'price again' */
      if(N.st||N.lost){ if(E.next) look(); setTimeout(look,0); } }catch(e){} });   /* the Ring Builder redrew: look at once, so the sentence is back before anyone can see the range without it */
    function note(on){
      try{ var h=on&&D.querySelector('#acc-body-summary .nb-s7r .nb-rd-price'), t=String(N.notInText||WORDS.notin);
        if(!h){ if(ni){ ni.remove(); ni=null; } return; }
        if(!ni){ ni=D.createElement('p'); ni.setAttribute('data-jbj-st-notin',''); ni.setAttribute('role','status'); ni.style.cssText='margin:4px 0 8px;font-size:14px;line-height:1.35;font-weight:600'; }
        if(ni.textContent!==t) ni.textContent=t;
        if(!ni.isConnected||ni.parentNode!==h.parentNode) h.parentNode.insertBefore(ni,h.nextSibling);   /* directly under the range; put back when the Ring Builder redraws its card */
      }catch(e){}
    }
    function look(){
      if(N.st||N.lost) had=true; if(!had) return;   /* a ring that never had stones: nothing is touched */
      ask(); swap();
      var mode=state(), on=mode==='np', S=W.__NB_S7__, f=S&&S.engPrices; H.toggle('jbj-st-on',!!N.st||N.lost); H.toggle('jbj-st-np',on); H.toggle('jbj-st-wait',mode==='wait'); H.toggle('jbj-st-notin',mode==='notin'); note(mode==='notin');
      if(f&&!f._jbj){ S.engPrices=function(){ return N.hidden()?null:f.call(S); }; S.engPrices._jbj=f; hid=null; }
      try{ if(on&&BUILDER.price_display!=='off'){ was=[BUILDER.price_display]; BUILDER.price_display='off'; } else if(!on&&was){ BUILDER.price_display=was[0]; was=null; } }catch(e){}
      if(on!==hid){ hid=on; try{ D.dispatchEvent(new CustomEvent('nb-s7-change',{ detail:{ from:'stones' } })); }catch(e){} }
    }
    function tick(){
      if(!N.decided&&builder()){ N.st=find(); if(N.st||N.lost) mark(); done(); }
      if(N.decided&&(N.st||N.lost)) write(); look(); card();
      if(N.st||N.lost||!N.decided) setTimeout(tick,N.decided||Date.now()-t0>3e4?500:60);
    }
    function done(){ N.decided=true; wait.splice(0).forEach(function(f){ try{ f(); }catch(e){} }); }
    /* when the stones could not be loaded */
    function card(){
      if(!N.failed||N.ready||!(N.st||N.lost)){ if(box){ box.remove(); box=null; } return; }
      var h=D.querySelector('#acc-body-summary .nb-s7r'); if(!h) return;
      /* one short sentence and two small buttons on one line, so that "Get my quote" stays in view on a phone */
      if(!box){ box=D.createElement('section'); box.setAttribute('role','status'); box.setAttribute('data-jbj-stones','down'); box.style.cssText='margin-top:8px;padding-top:8px;border-top:1px solid rgba(128,138,160,.35);font-size:14px;line-height:1.35';
        var p=D.createElement('p'), r=D.createElement('div'); p.textContent=N.lost?WORDS.lost:WORDS.down; p.style.margin='0'; r.style.cssText='display:flex;gap:20px;margin-bottom:-10px';
        [[WORDS.again,function(){ N.failed=false; card(); if(N.retry) N.retry(); }],[WORDS.out,N.out]].forEach(function(x){ var b=D.createElement('button'); b.type='button'; b.textContent=x[0]; b.style.cssText='font:inherit;font-weight:600;min-height:44px;padding:0;border:0;background:transparent;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer'; b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); x[1](); }); r.appendChild(b); });
        box.appendChild(p); box.appendChild(r); }
      if(box.parentNode!==h) h.appendChild(box);
    }
    /* a quote never leaves without the stones: they go into its design link, and into the notes in front of the customer's own note, which is never cut */
    function quote(i){
      var b=JSON.parse(i.body), x='', l=b.shareUrl, e=N.st?'&stones='+encodeURIComponent(text()):'', fits=!!N.st, own, mx=1e6; try{ x=N.text&&N.text()||''; }catch(z){}
      /* the link carries the stones in this net's own text, the same text the price request carried, so that staff can see the quote is for the stones of the range. A stones= that came with the page's link is replaced */
      if(N.st&&typeof l==='string'&&/[?&]stones=/.test(l)) l=l.replace(/([?&])stones=[^&#]*&?/,'$1').replace(/[?&]$/,'');
      if(typeof l==='string'&&l.indexOf('?design=')>0&&!/[?&]stones=/.test(l)){ fits=fits&&l.length+e.length<3900; b.shareUrl=l+(fits?e:'&stones=x'); }   /* x: too long for the link; the quote still counts as one with stones */
      if(!x&&!N.st) x='STONES: the design link named stones that could not be read. Ask the customer which stones.';
      if(!x) x='STONES (not checked, '+(N.ready?'the ring was not complete':'the stone builder was not loaded')+'). '
        +(N.own?[].concat(N.st).map(function(t){ return [t.stone,t.cut,t.ct+' ct',t.set,t.layout].join(', '); }).join(' | ')+'.':fits?'Open the design link to see them.':'They did not fit in the design link. Ask the customer which stones.');
      own=typeof b.notes==='string'&&b.notes?N.note+' '+b.notes:''; try{ mx=Number(BUILDER.limits.notes_max_length)||mx; }catch(z){}
      if(own&&x.length+own.length+1>mx) x=x.slice(0,Math.max(0,mx-own.length-1)); if(!own||x.length>5) b.notes=x+(own?' '+own:'');   /* no room at all: the customer's note stays as it is, the link names the stones */ return Object.assign({},i,{ body:JSON.stringify(b) });
    }
    /* a browser can bring this page back from its back/forward memory without loading it again (browser Back from the stone builder). The page then still holds the stones as they were when it was left. So: when the kept stones are no longer what they were at that moment, the page loads again and starts from what is kept now. stale: this page must not write its old stones over the kept ones on its way out */
    var stale=false, sig0=null, kept0=true, away=false;
    function sig(){ var o=rec(); return o?JSON.stringify([id(o.q),id(o.r||''),o.st==null?null:o.st,o.x?1:0]):''; }
    /* the page goes into the browser's memory with its price hidden (the Ring Builder's own 'wait' class), so nothing old can show in the moment it comes back */
    function hide(){ if(!away&&!stale){ away=true; kept0=H.contains('nb-sg-wait'); H.add('nb-sg-wait'); } }
    /* data/add-stones.js calls this a moment BEFORE it leaves for the stone builder, so that the hidden price is what the browser has drawn last and keeps as the picture of this page. Should the leaving not happen, the price comes back after 4 seconds */
    N.hide=function(){ try{ hide(); setTimeout(here,4000); }catch(e){} };
    W.addEventListener('pagehide',function(){ try{ if(stale) return; sig0=sig(); hide(); setTimeout(here,1000); }catch(e){} });
    /* here again (back from memory), or never gone (a 'pagehide' without leaving): kept stones changed = load again; otherwise the price shows again. Asked from three sides so that a page that stays can never keep its price hidden */
    function here(){ try{ if(!away||stale) return; if(sig0!==null&&sig()!==sig0){ stale=true; location.reload(); return; } away=false; if(!kept0) H.remove('nb-sg-wait'); }catch(e){} }
    W.addEventListener('pageshow',here); D.addEventListener('visibilitychange',function(){ if(D.visibilityState==='visible') here(); });
    N.st=find(); if(!N.st&&!N.lost){ N.decided=true; return N; }
    var s=D.createElement('style');
    s.textContent='.jbj-st-np .nb-s7r-r,.jbj-st-np .nb-range-main,.jbj-st-np .nb-range-v,.jbj-st-np .nb-sr-b,.jbj-st-np .nb-s7r-keep,.jbj-st-np .nb-s7r-eng,.jbj-st-on .nb-cust-sees{display:none!important}'
      +'.jbj-st-np .nb-rd-price::after,.jbj-st-np .nb-sr-w::after{content:'+JSON.stringify(WORDS.price)+';display:block;font-weight:600;line-height:1.35}.jbj-st-np .nb-rd-price::after{font-size:17px}'
      +'.jbj-st-np .nb-sr-w::after{position:absolute;top:0;right:0;max-width:50%;font-size:14px;text-align:right}'
      +'.jbj-st-wait .nb-s7r-v,.jbj-st-wait .nb-s7r-was,.jbj-st-wait .nb-range-v,.jbj-st-wait .nb-sr-v,.jbj-st-wait .nb-sr-was{visibility:hidden!important}';
    (D.head||D.documentElement).appendChild(s);
    W.fetch=function(u,i){
      var en=null, g, p, c, k='', b, r, qa=null, an=0;   /* staff still get the engraving price that was kept from the customer: it is put back for the moment in which the Ring Builder writes the quote */
      /* every price request of this page names the stones held now (never a ring without stones), and its answer is read here as well */
      try{ if(i&&typeof i.body==='string'&&typeof SERVICES!=='undefined'&&SERVICES&&u===SERVICES.estimate_url){ k=key(); b=k?JSON.parse(i.body):null;
        if(b&&typeof b==='object'&&!Array.isArray(b)){ b.stones=k; i=Object.assign({},i,{ body:JSON.stringify(b) }); } else k='';
        if(k) an=group()?++asks:0; if(k&&i.nbQuiet&&E.ans&&E.ans.k===k) qa=E.ans;   /* a quiet request: our answer, state and sentence stay */
        else { if(E.sent!==k||E.ans||!E.first) E.first=Date.now(); E.sent=k; E.ans=null; if(k) setTimeout(look,0); } } else k=''; }catch(err){ k=''; }
      try{ if((N.st||N.lost)&&i&&typeof i.body==='string'&&typeof SERVICES!=='undefined'&&SERVICES&&u===SERVICES.quote_url){ i=quote(i);
        g=N.hidden()&&W.__NB_S7__&&W.__NB_S7__.eng; p=g&&g.cents==null&&real(); c=p&&(g.type==='text'?p.text:p[g.kind]); if(c>0){ g.cents=c; en=g; } } }catch(err){}
      try{ r=nf.call(this,u,i); }finally{ if(en) en.cents=null; }
      if(k) try{ r.then(function(x){ if(x&&x.ok) return x.clone().json().then(function(a){ if(an) sized(an,a); if(qa) gotQuiet(k,a,qa); else got(k,a); }); }).then(null,function(){}); }catch(err){}
      return r;
    };
    /* the Ring Builder keeps the ring when the page is left: the stones stay with that ring. "New design": no stones */
    W.addEventListener('pagehide',function(){ try{ if(stale) return; var n=W.__V2_NEW_DESIGN__; if(n&&n.leaving) N.out(); else if(N.decided) write(); sig0=sig(); }catch(e){} });
    tick(); return N;
  }
  var N=net(), tm=0; if(!N.st&&!N.lost) D.documentElement.classList.remove('jbj-st-np');
  /* the other files; "Try again" asks again for what is missing */
  function load(){
    clearTimeout(tm); tm=setTimeout(N.fail,8000);   /* whatever hangs: after this time the customer is told */
    if(W.__JBJ_ADD_STONES__){ if(N.again) N.again(); return; }
    add(B+'stone-rules.js?v=3903a0773bd6',{},function(e){ if(e&&e.type==='error') N.fail(); });
    add(B+'add-stones.js?v=95b22b820e5a',{ 'data-ring':R3, 'data-service':'https://jbj-stone-quote-test.johan-475.workers.dev' },function(){ if(!W.__JBJ_ADD_STONES__) N.fail(); });
  }
  N.retry=load; load();
})();
