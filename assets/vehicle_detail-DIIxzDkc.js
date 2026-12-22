import{Ma as e,U as t,Wi as n,io as r,no as i}from"./three.core-DN3qcTQh.js";var a=null,o=null;function s(){if(a)return;let t=new e,r=e=>{let r=t.load(e);return r.wrapS=r.wrapT=n,r.colorSpace=``,r.anisotropy=8,r};a=r(`/bendery-hour/models/vdet_n.webp`),o=r(`/bendery-hour/models/vdet_m.webp`)}var c={truck:{chips:.05,mud:1.15,rust:.55,frost:.5},tractor:{chips:.055,mud:1.1,rust:.9,frost:.5,prim:`#5b3a2c`},lada:{chips:.022,mud:.46,rust:.35,frost:.35,prim:`#7d4a38`},btr:{chips:.045,mud:1.35,rust:.35,frost:.5},t34:{chips:.05,mud:1.3,rust:.5,frost:.6},mi24:{chips:.05,mud:.7,rust:.12,frost:.4},an2:{chips:.03,mud:.6,rust:.08,frost:.45,prim:`#8b8f86`,pale:1}},l=`uniform sampler2D uVn,uVm;uniform vec4 uVk;uniform vec3 uVp;uniform vec2 uVo;varying vec3 vVp,vVn,vVx,vVy,vVz;
vec3 vdN=vec3(0.);float vdR=0.,vdMet=0.;
`,u=`#include <map_fragment>
{ float vd=length(vViewPosition),near=1.-smoothstep(9.,26.,vd),far=1.-smoothstep(30.,70.,vd);
  if(far>0.){
  vec3 gn=normalize(vVn),w=pow(abs(gn),vec3(6.));w/=w.x+w.y+w.z;vec3 q=vVp/.9;float hy=vVp.y+uVo.x;
  vec2 ux=vec2(q.z,-q.y),uy=vec2(q.x,q.z),uz=vec2(q.x,-q.y);
  vec3 nx=texture2D(uVn,ux).xyz,ny=texture2D(uVn,uy).xyz,nz=texture2D(uVn,uz).xyz;
  vec3 mx=texture2D(uVm,ux).xyz,my=texture2D(uVm,uy).xyz,mz=texture2D(uVm,uz).xyz;
  vec3 m=mx*w.x+my*w.y+mz*w.z;float g=nx.z*w.x+ny.z*w.y+nz.z*w.z;
  float big=texture2D(uVm,(ux*w.x+uy*w.y+uz*w.z)*.13+.31).x,mid=texture2D(uVm,(ux*w.x+uy*w.y+uz*w.z)*.37+.13).x;
  vec3 c=diffuseColor.rgb;float mx1=max(c.r,max(c.g,c.b)),sat=(mx1-min(c.r,min(c.g,c.b)))/max(mx1,.004);
  float paint=max(smoothstep(.10,.24,sat)*smoothstep(.006,.02,mx1),smoothstep(.10,.2,mx1)*uVo.y);
  c=max(c,vec3(.0135,.0145,.0125)); // the generated sheets have pitch black corners
  c*=1.+(g-.5)*.85*near+(mid-.5)*.16;
  float side=1.-smoothstep(.45,.75,abs(gn.y));
  // rust runs below seams, only on upright panels
  float run=smoothstep(.80,.97,m.z)*smoothstep(.45,.8,big)*side*uVk.z*paint;c=mix(c,vec3(.115,.047,.020)*(.6+g),run*.62);
  // chips: a pale lip, primer, bare metal in the middle of the large ones
  float th=1.-uVk.x*2.4*smoothstep(.38,.92,big);float lip=smoothstep(th-.030,th-.012,m.x)*paint*near,ch=smoothstep(th-.004,th+.006,m.x)*paint*far,bare=smoothstep(th+.022,th+.034,m.x)*paint*far;
  c=mix(c,c*1.55+.012,lip*(1.-ch)*.55);c=mix(c,mix(c*.55,uVp*(.7+.6*g),.7),ch);c=mix(c,vec3(.115,.105,.098)*(.6+.8*g),bare);
  float sc=m.y*near*paint*smoothstep(.25,.6,mid);c=mix(c,c*1.9+.03,sc*.55);
  // dust on everything that looks up, road mud thrown up from below
  float mudh=smoothstep(uVk.y,uVk.y*.18,hy+(big-.5)*uVk.y*.75+(m.x-.5)*.10),spl=smoothstep(.62,.80,m.x*.55+mudh*.62);
  float mud=clamp(mudh*.42+spl*mudh*.75,0.,.93)*step(.02,uVk.y);c=mix(c,vec3(.090,.070,.050)*(.55+.9*g),mud);
  float fr=smoothstep(.55,.95,gn.y)*uVk.w*smoothstep(.35,.85,big*.6+g*.7);c=mix(c,vec3(.50,.55,.62),fr*.55);
  diffuseColor.rgb=c;
  vec3 b=vec3(0.);b.zy+=(nx.xy-.5)*vec2(2.,-2.)*w.x;b.xz+=(ny.xy-.5)*2.*w.y;b.xy+=(nz.xy-.5)*vec2(2.,-2.)*w.z;
  vdN=b*near*(1.+mud*.8);vdR=(.5-g)*-.22*near+ch*.18+mud*.35+run*.2+fr*.2-sc*.12;vdMet=bare;
  }}`;function d(e,n){let d=c[e];if(!d)return;s(),n.updateMatrixWorld(!0);let f=n.matrixWorld.elements[13],p=new Map,m=new Set;n.traverse(e=>{if(!e.isMesh)return;let s=s=>{if(s.transparent||!s.map||!s.isMeshStandardMaterial||s.userData.vd&&!m.has(s))return s;m.add(s);let c=!1;for(let t=e;t&&t!==n;t=t.parent)(t.name===`cabin`||t.name===`steer`)&&(c=!0);let h=/^car_parts/.test(s.name),g=e.matrixWorld.elements[13]-f,_=c?9:g>1.1?g:0,v=s.uuid+_.toFixed(2);if(p.has(v))return p.get(v);let y=_?s.clone():s;p.set(v,y),y.userData.vd=!0;let b={uVn:{value:a},uVm:{value:o},uVk:{value:new r(h?0:d.chips,h?d.mud*.55:d.mud,h?0:d.rust,h?0:d.frost)},uVp:{value:new t(d.prim||`#4a3a2e`)},uVo:{value:new i(_,+!!d.pale)}},x=y.onBeforeCompile,S=Object.hasOwn(y,`onBeforeCompile`);return y.onBeforeCompile=function(e,t){S&&x.call(this,e,t),Object.assign(e.uniforms,b),e.vertexShader=`varying vec3 vVp,vVn;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vVp=position;vVn=normal;`),e.fragmentShader=l+e.fragmentShader.replace(`#include <map_fragment>`,u).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+vdR,.06,1.);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor=clamp(mix(metalnessFactor,.75,vdMet),0.,1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+mat3(vVx,vVy,vVz)*vdN*.85);`),e.vertexShader=`varying vec3 vVx,vVy,vVz;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
mat3 vdM=mat3(modelViewMatrix);vVx=vdM[0];vVy=vdM[1];vVz=vdM[2];`)},y.customProgramCacheKey=()=>`vdet1`,y.needsUpdate=!0,y};e.material=Array.isArray(e.material)?e.material.map(s):s(e.material)})}export{d as t};