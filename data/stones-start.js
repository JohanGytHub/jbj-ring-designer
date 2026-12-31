/* 2026-12-30 STONE BUILDER: starts "Add stones" in the Ring Builder. Asked for by the Ring Builder's late file data/redesign-inlays.js (part 369zo), so the page itself holds nothing of it.
   This small file is the only one without a version mark (asked for anew by the browser within minutes); it carries the marks of the others, so the Ring Builder needs no new build when they change.
   Asked for as "?3d" (a ring with stones): the 3D ring with stones first, then the Ring Builder's own 3D file (window.__JBJ_R3F__), also when the first one fails. */
(function(){
  'use strict';
  var W=window, D=document, me=D.currentScript, B='data/', R3=B+'stone-ring-3d.js?v=cece5d126bb6';
  function add(u,a,then){ var s=D.createElement('script'), k; s.async=false; for(k in a) s.setAttribute(k,a[k]); s.src=u; if(then) s.onload=s.onerror=then; (D.head||D.documentElement).appendChild(s); }
  if(me&&/[?&]3d/.test(me.src)){ if(W.__JBJ_R3F__) add(R3,{},function(){ add(W.__JBJ_R3F__,{}); }); return; }
  if(W.__JBJ_STONES_START__||W.__JBJ_ADD_STONES__) return; W.__JBJ_STONES_START__=1;
  /* a customer sees no price of a ring with stones: the Ring Builder's price range is hidden at once when there may be stones; data/add-stones.js decides when it is here */
  var H=D.documentElement.classList, s=D.createElement('style'), m=false; s.textContent='.jbj-st-np .nb-s7r-r,.jbj-st-np .nb-range-main,.jbj-st-np .nb-range-v,.jbj-st-np .nb-sr-w,.jbj-st-np .nb-s7r-keep,.jbj-st-np .nb-s7r-eng,.jbj-st-on .nb-cust-sees{display:none!important}'; (D.head||D.documentElement).appendChild(s);
  try{ m=/[?&]stones=/.test(performance.getEntriesByType('navigation')[0].name)||!!W.localStorage.getItem('jbj-stones-1'); }catch(e){} if(m) H.add('jbj-st-np');
  add(B+'stone-rules.js?v=18729263692e',{}); add(B+'add-stones.js?v=7aecd50d7f29',{ 'data-ring':R3, 'data-service':'https://jbj-stone-quote-test.johan-475.workers.dev' },function(e){ if(e&&e.type==='error') H.remove('jbj-st-np'); });
})();
