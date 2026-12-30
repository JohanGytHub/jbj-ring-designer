/* 2026-12-28 RING-3D: the renderer of the true 3D ring. Plain WebGL2, no library, no page knowledge. window.__NB_R3__ = { support, create }.
   Units are millimetres. The ring's axis is X; it stands on the floor (y = -outer radius). The band is a closed cross-section turned round X;
   the section is cut into ZONES (one per material: base stretches, strips, sleeve), each drawn with its own look. Looks come from the material's
   group and name (look()), so a new material needs no code. */
(function () {
'use strict';
if (window.__NB_R3__) return;

/* ---------- shaders ---------- */
const NOISE = `
uniform highp sampler3D uNz;
vec4 n4(vec3 p){vec3 i=floor(p),f=p-i;return textureLod(uNz,(i+f*f*(3.-2.*f)+.5)/64.,0.);}
float n3(vec3 p){return n4(p).r;}
vec4 cell(ivec2 c,int k){return texelFetch(uNz,ivec3(c.x&63,c.y&63,k),0);}
// hammer blows: overlapping shallow bowls of many sizes, the ridges between them worn soft. q = (round, across) in mm -> height, d/round, d/across
vec3 blows(vec2 q,float circ,float size,int k,float soft){
  float nc=floor(circ/size),cs=circ/nc;vec2 g=q/cs;ivec2 b=ivec2(floor(g));float sw=0.;vec3 s=vec3(0);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    ivec2 c=b+ivec2(i,j);vec4 r=cell(ivec2((c.x+int(nc)*4)%int(nc),c.y+32),k);
    vec2 p=q-(vec2(c)+.5+(r.xy-.5)*.72)*cs;float kk=.5/(size*mix(2.1,3.3,r.z)),h=dot(p,p)*kk-size*.03*r.w,w=exp(-h*soft/size);
    sw+=w;s+=w*vec3(h,2.*kk*p);}
  return s/sw;}
vec3 hammer(vec2 q,float circ){return blows(q,circ,1.95,7,52.)+blows(q+3.1,circ,1.15,23,16.)*.16;}
`;
const VS = `#version 300 es
precision highp float;precision highp int;
layout(location=0)in vec4 aA;layout(location=1)in vec3 aB;   // x, radius, normal x, normal radial; part, side, place along the section
uniform mat4 uVP;uniform mat3 uM;uniform float uSeg,uRo,uMir;uniform vec4 uS;uniform int uFin;
out vec3 vP;out vec2 vN;out float vK,vS;
${NOISE}
void main(){
  float t=(float(gl_InstanceID)+aB.y)/uSeg*6.28318530718,r=aA.y;
  if(uFin==6&&aB.x<1.5)r+=hammer(vec2(t*uRo,aA.x),6.28318530718*uRo).x*max(aA.w,0.)*smoothstep(0.,.5,min(aB.z-uS.x,uS.y-aB.z));
  vP=vec3(aA.x,r*cos(t),r*sin(t));vN=aA.zw;vK=aB.x;vS=aB.z;
  vec3 w=uM*vP;if(uMir>0.)w.y=-2.*uRo-w.y;
  gl_Position=uVP*vec4(w,1.);
}`;
const FS = `#version 300 es
precision highp float;precision highp int;precision highp samplerCube;
in vec3 vP;in vec2 vN;in float vK,vS;out vec4 o;
uniform samplerCube uEnv;uniform sampler2D uSh,uTex;uniform mat3 uM;uniform vec3 uEye,uF0;
uniform vec4 uGeo,uS,uA,uB,uC;       // uGeo: inner radius, half width, comfort depth, comfort length. uS: zone from, to (-+1e3 = no seam), seam shade, radius of the picture
uniform float uRo,uMir,uExp,uTaps,uDk,uPx,uIn;uniform vec2 uRes;uniform int uFin;   // uIn = gloss of the inside
// METAL: uA = picture used, relief, gloss dark, gloss light; uB = mm per picture, gain, haze, -.  COAT: uA = coat gloss, depth, fibre, relief; uB = mm per picture, glints, rainbow, hollow; uC = light own share, glint colour share, picture runs on, lift
${NOISE}
const float SHS=56.;
// light from direction d (ring space) at p, blurred for gloss a. The studio stands about 11 cm away, the floor right under the ring.
vec3 env(vec3 p,vec3 d,float a){
  vec3 w=uM*d,c=textureLod(uEnv,normalize(w+uM*p*.013),6.*sqrt(clamp(a,0.,1.))).rgb;float dn=-d.y;
  if(dn>.005){float t=(p.y+uRo)/dn;vec2 f=(p+d*t).xz/SHS+.5;float s=textureLod(uSh,f,log2(1.+a*t*3.4)).r;c*=mix(1.,s,smoothstep(.0,.12,dn));}
  return c;}
vec3 fres(vec3 f0,float nv,float a){float r=sqrt(a);vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float g=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 ab=vec2(-1.04,1.04)*g+q.zw;return f0*ab.x+ab.y;}
vec3 innerN(vec3 p){float s=clamp((abs(p.x)-uGeo.y+uGeo.w)/uGeo.w,0.,.985);vec2 e=s>0.?vec2(s/uGeo.w,sqrt(1.-s*s)/uGeo.z):vec2(0,1);
  return normalize(vec3(sign(p.x)*e.x,-normalize(p.yz)*e.y));}
// inside of the band: the reflection is followed from wall to wall until it leaves the ring
vec3 inside(vec3 p,vec3 n,vec3 v,float a){
  vec3 T=fres(uF0,max(dot(n,v),.02),a),c=vec3(0),d=reflect(-v,n);
  for(int b=0;b<5;b++){
    float A=dot(d.yz,d.yz)+1e-5,B=dot(p.yz,d.yz),C=dot(p.yz,p.yz)-uGeo.x*uGeo.x,q=B*B-A*C,t=q>0.?(-B+sqrt(q))/A:-1.,cov=0.;
    if(t>.01){float x=abs(p.x+d.x*t),s=.04+a*t*.8;cov=1.-smoothstep(uGeo.y-s,uGeo.y+s,x);}
    c+=T*(1.-cov)*env(p,d,a);T*=cov;
    if(max(T.r,T.g)<.02||b==3)return c+T*(.3-.2*uDk);
    p+=d*t;p.x=clamp(p.x,-uGeo.y,uGeo.y);n=innerN(p);
    vec3 fb=fres(uF0,max(-dot(d,n),.05),a);T*=mix(fb,vec3(dot(fb,vec3(.4,.5,.1))),.5);d=reflect(d,n);if(dot(d,n)<.02)d=normalize(d+n*(.04-dot(d,n)));a=min(1.,a*1.5+.02);}
  return c;}
// the picture without visible repeats: short pieces of it, each from another place, joined along an uneven line
vec4 pic(vec2 q,float circ,float px){
  float sc=uB.x;
  if(uC.z>.5){ // woods with a long grain: the picture runs on without a joint, mirrored end to end, a little uneven
    float n=max(2.,2.*floor(circ/(sc*4.)+.5));vec3 w=n4(vP*.22+5.).xyz-.5;return textureLod(uTex,vec2(q.y/sc+.5+w.x*.10,q.x/circ*n+w.y*.05),log2(max(px/sc*384.,1.)));}
  float n=max(2.,floor(circ/(sc*.95)+.5)),L=circ/n,g=q.x/L,h=g+(n3(vP*1.45+3.)-.5)*.20+(n3(vP*4.1)-.5)*.07,i=floor(h),lod=log2(max(px/sc*384.,1.));vec4 c=vec4(0);float ws=0.;
  for(int k=-1;k<=1;k++){
    float j=i+float(k),m=mod(j+n,n);vec4 r=cell(ivec2(int(m),3),11);
    float w=1.-smoothstep(.45,.55,abs(h-j-.5));
    if(w<=0.)continue;
    float u=q.y/sc+.5+(r.x-.5)*.5,v=(g-j-.5)*L/(2.*sc)*(r.y>.5?1.:-1.)+.25+(r.z-.5)*.02;if(r.w>.5)u=1.-u;
    c+=w*textureLod(uTex,vec2(u,v),lod);ws+=w;}
  return c/max(ws,1e-3);}
vec3 film(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;
  c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
vec3 film2(vec3 c){c=film(c*uExp);return clamp(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.13),0.,1.);}
const vec3 LU=vec3(.3,.6,.1);
void main(){
  vec3 P=vP,R=vec3(0,normalize(P.yz)),X=vec3(1,0,0),T=cross(X,R),v=normalize(uEye-P),n=normalize(vN.x*X+vN.y*R),n0=n;
  float px=uPx/max(dot(n,v),.22),th=atan(P.z,P.y),circ=6.28318530718*uS.w;if(th<0.)th+=6.28318530718;
  vec2 q=vec2(th*uS.w,vS);bool outer=vK<1.5,inn=vK>2.5&&vK<3.5;vec3 c,Z=vK>1.5?R:X,al=vec3(0);
  float d0=vS-uS.x,d1=uS.y-vS,d=min(d0,d1),w=max(.045,px*.8),seam=(1.-smoothstep(0.,w,d))*min(1.,.045/w*1.25)*uS.z;
  {float e=max(.07,px);n=normalize(n+Z*(vK>1.5?-sign(P.x):1.)*(d0<d1?-1.:1.)*exp(-d*d/(e*e))*.30*.07/e*uS.z);}
  MAIN
  c*=1.-.93*seam;
  float ab=1.;if(uMir>0.){vec2 e=smoothstep(vec2(0),vec2(.12,.12),min(gl_FragCoord.xy,uRes-gl_FragCoord.xy)/uRes);ab=uMir*exp(-(P.y+uRo)*mix(.62,.22,uDk))*mix(.55,1.,pow(1.-abs(v.y),3.))*e.x*e.y;}
  o=vec4(c*ab,ab);
}`;
const METAL = `
  float a;vec3 F0=uF0;
  if(inn){a=uIn;float m=n3(vec3(P.x*9.,R.yz*4.))-.5;n=normalize(n+X*m*(.004+a*.10));
    float k=abs(P.x)>uGeo.y-uGeo.w?px/uGeo.z:0.;a=sqrt(a*a+min(.3*k*k,.05));c=inside(P,n,v,a);
    if(uA.x>0.){vec3 t=pic(q,circ,px).rgb*uB.y;c=c*mix(vec3(1),t/max(dot(uF0,LU),.05),.9);}
  }else{
    vec3 nm=n;float spread=0.,ao=1.,haze=uB.z;int fin=uFin;
    if(uA.x>0.){ // patterned metal: the picture gives colour, gloss and a shallow etched relief
      float e=.035;vec3 t0=pic(q,circ,px).rgb;float l0=dot(t0,LU),k=(1.-smoothstep(.02,.12,px))*uA.y,av=dot(textureLod(uTex,vec2(.5),9.).rgb,LU),m=smoothstep(.45,1.7,l0/max(av,.01));
      if(uA.y>0.){float lx=dot(pic(q+vec2(0,e),circ,px).rgb,LU),lt=dot(pic(q+vec2(e,0),circ,px).rgb,LU);nm=normalize(nm-(Z*(lx-l0)+T*(lt-l0))*k/max(av,.05));}
      F0=t0*uB.y;F0/=max(1.,max(F0.r,max(F0.g,F0.b))/.97);a=mix(uA.z,uA.w,m);spread=.13;if(fin==1||fin==6||fin==0)fin=-1;else a=max(a,.2);
    }
    if(fin==0){vec3 z=n4(P*.55).xyz;a=.0035+.006*n3(P*.9);nm=normalize(n+(z-.5)*.010);}
    else if(fin==1){ // brushed round the ring: fine scratches tilt the surface sideways only
      float l=0.,z=vK>1.5?length(P.yz):P.x,f=5.,A=.5;
      for(int i=0;i<4;i++){float fa=1.-smoothstep(.25,.7,px*f);l+=(n3(vec3(z*f+float(i)*31.,R.yz*(5.-float(i))+z*1.7))-.5)*A*fa;f*=2.3;A*=.9;}
      vec3 B=normalize(Z-n*dot(Z,n));nm=normalize(n+B*l*.24);a=.045+.05*abs(l);spread=.30;
    }else if(fin==6){a=.03+.03*n3(P*2.);float k=smoothstep(0.,.5,d);
      if(outer){vec3 h=hammer(vec2(th*uRo,P.x),6.28318530718*uRo);nm=normalize(n-(T*h.y+X*h.z)*1.25*max(vN.y,0.)*k);ao=clamp(1.+h.x*1.1,.86,1.03)*clamp(1.-(1.-uDk)*1.1*(uM*(T*h.y+X*h.z)).y*k,.72,1.12);nm=normalize(nm+(n4(P*2.6).xyz-.5)*.05);}
      else nm=normalize(n+(n4(P*2.).xyz-.5)*.02);
    }else if(fin>1){ // grainy finishes: matte, sandblasted, frost, deep frost
      vec4 g=fin==2?vec4(.26,13.,.10,.0):fin==3?vec4(.34,9.5,.34,.02):fin==4?vec4(.17,6.8,.50,.05):vec4(.20,5.2,.66,.06);
      const mat3 M1=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6),M2=M1*M1,M3=M2*M1;vec3 z=vec3(0),p=P*g.y;float fd=0.;
      {float k=1.-smoothstep(.45,1.3,px*g.y);z+=M1*(n4(M1*p).xyz-.5)*k;fd+=k;k=1.-smoothstep(.45,1.3,px*g.y*1.47);z+=M2*(n4(M2*p*1.47+7.).xyz-.5)*k;fd+=k;k=1.-smoothstep(.45,1.3,px*g.y*2.1);z+=M3*(n4(M3*p*2.1+19.).xyz-.5)*k;fd+=k;}
      nm=normalize(nm+z*g.z*.8);a=max(a*step(.5,uA.x),g.x+g.z*.17*(3.-fd));haze+=g.w;spread=0.;
    }
    vec3 dx=dFdx(nm),dy=dFdy(nm);float cv=vK>.5&&vK<1.5?px*3.5:0.;cv=fin==0?cv*cv:dot(dx,dx)+dot(dy,dy);a=sqrt(a*a+min(.35*cv,.07));
    if(dot(nm,v)<.03)nm=normalize(nm+v*(.04-dot(nm,v)));
    float nv=max(dot(nm,v),.03);
    if(spread>0.){ // several mirror directions fanned across the scratches
      vec3 B=normalize(Z-nm*dot(Z,nm));c=vec3(0);float ws=0.,N=uTaps;
      for(float i=0.;i<N;i++){float s=(i+.5)/N*2.-1.,g=exp(-2.2*s*s);vec3 m=normalize(nm+B*s*spread*1.35),r=reflect(-v,m);r=normalize(r+n0*max(0.,.03-dot(r,n0)));c+=g*env(P,r,a+.02);ws+=g;}
      c*=fres(F0,nv,max(a,.12))/ws;
    }else c=env(P,reflect(-v,nm),a)*fres(F0,nv,a)*ao;
    if(haze>0.)c=mix(c,F0*env(P,n,1.),haze);
  }
  c=film2(c);`;
const COAT = `
  float nv=max(dot(n,v),.03);vec3 rv=refract(-v,n,.66);vec2 off=inn?vec2(0):vec2(dot(rv,T),dot(rv,Z)*(vK>1.5?-sign(P.x):1.))/max(-dot(rv,n),.3)*uA.y;
  al=pic(q+off,circ,px).rgb*(1.+uC.w);
  if(uB.w>0.&&vK<3.5){float n=floor(circ/1.3),h=abs(fract(q.x/circ*n+q.y/1.3)-.5),l=1.-smoothstep(.10,.10+max(.05,px),h);al*=1.+1.6*l;} // an empty place: light slanting lines, "still empty" (2026-12-28 RING-3D fix 2)
  float lum=dot(al,LU);vec3 nd=n;
  if(uA.w>0.){float e=.05;float lx=dot(pic(q+vec2(0,e),circ,px).rgb,LU),lt=dot(pic(q+vec2(e,0),circ,px).rgb,LU);nd=normalize(n-(Z*(lx-lum)+T*(lt-lum))*uA.w*(1.-smoothstep(.03,.2,px))/(lum+.12));}
  float occ=1.;
  if(inn){float x=(uGeo.y-abs(P.x))/uGeo.x;occ=.80-.35*smoothstep(0.,.7,x);}
  if(uB.w>0.)occ=mix(.30,.95,smoothstep(0.,1.1,min(d,vK>3.5?.1:9.)));
  // light on the material itself: 1 = the picture's own colour
  vec3 ir=env(P,inn?normalize(nd+X*sign(P.x)*.8):nd,1.)*mix(1.38,2.12,uDk);float li=dot(ir,LU);ir*=mix(.60,1.12,smoothstep(.30,1.15,li));ir=mix(vec3(li),ir,.5);vec3 di=al*(uC.x+(1.-uC.x)*ir/(1.+max(li-.9,0.)*.55));
  if(uA.z>0.&&!inn){vec3 g=normalize(n+T*(lum-.16)*.5+X*(n3(vec3(P.x*2.,R.yz*9.))-.5)*.25);float f=dot(env(P,reflect(-v,g),.22),LU);di*=1.+uA.z*(clamp(f*mix(.8,1.3,uDk),0.,1.9)-.62);}
  if(uB.z>0.){ // shell and opal: soft colours that move with the view
    vec4 z=n4(P*.9);float h=lum*1.6+z.r*1.7+nv*1.8+dot(R,uM[1])*.6;vec3 rb=.5+.5*cos(6.2832*(h+vec3(0,.33,.67)));di*=mix(vec3(1),.62+.76*rb,uB.z*(.45+.55*z.g));}
  di*=occ;vec3 sp=vec3(0);
  if(uB.y>0.&&!inn){ // glints: little flat facets, each turned another way
    for(int k=0;k<2;k++){float cs=k==0?.23:.13;vec2 g=q/cs+float(k)*7.3;ivec2 i=ivec2(floor(g));vec4 r=cell(i,30+k),r2=cell(i,40+k);vec2 f=fract(g)-.5-(r2.xy-.5)*.4;
      float m=smoothstep(.36,.36-.3*max(1.,0.)-min(px/cs,.6)*.2,length(f*mix(vec2(1),vec2(1.7,.8),r2.z)))*step(.52,r.a);vec3 nf=normalize(n+(T*(r.x-.5)+Z*(r.y-.5))*1.1);vec3 e=env(P,reflect(-v,nf),.03);
      sp+=m*uB.y*max(e-.35,0.)*mix(vec3(1),al/max(lum,.03),uC.y)*(.25+lum*1.4)*exp(-px*2.5);}}
  float a=uA.x;vec3 nc=normalize(mix(n,nd,step(.09,a))+(n4(P*.8).xyz-.5)*.012);float F=.085+.915*pow(1.-max(dot(nc,v),0.),5.);F*=mix(1.,.45,smoothstep(.05,.5,a))*mix(1.,.72,uDk);
  vec3 r=reflect(-v,nc);r=normalize(r+n0*max(0.,.03-dot(r,n0)));
  sp+=inn?inside(P,n,v,max(a,.02)):env(P,r,a)*F;if(uB.w>0.)sp*=.4;
  sp=film2(sp);di=min(di,1.4);di=di/(1.+max(di-.75,0.)*.55);c=sp+di*(1.-sp);`;

/* ---------- STONES (preview fork): each stone is a small box; its pixels are found by following the light through a cut stone ---------- */
const VS_GEM = `#version 300 es
precision highp float;precision highp int;
layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;layout(location=2)in vec4 aC; // x, radius, angle, half size; normal x, normal radial, bend round, bend across; walls: across -, across +, round -, round + (in half sizes, 0 = open)
uniform mat4 uVP;uniform mat3 uM;uniform float uPitch,uRow,uTop;
out vec3 vP;flat out vec3 gC,gT,gX,gN;flat out vec4 gW;flat out vec3 gK;
void main(){
  int f=gl_VertexID/6,k=gl_VertexID%6;vec2 q=k==0||k==3?vec2(-1.,-1.):k==1?vec2(1.,-1.):k==5?vec2(-1.,1.):vec2(1.,1.);float g=f%2==0?1.:-1.;
  vec3 b=f<2?vec3(g,q.x*g,q.y):f<4?vec3(q.y,g,q.x*g):vec3(q.x*g,q.y,g);
  vec3 R=vec3(0.,cos(aA.z),sin(aA.z)),X=vec3(1.,0.,0.);gT=vec3(0.,-sin(aA.z),cos(aA.z));gN=aB.x*X+aB.y*R;gX=aB.y*X-aB.x*R;gC=aA.x*X+aA.y*R;gW=aC;gK=vec3(aB.zw*aA.w,aA.w);
  vec3 l=vec3(b.x*uPitch,b.y*uRow,b.z>0.?uTop:-.55);
  vP=gC+aA.w*(l.x*gT+l.y*gX+l.z*gN);gl_Position=uVP*vec4(uM*vP,1.);
}`;
const FS_GEM = FS.split('void main(){')[0].replace('in vec2 vN;in float vK,vS;', 'flat in vec3 gC,gT,gX,gN;flat in vec4 gW;flat in vec3 gK;uniform mat4 uVP;uniform vec4 uPl[60];uniform int uNp,uSet,uSq;uniform vec3 uCol,uFm;uniform float uZg,uPitch,uPt,uPx1,uCloud,uTop;') + `
vec3 W(vec3 l){return l.x*gT+l.y*gX+l.z*gN;}
float shp(vec2 p){vec2 q=abs(p);return uSq==1?max(max(q.x,q.y),(q.x+q.y)*.72):length(p);}
bool hit(vec3 o,vec3 d,out float a,out vec3 n){a=-1e9;float b=1e9;
  if(uCloud>.5&&uSq==0){vec3 s=vec3(1.,1.,.42),O=o/s,D=d/s;float A=dot(D,D),B=dot(O,D),C=dot(O,O)-1.,q=B*B-A*C;if(q<0.)return false;a=(-B-sqrt(q))/A;n=normalize((O+D*a)/s);return true;}
  for(int i=0;i<uNp;i++){float k=dot(uPl[i].xyz,d),e=uPl[i].w-dot(uPl[i].xyz,o);if(abs(k)<1e-6){if(e<0.)return false;continue;}e/=k;if(k<0.){if(e>a){a=e;n=uPl[i].xyz;}}else b=min(b,e);}
  return a<b;}
vec3 gem(vec3 p,vec3 n,vec3 d,vec3 P){
  float nv=max(-dot(d,n),.02),F=.15+.85*pow(1.-nv,5.);vec3 c=env(P,W(reflect(d,n)),.02)*F;
  if(uCloud>.5){vec4 z=n4(P*3.1),y=n4(P*6.3+3.);vec3 l=env(P,W(n),1.);float h=z.r*1.6+nv*1.5+y.g*.7;vec3 rb=.5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));
    float glow=pow(max(dot(n,normalize(vec3(.25,.3,.9))),0.),6.);return c+uCol*uCol*l*mix(vec3(1.),uCloud>1.5?.45+1.1*rb:vec3(.88,.95,1.12)+.5*glow*vec3(.55,.75,1.1),uCloud>1.5?.62:.8)*1.05;}
  if(max(uCol.r,max(uCol.g,uCol.b))<.09)return c*1.5+.006;
  vec3 sg=-log(clamp(uCol,vec3(.015),vec3(.995)))*.34,T=vec3(1.-F),L=vec3(0.);d=refract(d,n,1./2.4);
  for(int b=0;b<7;b++){
    float t=1e9;vec3 m=vec3(0.,0.,1.);for(int i=0;i<uNp;i++){float k=dot(uPl[i].xyz,d);if(k>1e-5){float e=(uPl[i].w-dot(uPl[i].xyz,p))/k;if(e>1e-4&&e<t){t=e;m=uPl[i].xyz;}}}
    if(t>1e8)break;p+=d*t;T*=exp(-sg*t);vec3 u=refract(d,-m,2.4);
    if(dot(u,u)>.01){float f=.17+.83*pow(1.-max(dot(u,m),0.),5.);
      if(m.z>0.){vec3 r=refract(d,-m,2.34),v=refract(d,-m,2.47);if(dot(r,r)<.01)r=u;if(dot(v,v)<.01)v=u;L+=T*(1.-f)*vec3(env(P,W(r),.02).r,env(P,W(u),.02).g,env(P,W(v),.02).b);}
      else L+=T*(1.-f)*uFm*.16;
      T*=f;}
    if(max(T.r,max(T.g,T.b))<.02)break;d=reflect(d,m);}
  L+=T*.12;float l=dot(L,vec3(.3,.6,.1));return c+L*mix(.75,1.55,smoothstep(.25,1.1,l));}
vec3 metal(vec3 F0,vec3 P,vec3 n,vec3 d,float a){return env(P,W(reflect(d,n)),a)*fres(F0,max(-dot(d,n),.05),a);}
float col(vec3 p){vec2 q=abs(vec2(shp(p.xy)-1.115,p.z-uTop+.62))-vec2(.05,.5);return length(max(q,0.))+min(max(q.x,q.y),0.)-.08;}
void main(){
  float s=gK.z;vec3 e=uEye-gC,o0=vec3(dot(e,gT),dot(e,gX),dot(e,gN))/s,l=vP-gC;l=vec3(dot(l,gT),dot(l,gX),dot(l,gN))/s;vec3 d=normalize(l-o0);
  float back=length(l-o0);vec3 oo=o0+d*(back-4.);float best=1e9;vec3 c=vec3(0.);vec3 Pw=gC;
  // where the light meets the ring's own surface
  float A=.5*(gK.x*d.x*d.x+gK.y*d.y*d.y),B=d.z+gK.x*oo.x*d.x+gK.y*oo.y*d.y,C=oo.z+.5*(gK.x*oo.x*oo.x+gK.y*oo.y*oo.y),ts=1e9;
  if(abs(A)<1e-6){if(B<0.)ts=-C/B;}else{float q=B*B-4.*A*C;if(q>0.){float r=sqrt(q);ts=(-B-r)/(2.*A);if(ts<0.)ts=1e9;}}
  vec3 q=oo+d*ts;vec3 go=oo-vec3(0.,0.,uZg),gn=vec3(0.,0.,1.);float tg;bool h=hit(go,d,tg,gn);
  bool cell=abs(q.x)<=uPt+.002&&q.y>=-gW.x&&q.y<=gW.y,open;
  float lim=gW.z>0.&&q.x<0.?gW.z:gW.w>0.&&q.x>0.?gW.w:9.;
  if(uSet<2)open=ts<1e8&&shp(q.xy)<1.02;else open=ts<1e8&&cell&&abs(q.x)<lim;
  float sg=1e9;if(h){vec3 g=oo+d*tg;sg=g.z+.5*(gK.x*g.x*g.x+gK.y*g.y*g.y);if(sg>0.){best=tg;}else if(open)best=max(tg,ts);}
  int kind=best<1e8?1:0;vec3 mn=vec3(0.,0.,1.);float occ=1.;
  if(open){ // the seat: walls and floor of the opening
    float tw=1e9;vec3 wn=vec3(0.,0.,1.);float fl=(-.7-oo.z)/d.z;if(d.z<0.)tw=fl;
    if(uSet<2){vec2 dn=normalize(q.xy+1e-5);float a=dot(d.xy,d.xy),b=dot(q.xy,d.xy),k=dot(q.xy,q.xy)-1.04;float r=ts+(-b+sqrt(max(b*b-a*k,0.)))/max(a,1e-5);if(r<tw){tw=r;wn=-vec3(normalize((oo+d*r).xy),0.);}}
    else{if(abs(d.y)>1e-5){float w=d.y>0.?gW.y:-gW.x,r=(w-oo.y)/d.y;bool real=d.y>0.?gW.y<uPx1:gW.x<uPx1;if(real&&r>ts-.001&&r<tw){tw=r;wn=vec3(0.,-sign(d.y),0.);}}
      if(lim<8.&&abs(d.x)>1e-5){float w=q.x<0.?-lim:lim,r=(w-oo.x)/d.x;if(w*d.x>0.&&r<tw){tw=r;wn=vec3(-sign(d.x),0.,0.);}}}
    if(tw<tg||!h){best=max(tw,ts);kind=2;float z=(oo+d*tw).z;occ=mix(.10,1.05,smoothstep(-.62,-.02,z));mn=normalize(wn+vec3(0.,0.,.55));}
  }
  float draw=best;
  if(uSet>2){ // beads: little balls of metal that hold the stones
    for(int i=0;i<4;i++){float y=(i&1)==0?-min(gW.x,uPx1)+(gW.x<uPx1?.10:0.):min(gW.y,uPx1)-(gW.y<uPx1?.10:0.);vec3 b=vec3((i&2)==0?-uPt:uPt,y,-.5*gK.x*uPt*uPt+.02);vec3 k=oo-b;float bb=dot(k,d),cc=dot(k,k)-.036,r=bb*bb-cc;
      if(r>0.){float t=-bb-sqrt(r);if(t<best+.0001||kind==0){vec3 m=oo+d*t;if(abs(m.x)<=uPt+.2){best=t;kind=2;mn=normalize(m-b);occ=mix(.5,1.,smoothstep(-.12,.1,m.z));}}}}
    draw=best;}
  if(uSet==1){float t=max(0.,2.);vec3 m;float k=1.;for(int i=0;i<48;i++){m=oo+d*t;k=col(m);if(k<.002||t>7.)break;t+=k*.9;}
    if(k<.004&&(t<best||kind==0)){float x=.004;vec3 n=normalize(vec3(col(m+vec3(x,0.,0.))-col(m-vec3(x,0.,0.)),col(m+vec3(0.,x,0.))-col(m-vec3(0.,x,0.)),col(m+vec3(0.,0.,x))-col(m-vec3(0.,0.,x))));
      if(m.z+.5*(gK.x*m.x*m.x+gK.y*m.y*m.y)>-.05){best=t;kind=3;mn=n;occ=mix(.55,1.,smoothstep(0.,.18,m.z));}}}
  if(kind==0)discard;
  vec3 p=oo+d*best;Pw=gC+s*W(p);
  if(kind==1){c=gem(oo+d*tg-vec3(0.,0.,uZg),gn,d,Pw);if(sg<0.)c*=.92;}
  else c=metal(kind==3?uFm:uF0,Pw,mn,d,kind==3?.05:.16)*occ;
  c=film2(c);o=vec4(c,1.);
  float pull=open&&kind!=3?.05:.0;if(open&&best>ts)Pw=gC+s*W(q);vec3 Z=Pw-d.x*gT*pull-d.y*gX*pull-d.z*gN*pull;vec4 k=uVP*vec4(uM*Z,1.);gl_FragDepth=k.z/k.w*.5+.5;
}`;
const CUTS = (() => { const D = Math.PI / 180, P = (a, az, r, z, up) => { const s = Math.sin(a * D), c = Math.cos(a * D) * (up ? 1 : -1); return [s * Math.cos(az * D), s * Math.sin(az * D), c, s * r + c * z]; }, R = [], S = [], zt = .30;
  R.push([0, 0, 1, zt]); for (let i = 0; i < 8; i++) { R.push(P(34.5, i * 45, 1, .012, 1)); R.push(P(22, i * 45 + 22.5, .56 * Math.cos(22.5 * D), zt, 1)); R.push(P(40.8, i * 45, 1, -.012)); }
  for (let i = 0; i < 16; i++) { R.push(P(41, i * 22.5 + 11.25, .985, .012, 1)); R.push(P(42.3, i * 22.5 + 11.25, .985, -.012)); }
  S.push([0, 0, 1, .21]); for (let i = 0; i < 4; i++) { const a = i * 90; S.push([Math.round(Math.cos(a * D)), Math.round(Math.sin(a * D)), 0, 1]); S.push(P(35, a, 1, .02, 1)); S.push(P(27, a + 45, .98, .205, 1)); S.push(P(20, a + 20, .74, .21, 1)); S.push(P(20, a - 20, .74, .21, 1));
    for (const g of [-1, 1]) { S.push(P(62, a + g * 7, 1.02, -.03)); S.push(P(49, a + g * 15, .86, -.34)); S.push(P(41, a + g * 24, .62, -.62)); } }
  return { Round: R, Princess: S }; })();
const QUAD = `#version 300 es
out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(u*2.-1.,0,1);}`;
// The photo studio, built in code: soft boxes, strips, black flags, a sweep below. az 0 = towards the camera, + = right; el = height.
const STUDIO = `
uniform float uDark;
float bx(float az,float el,float a,float e,float w,float h,float s){float d=abs(mod(az-a+540.,360.)-180.);return(1.-smoothstep(w-s,w+s,d))*(1.-smoothstep(h-s,h+s,abs(el-e)));}
vec3 studio(vec3 d){
  float az=degrees(atan(d.x,d.z)),el=degrees(asin(clamp(d.y,-1.,1.)));
  vec3 warm=vec3(1.,.975,.94),cool=vec3(.95,.98,1.);
  vec3 c=mix(vec3(.62),vec3(.16),smoothstep(-2.,62.,el)),fl=mix(vec3(.98),vec3(.80),smoothstep(-60.,-2.,el));
  fl*=1.-.70*bx(az,el,50.,-22.,44.,6.,6.);fl*=1.-.45*bx(az,el,-152.,-10.,17.,14.,14.);fl*=1.-.5*bx(az,el,40.,-50.,60.,6.,8.);
  c=mix(fl,c,smoothstep(-2.5,1.5,el));
  if(uDark>.5){c=mix(vec3(.24),vec3(.07),smoothstep(-2.,50.,el));c=mix(vec3(.25)+.55*bx(az,el,40.,-17.,70.,9.,9.)+.38*bx(az,el,-140.,-16.,50.,9.,9.)+.34*bx(az,el,0.,-48.,90.,9.,10.),c,smoothstep(-4.,3.,el));}
  float g=uDark>.5?.82:1.;
  c*=1.-.93*bx(az,el,52.,3.4,34.,3.2,1.4);
  c*=1.-.90*bx(az,el,0.,14.,15.,22.,5.);
  c*=1.-.86*bx(az,el,96.,44.,16.,40.,5.);
  c*=1.-.80*bx(az,el,-62.,30.,12.,42.,5.);
  c*=1.-.75*bx(az,el,180.,38.,26.,20.,8.);
  c+=g*warm*2.1*bx(az,el,48.,33.,26.,21.,3.)*mix(.55,1.15,smoothstep(12.,54.,el));
  c+=g*cool*1.35*bx(az,el,-118.,30.,34.,27.,5.)*mix(1.1,.6,smoothstep(5.,55.,el));
  c+=g*cool*1.5*bx(az,el,142.,30.,17.,34.,4.);
  c+=g*warm*1.0*bx(az,el,-32.,38.,9.,30.,3.);
  vec2 p=d.xz/max(d.y,.05);c+=g*2.6*(1.-smoothstep(.42,.52,abs(p.x-.05)))*(1.-smoothstep(.27,.36,abs(p.y+.05)))*step(.3,d.y);
  return c;}`;
const FACE = `vec3 dirOf(int f,vec2 u){u=u*2.-1.;return normalize(f==0?vec3(1,-u.y,-u.x):f==1?vec3(-1,-u.y,u.x):f==2?vec3(u.x,1,u.y):f==3?vec3(u.x,-1,-u.y):f==4?vec3(u.x,-u.y,1):vec3(-u.x,-u.y,-1));}`;
const FS_STUDIO = `#version 300 es
precision highp float;precision highp int;in vec2 u;out vec4 o;uniform int uF;uniform float uK;${STUDIO}${FACE}
void main(){vec3 c=vec3(0);for(int i=0;i<4;i++)c+=studio(dirOf(uF,u+(vec2(i&1,i>>1)-.5)/512.));o=vec4(c*.25*uK,1);}`;
const FS_FILTER = `#version 300 es
precision highp float;precision highp int;precision highp samplerCube;in vec2 u;out vec4 o;uniform int uF;uniform float uR;uniform samplerCube uEnv;${FACE}
void main(){ // GGX importance sampling, once per gloss level
  vec3 N=dirOf(uF,u),U=abs(N.y)<.9?vec3(0,1,0):vec3(1,0,0),A=normalize(cross(U,N)),B=cross(N,A);float a=uR*uR,w=0.;vec3 c=vec3(0);
  for(int i=0;i<48;i++){float x=(float(i)+.5)/48.,y=fract(float(i)*.61803398875),ct=sqrt((1.-x)/(1.+(a*a-1.)*x)),st=sqrt(1.-ct*ct);
    vec3 H=normalize((A*cos(6.2831853*y)+B*sin(6.2831853*y))*st+N*ct),L=reflect(-N,H);float nl=dot(N,L);
    if(nl>0.){float k=ct*ct*(a*a-1.)+1.,D=a*a/(3.14159*k*k),lod=max(0.,.5*log2(4./(48.*D)*(6.*256.*256.)/12.566)+1.);c+=nl*textureLod(uEnv,L,lod).rgb;w+=nl;}}
  o=vec4(c/w,1);}`;
// Soft shadow under the ring: how much of the light from above reaches a floor point (rays against the real hollow band)
const FS_SHADOW = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform vec4 uG; // inner r, outer r at the edge, half width, outer r in the middle
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 f=(u-.5)*56.;float s=0.,j=h(gl_FragCoord.xy);
  for(int i=0;i<96;i++){float x=(float(i)+.5)/96.,p=6.2831853*fract(float(i)*.61803398875+j*.12),ct=pow(1.-x,.27),st=sqrt(1.-ct*ct);
    vec3 d=vec3(cos(p)*st,ct,sin(p)*st),q=vec3(f.x,-uG.w-.02,f.y);float a0=0.,a1=1e4;
    if(abs(d.x)>1e-5){float m=(-uG.z-q.x)/d.x,k=(uG.z-q.x)/d.x;a0=max(a0,min(m,k));a1=min(a1,max(m,k));}else if(abs(q.x)>uG.z)a1=-1.;
    float A=dot(d.yz,d.yz),B=dot(q.yz,d.yz),Q=dot(q.yz,q.yz),D=B*B-A*(Q-uG.y*uG.y);
    if(D<=0.)a1=-1.;else{D=sqrt(D);a0=max(a0,(-B-D)/A);a1=min(a1,(-B+D)/A);}
    if(a1>a0){float E=B*B-A*(Q-uG.x*uG.x),t=1.;if(E>0.){E=sqrt(E);if(a0>=(-B-E)/A&&a1<=(-B+E)/A)t=0.;}s+=t;}}
  o=vec4(vec3(1.-s/96.),1);}`;
// the stage is the page's own (transparent canvas): only the shadow is painted, as see-through black
const FS_BACK = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform mat4 uIV;uniform vec3 uEyeW;uniform mat3 uM;uniform float uRo,uDark;uniform sampler2D uSh;
void main(){vec4 a=uIV*vec4(u*2.-1.,1,1);vec3 d=normalize(a.xyz/a.w-uEyeW);float k=0.;
  if(d.y<-.001){float t=(uEyeW.y+uRo)/-d.y;vec3 p=(uEyeW+d*t)*uM;vec2 f=p.xz/56.+.5,b=smoothstep(vec2(0),vec2(.16,.10),.5-abs(u-.5));
    float s=(textureLod(uSh,f,1.2).r+textureLod(uSh,f,2.4).r)*.5,e=smoothstep(.5,.36,length(f-.5))*b.x*b.y;k=max(0.,(1.-s)-.07)/.93*e*mix(.84,.90,uDark);}
  o=vec4(0,0,0,k);}`;
const FS_COPY = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D uT;uniform vec2 uZ;uniform float uOut;
void main(){vec4 c=texture(uT,min(u*uZ,uZ-.5/vec2(textureSize(uT,0))));if(uOut>.5&&c.a>0.){vec3 l=min(c.rgb/c.a,1.);l=mix(12.92*l,1.055*pow(max(l,1e-5),vec3(1./2.4))-.055,step(.0031308,l));
  float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;c=vec4(clamp(l+n/255.*step(l,vec3(.997)),0.,1.)*c.a,c.a);}o=c;}`;

/* ---------- materials: group + name -> look ---------- */
const lin = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
const hex = (h) => { const n = parseInt(/^#[0-9a-f]{6}$/i.test(h || '') ? h.slice(1) : '9a9a9a', 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
// linear reflectance of polished metals; gold 14k and titanium are the approved sample's values
const METALS = [
  [/(rose|red).*(18|21|22)k?/, [.985, .660, .515]], [/(rose|red).*(gold|k\b|\d)/, [.985, .640, .525]],
  [/white.*(18)/, [.800, .748, .655]], [/white.*(gold|k\b|\d)/, [.785, .742, .665]],
  [/yellow.*(18|21|22|24)|\b2[24]k/, [1, .655, .235]], [/yellow.*10/, [.985, .700, .345]], [/yellow|gold/, [1, .672, .280]], [/rose/, [.975, .575, .425]],
  [/platinum|palladium/, [.735, .710, .670]], [/silver/, [.930, .915, .885]], [/black.*(ceramic|zirc|titan|tungsten)|ceramic/, [.112, .112, .116]], [/zirc/, [.125, .121, .115]],
  [/titanium/, [.550, .521, .490]], [/tungsten/, [.470, .468, .478]], [/cobalt/, [.655, .650, .655]], [/tantalum/, [.330, .335, .365]], [/stainless|steel/, [.610, .600, .590]],
  [/niobium/, [.48, .47, .48]], [/copper/, [.955, .638, .538]], [/brass|bullet/, [.890, .690, .330]], [/bronze/, [.800, .560, .330]], [/nickel/, [.660, .609, .526]], [/chain/, [.42, .42, .44]]];
function metalF0(k, col) { for (const m of METALS) if (m[0].test(k)) return m[1]; return hex(col).map((v) => Math.min(.95, Math.max(.04, lin(v) * .92))); }
/* look(): { m: 1 metal / 0 coated, f0, A, B, C, gen: surface drawn in code when there is no picture } */
function look(key, group, col) {
  const k = String(key || '').toLowerCase(), g = String(group || '').toLowerCase(), crushed = /crushed|swarf|shaving|compact|dust|flake/.test(k), t = (re) => re.test(k), G = (re) => re.test(g);
  const pat = (relief, dark, light, gain, haze, gen, mm) => ({ m: 1, tex: 1, f0: metalF0(k, col), A: [1, relief, dark, light], B: [mm || 9, gain, haze, 0], C: [0, 0, 0, 0], gen });
  const coat = (o) => ({ m: 0, f0: [.045, .045, .045], A: [o.gloss || .012, o.depth === undefined ? .08 : o.depth, (o.fibre || 0) * 1.3, o.relief || 0], B: [o.mm || 8, o.glint || 0, o.rainbow || 0, o.hollow || 0], C: [o.own === undefined ? .16 : o.own, o.tint === undefined ? .5 : o.tint, o.run || 0, o.lift || 0], gen: o.gen || 'plain' });
  if (key === '?' || k === '(choose)') return coat({ gloss: .30, depth: 0, hollow: 1, own: .22 });
  if (t(/damascus/)) return pat(.10, .22, .10, 1.25, .12, 'waves', 9);
  if (t(/metal mokume/) || (G(/^metals/) && t(/mokume/))) return pat(.12, .26, .12, 2.6, .25, 'waves', 8);
  if (G(/^metals/) || (!g && METALS.some((m) => m[0].test(k)) && !t(/flake|dust|foil|mokume|string/))) return { m: 1, f0: metalF0(k, col), A: [0, 0, 0, 0], B: [9, 1, 0, 0], C: [0, 0, 0, 0] };
  if (G(/string/) || t(/string|bass (bronze|nickel)/)) { const s = pat(.8, .3, .12, 1.8, .10, 'string', 6); return s; }
  if (G(/chain/)) return t(/crushed/) ? pat(.5, .3, .12, 1.8, .2, 'chips', 6) : pat(.6, .3, .12, 2.0, .1, 'chain', 7);
  if (t(/gold leaf/) || (t(/gold flakes|gold foil/) && !t(/turquoise|dust|lapis/))) return pat(.35, .22, .09, 1.6, .12, 'foil', 6);
  if (G(/meteorite/) || t(/meteorite/)) return crushed || t(/waterproof/) ? coat({ gen: 'chips', glint: .9, mm: 7, tint: .2, lift: .7, depth: .05 }) : pat(.30, .30, .10, 2.9, .20, 'widman', 9);
  if (G(/mokume/) || t(/mokume/)) return coat({ gloss: .10, depth: .03, glint: .35, gen: 'waves', mm: 9, own: .2, tint: .3 });
  if (G(/stardust/) || t(/dust|flakes/)) return coat({ glint: 1, depth: .06, gen: 'flakes', mm: 8.5, tint: .35, own: .22 });
  if (G(/enamel|glow/) || t(/enamel|glow/)) return coat({ depth: 0, gen: 'plain', own: t(/glow/) ? .5 : .2, gloss: .008 });
  if (G(/pearl/) || t(/pearl|abalone|shell/)) return coat({ depth: .12, rainbow: t(/abalone|shell/) ? .8 : .42, glint: .25, gen: 'shell', mm: 8, own: .2 });
  if (G(/carbon/)) return coat({ depth: .06, fibre: .8, gen: t(/forged/) ? 'forged' : 'weave', mm: 7 });
  if (G(/crushed wood|sand/) || t(/^sand|dirt|coffee|sand$/)) return coat({ gen: 'grains', glint: G(/sand/) ? .3 : 0, mm: 7 });
  if (G(/wood/)) return coat({ fibre: .55, depth: .10, gen: t(/burl|camo/) ? 'burl' : 'wood', mm: 9.5, own: .18, run: t(/burl|camo|briar/) ? 0 : 1 });
  if (G(/petal|pine/) || t(/petal|moss$|needles/)) return coat({ gen: 'petals', mm: 8 });
  if (G(/dino/) || t(/dino/)) return coat({ gen: 'cells', glint: crushed ? .25 : .06, depth: .1, mm: crushed ? 7 : 8 });
  if (t(/opal/)) return coat({ rainbow: crushed ? .38 : .6, glint: crushed ? .5 : .2, depth: .16, gen: crushed ? 'chips' : 'opal', mm: 7.5, own: .26 });
  if (G(/lapid|stone|flint/) || t(/turquoise|malachite|jade|lapis|agate|jasper/)) return crushed ? coat({ gen: 'chips', glint: t(/diamond|topaz|citrine|emerald|ruby|sapphire|tanzanite|peridot|garnet|amethyst|quartz|goldstone|moldavite|alexandrite|flakes|foil|glass/) ? .7 : .22, depth: .1, mm: 7.5 }) : coat({ gen: t(/malachite|agate|tiger|onyx|limestone|petrified/) ? 'bands' : t(/granite|goldstone|cement|lava/) ? 'grains' : 'marble', glint: t(/goldstone/) ? 1 : t(/yooper|labrador/) ? .3 : 0, rainbow: t(/labrador/) ? .5 : 0, fibre: t(/tiger/) ? .8 : 0, depth: t(/ivory|bone|cement|lava|limestone/) ? .04 : .16, mm: 8, gloss: .009 });
  if (G(/antler|whale|horn/) || t(/bone|antler|horn|ivory|leather|hoof/)) return crushed ? coat({ gen: 'chips', mm: 7 }) : coat({ gloss: t(/leather/) ? .3 : .05, relief: t(/leather/) ? .5 : .12, depth: .04, gen: t(/leather/) ? 'leather' : 'bone', mm: 8 });
  if (G(/print/)) return coat({ gen: t(/snake/) ? 'cells' : 'petals', depth: .05 });
  if (G(/vinyl/)) return coat({ gloss: .03, fibre: .5, gen: 'plain', depth: .03 });
  if (G(/memorial/)) return coat({ gen: t(/hair|fur|whisker|feather|line/) ? 'hair' : t(/fabric|dress|ball/) ? 'cloth' : 'grains', mm: 7 });
  return coat({ gen: crushed ? 'chips' : 'marble', fibre: .2 });
}
/* pictures the page's own list does not know, by the file's name in swatches-tex: made from the owner's ring photos (2026-12-28), or the same material under another name */
const SELF = ' chrysocolla jasper obsidian sand supply-your-own-sand jade-green jade-black malachite-synthetic mokume-blue-bronze-and-red-copper lava-turquoise lava-mosaic-turquoise supply-your-own-fur-hair stinkwood-black metal-mokume ';
const SAME = { 'goldstone-crushed': 'goldstone', 'goldstone-blue': 'goldstone', 'faceted-gibeon-meteorite': 'gibeon-meteorite', 'perfect-meteorite': 'gibeon-meteorite', 'seymchan-meteorite': 'gibeon-meteorite',
  'eucalyptus-lyptus': 'lyptus', 'olive-burl': 'olive-bethlehem', 'redwood-burl-natural': 'redwood-natural', 'redwood-burl-ruby': 'redwood-ruby', 'stardust-white': 'stardust', 'silver-flakes-and-stardust': 'stardust', 'platinum-flakes-and-stardust': 'stardust', 'stardust-white-gold': 'white-gold-flakes-and-stardust', 'stardust-yellow-gold': 'yellow-gold-flakes-and-stardust' };
function ownPic(key) { const s = String(key).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''), o = /^(opal-op(03|05|14|17|19|31|35|41|45|73|76))-crushed$/.exec(s); return SELF.includes(' ' + s + ' ') ? s : o ? o[1] : SAME[s] || null; }
/* dyed woods and prints without a picture: the colours their name says, muted */
const DYE = { black: '#2e2723', blue: '#2f4a72', green: '#41603c', purple: '#583a63', ruby: '#742634', red: '#80302a', turquoise: '#33797c', yellow: '#b08d3c', pink: '#ab6474', camo: '#5f6040', starry: '#252f55' };
function dyed(key) { const k = key.toLowerCase(); if (!/redwood|poplar|box elder|\bcamo/.test(k)) return null; const w = k.match(/black|blue|green|purple|ruby|red\b|turquoise|yellow|pink|camo|starry/g); if (!w) return null; const c = w.map((x) => DYE[x]); return [c[0], c[1] || (w[0] === 'camo' ? '#8a7a52' : null)]; }
/* a small picture (128 x 256, mirror-tiled like the swatch pictures) for a material without one: the page's colour with the surface of its kind */
function drawn(kind, col, seed, col2) { // col2 = a second colour in patches
  const W = 128, H = 256, c = hex(col), c2 = col2 ? hex(col2) : null, d = new Uint8Array(W * H * 4), S = [];
  let s = 2166136261; for (const ch of seed) s = Math.imul(s ^ ch.charCodeAt(0), 16777619); const rnd = () => { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0; return ((s ^ s >>> 13) >>> 0) / 4294967296; };
  for (let i = 0; i < 4096; i++) S[i] = rnd();
  const no = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (i, j) => S[(X + i & 63) + (Y + j & 63) * 64]; return (q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b; };
  const Y = new Float32Array(W * H * 3); let sum = 0;
  const fb = (x, y) => no(x, y) * .55 + no(x * 2.1 + 9, y * 2.1) * .3 + no(x * 4.3, y * 4.3 + 5) * .15;
  const vor = (x, y, n) => { x = x / W * n; y = y / W * n; const X = Math.floor(x), Y = Math.floor(y); let a = 9, b = 9, id = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const k = (X + i & 63) + (Y + j & 63) * 64, u = X + i + S[k] - x, v = Y + j + S[k * 7 + 11 & 4095] - y, e = u * u + v * v; if (e < a) { b = a; a = e; id = k; } else if (e < b) b = e; } return [Math.sqrt(b) - Math.sqrt(a), S[id * 5 + 3 & 4095], S[id * 3 + 7 & 4095]]; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let l = 1, h = 0, m = 0, v, t;   // l = light, h = warmer / cooler, m = share of bright metal
    switch (kind) {
      case 'wood': t = no(x * .34 + fb(x * .02, y * .010) * 5, y * .006); v = no(x * 1.1 + 9, y * .035); l = .62 + .62 * t + .34 * (v - .5) - (no(x * .95 + 30, y * .11) > .80 ? .26 : 0); h = (t - .5) * .12; break;
      case 'burl': t = fb(x * .035 + fb(x * .03, y * .03) * 3, y * .035); l = .55 + .9 * t; h = (t - .5) * .2; break;
      case 'chips': case 'forged': v = vor(x, y * (kind === 'forged' ? .55 : 1), kind === 'forged' ? 11 : 17); l = (kind === 'forged' ? .4 + 1.3 * v[1] : .5 + v[1]) * (.72 + .28 * Math.min(1, v[0] * 7)); h = (v[2] - .5) * .16; break;
      case 'cells': v = vor(x, y, 9); l = v[0] < .10 ? .55 : .85 + .4 * v[1]; h = (v[2] - .5) * .2; break;
      case 'flakes': v = vor(x, y * .8, 15); l = 1; if (v[1] > .55 && v[0] > .22) { l = .45 + 1.1 * v[2]; m = .85; } break;
      case 'foil': v = vor(x + 14 * fb(x * .05, y * .05), y, 9); l = .62 + .62 * v[1] * Math.min(1, .5 + v[0] * 3) + .2 * (fb(x * .2, y * .2) - .5); break;
      case 'grains': l = .55 + .9 * (no(x * .55, y * .55) * .5 + no(x * 1.1 + 5, y * 1.1) * .5); h = (no(x * .6 + 20, y * .6) - .5) * .2; break;
      case 'marble': t = fb(x * .03 + fb(x * .04, y * .04) * 2, y * .03); l = .72 + .56 * t; v = Math.abs(fb(x * .025 + 7, y * .025) - .5); if (v < .02) l *= 1.18; break;
      case 'bands': t = fb(x * .02, y * .012) * 9 + x * .11; l = .7 + .55 * (.5 + .5 * Math.sin(t * 2.4 + Math.sin(t * 1.1) * 1.3)); break;
      case 'opal': v = vor(x, y, 7); l = .85 + .35 * v[1]; h = (v[2] - .5) * .5; break;
      case 'shell': t = fb(x * .03 + fb(x * .05, y * .02) * 3, y * .05); l = .75 + .5 * (.5 + .5 * Math.sin(t * 26)); h = Math.sin(t * 17) * .16; break;
      case 'waves': t = fb(x * .014 + fb(x * .014, y * .014) * 2.2, y * .011) * 6; v = Math.sin(t * 6.3); l = .42 + .88 / (1 + Math.exp(-v * 7)) + .12 * (no(x * .9, y * .9) - .5); h = l > 1 ? .03 : -.05; break;
      case 'widman': l = .8; for (let i = 0; i < 4; i++) { const a = i * .785 + .3 + S[i] * .5, p = (x * Math.cos(a) + y * Math.sin(a)) * .10 + fb(x * .02 + i * 9, y * .02) * 1.6, f = p - Math.floor(p), z = no(Math.floor(p) * 7.3 + i * 13, (x * -Math.sin(a) + y * Math.cos(a)) * .025); if (f < .30 && z > .55) l = .95 + .45 * S[Math.floor(p) * 31 + i * 97 & 4095]; } l *= .9 + .2 * no(x * .9, y * .9); break;
      case 'weave': { const a = x >> 3, b = y >> 3, o = (a + b & 3) < 2; t = (o ? x : y) & 7; l = (o ? 1.25 : .6) * (.8 + .25 * Math.sin((t + .5) / 8 * Math.PI)); break; }
      case 'string': t = Math.abs((x % 22) / 22 * 2 - 1); l = (.25 + .95 * Math.sqrt(1 - t * t)) * (.72 + .4 * Math.abs(Math.sin((y + x * .18) * .55))); break;
      case 'chain': { const a = y % 64, e = Math.hypot((x % 64 - 32) / 30, (a - 32) / 26); l = e < .32 ? 1.35 : e < .4 ? .3 : e < .95 ? .95 : .35; break; }
      case 'hair': l = .6 + .8 * no(x * .9 + fb(y * .02, x * .02) * 22, y * .02); break;
      case 'cloth': l = .8 + .3 * Math.abs(Math.sin(x * .8)) * Math.abs(Math.sin(y * .8 + (x >> 2 & 1) * 1.57)); break;
      case 'leather': v = vor(x, y, 24); l = .72 + .34 * Math.min(1, v[0] * 4) + .12 * v[1]; break;
      case 'bone': l = .84 + .28 * fb(x * .05, y * .012) - (no(x * .45, y * .08) > .84 ? .22 : 0); break;
      case 'petals': v = vor(x + 16 * fb(x * .05, y * .05), y, 7); l = .62 + .62 * v[1] * (.6 + .4 * Math.min(1, v[0] * 3)); h = (v[2] - .5) * .24; break;
    }
    const i = y * W + x, e = Math.pow(Math.max(l, .05), .8); Y[i * 3] = e; Y[i * 3 + 1] = h; Y[i * 3 + 2] = m; sum += m ? 1 : e;
  }
  sum /= W * H; // on average exactly the page's colour
  for (let i = 0; i < W * H; i++) { const e = Y[i * 3], h = Y[i * 3 + 1], m = Y[i * 3 + 2]; const q = c2 ? 1 / (1 + Math.exp((fb((i % W) * .03 + 40, (i / W | 0) * .02) - .5) * 40)) : 0; for (let j = 0; j < 3; j++) d[i * 4 + j] = Math.max(0, Math.min(255, m ? c[j] * (1 - m) + m * 205 * Math.pow(e, 1.25) : (c2 ? c[j] * (1 - q) + c2[j] * q : c[j]) * e / sum * (1 + h * (1 - j)))); d[i * 4 + 3] = 255; }
  return { W, H, d };
}

/* ---------- the band's cross-section ---------- */
/* outer surface offset at u = -1..1; the same shapes as the page's drawing (profOuterOff) */
function offs(p, u, T) {
  const a = Math.abs(u), q = 1 - u * u, D = { 'Round': .5, 'Dome': .5, 'D-Shape': .5, 'Half Round': .5, 'Half Dome': .3, 'Comfort Fit': .18, 'Tension': .22, 'Convex': .4, 'Euro Shank': .35, 'Flat Edge Dome High': .38, 'Flat Edge Dome Low': .2, 'Radius Edge Dome': .32, 'Barrel': .45, 'Concave': -.35, 'Concave Center': -.35 };
  if (D[p] !== undefined) return q * T * D[p];
  switch (p) {
    case 'Bevel': case 'Beveled': return a > .6 ? -(a - .6) * T : 0;
    case 'Knife': case 'Knife Edge': return (1 - a) * T * .6;
    case 'Angular': return (1 - a) * T * .35;
    case 'Wavy': return Math.sin(u * Math.PI * 2) * T * .18;
    case 'Mobius': return Math.sin(u * Math.PI) * T * .3;
    case 'Concave Edge': return a > .5 ? -(a - .5) * T * .6 : 0;
    case 'Domed Edge Large': case 'Domed Edge Small': { const z = /Large/.test(p) ? .4 : .25; return a > .55 ? (1 - (a - .55) / .45) * T * z : T * z; }
    case 'Radius Edge Flat': return a > .7 ? -(a - .7) / .3 * T * .2 : 0;
    case 'Grooved Edge Dome': case 'Grooved Edge Knife': return (/Knife/.test(p) ? (1 - a) * .35 : q * .3) * T + (a > .55 && a < .75 ? -T * .12 * Math.sin((a - .55) / .2 * Math.PI) : 0);
    case 'Double Grooved Knife High': case 'Double Grooved Knife Low': return (1 - a) * T * (/High/.test(p) ? .45 : .3) + (a > .3 && a < .5 ? -T * .1 * Math.sin((a - .3) / .2 * Math.PI) : 0) + (a > .6 && a < .8 ? -T * .1 * Math.sin((a - .6) / .2 * Math.PI) : 0);
    case 'Faceted': return a < .33 ? T * .35 : a < .66 ? T * (.35 - (a - .33) / .33 * .15) : T * (.2 - (a - .66) / .34 * .2);
    case 'Stepped Edges': case 'Stepped': return a < .4 ? T * .2 : a < .45 ? T * .2 * (1 - (a - .4) / .05) : 0;
    case 'Signet': return u < 0 ? q * T * .15 : Math.max(0, 1 - u * 1.3) * T * .4;
  }
  return 0;
}
const WALL = 2.1;
function section(m) {
  const hw = m.width / 2, Ri = (m.size * .8128 + 11.63) / 2, bev = m.corner === 'beveled', T = WALL;
  const raw = (x) => offs(m.profile, x / hw, T) - (bev ? Math.max(0, Math.abs(x) - hw + .85) * .6 : 0);
  // creases worn soft: the shape averaged over a tenth of a millimetre
  const soft = Math.min(.11, hw * .06), W = [.06, .24, .4, .24, .06], sm = (x) => { let s = 0; for (let i = -2; i < 3; i++) s += W[i + 2] * raw(x + i * soft * .75); return s; };
  let top = -9; for (let i = 0; i <= 80; i++) top = Math.max(top, sm(hw * (i / 40 - 1)));
  const Ro = Ri + T - Math.max(0, top) * .5, F = (x) => Ro + sm(x), ang = (x) => -Math.atan((sm(x + .02) - sm(x - .02)) / .04);
  const segs = m.segs, first = segs[0], last = segs[segs.length - 1], deep = .55, dip = (g) => g.key === '?' ? deep : 0;
  const edge = (g, zone) => { // g = -1 / +1: rounding of the outer corner and the flat side, from the face down to the sleeve seam
    const dp = dip(zone); let f = bev ? .16 : [].concat(m.stones || []).some((g) => g.side) ? .12 : .28, xe = hw - f, b = 0; f = Math.min(f, hw * .3); for (let i = 0; i < 12; i++) { b = g * ang(g * xe); xe = hw - f + f * Math.sin(b); }
    const E = F(g * xe) - dp, c = [xe - f * Math.sin(b), E - f * Math.cos(b)], H = [];
    for (let i = 0; i <= 12; i++) { const t = b + (Math.PI / 2 - b) * i / 12; H.push([g * (c[0] + f * Math.sin(t)), c[1] + f * Math.cos(t), g * Math.sin(t), Math.cos(t), 1]); }
    H.push([g * hw, c[1], g, 0, 2]); return { H, xe, low: c[1] };
  };
  const L0 = edge(-1, first), R0 = edge(1, last), low = Math.min(L0.low, R0.low) - Ri, cr = [].concat(m.stones || []).some((g) => g.side) ? .3 : Math.min(T * .42, low * .8), rs = Ri + Math.min(cr + .14, low * .92), cx = Math.min(1.5, hw * .4), gap = m.finish === 'Hammer' ? .13 : .17;
  const zones = []; let s = 0, prev = null; const all = [];
  const push = (z, p) => { if (prev) s += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; if (p[0] <= 0) z.mid = [s, p[0]]; z.p.push([p[0], p[1], p[2], p[3], p[4], s]); };
  segs.forEach((g, i) => {
    const z = { key: g.key, p: [] }, dp = dip(g), a = i ? g.from : -L0.xe, e = i < segs.length - 1 ? g.to : R0.xe; zones.push(z);
    if (!i) { push(z, [-hw, rs, -1, 0, 2]); for (const p of L0.H.reverse()) push(z, p); }
    else if (dp && segs[i - 1].key !== '?') { push(z, [a, F(a), 1, 0, 4]); push(z, [a, F(a) - dp, 1, 0, 4]); }
    else if (!dp && segs[i - 1].key === '?') z.up = 1;
    const n = Math.max(2, Math.ceil((e - a) / gap)); for (let j = 0; j <= n; j++) { const x = a + (e - a) * j / n, t = ang(x); push(z, [x, F(x) - dp, Math.sin(t), Math.cos(t), 0]); }
    if (i === segs.length - 1) { for (const p of R0.H) push(z, p); push(z, [hw, rs, 1, 0, 2]); }
    else if (dp && segs[i + 1].key !== '?') { push(z, [e, F(e) - dp, -1, 0, 4]); push(z, [e, F(e), -1, 0, 4]); }
  });
  let mid = 0; for (const z of zones) if (z.mid) mid = z.mid[0] - z.mid[1]; for (const z of zones) for (const p of z.p) p[5] -= mid;
  const sl = { key: m.sleeve, p: [], inner: 1 }, side = Ri + cr; s = 0; prev = null;
  push(sl, [hw, rs, 1, 0, 2]); push(sl, [hw, side, 1, 0, 2]);
  const half = []; for (let i = 0; i <= 18; i++) { const t = Math.PI / 2 * (1 - i / 18), x = Math.sin(t), y = Math.cos(t), l = Math.hypot(x / cx, y / cr); half.push([hw - cx + cx * x, Ri + cr * (1 - y), x / cx / l, -y / cr / l, 3]); }
  for (const p of half) push(sl, p); for (const p of half.reverse()) push(sl, [-p[0], p[1], -p[2], p[3], 3]); push(sl, [-hw, side, -1, 0, 2]); push(sl, [-hw, rs, -1, 0, 2]);
  zones.push(sl); let hi = 0; for (const z of zones) for (const p of z.p) hi = Math.max(hi, p[1]);
  // seams only where the material changes
  zones.forEach((z, i) => { const p = z.p, o = i < segs.length, N = (k) => zones[k] && zones[k].key, l = o ? (i ? N(i - 1) : m.sleeve) : N(segs.length - 1), r = o ? (i < segs.length - 1 ? N(i + 1) : m.sleeve) : N(0);
    z.s0 = l === z.key && l !== '?' ? -1e3 : p[0][5]; z.s1 = r === z.key && r !== '?' ? 1e3 : p[p.length - 1][5]; });
  return { zones, Ri, hw, cr, cx, Ro: hi, Re: Math.max(L0.low, R0.low) + .2 };
}
/* the page's strips -> the whole face from edge to edge, left to right */
function tidy(m) {
  const n = (v, d) => (typeof v === 'number' && isFinite(v) && v > 0 ? v : d), width = Math.min(30, Math.max(1, n(m.width, 8))), size = Math.min(40, Math.max(.5, n(m.size, 10))), base = m.base || 'Titanium', hw = width / 2, segs = [];
  let at = 0; const put = (key, a, b) => { if (b - a < .004) return; const l = segs[segs.length - 1]; if (l && l.key === key && key !== '?') l.to = b - hw; else segs.push({ key, from: a - hw, to: b - hw }); };
  for (const s of (Array.isArray(m.strips) ? m.strips : []).filter((s) => s && s.width > 0).sort((a, b) => a.start - b.start)) { const a = Math.max(at, Math.min(width, +s.start || 0)), b = Math.min(width, (+s.start || 0) + s.width); if (b <= a) continue; put(base, at, a); put(s.key || base, a, b); at = b; }
  put(base, at, width); return { size, width, base, sleeve: m.sleeve || base, profile: m.profile || 'Flat', finish: m.finish || 'Polished', corner: m.corner || null, segs, stones: m.stones || null };
}

/* ---------- small matrix help ---------- */
const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[i * 4 + j] += a[k * 4 + j] * b[i * 4 + k]; return o; };
function inv(m) {
  const a = Array.from(m), n = 4, I = []; for (let i = 0; i < 16; i++) I[i] = i % 5 ? 0 : 1;
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r * 4 + c]) > Math.abs(a[p * 4 + c])) p = r;
    for (let k = 0; k < 4; k++) { [a[c * 4 + k], a[p * 4 + k]] = [a[p * 4 + k], a[c * 4 + k]]; [I[c * 4 + k], I[p * 4 + k]] = [I[p * 4 + k], I[c * 4 + k]]; }
    const d = a[c * 4 + c]; for (let k = 0; k < 4; k++) { a[c * 4 + k] /= d; I[c * 4 + k] /= d; }
    for (let r = 0; r < n; r++) if (r !== c) { const f = a[r * 4 + c]; for (let k = 0; k < 4; k++) { a[r * 4 + k] -= f * a[c * 4 + k]; I[r * 4 + k] -= f * I[c * 4 + k]; } } }
  return new Float32Array(I);
}

/* ---------- one ring on one canvas ---------- */
const START = { az: 27, el: 11 }, rad = Math.PI / 180, FIN = { Polished: 0, Brushed: 1, Matte: 2, Sandblasted: 3, Frost: 4, 'Deep Frost': 5, Hammer: 6 };
// quality steps: frames of the still picture, pixel share while turning, mirror directions, pixel share of the still picture
const Q = [[5, .42, 4, .7], [9, .55, 5, .85], [15, .75, 7, 1], [24, 1, 9, 1]];
const CTX = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
const gpuName = (gl) => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return String((e && gl.getParameter(e.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || ''); };
const SOFT = /swiftshader|llvmpipe|softpipe|basic render|software|virgl.*llvm/i;

class Ring {
  constructor(canvas, gl, opts) {
    Object.assign(this, { cv: canvas, gl, o: opts || {}, dark: !!(opts && opts.dark), az: START.az, el: START.el, va: 0, ve: 0, n: 0, q: 3, tex: new Map(), w: 0, h: 0, wait: [], scale: 1, slow: 0, off: 0 });
    this.lost = (e) => { e.preventDefault(); this.gone = true; if (this.gm) this.noGem = this.noGem || 'context lost while stones were drawn'; cancelAnimationFrame(this.raf); this.raf = 0; this.call('onLost'); };
    this.back = () => { try { this.gone = false; this.tex.clear(); this.boot(); this.w = this.h = 0; if (this.box) this.resize(...this.box); if (this.last) this.set(this.last).then(() => { this.call('onRestored'); if (this.noGem) this.call('onNoStones'); }); } catch (e) { this.fail(e); } };
    canvas.addEventListener('webglcontextlost', this.lost); canvas.addEventListener('webglcontextrestored', this.back);
    this.boot(); if (canvas.width && canvas.clientWidth) this.resize(canvas.clientWidth, canvas.clientHeight, window.devicePixelRatio || 1);
  }
  call(n) { try { if (typeof this.o[n] === 'function') this.o[n](); } catch (e) { setTimeout(() => { throw e; }); } }
  fail(e) { if (this.dead) return; this.error = e; this.gone = true; const w = this.wait; this.wait = []; for (const x of w) x.no(e); if (!w.length) this.call('onLost'); }
  /* ----- context: programs, buffers ----- */
  boot() {
    const gl = this.gl; this.err0 = gl.getError(); this.name = gpuName(gl); this.half = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    this.par = gl.getExtension('KHR_parallel_shader_compile'); this.todo = []; this.env = {}; this.sh = null; this.sec = null; this.vao = null; this.acc = this.res = this.rbc = this.rbd = this.vbo = null; this.shk = '';
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const prog = (v, f) => { const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, v), b = sh(gl.FRAGMENT_SHADER, f); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); const P = { p, a, b, u: {} }; this.todo.push(P); return P; };
    this.p = { metal: prog(VS, FS.replace('MAIN', METAL)), coat: prog(VS, FS.replace('MAIN', COAT)), studio: prog(QUAD, FS_STUDIO), filter: prog(QUAD, FS_FILTER), shadow: prog(QUAD, FS_SHADOW), gem: prog(VS_GEM, FS_GEM), back: prog(QUAD, FS_BACK), copy: prog(QUAD, FS_COPY) };
    this.vao0 = gl.createVertexArray(); this.fb = gl.createFramebuffer(); this.msfb = gl.createFramebuffer(); this.resfb = gl.createFramebuffer();
    const N = 64, d = new Uint8Array(N * N * N * 4); let s = 1234567; for (let i = 0; i < d.length; i++) { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0; d[i] = (s ^ s >>> 13) >>> 8; }
    this.nz = gl.createTexture(); this.bind(3, gl.TEXTURE_3D, this.nz); gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RGBA8, N, N, N); gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, 0, N, N, N, gl.RGBA, gl.UNSIGNED_BYTE, d);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR);
  }
  ready() { // true once every program this ring needs is linked; waits without blocking where the browser can say so
    const gl = this.gl, s = this.next ? this.next.s : this.sec, skip = s ? this.p[s.zones.some((z) => z.look.m) ? (s.zones.some((z) => !z.look.m) ? '' : 'coat') : 'metal'] : null;
    for (const P of this.todo.slice()) { if (P === skip) continue; if (P === this.p.gem) { if (this.noGem || (this.par && !gl.getProgramParameter(P.p, this.par.COMPLETION_STATUS_KHR))) continue; if (gl.isContextLost()) return false; const log = (gl.getProgramInfoLog(P.p) || '') + (gl.getShaderInfoLog(P.a) || '') + (gl.getShaderInfoLog(P.b) || ''); if (!gl.getProgramParameter(P.p, gl.LINK_STATUS) || /compilation failed with skip optimization/i.test(log)) { this.dropGems(log.slice(0, 400)); continue; } P.ok = true; this.n = 0; } if (this.par && !gl.getProgramParameter(P.p, this.par.COMPLETION_STATUS_KHR)) return false;
      if (!gl.getProgramParameter(P.p, gl.LINK_STATUS)) { if (gl.isContextLost()) return false; throw new Error('shader: ' + (gl.getShaderInfoLog(P.a) || '') + (gl.getShaderInfoLog(P.b) || '') + gl.getProgramInfoLog(P.p)); }
      for (let i = 0, n = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(P.p, i); P.u[a.name] = [gl.getUniformLocation(P.p, a.name), a.type]; }
      gl.deleteShader(P.a); gl.deleteShader(P.b); this.todo.splice(this.todo.indexOf(P), 1); } return true; }
  dropGems(why) { if (this.noGem) return; this.noGem = why || 'stones'; this.n = 0; this.call('onNoStones'); }
  bind(unit, target, t) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target, t); }
  put(P, u) { const gl = this.gl; for (const k in u) { const e = P.u[k], v = u[k]; if (!e) continue; const l = e[0]; switch (e[1]) {
    case gl.FLOAT: gl.uniform1f(l, v); break; case gl.FLOAT_VEC2: gl.uniform2fv(l, v); break; case gl.FLOAT_VEC3: gl.uniform3fv(l, v); break; case gl.FLOAT_VEC4: gl.uniform4fv(l, v); break;
    case gl.FLOAT_MAT3: gl.uniformMatrix3fv(l, false, v); break; case gl.FLOAT_MAT4: gl.uniformMatrix4fv(l, false, v); break; default: gl.uniform1i(l, v); } } }
  quad(P, u) { const gl = this.gl; gl.useProgram(P.p); gl.bindVertexArray(this.vao0); gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST); this.put(P, u); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  tex2(fmt, w, h, lv) { const gl = this.gl, t = gl.createTexture(); this.bind(0, gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, lv || 1, fmt, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, lv > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
  studio(dark) { // studio -> cube map -> 7 gloss levels
    if (this.env[dark]) return this.env[dark];
    const gl = this.gl, CM = gl.TEXTURE_CUBE_MAP, N = 256, fmt = this.half ? gl.RGBA16F : gl.RGBA8, K = this.half ? 1 : .36; this.envK = 1 / K;
    const mk = (lv) => { const t = gl.createTexture(); this.bind(0, CM, t); gl.texStorage2D(CM, lv, fmt, N, N); gl.texParameteri(CM, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(CM, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; };
    const raw = mk(9), out = mk(7); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.disable(gl.BLEND);
    const face = (t, f, l) => { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + f, t, l); gl.viewport(0, 0, N >> l, N >> l); };
    for (const t of [raw, out]) for (let f = 0; f < 6; f++) { face(t, f, 0); this.quad(this.p.studio, { uF: f, uDark: dark, uK: K }); }
    this.bind(0, CM, raw); gl.generateMipmap(CM);
    for (let l = 1; l < 7; l++) for (let f = 0; f < 6; f++) { face(out, f, l); this.quad(this.p.filter, { uF: f, uR: l / 6, uEnv: 0 }); }
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, null, 0); gl.deleteTexture(raw); return (this.env[dark] = out);
  }
  /* ----- pictures ----- */
  upload(src, w, h) { const gl = this.gl, t = gl.createTexture(); this.bind(0, gl.TEXTURE_2D, t); if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT); return t; }
  color(key) { let c; try { c = this.o.colorOf && this.o.colorOf(key); } catch (e) {} return key === '?' ? '#74787e' : /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#9a9a9a'; }
  picture(key, lk) { // one entry per material: plain colour at once, the picture when it is there, a drawn surface when there is none
    let e = this.tex.get(key); if (e) return e; const c = this.color(key), rgb = hex(c); const dy = lk.m ? null : dyed(key); e = { key, plain: this.upload(new Uint8Array([...rgb, 255]), 1, 1), t: null, busy: null }; this.tex.set(key, e);
    const own = () => { if (this.tex.get(key) !== e || this.gone) return; if (lk.gen && lk.gen !== 'plain') { const p = drawn(lk.gen, dy ? dy[0] : lk.m ? '#' + metalF0(key.toLowerCase(), c).map((v) => ('0' + Math.round(180 * Math.pow(v, .45)).toString(16)).slice(-2)).join('')   : c, key, dy ? dy[1] : /white silver/i.test(key) ? '#c0c2c5' : null); e.t = this.upload(p.d, p.W, p.H); } this.n = 0; this.kick(); };
    const own1 = key === '?' ? null : ownPic(key), url = []; if (own1) url.push((this.o.textureBase || 'swatches-tex/') + own1 + '.jpg'); try { const f = this.o.textureUrl, u = key !== '?' && f ? f(key) : null; if (u && u !== url[0]) url.push(u); } catch (x) {}
    if (!url.length) { own(); return e; }
    e.busy = new Promise((ok) => { const im = e.im = new Image(); im.onload = () => { e.im = e.busy = null; if (this.tex.get(key) === e && !this.gone) { try { e.t = this.upload(im); e.pic = true; this.n = 0; this.kick(); } catch (x) { own(); } } ok(); }; im.onerror = () => { if (url.length) { im.src = url.shift(); return; } e.im = e.busy = null; own(); ok(); }; im.src = url.shift(); });
    return e;
  }
  /* ----- the model ----- */
  set(model) {
    if (this.dead) return Promise.reject(new Error('destroyed')); this.last = model; const my = this.seq = (this.seq || 0) + 1;
    return new Promise((ok, no) => {
      const w = { ok, no, my }; this.wait.push(w); if (this.gone) { if (this.error) { this.wait = []; no(this.error); } return; }
      try { const m = tidy(model), s = section(m), pics = [];
        for (const z of s.zones) { let g; try { g = this.o.groupOf && this.o.groupOf(z.key); } catch (e) {} z.look = look(z.key, g, this.color(z.key)); if (!z.look.m || z.look.tex) { z.pic = this.picture(z.key, z.look); if (z.pic.busy) pics.push(z.pic.busy); } }
        const go = () => { if (my !== this.seq || this.dead || this.gone) return; this.next = { m, s, my }; this.n = 0; this.kick(); };
        // pictures already on this computer arrive within a moment: wait that long, so the plain colour is not flashed
        if (pics.length) { let t = 0; const once = () => { if (!t) { t = 1; go(); } }; Promise.all(pics).then(once); setTimeout(once, 150); } else go();
      } catch (e) { this.wait = this.wait.filter((x) => x !== w); no(e); }
    });
  }
  build() { // the waiting model becomes the ring on the canvas
    const gl = this.gl, { m, s, my } = this.next, d = []; this.gems(m, s); this.next = null; this.shown = my; let at = 0;
    for (const z of s.zones) { z.at = at; for (const p of z.p) for (const k of [0, 1]) d.push(p[0], p[1], p[2], p[3], p[4], k, p[5]); z.n = z.p.length * 2; at += z.n; z.p = null; }
    if (this.vao) { gl.deleteVertexArray(this.vao); gl.deleteBuffer(this.vbo); }
    this.vao = gl.createVertexArray(); this.vbo = gl.createBuffer(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 16);
    this.sec = s; this.m = m; this.seg = m.finish === 'Hammer' ? 480 : 320;
    const G = [s.Ri, s.Re, s.hw, s.Ro], k = G.map((v) => v.toFixed(2)).join(); if (k !== this.shk) { gl.deleteTexture(this.sh); this.sh = null; this.shk = k; }
    if (!this.sh) { this.sh = this.tex2(gl.RGBA8, 192, 192, 6); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.sh, 0); gl.viewport(0, 0, 192, 192); this.quad(this.p.shadow, { uG: G }); this.bind(0, gl.TEXTURE_2D, this.sh); gl.generateMipmap(gl.TEXTURE_2D); }
    const used = new Set(s.zones.map((z) => z.key)); for (const [key, e] of this.tex) if (!used.has(key)) { if (e.im) e.im.onload = e.im.onerror = null; gl.deleteTexture(e.plain); if (e.t) gl.deleteTexture(e.t); this.tex.delete(key); }
  }
  gems(m, s) { // every set of stones on this ring
    for (const G of this.gm || []) { this.gl.deleteVertexArray(G.vao); this.gl.deleteBuffer(G.vbo); }
    const a = [].concat(m.stones || []).filter((g) => g && g.count).map((g) => this.gemSet(m, s, g)); this.gm = a.length ? a : null;
  }
  gemSet(m, s, g) { // where each stone of one set sits
    const gl = this.gl, L = [], a = g.mm / 2, prof = [];
    s.zones.forEach((z) => { if (!z.inner) for (const p of z.p) if (p[4] < 1.5) prof.push(p); });
    const at = (x) => { let i = 1; while (i < prof.length - 1 && prof[i][0] < x) i++; const p = prof[i - 1], q = prof[i], k = q[0] - p[0] < 1e-6 ? 0 : Math.max(0, Math.min(1, (x - p[0]) / (q[0] - p[0]))), n = [p[2] + (q[2] - p[2]) * k, p[3] + (q[3] - p[3]) * k], l = Math.hypot(...n); return [p[1] + (q[1] - p[1]) * k, n[0] / l, n[1] / l]; };
    const rows = g.rows || 1, rp = g.mm + g.gap, start = 58 * rad; let pitch = 9;
    for (let r = 0; r < rows; r++) { const x = g.x + (r - (rows - 1) / 2) * rp; let R, nx, nr, kx, kt;
      if (g.side) { R = (s.Ri + .3 + s.Ro) / 2; nx = g.side; nr = 0; kt = kx = 0; } else { [R, nx, nr] = at(x); const p = at(x - .4), q = at(x + .4); kx = Math.max(0, (Math.atan2(q[1], q[2]) - Math.atan2(p[1], p[2])) / .8); kt = nr / R; }
      const step = g.full ? 2 * Math.PI / g.count : (g.pitch || rp) / R, pt = Math.min(step * R / 2 / a, 9); pitch = Math.min(pitch, pt); const edge = g.setting === 'Channel' ? .965 : 1.10, half = rp / 2 / a;
      for (let i = 0; i < g.count; i++) L.push(g.side ? g.side * s.hw : x, R, start + (g.full ? i : i - (g.count - 1) / 2) * step, a, nx, nr, kt, kx, r ? half + .001 : edge, r < rows - 1 ? half + .001 : edge, !g.full && !i ? 1.04 : 0, !g.full && i === g.count - 1 ? 1.04 : 0); }
    const vao = gl.createVertexArray(), vbo = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(L), gl.STATIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); }
    const set = { Flush: 0, Bezel: 1, Channel: 2, Bead: 3, 'Bead Channel': 3 }[g.setting] || 0, f0 = metalF0(String(g.seat || m.base).toLowerCase(), this.color(g.seat || m.base)), pl = CUTS[g.cut] || CUTS.Round, c = hex(g.color).map(lin), half = rp / 2 / a, open = set < 2;
    return { vao, vbo, n: L.length / 12, u: { 'uPl[0]': new Float32Array(pl.flat()), uNp: pl.length, uSet: set, uSq: g.cut === 'Princess' ? 1 : 0, uCol: c, uF0: f0, uFm: set === 1 ? metalF0(String(g.metal || m.base).toLowerCase(), '') : f0, uZg: [-.17, .10, -.21, -.13][set], uPt: open ? 1.3 : pitch, uPitch: open ? 1.32 : pitch + .22, uRow: open ? 1.32 : rows > 1 ? half + .22 : 1.3, uPx1: rows > 1 ? half : 1.3, uCloud: g.look === 'opal' ? 2 : g.look === 'cloudy' ? 1 : 0, uTop: set === 1 ? .33 : .42 } };
  }
  /* ----- size, view ----- */
  resize(cw, ch, dpr) {
    this.box = [cw, ch, dpr]; if (this.dead || this.gone) return; const d = Math.min(dpr || 1, 2), gl = this.gl, mx = Math.min(4096, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)), w = Math.min(mx, Math.round(cw * d)), h = Math.min(mx, Math.round(ch * d));
    if (!(w > 0 && h > 0) || (w === this.w && h === this.h)) return; this.w = this.cv.width = w; this.h = this.cv.height = h;
    for (const t of [this.acc, this.res]) gl.deleteTexture(t); for (const t of [this.rbc, this.rbd]) gl.deleteRenderbuffer(t);
    const S = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), rb = (f, at) => { const b = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, b); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, S, f, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, at, gl.RENDERBUFFER, b); return b; };
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.msfb); this.rbc = rb(gl.SRGB8_ALPHA8, gl.COLOR_ATTACHMENT0); this.rbd = rb(gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT);
    this.res = this.tex2(gl.SRGB8_ALPHA8, w, h); gl.bindFramebuffer(gl.FRAMEBUFFER, this.resfb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.res, 0);
    this.acc = this.tex2(this.half ? gl.RGBA16F : gl.SRGB8_ALPHA8, w, h); this.n = 0;
    if (this.sec && !this.off && !this.next && this.ready()) { try { this.draw(1, 0); this.n = 1; } catch (e) { return this.fail(e); } } this.kick(); // a new size empties the canvas: fill it in the same moment
  }
  view(v) { v = v || {}; if (isFinite(v.az)) this.az = +v.az; if (isFinite(v.el)) this.el = +v.el; this.va = this.ve = 0; this.limit(); this.n = 0; this.kick(); }
  resetView() { this.view(START); }
  isDefaultView() { const d = ((this.az - START.az) % 360 + 540) % 360 - 180; return Math.abs(d) < .5 && Math.abs(this.el - START.el) < .5; }
  drag(dx, dy) { const now = performance.now(), k = 200 / Math.max(260, this.box ? this.box[0] : 300), a = (dx || 0) * k, e = (dy || 0) * k * .5, dt = Math.max(4, Math.min(80, now - (this.dt || 0))); this.dt = now; this.va = .6 * this.va + .4 * a / dt; this.ve = .6 * this.ve + .4 * e / dt; this.az += a; this.el += e; this.limit(); this.touch = now; this.n = 0; this.kick(); }
  release() { if (performance.now() - (this.dt || 0) > 60) this.va = this.ve = 0; else this.spin = true; this.touch = 0; this.kick(); }
  limit() { const a = Math.max(2, Math.min(60, this.el)); if (a !== this.el) { this.el = a; this.ve = 0; } }
  setDark(d) { d = !!d; if (d === this.dark) return; this.dark = d; this.n = 0; this.kick(); }
  pause() { this.off = 1; cancelAnimationFrame(this.raf); this.raf = 0; this.t0 = 0; }
  resume() { if (!this.off) return; this.off = 0; if (this.n || this.next || !this.sec) this.kick(); else { this.n = 0; this.kick(); } }
  stats() { let t = 0; for (const e of this.tex.values()) if (e.t) t++; return { renderer: this.name, msFrame: this.ms === undefined ? null : +this.ms.toFixed(1), quality: this.q, textures: t, frame: this.n, scale: this.scale, size: [this.w, this.h] }; }
  destroy() { if (this.dead) return; this.dead = true; cancelAnimationFrame(this.raf); this.raf = 0; const gl = this.gl, c = this.cv; c.removeEventListener('webglcontextlost', this.lost); c.removeEventListener('webglcontextrestored', this.back);
    if (!gl.isContextLost()) { for (const e of this.tex.values()) { if (e.im) e.im.onload = e.im.onerror = null; gl.deleteTexture(e.plain); gl.deleteTexture(e.t); } for (const t of [this.nz, this.sh, this.acc, this.res, ...Object.values(this.env)]) gl.deleteTexture(t); for (const t of [this.rbc, this.rbd]) gl.deleteRenderbuffer(t); for (const f of [this.fb, this.msfb, this.resfb]) gl.deleteFramebuffer(f); for (const k in this.p) gl.deleteProgram(this.p[k].p); gl.deleteBuffer(this.vbo); gl.deleteVertexArray(this.vao); gl.deleteVertexArray(this.vao0); for (const G of this.gm || []) { gl.deleteVertexArray(G.vao); gl.deleteBuffer(G.vbo); } }
    this.tex.clear(); for (const w of this.wait) w.no(new Error('destroyed')); this.wait = []; const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
  /* ----- drawing ----- */
  kick() { if (!this.raf && !this.off && !this.dead && !this.gone) this.raf = requestAnimationFrame((t) => { this.raf = 0; try { if (this.step(t)) this.kick(); } catch (e) { this.fail(e); } }); }
  step(now) { // true while there is something left to draw
    const wait = () => !!this.gm && !this.noGem && !this.p.gem.ok; if (!this.w || !this.h) return false; if (!this.ready()) return true;
    if (this.next) this.build(); if (!this.sec) return false;
    const dt = Math.min(50, now - (this.t0 || now)); this.t0 = now; let mv = !!this.touch && now - this.touch < 90;
    if (this.spin) { if (Math.abs(this.va) + Math.abs(this.ve) > .004) { this.az += this.va * dt; this.el += this.ve * dt; this.limit(); const f = Math.exp(-dt / 260); this.va *= f; this.ve *= f; mv = true; this.n = 0; } else this.spin = false; }
    if (mv && this.mv && dt) { this.slow = this.slow ? this.slow * .8 + dt * .2 : dt; const lo = Q[0][1]; if (this.slow > 30 && this.scale > lo) { this.scale = Math.max(lo, this.scale * .8); this.slow = 20; } else if (this.slow < 14 && this.scale < Q[this.q][1]) this.scale = Math.min(Q[this.q][1], this.scale * 1.06); this.jam = this.slow > 48 && this.scale <= lo ? (this.jam || 0) + 1 : 0; if (this.jam > 25) this.tooSlow(); }
    this.mv = mv; const max = Q[this.q][0];
    if (mv) { this.draw(this.scale, -1); this.n = 0; this.done(); return true; }
    if (this.n >= max) return wait();
    const st = Q[this.q][3], test = this.ms === undefined && this.n >= 2;   // the third picture is timed once: how long this device needs
    if (test) { this.sync(); const a = performance.now(); this.draw(st, this.n); this.sync(); this.rate((performance.now() - a) / (st * st)); } else this.draw(st, this.n);
    this.n++; this.done(); return this.n < Q[this.q][0] || wait();
  }
  done() { if (!this.wait.length) return; const w = this.wait.filter((x) => x.my <= this.shown); if (!w.length) return; this.wait = this.wait.filter((x) => x.my > this.shown); for (const x of w) x.ok(); }
  sync() { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); }
  rate(ms) { this.tries = (this.tries || []).concat(ms); if (this.tries.length < 3 && ms > 12 && ms < 340) return; this.ms = Math.min(...this.tries); let q = 3; while (q && this.ms * Q[q][1] * Q[q][1] > 18) q--; this.q = q; this.scale = Q[q][1]; if (this.ms > 170) this.tooSlow(); }
  tooSlow() { if (this.told) return; this.told = true; this.call('onSlow'); }
  draw(scale, k) {
    const gl = this.gl, c = this.sec, W = this.w, H = this.h, w = Math.max(8, Math.round(W * scale)), h = Math.max(8, Math.round(H * scale)), dark = this.dark ? 1 : 0, env = this.studio(dark), P0 = this.p;
    // camera: long lens; the ring's round-about size always fits, bigger rings look a little bigger
    const fov = 17 * rad, asp = W / H, ball = Math.hypot(c.Ro, c.hw), fit = Math.max(ball * 1.10, Math.pow(ball, .55) * Math.pow(12.67, .45) * 1.16), dist = fit / Math.tan(fov / 2) * Math.max(1, .97 / asp), e = this.el * rad, tgt = [0, -.07 * c.Ro, 0];
    let ey = [0, Math.sin(e) * dist + tgt[1], Math.cos(e) * dist], jx = 0, jy = 0;
    if (k >= 0) { const g = k + 1; jx = ((g * .7548776662) % 1 - .5) * 2 / w; jy = ((g * .5698402910) % 1 - .5) * 2 / h; // sub-pixel steps + a small lens opening: finer edges, slight softness at the far side
      const q = 2 * Math.PI * ((g * .61803398875) % 1), r = Math.sqrt((k + .5) / 24) * .6; ey = [ey[0] + Math.cos(q) * r, ey[1] + Math.sin(q) * r, ey[2]]; }
    const focus = c.Ro * .55, fz = [0, tgt[1] + Math.sin(e) * focus, Math.cos(e) * focus], f = 1 / Math.tan(fov / 2), near = dist * .5, far = dist * 2;
    const z = [0, Math.sin(e), Math.cos(e)], y = [0, Math.cos(e), -Math.sin(e)], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const V = new Float32Array([1, y[0], z[0], 0, 0, y[1], z[1], 0, 0, y[2], z[2], 0, -ey[0], -dot(y, ey), -dot(z, ey), 1]);
    const d3 = [fz[0] - ey[0], fz[1] - ey[1], fz[2] - ey[2]], fd = -dot(z, d3), sx = d3[0] / fd * f / asp, sy = dot(y, d3) / fd * f;
    const P = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, sx + jx, sy + jy, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]), VP = mul(P, V);
    const yw = this.az * rad, cy = Math.cos(yw), sn = Math.sin(yw), M = new Float32Array([cy, 0, -sn, 0, 1, 0, sn, 0, cy]), toL = (p) => [M[0] * p[0] + M[2] * p[2], p[1], M[6] * p[0] + M[8] * p[2]];
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.msfb); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.colorMask(true, true, true, true);
    this.bind(1, gl.TEXTURE_2D, this.sh); this.bind(3, gl.TEXTURE_3D, this.nz); this.quad(P0.back, { uIV: inv(VP), uEyeW: ey, uM: M, uRo: c.Ro, uDark: dark, uSh: 1 });
    gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); this.bind(0, gl.TEXTURE_CUBE_MAP, env);
    gl.bindVertexArray(this.vao); gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    const fin = FIN[this.m.finish] || 0, taps = k < 0 && scale < .7 ? 4 : Q[this.q][2], all = { uEnv: 0, uSh: 1, uTex: 2, uNz: 3, uVP: VP, uM: M, uSeg: this.seg, uRo: c.Ro, uGeo: [c.Ri, c.hw, c.cr, c.cx], uExp: (dark ? 1.35 : 1.5) * this.envK, uDk: dark, uPx: 2 * Math.tan(fov / 2) * dist / h, uTaps: taps, uRes: [w, h], uIn: fin === 0 ? .006 : fin === 6 ? .02 : .11 };
    const pass = (mir, eye) => { for (const n of ['metal', 'coat']) { const zs = c.zones.filter((q) => (q.look.m ? 'metal' : 'coat') === n); if (!zs.length) continue; const R = P0[n]; gl.useProgram(R.p); this.put(R, all); this.put(R, { uMir: mir, uEye: eye });
      for (const q of zs) { const l = q.look; if (q.pic) this.bind(2, gl.TEXTURE_2D, q.pic.t || q.pic.plain); this.put(R, { uF0: l.f0, uA: l.A, uB: l.B, uC: l.C, uS: [q.s0, q.s1, 1, q.inner ? c.Ri : c.Ro], uFin: q.inner && fin === 6 ? 0 : fin }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, q.at, q.n, this.seg); } } };
    // faint mirror image in the floor
    const em = toL([ey[0], -2 * c.Ro - ey[1], ey[2]]), mi = dark ? .16 : .13; gl.cullFace(gl.FRONT); gl.colorMask(false, false, false, false); pass(mi, em);
    gl.colorMask(true, true, true, true); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); pass(mi, em); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.cullFace(gl.BACK); pass(0, toL(ey));
    if (this.gm && !this.noGem && P0.gem.ok) { const R = P0.gem; gl.useProgram(R.p); this.put(R, all); for (const G of this.gm) { gl.bindVertexArray(G.vao); this.put(R, { uMir: 0, uEye: toL(ey), ...G.u }); gl.uniform4fv(R.u['uPl[0]'][0], G.u['uPl[0]']); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, G.n); } gl.bindVertexArray(this.vao); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.msfb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.resfb); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    let from = this.res, us = [w / W, h / H];
    if (k >= 0) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.acc, 0); gl.viewport(0, 0, W, H); if (k) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, 1 / (k + 1)); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } this.bind(0, gl.TEXTURE_2D, this.res); this.quad(P0.copy, { uT: 0, uZ: us, uOut: 0 }); gl.disable(gl.BLEND); from = this.acc; us = [1, 1]; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); this.bind(0, gl.TEXTURE_2D, from); this.quad(P0.copy, { uT: 0, uZ: us, uOut: 1 });
  }
}

let sup = null;
window.__NB_R3__ = {
  START, _look: look,
  support() { // can this device draw the ring with a real graphics chip? Asked once.
    if (sup) return sup; let gl = null; try { gl = document.createElement('canvas').getContext('webgl2', CTX); } catch (e) {}
    if (!gl) return (sup = { ok: false, why: 'no WebGL2' }); const n = gpuName(gl), x = gl.getExtension('WEBGL_lose_context'); sup = SOFT.test(n) ? { ok: false, why: 'software renderer: ' + n } : { ok: true, why: n }; if (x) x.loseContext(); return sup;
  },
  create(canvas, opts) { let gl = null; try { gl = canvas.getContext('webgl2', CTX); } catch (e) {} if (!gl) return null; return new Ring(canvas, gl, opts); }
};
})();
/* 2026-12-30 STONE BUILDER: in the Ring Builder the stones come from data/add-stones.js. window.__JBJ_STONE_MODEL__(ring) = the stones to draw in that ring, or null. */
(function(){ var R=window.__NB_R3__; if(!R||R._jbj) return; R._jbj=1; var make=R.create;
  R.create=function(c,o){ var g=make.call(R,c,o); if(!g) return g; var set=g.set;
    g.set=function(m){ var f=window.__JBJ_STONE_MODEL__, s=null; if(f&&m&&!m.stones){ try{ s=f(m); }catch(e){} } return set.call(g,s?Object.assign({},m,{ stones:s }):m); }; return g; }; })();
