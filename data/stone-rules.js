/* 2026-12-30 STONE BUILDER: the stone rules, in one place. Used by stones.html, by data/add-stones.js in the Ring Builder and by the stone price service, so all three
   give the same answer. No numbers and no words live here: every value comes from the stone settings (stone-settings.json, through /stone-config).
   A ring "r" is the Ring Builder's own design link: { bm, w, p, st:[{material,width}], sl, f, sz }.
   One ring can hold several sets of stones, one set in each place: a list of "t" (a single set is also written without the list).
   Stones "t" are { layout, stone, cut, set, ct, bezel, n, pos, at:{ inlay, mid } }; mid = the middle of the place, as a share of the ring width. */
(function(G){
'use strict';
G.JBJ_STONES={ make:function(cfg){
  var C=cfg.set, R=C.rules, SI=R.stones_may_sit_in, X=C.texts, GEO=cfg.geometry, WALL=GEO.thickness_mm, E=1e-6;
  function f(n){ return String(Math.round(n*100)/100); }
  function say(s,v){ return String(s).replace(/\{(\w+)\}/g,function(m,k){ return v&&v[k]!=null?v[k]:m; }); }
  function by(l,k,v){ return l.filter(function(x){ return x[k]===v; })[0]; }
  function lay(n){ return by(C.layouts,'name',n); } function stone(n){ return by(C.stones,'name',n); }
  /* a stone can come in fewer cuts and sizes than the builder has: only what has a price is in stone.sizes */
  function comes(n,cut,ct){ var s=stone(n), l=s&&s.sizes&&Object.prototype.hasOwnProperty.call(s.sizes,cut)?s.sizes[cut]:[]; return ct===undefined?l.length>0:l.indexOf(ct)>=0; }
  function stoneName(n){ var s=stone(n); return s?(s.quality_of||s.name)+(s.grade?' '+s.grade:'')+(s.about&&!s.about_in_name?' ('+low(s.about)+')':''):n; }
  function mm(ct){ return by(C.stone_sizes,'carat',ct).mm; }
  function name(m){ return cfg.names&&Object.prototype.hasOwnProperty.call(cfg.names,m)?cfg.names[m]:m; }
  function grp(m){ return Object.prototype.hasOwnProperty.call(cfg.groups,m)?cfg.groups[m]:''; }
  function on(l){ return l.filter(function(x){ return x.enabled; }); }
  function metalOk(m){ return Object.prototype.hasOwnProperty.call(SI.can_hold_a_stone,m)&&SI.can_hold_a_stone[m]===true; }
  /* the places on the ring: every strip of the design; ring metal beside ring metal is one place */
  function zones(r){
    var at=0, out=[], w=Number(r.w);
    (r.st||[]).forEach(function(s){ var b=Math.min(w,at+Number(s.width)); if(!(b>at+E)) return; var l=out[out.length-1], inl=s.material!==r.bm;
      if(l&&!inl&&!l.inlay) l.b=b; else out.push({ mat:s.material, a:at, b:b, inlay:inl }); at=b; });
    if(at<w-E){ var l=out[out.length-1]; if(l&&!l.inlay) l.b=w; else out.push({ mat:r.bm, a:at, b:w, inlay:false }); }
    out.forEach(function(z,i){ z.id=(z.inlay?'i':'b')+i; z.mid=(z.a+z.b)/2/w; z.whole=out.length===1; });
    out.forEach(function(z){ z.name=out.length===1?X.zone_whole:z.inlay?X.zone_inlay:say(X.zone_base,{ side:Math.abs(z.mid-.5)<.02?X.middle:z.mid<.5?X.left:X.right }); });
    return out;
  }
  function side(l){ return /^Side/.test(l.position||''); } function off(l){ return /^Left/.test(l.position||''); }
  function full(l){ return l.stone_count.type==='around_ring'&&l.stone_count.share===1; }
  function edge(z){ return z.inlay?SI.min_metal_each_side_mm.inlay:SI.min_metal_each_side_mm.base_metal; }
  function may(z){ return metalOk(z.mat)&&(z.inlay?SI.inlay:SI.base_metal)&&(z.inlay||z.whole||R.stones_beside_an_inlay_allowed); }
  /* how wide a stone is with what holds it: a bezel is a rim of metal around the stone (bezel_outside_size_factor, the same number the 3D ring draws), so the rim counts (2027-01-01) */
  function out(ct,set){ return mm(ct)*(set==='Bezel'?R.bezel_outside_size_factor:1); }
  function need(l,ct,set){ return l.rows*out(ct,set)+(l.rows-1)*R.gap_between_stones_mm; }
  function sets(l){ return l.settings.filter(function(x){ var y=by(C.settings,'name',x); return y&&y.enabled; }); }   /* the settings this layout can have now */
  function ringWhy(r){ if(R.profiles.indexOf(r.p)<0) return X.ring_profile; var w=R.ring_width_mm; return r.w<w.min-E||r.w>w.max+E?say(X.ring_width,w):''; }
  function zoneWhy(z){
    if(!may(z)) return say(X.blocked_metal,{ metal:name(z.mat) });
    var m=Math.min.apply(null,on(C.layouts).filter(function(l){ return !side(l); }).map(function(l){ return Math.min.apply(null,l.sizes_ct.map(function(c){ return Math.min.apply(null,sets(l).map(function(s){ return need(l,c,s); })); })); }));
    return z.b-z.a+E<m+2*edge(z)?say(X.too_narrow,{ have:f(z.b-z.a), need:f(m+2*edge(z)) }):'';
  }
  function sizeFits(z,l,ct,set){   /* without a set: does it fit in at least one of the settings */
    if(set===undefined) return sets(l).some(function(s){ return sizeFits(z,l,ct,s); });
    if(side(l)) return out(ct,set)+2*SI.min_metal_each_side_mm.base_metal<=WALL+E;
    var room=z.b-z.a-2*edge(z)-need(l,ct,set); return room>=-E&&(!off(l)||room>=R.off_center.extra_room_mm-E);
  }
  /* stones in the side of the ring: on the left side, the right side or both, each in the ring metal at that edge */
  function sideZones(r,p){ var a=zones(r), f=a[0], e=a[a.length-1]; return p==='Right'?[e]:p==='Both'&&e!==f?[f,e]:[f]; }
  function posWhy(r,l,p){ return l.sides.indexOf(p)<0?X.edge_piece_only:sideZones(r,p).some(function(z){ return z.inlay; })?X.side_is_inlay:''; }
  function sidesAt(r,z,l){ return l.sides.filter(function(p){ return !posWhy(r,l,p)&&sideZones(r,p).some(function(y){ return y.id===z.id; }); }); }
  function rings(t){ return side(lay(t.layout))&&t.pos==='Both'?2:1; }
  function layBlock(r,z,l){   /* why this layout can never go here, whatever the stone size */
    if(r.w<l.min_ring_width_mm-E) return say(X.needs_width,{ mm:f(l.min_ring_width_mm) });
    if(side(l)&&!metalOk(r.bm)) return say(X.blocked_metal,{ metal:name(r.bm) });
    if(side(l)&&z.inlay) return X.base_metal_only;
    if(side(l)&&!sidesAt(r,z,l).length) return X.edge_piece_only;
    if(off(l)&&zones(r).length>1) return X.plain_ring_only;
    return '';
  }
  /* too narrow for every size: the smallest width this layout needs here, metal beside the stones included, and the width there is. Without the words with the numbers in the settings: the words without them */
  function narrow(z,l){
    var s=side(l), m=Math.min.apply(null,l.sizes_ct.map(function(c){ return Math.min.apply(null,sets(l).map(function(x){ return s?out(c,x)+2*SI.min_metal_each_side_mm.base_metal:need(l,c,x)+2*edge(z)+(off(l)?R.off_center.extra_room_mm:0); })); }));
    return X.needs_mm?say(X.needs_mm,{ need:f(m), have:f(s?WALL:z.b-z.a) }):X.no_size_fits;
  }
  function layWhy(r,z,l){ return layBlock(r,z,l)||(l.sizes_ct.some(function(c){ return sizeFits(z,l,c); })?'':narrow(z,l)); }
  /* the place a kept set of stones means on this ring: same kind of place (inlay or ring metal) that holds the same middle */
  function zoneOf(r,t){ var a=t&&t.at; if(!a) return null; if(side(lay(t.layout))) return sideZones(r,t.pos)[0]||null; var w=Number(r.w), x=a.mid*w;
    return zones(r).filter(function(z){ return z.inlay===!!a.inlay&&x>z.a-E&&x<z.b+E; })[0]||null; }
  function holds(r,t){ var z; if(side(lay(t.layout))) return t.pos==='Both'?['side Left','side Right']:['side '+t.pos]; z=zoneOf(r,t); return z?[z.id]:[]; }   /* every place these stones take up */
  function spot(z){ return { inlay:z.inlay, mid:Math.round(z.mid*1e4)/1e4 }; }
  /* a set of stones as the settings allow it, whatever the ring; null = not one of ours */
  function clean(t){
    if(!t||typeof t!=='object') return null;
    var l=lay(t.layout), s=stone(t.stone), a=t.at; if(!l||!l.enabled||!s||!s.enabled||!a||typeof a.mid!=='number'||!(a.mid>=0&&a.mid<=1)) return null;
    var cut=by(C.stone_cuts,'name',t.cut), set=by(C.settings,'name',t.set), n=l.stone_count;
    if(!cut||!cut.enabled||l.cuts.indexOf(t.cut)<0||!set||!set.enabled||l.settings.indexOf(t.set)<0||l.sizes_ct.indexOf(t.ct)<0) return null;
    var bz=by(C.bezel_metals,'name',t.bezel); if(!bz||!bz.enabled) return null;
    if(n.type==='choice'&&n.options.indexOf(t.n)<0) return null;
    return { layout:l.name, stone:s.name, cut:t.cut, set:t.set, ct:t.ct, bezel:t.bezel, n:n.type==='choice'?t.n:0, pos:side(l)?(l.sides.indexOf(t.pos)>=0?t.pos:l.sides[0]):t.pos==='Right'?'Right':'Left', at:{ inlay:!!a.inlay, mid:a.mid } };
  }
  function check(r,t){   /* '' = these stones fit this ring; else the reason in the customer's words */
    var y=ringWhy(r); if(y) return y; var z=zoneOf(r,t); if(!z) return X.place_gone;
    var l=lay(t.layout); y=zoneWhy(z); if(!may(z)) return y; if(!comes(t.stone,t.cut,t.ct)) return X.stone_not_in_size;
    if(side(l)&&posWhy(r,l,t.pos)) return l.name+': '+low(posWhy(r,l,t.pos))+'.';
    y=layBlock(r,z,l); if(y) return l.name+': '+y.charAt(0).toLowerCase()+y.slice(1)+'.';
    return sizeFits(z,l,t.ct,t.set)?'':X.stones_do_not_fit+(side(l)?'':' '+say(X.needs_room,{ need:f(need(l,t.ct,t.set)+2*edge(z)), have:f(z.b-z.a) }));
  }
  /* two sets on one ring: '' = they can be together, else why not. Side stones and stones on the outside go together when the side stones, which reach into the metal, stay clear */
  function pair(r,a,b){
    var h=holds(r,b), sa=side(lay(a.layout)), sb=side(lay(b.layout)), d, x, g; if(holds(r,a).some(function(i){ return h.indexOf(i)>=0; })) return X.two_in_one_place; if(sa===sb) return '';
    d=sa?a:b; x=sa?b:a; if(!zoneOf(r,x)) return ''; g=middle(r,x); h=need(lay(x.layout),x.ct,x.set)/2;
    function near(room){ return room+E<mm(d.ct)*R.side_stone_depth_share+SI.min_metal_each_side_mm.base_metal; }
    return (d.pos!=='Right'&&near(r.w/2+g-h))||(d.pos!=='Left'&&near(r.w/2-g-h))?X.side_too_close:'';
  }
  function fits(r,t,others){ return !check(r,t)&&!(others||[]).some(function(o){ return pair(r,t,o); }); }
  function sized(t){ var m=mm(t.ct); function gap(c){ var d=mm(c)-m; return d>E?1e3+d:-d; } return lay(t.layout).sizes_ct.slice().sort(function(a,b){ return gap(a)-gap(b); }); }   /* the same size, then smaller, then larger */
  /* the sizes to try, in this cut and then in the layout's other cuts */
  function tries(t){ var c=[t.cut].concat(lay(t.layout).cuts.filter(function(x){ var y=by(C.stone_cuts,'name',x); return x!==t.cut&&y&&y.enabled; })), s=sized(t), o=[]; c.forEach(function(x){ s.forEach(function(z){ if(comes(t.stone,x,z)) o.push([x,z]); }); }); return o; }
  function settle(r,t,others,stay){   /* the same stones in this place in the nearest size, and side of the ring, that goes with the others; null = none. stay = keep the side */
    var l=lay(t.layout), ps=side(l)&&!stay?[t.pos].concat(l.sides):[t.pos], cs=tries(t), i, k, o;
    for(k=0;k<ps.length;k++) for(i=0;i<cs.length;i++){ o=JSON.parse(JSON.stringify(t)); o.cut=cs[i][0]; o.ct=cs[i][1]; o.pos=ps[k]; if(side(l)) o.at=spot(zoneOf(r,o)); if(fits(r,o,others)) return o; } return null;
  }
  function best(r,t,others){   /* the same stones where and in the size that fits, or null; others = the other sets on the ring */
    if(ringWhy(r)) return null; var z=zoneOf(r,t), l=lay(t.layout), o=z&&settle(r,t,others), i, all=zones(r); if(o||side(l)) return o||null;
    for(i=0;i<all.length;i++){ o=JSON.parse(JSON.stringify(t)); o.at=spot(all[i]); o=settle(r,o,others); if(o) return o; } return null;
  }
  function count(r,t){   /* stones in one row */
    var l=lay(t.layout), c=l.stone_count; if(c.type==='fixed') return c.value; if(c.type==='choice') return t.n;
    var rad=(r.sz*GEO.size_multiplier_mm+GEO.size_intercept_mm)/2+WALL-(side(l)?WALL/2:0);
    return Math.floor(2*Math.PI*rad*c.share/(mm(t.ct)+R.gap_between_stones_mm)+1e-9);
  }
  function low(x){ return x.charAt(0).toLowerCase()+x.slice(1); }
  function defaults(r,z,l,o){
    o=o||{}; var ss=sets(l), set=[o.set].concat(ss).filter(function(s){ return ss.indexOf(s)>=0&&l.sizes_ct.some(function(c){ return sizeFits(z,l,c,s); }); })[0]||ss[0], ok=l.sizes_ct.filter(function(c){ return sizeFits(z,l,c,set); }), n=l.stone_count, bz=on(C.bezel_metals).map(function(b){ return b.name; }), st=on(C.stones).map(function(s){ return s.name; });
    var sd=side(l)?sidesAt(r,z,l):[], one=sd.filter(function(p){ return p!=='Both'; });
    function keep(v,a){ return a.indexOf(v)>=0?v:a[0]; }
    function live(names,list){ return names.filter(function(x){ var y=by(list,'name',x); return y&&y.enabled; }); }
    return { layout:l.name, stone:keep(o.stone,st), cut:keep(o.cut,live(l.cuts,C.stone_cuts)), set:set, ct:ok.indexOf(o.ct)>=0?o.ct:ok[Math.floor((ok.length-1)/2)],
      bezel:keep(o.bezel,bz), n:n.type==='choice'?(n.options.indexOf(o.n)>=0?o.n:n.default):0, pos:side(l)?(z.whole&&sd.indexOf(o.pos)>=0?o.pos:one[0]||sd[0]):o.pos==='Right'?'Right':'Left', at:spot(z) };
  }
  function start(r,old,others){   /* the first stones for this ring, or null; others = the sets it has already */
    if(ringWhy(r)) return null; var zs=zones(r).filter(function(z){ return !zoneWhy(z); }), i, k, o, ls=on(C.layouts), first=by(ls,'name',C.start_layout); if(first) ls=[first].concat(ls.filter(function(l){ return l!==first; }));
    zs.sort(function(a,b){ return Math.abs(a.mid-.5)-Math.abs(b.mid-.5); });
    for(i=0;i<zs.length;i++) for(k=0;k<ls.length;k++) if(!layWhy(r,zs[i],ls[k])){ o=settle(r,defaults(r,zs[i],ls[k],old),others); if(o) return o; }
    return old?start(r,null,others):null;   /* that stone does not come in a size that fits: the first stone of the list */
  }
  function putWhy(r,z,l,t,others){   /* why these stones cannot take this layout in this place now, or '' */
    var y=layWhy(r,z,l), d; if(y) return y; d=defaults(r,z,l,t); if(settle(r,d,others)) return ''; if(!settle(r,d,[])) return X.stone_not_here; return others.map(function(o){ return pair(r,d,o); }).filter(Boolean)[0]===X.side_too_close?X.side_too_close:X.place_taken;
  }
  function total(r,t){ return count(r,t)*lay(t.layout).rows*rings(t); }   /* every stone of this set */
  function line(r,t){ var l=lay(t.layout); return say(X.line,{ count:total(r,t), stone:stoneName(t.stone), cut:t.cut.toLowerCase(), ct:t.ct, setting:t.set.toLowerCase(), layout:l.name+(side(l)?', '+X.sides[t.pos]:'') }); }
  function middle(r,t){   /* the middle of the stones, in mm from the middle of the ring */
    var l=lay(t.layout), z=zoneOf(r,t), h=r.w/2; return off(l)?(t.pos==='Right'?1:-1)*Math.min(r.w*R.off_center.shift_share_of_ring_width,h-edge(z)-need(l,t.ct,t.set)/2):(z.a+z.b)/2-h;
  }
  /* what the 3D ring draws */
  function model(r,t){
    if(!t||check(r,t)) return null;
    var l=lay(t.layout), z=zoneOf(r,t), a=mm(t.ct), n=count(r,t), k=stone(t.stone), x=middle(r,t), spaced=l.stone_count.type==='choice', tight=t.set!=='Flush'&&t.set!=='Bezel';
    return { count:n, full:full(l)||(spaced&&n>1), rows:l.rows, mm:a, gap:R.gap_between_stones_mm, pitch:a*(t.set==='Bezel'?R.bezel_outside_size_factor:1)+(tight?R.gap_between_stones_mm:R.gap_between_flush_or_bezel_stones_mm),
      cut:t.cut, setting:t.set, metal:t.bezel, seat:z.mat, color:k.screen_color, look:k.screen_look||'clear', x:x, side:side(l)?(t.pos==='Right'?1:-1):0 };
  }
  /* ---------- several sets of stones on one ring ---------- */
  function list(x){ return Array.isArray(x)?x:x?[x]:[]; } function pack(a){ return a.length>1?a:a[0]||null; }
  function cleanAll(x,strict){ var a=list(x), o=a.map(clean); if(strict) return a.length&&a.length<=R.max_places_with_stones&&o.every(Boolean)?o:null; o=o.filter(Boolean).slice(0,R.max_places_with_stones); return o.length?o:null; }
  function faults(r,a){ return a.map(function(t,i){ return check(r,t)||a.slice(0,i).map(function(o){ return pair(r,t,o); }).filter(Boolean)[0]||''; }); }
  function checkAll(r,a){ return faults(r,a).filter(Boolean)[0]||''; }
  function rest(a,but){ return a.filter(function(t){ return t!==but; }); }
  function more(r,a,old){ return a.length<R.max_places_with_stones?start(r,old,a):null; }   /* one more set, in a place that is still free */
  function modelAll(r,a){ if(!a||!a.length||checkAll(r,a)) return null; return a.reduce(function(o,t){ var m=model(r,t), n; o.push(m); if(rings(t)>1){ n=JSON.parse(JSON.stringify(m)); n.side=1; o.push(n); } return o; },[]); }
  function where(r,t){ var z=zoneOf(r,t), l=lay(t.layout), p=side(l)?X.zone_side+', '+X.sides[t.pos]:z.name+', '+name(z.mat); return off(l)?p+', '+X[t.pos==='Right'?'right':'left']:p; }
  return { posWhy:posWhy, sideZones:sideZones, holds:holds, total:total, pack:pack, cleanAll:cleanAll, faults:faults, checkAll:checkAll, rest:rest, clash:pair, settle:settle, fits:fits, putWhy:putWhy, more:more, modelAll:modelAll, where:where, zones:zones, zoneOf:zoneOf, zoneWhy:zoneWhy, ringWhy:ringWhy, layWhy:layWhy, sizeFits:sizeFits, check:check, best:best, clean:clean, count:count, defaults:defaults, start:start, line:line, model:model, spot:spot,
    lay:lay, stone:stone, stoneName:stoneName, comes:comes, mm:mm, side:side, off:off, full:full, name:name, metalOk:metalOk, say:say, f:f, on:on };
} };
})(typeof globalThis!=='undefined'?globalThis:window);
