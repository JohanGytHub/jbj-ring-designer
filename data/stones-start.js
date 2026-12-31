/* STONE BUILDER, version 2026-12-31c: starts "Add stones" in the Ring Builder. Asked for by the Ring Builder's late file data/redesign-inlays.js (part 369zo), so the page itself holds nothing of it.
   This small file is the only one without a version mark (asked for anew by the browser within minutes); it carries the marks of the others, so the Ring Builder needs no new build when they change.
   Asked for as "?3d" (a ring with stones): the 3D ring with stones first, then the Ring Builder's own 3D file (window.__JBJ_R3F__), also when the first one fails.
   It also holds the safety net for a ring WITH stones, which needs neither the stone service nor another file:
   - the customer sees no price range, from the first moment and as long as the ring has stones;
   - when the stones cannot be loaded, the Summary says so, with "Try again" and "Take the stones out";
   - a quote never leaves without the stones: they are put into the design link and the notes when data/add-stones.js did not do it.
   A ring without stones: nothing here does anything. */
(function(){
  'use strict';
  var W=window, D=document, me=D.currentScript, B='data/', R3=B+'stone-ring-3d.js?v=cece5d126bb6', KEY='jbj-stones-1';
  function add(u,a,then){ var s=D.createElement('script'), k; s.async=false; for(k in a) s.setAttribute(k,a[k]); s.src=u; if(then) s.onload=s.onerror=then; (D.head||D.documentElement).appendChild(s); }
  if(me&&/[?&]3d/.test(me.src)){ if(W.__JBJ_R3F__) add(R3,{},function(){ add(W.__JBJ_R3F__,{}); }); return; }
  if(W.__JBJ_STONES_START__||W.__JBJ_ADD_STONES__) return; W.__JBJ_STONES_START__='2026-12-31c';

  /* the words for when the settings (stone-settings.json: no_price) are not here; they are used only then */
  var WORDS={ price:'We email you a quote with the price.', title:'Your stones', down:'We could not load your stones just now. We kept them, and they go along with your quote request.', again:'Try again', out:'Take the stones out' };
  var WAIT=8000, H=D.documentElement.classList, s=D.createElement('style');
  s.textContent='.jbj-st-np .nb-s7r-r,.jbj-st-np .nb-range-main,.jbj-st-np .nb-range-v,.jbj-st-np .nb-sr-b,.jbj-st-np .nb-s7r-keep,.jbj-st-np .nb-s7r-eng,.jbj-st-on .nb-cust-sees{display:none!important}'
    +'.jbj-st-np .nb-rd-price::after,.jbj-st-np .nb-sr-w::after{content:'+JSON.stringify(WORDS.price)+';display:block;font-weight:600;line-height:1.35}.jbj-st-np .nb-rd-price::after{font-size:17px}'
    +'.jbj-st-np .nb-sr-w::after{position:absolute;top:0;right:0;max-width:50%;font-size:14px;text-align:right}';
  (D.head||D.documentElement).appendChild(s);

  /* ---------- the stones of the ring on this page, exactly as they were kept; null = a ring without stones ---------- */
  function kept(){
    var q, o=null, d, od='';
    try{ q=new URL(performance.getEntriesByType('navigation')[0].name).searchParams; }catch(e){ q=new URLSearchParams(location.search); }
    d=q.get('design'); d=d&&d.replace(/ /g,'+');
    try{ if(d&&q.get('stones')){ o=JSON.parse(decodeURIComponent(escape(atob(q.get('stones').replace(/ /g,'+'))))); if(o&&typeof o==='object') return o; } }catch(e){}
    try{ o=JSON.parse(W.localStorage.getItem(KEY)||'null'); if(!o||o.v!==1||typeof o.q!=='string'||!o.st||typeof o.st!=='object') return null;
      if(o.d>0&&Date.now()-o.t>o.d*864e5) return null; od=new URLSearchParams(o.q).get('design'); if(d?d!==od:!W.localStorage.getItem('nb-ring-design')) return null; return o.st; }catch(e){ return null; }
  }
  /* data/add-stones.js takes over with set(): from then on it says which stones there are and whether a price may show */
  var N=W.__JBJ_STONES_NET__={ st:kept(), ready:false, failed:false, retry:null,
    set:function(st,hide){ N.st=st; N.ready=true; N.failed=false; look(hide); card(); },
    fail:function(){ if(!N.ready){ N.failed=true; card(); } } };
  function look(hide){ H.toggle('jbj-st-on',!!N.st); H.toggle('jbj-st-np',!!N.st&&hide!==false); }
  look();

  /* ---------- when the stones could not be loaded ---------- */
  var box=null, iv=0;
  function card(){
    var on=N.failed&&!N.ready&&!!N.st; if(!on){ clearInterval(iv); iv=0; if(box){ box.remove(); box=null; } return; }
    if(!iv) iv=setInterval(card,400);
    var h=D.querySelector('#acc-body-summary .nb-s7r'); if(!h) return;
    if(!box){ box=D.createElement('section'); box.setAttribute('role','status'); box.setAttribute('data-jbj-stones','down'); box.style.cssText='margin-top:14px;padding-top:14px;border-top:1px solid rgba(128,138,160,.35);font-size:15px;line-height:1.45';
      var t=D.createElement('h3'), p=D.createElement('p'), r=D.createElement('div'); t.textContent=WORDS.title; t.style.cssText='margin:0 0 4px;font-size:16px;font-weight:600'; p.textContent=WORDS.down; p.style.margin='0 0 8px'; r.style.cssText='display:flex;gap:10px;flex-wrap:wrap';
      [[WORDS.again,function(){ N.failed=false; card(); load(); }],[WORDS.out,function(){ N.st=null; try{ W.localStorage.removeItem(KEY); }catch(e){} look(); card(); }]].forEach(function(x){ var b=D.createElement('button'); b.type='button'; b.textContent=x[0]; b.style.cssText='font:inherit;font-weight:600;min-height:44px;padding:8px 16px;border-radius:12px;border:1px solid rgba(128,138,160,.6);background:transparent;color:inherit;cursor:pointer'; b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); x[1](); }); r.appendChild(b); });
      box.appendChild(t); box.appendChild(p); box.appendChild(r); }
    if(box.parentNode!==h) h.appendChild(box);
  }

  /* ---------- a quote never leaves without the stones ---------- */
  var nf=W.fetch;
  W.fetch=function(u,i){
    try{ if(N.st&&i&&typeof i.body==='string'&&typeof SERVICES!=='undefined'&&SERVICES&&u===SERVICES.quote_url){ var b=JSON.parse(i.body), l=b.shareUrl;
      if(typeof l==='string'&&l.indexOf('?design=')>0&&!/[?&]stones=/.test(l)){ var e=encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(N.st)))));
        if(l.length+e.length<3900) b.shareUrl=l+'&stones='+e;
        if(!/^STONES/.test(b.notes||'')) b.notes='STONES (not checked, the stone service did not answer): '+[].concat(N.st).map(function(t){ return [t.stone,t.cut,t.ct+' ct',t.set,t.layout].join(', '); }).join(' | ').slice(0,900)+'.'+(b.notes?' CUSTOMER NOTE: '+b.notes:'');
        i=Object.assign({},i,{ body:JSON.stringify(b) }); } } }catch(x){}
    return nf.call(this,u,i);
  };

  /* ---------- the other files; "Try again" asks again for what is missing ---------- */
  var tm=0;
  function load(){
    clearTimeout(tm); tm=setTimeout(N.fail,WAIT);   /* whatever hangs: after this time the customer is told */
    if(W.__JBJ_ADD_STONES__){ if(N.retry) N.retry(); return; }
    add(B+'stone-rules.js?v=18729263692e',{},function(e){ if(e&&e.type==='error') N.fail(); });
    add(B+'add-stones.js?v=5af5026b29d0',{ 'data-ring':R3, 'data-service':'https://jbj-stone-quote-test.johan-475.workers.dev' },function(){ if(!W.__JBJ_ADD_STONES__) N.fail(); });
  }
  load();
})();
