import{Hn as e,Ma as t,Qi as n,Rn as r,U as i,V as a,Wi as o,ft as s,io as c,mr as l,pr as u}from"./three.core-DN3qcTQh.js";var d={stucco_yellow:[`stucco_yellow`,`#ffffff`,.93,0,1.4,1,1,{wall:1}],stucco_cream:[`stucco_cream`,`#ffffff`,.93,0,1.4,1,1,{wall:1}],stucco_blue:[`stucco_blue`,`#ffffff`,.93,0,1.4,1,1,{wall:1}],stucco_grey:[`stucco_grey`,`#ffffff`,.94,0,1.4,1,1,{wall:1}],brick_red:[`brick_red`,`#ffffff`,.92,0,1.7,1,.8,{wall:1}],plaster_damaged:[`plaster_damaged`,`#ffffff`,.94,0,1.7,1,.8,{wall:1}],concrete:[`concrete`,`#ffffff`,.9,0,1.4,1,.9,{wall:1}],granite_red:[`granite_red`,`#ffffff`,.42,0,.4,1,.4],snow:[`snow`,`#ffffff`,.86,0,.8,0,0,{snow:1}],snow_edge:[`snow`,`#f4f8ff`,.8,0,.7,0,0,{snow:1}],icicle:[null,`#d6ebff`,.06,0,1,0,0,{ice:1}],roof_slate:[`roof_slate`,`#ffffff`,.82,.03,1.7,1,0],corrugated_rust:[`corrugated_rust`,`#ffffff`,.7,.3,1.9,1,.4],wood_planks:[`wood_planks`,`#ffffff`,.88,0,1.5,1,.5,{wood:1}],wood_dark:[`wood_dark`,`#ffffff`,.8,0,1.5,1,.3,{wood:1}],wood_paint_blue:[`wood_paint_blue`,`#ffffff`,.78,0,1.5,1,.5,{wood:1}],wood_paint_green:[`wood_paint_green`,`#ffffff`,.78,0,1.5,1,.5,{wood:1}],wood_paint_white:[`wood_paint_blue`,`#cfcabd`,.78,0,1.5,1,.5,{grey:1}],metal_green:[`metal_green`,`#ffffff`,.6,.25,.6,1,.4],metal_rust:[`metal_rust`,`#ffffff`,.85,.35,1,1,.3],metal_dark:[`metal_rust`,`#4c4a4c`,.55,.7,.5,1,.2,{grey:1}],metal_grey:[`metal_green`,`#6f757c`,.5,.6,.4,1,.3,{grey:1}],glass_dark:[null,`#0c131c`,.07,0,1,0,0,{glassDark:1}],glass_lit:[null,`#2a1a0c`,.15,0,1,0,0,{glassLit:1}],door_red:[`wood_paint_green`,`#7a2c25`,.75,0,1,1,.5,{grey:1}],stone_steps:[`stone_steps`,`#ffffff`,.88,0,1.4,1,.4],asphalt:[`asphalt`,`#ffffff`,.7,0,1,.5,0,{ground:1}],mud:[`mud`,`#ffffff`,.75,0,1.3,.4,0,{ground:1}],ice:[`ice`,`#ffffff`,.14,.02,.4,0,0,{ground:1}],bark:[`bark`,`#ffffff`,.95,0,1.4,1,0],birch:[`birch`,`#ffffff`,.85,0,.8,1,0],fabric_plaid:[`fabric_plaid`,`#ffffff`,.97,0,.8,0,0],fabric_stripe:[`fabric_stripe`,`#ffffff`,.96,0,.7,0,0],lace:[null,`#fffaf0`,.95,0,1,0,0,{lace:1}],glass_jar_green:[null,`#4d6b2e`,.08,0,1,0,0,{jar:.62}],glass_jar_red:[null,`#8c2413`,.08,0,1,0,0,{jar:.7}],wine_glass:[null,`#0f2214`,.06,0,1,0,0,{jar:.86}],brass:[null,`#b08a45`,.32,.95,1,0,0],lamp_emissive:[null,`#ffd9a0`,.4,0,1,0,0,{lamp:1}],sign_produkty:[null,`#ffffff`,.6,.1,1,0,0,{img:`sign_produkty`,color:`#e8dcc0`}],rail:[`metal_rust`,`#8d8580`,.45,.75,.5,.5,0,{grey:1}],gravel:[`gravel`,`#ffffff`,.93,0,1.4,.6,0,{ground:1}],cockpit_blue:[`cockpit_blue`,`#ffffff`,.6,.15,.6,0,0],dial_atlas:[null,`#ffffff`,.35,0,1,0,0,{img:`dial_atlas`,color:`#101010`,dial:1}],black_rubber:[null,`#141416`,.85,0,1,.6,0],leather:[null,`#3a2417`,.62,0,1,0,0],paper:[null,`#ffffff`,.95,0,1,0,0,{img:`paper`,color:`#d8c9a0`}]};for(let e of Object.keys(d))if(d[e][5]){let t=[...d[e]];t[5]=0,d[`dry_`+e]??=t}var f={birch_bark:`birch`,glass:`glass_dark`,window_lit:`glass_lit`,window_dark:`glass_dark`,wood:`wood_planks`,metal:`metal_grey`,brick:`brick_red`,rust:`metal_rust`,stone:`stone_steps`,rubber:`black_rubber`},p={stucco_yellow:`#c2a868`,stucco_cream:`#c9c0a8`,stucco_blue:`#9db4c0`,stucco_grey:`#8d8b87`,brick_red:`#7c4234`,plaster_damaged:`#a08a78`,concrete:`#8b8a86`,granite_red:`#6b2f2a`,snow:`#eaf0f7`,roof_slate:`#43474d`,corrugated_rust:`#7d5138`,wood_planks:`#6f6052`,wood_dark:`#3a2a1f`,wood_paint_green:`#4c6b57`,wood_paint_blue:`#6d92a8`,metal_green:`#4c5438`,metal_rust:`#6f4327`,stone_steps:`#8c8a84`,asphalt:`#3a3b3d`,mud:`#4a3d32`,ice:`#2f5068`,bark:`#4a4038`,birch:`#cfccc4`,fabric_plaid:`#6e3a2c`,fabric_stripe:`#b9a98a`,gravel:`#77767a`,cockpit_blue:`#3f5a66`},m=null;function h(){if(m)return m;let t=new Uint8Array(1048576),n=90210,i=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,a=e=>{let t=new Float32Array(e*e).map(i),n=e/512;return(r,i)=>{let a=r*n,o=i*n,s=a|0,c=o|0,l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=(s+1)%e,f=(c+1)%e,p=t[c*e+s],m=t[c*e+d],h=t[f*e+s],g=t[f*e+d];return p+(m-p)*l+(h-p)*u+(p-m-h+g)*l*u}},c=a(32),l=a(64),u=a(128),d=a(64),f=a(256),p=a(128),h=new Float32Array(2304).map(i),g=new Float32Array(2304).map(i),_=new Float32Array(2304).map(()=>.45+.55*i());for(let e=0;e<512;e++)for(let n=0;n<512;n++){let r=(e*512+n)*4,i=n*48/512,a=e*48/512,o=i|0,s=a|0,m=0;for(let e=-1;e<2;e++)for(let t=-1;t<2;t++){let n=(s+e+48)%48*48+(o+t+48)%48,r=o+t+h[n]-i,c=s+e+g[n]-a,l=1-(r*r+c*c)/(_[n]*_[n]);l>0&&(m=Math.max(m,Math.sqrt(l)*_[n]))}t[r]=255*(c(n,e)*.5+l(n,e)*.3+u(n,e)*.2),t[r+1]=255*d(n,e),t[r+2]=255*(f(n,e)*.6+p(n,e)*.4),t[r+3]=255*m}let v=m=new s(t,512,512);return v.wrapS=v.wrapT=o,v.generateMipmaps=!0,v.minFilter=e,v.magFilter=r,v.anisotropy=8,v.needsUpdate=!0,v}var g=`uniform sampler2D uNz;
float bnH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float bnN(vec2 p){return texture2D(uNz,p*.015625).g;}
float bnF(vec2 p){return texture2D(uNz,p*.03125).r;}
// Kaplanyan style: what the normal does inside one pixel becomes roughness instead of sparkle
float bnAA(float r,vec3 n){vec3 a=dFdx(n),b=dFdy(n);float a2=r*r;return sqrt(sqrt(min(1.,a2*a2+min(.5*(dot(a,a)+dot(b,b)),.3))));}
float bnSparkle(vec3 wp,vec3 vd,vec3 n){ // glints that turn on and off with the view angle
  vec2 q=wp.xz*95.+wp.y*41.; vec2 id=floor(q); float h=bnH(id*.137+.31);
  vec3 r=normalize(vec3(bnH(id+1.7)-.5,.9,bnH(id+9.2)-.5));
  float a=pow(max(0.,sin(dot(vd,r)*70.+h*6.283)),24.);
  vec2 c=fract(q)-.5; float d=smoothstep(.42,.05,length(c));
  float dist=length(cameraPosition-wp);
  return a*d*step(.86,h)*smoothstep(26.,3.,dist);
}`,_=`varying vec3 vBWp; varying vec3 vBWn;
`,v=`
{ vec4 bw=vec4(transformed,1.);
#ifdef USE_INSTANCING
 bw=instanceMatrix*bw;
#endif
 vBWp=(modelMatrix*bw).xyz;
 vec3 bn=objectNormal;
#ifdef USE_INSTANCING
 bn=mat3(instanceMatrix)*bn;
#endif
 vBWn=normalize(mat3(modelMatrix)*bn); }
#include <fog_vertex>`;async function y(e){let r=e?.renderer?.capabilities?.getMaxAnisotropy?.()??8,c=Math.min(16,r),m=new t,y={};try{let e=await fetch(`/bendery-hour/tex/tex.json`);e.ok&&(y=await e.json())}catch{}let b={uSnow:{value:1},uPower:{value:1},uNz:{value:h()}},x=new Set,S=new Map,C=new Map,w=!0;function T(e,{srgb:t=!1,repeat:r=null,clamp:i=!1}={}){let s=e+t+r;if(C.has(s))return C.get(s);let l=m.load(e);return l.anisotropy=c,t&&(l.colorSpace=n),l.wrapS=l.wrapT=i?a:o,r&&l.repeat.set(r,r),C.set(s,l),l}let E=e=>e&&y[e],D=e=>1/(y[e]?.size||3);function O(e,t){let{wall:n=0,snowTop:r=0,grime:i=0,snow:a=0,ground:o=0,grey:s=0,wood:c=0}=t;e.onBeforeCompile=e=>{e.uniforms.uSnow=b.uSnow,e.uniforms.uNz=b.uNz,e.vertexShader=_+e.vertexShader.replace(`#include <fog_vertex>`,v);let t=`uniform float uSnow;
`+_+g+`
float bSnowK=0.,bWet=0.;
`+e.fragmentShader;t=t.replace(`#include <map_fragment>`,`
#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  ${n||a||o?`{ // second, larger and rotated sample breaks the repeat
    vec2 u2 = mat2(.8,.6,-.6,.8)*vMapUv*.37+.31;
    vec3 s2 = texture2D( map, ${n?`vMapUv*.413+.37`:`u2`} ).rgb;
    float k = smoothstep(.35,.7,bnN(vBWp.xz*.31+vBWp.y*.27+4.));
    sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, s2, k*${n?`.5`:`.6`}); }`:``}
  ${s?`sampledDiffuseColor.rgb = vec3(clamp(dot(sampledDiffuseColor.rgb,vec3(.333))*3.2+.3,0.,1.25));`:``}
  diffuseColor *= sampledDiffuseColor;
#endif
  { vec2 wq = abs(vBWn.y)>.6 ? vBWp.xz : vec2(vBWp.x+vBWp.z, vBWp.y);
    float mac = bnF(wq*.22+11.);
    diffuseColor.rgb *= mix(1., .74+mac*.52, ${a?`.25`:`.8`});
    ${n?`// rain streaks, rusty and sooty stains, a salt tide line above the damp foot of the wall
    float strk = bnF(vec2(wq.x*4.6, wq.y*.22)), big = bnF(wq*.55+vec2(0.,40.)), fine = bnF(wq*6.);
    diffuseColor.rgb *= mix(vec3(1.), vec3(.66,.62,.57), smoothstep(.52,.74,strk)*smoothstep(.36,.6,big)*.75);
    diffuseColor.rgb *= mix(vec3(1.), vec3(.80,.74,.64), smoothstep(.5,.66,big+(fine-.5)*.25)*.6);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb,vec3(.333)))*1.12, smoothstep(.55,.7,bnF(wq*.9+77.)+(fine-.5)*.2)*.35);
    float tide = vBWp.y-.35-.95*bnF(vec2(wq.x*.7,3.))-.18*(fine-.5); float dk = smoothstep(.05,-.10,tide)*step(-1.,vBWp.y);
    diffuseColor.rgb *= 1.-dk*vec3(.36,.38,.42); diffuseColor.rgb += .05*smoothstep(.09,.0,abs(tide-.04))*step(-1.,vBWp.y); bWet = dk*.7;`:``}
    ${c?`// hoar frost in the raised grain, silvered weathering
    float fr = smoothstep(.5,.72,bnF(wq*.8+9.)*.6+texture2D(uNz,wq*vec2(1.7,.35)).b*.5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.58,.64,.72), fr*.2*uSnow);
    diffuseColor.rgb *= .82+.36*bnN(vec2(floor(wq.x*7.),3.)*7.3);`:``}
    ${i>0?`float gr = smoothstep(.75,.0,vBWp.y - .7*bnF(wq*2.7)) * step(-1.,vBWp.y);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(.46,.42,.39), gr*${i.toFixed(2)}); bWet=max(bWet,gr*.3);`:``}
    ${r>0?`float up = normalize(vBWn).y; vec4 cl = texture2D(uNz,vBWp.xz*.6+vBWp.y*.17); float sn = bnF(vBWp.xz*2.3)*.55+cl.a*.2+.1;
    float sw = .05+.0016*length(cameraPosition-vBWp);
    bSnowK = smoothstep(.68-sw,.68+sw, up + (sn-.42)*.62) * clamp(uSnow*1.25-sn*.35,0.,1.) * ${r.toFixed(2)};
    float rim = grimeRim(); bSnowK = max(bSnowK, rim*uSnow);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.83,.88,.95)*(.9+.12*bnN(vBWp.xz*5.)), bSnowK);`:``}
  }`),t=t.replace(`float bSnowK=0.,bWet=0.;`,`float bSnowK=0.,bWet=0.;
float grimeRim(){ ${n?`float n=bnF(vec2(vBWp.x+vBWp.z,0.)*1.3); n+=.35*texture2D(uNz,vec2(vBWp.x+vBWp.z,vBWp.y)*.5).a; return smoothstep(.0,-.02,vBWp.y-.04-.2*n)*step(-.6,vBWp.y)*.95;`:`return 0.;`} }`),t=t.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor*(1.-.5*bWet)*(.88+.24*bnF(vec2(vBWp.x+vBWp.z,vBWp.y)*1.3)), .85, bSnowK);`),t=t.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
  metalnessFactor *= 1.-bSnowK;`),t=t.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
  normal = normalize(mix(normal, nonPerturbedNormal, bSnowK*.75)); roughnessFactor = bnAA(roughnessFactor, normal);
  roughnessFactor = mix(roughnessFactor, max(roughnessFactor,.6), smoothstep(30.,140.,length(cameraPosition-vBWp)));`);let l=a?`1.`:`bSnowK`;(a||r>0)&&(t=t.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
  { float sk=${l}; vec3 vd=normalize(cameraPosition-vBWp);
    float lum=dot(reflectedLight.directDiffuse,vec3(.333));
    // shaded snow glows blue from light scattered inside it; lit snow sparkles
    reflectedLight.indirectDiffuse *= mix(vec3(1.), vec3(.86,.98,1.2), sk);
    float sp=bnSparkle(vBWp,vd,vBWn);
    reflectedLight.directSpecular += sk*sp*reflectedLight.directDiffuse*7.;
    reflectedLight.indirectSpecular += sk*sp*reflectedLight.indirectDiffuse*1.2; }`)),e.fragmentShader=t},e.customProgramCacheKey=()=>`bn`+[2,n,r,i,a,o,s,c].join(`_`)}function k(e,t){e.onBeforeCompile=e=>{e.uniforms.uNz=b.uNz,e.vertexShader=_+e.vertexShader.replace(`#include <fog_vertex>`,v);let n=_+g+`
float gFr=0.;
`+e.fragmentShader;n=n.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  vec2 gq=vec2(vBWp.x+vBWp.z,vBWp.y);
  gFr=smoothstep(.56,.74,bnF(gq*1.6+5.)*.75+texture2D(uNz,gq*1.1).b*.3)*smoothstep(45.,8.,length(cameraPosition-vBWp));
  roughnessFactor=mix(roughnessFactor,.55,gFr); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.5,.58),gFr*.45);`),n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
  { vec3 wv=vec3(bnF(gq*.9),bnF(gq*.9+21.),bnF(gq*.9+43.))-.5; normal=normalize(normal+(viewMatrix*vec4(wv,0.)).xyz*.05); }`),n=n.replace(`#include <emissivemap_fragment>`,`
#ifdef USE_EMISSIVEMAP
  { vec2 q=vEmissiveMapUv; vec3 V=normalize(vBWp-cameraPosition), N=normalize(vBWn);
    vec3 p1=dFdx(vBWp),p2=dFdy(vBWp); vec2 d1=dFdx(q),d2=dFdy(q); float det=d1.x*d2.y-d2.x*d1.y;
    vec2 sh1=vec2(0.);
    if(abs(det)>1e-12){ vec3 T=(p1*d2.y-p2*d1.y)/det, B=(p2*d1.x-p1*d2.x)/det; vec3 L=(V-N*dot(V,N))/max(.25,abs(dot(V,N)));
      sh1=clamp(vec2(dot(L,T)/max(dot(T,T),1e-4),dot(L,B)/max(dot(B,B),1e-4)),-1.5,1.5); }
    vec2 c=q+sh1*.10, r=q+sh1*1.1;
    vec3 lace=texture2D(emissiveMap,c,-.5).rgb, room=texture2D(emissiveMap,r,5.).rgb;
    vec2 lp=fract(r)-vec2(.5,.62); float glow=exp(-dot(lp,lp)*7.);
    float ins=smoothstep(0.,.07,fract(q.x))*smoothstep(0.,.07,1.-fract(q.x))*.4+.6;
    float vary=.12+1.15*bnF(vBWp.xz*.23+vBWp.y*.31);
    vec3 e=lace*(.24+1.05*glow)+room*vec3(1.,.72,.42)*glow*.55+lace*lace*.35;
    totalEmissiveRadiance*=e*ins*${t?`vary`:`1.`}*(1.-.45*gFr); }
#endif`),e.fragmentShader=n},e.customProgramCacheKey=()=>`bnGlass`+t}function A(e){let[t,n,r,a,o,s,c,f={}]=d[e]||[null,`#77736c`,.85,0,1,.8,.4,{}],m={color:n,roughness:r,metalness:a},h;if(f.ice)h=new u({...m,transparent:!0,opacity:.62,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2.2,emissive:`#20405c`,emissiveIntensity:.12,side:2,depthWrite:!1});else if(f.jar)h=new u({...m,transparent:!0,opacity:f.jar,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.8});else if(f.glassDark)h=new u({...m,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6}),E(`window_lit`)&&(h.emissiveMap=T(`/bendery-hour/img/window_lit.webp`,{srgb:!0}),h.emissive.set(`#5a7090`),h.emissiveIntensity=.05),k(h,0);else if(f.glassLit)h=new u({...m,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.5,emissive:`#ffb060`,emissiveIntensity:1.5}),E(`window_lit`)&&(h.emissiveMap=T(`/bendery-hour/img/window_lit.webp`,{srgb:!0}),h.emissive.set(`#ffffff`),h.emissiveIntensity=2.6),k(h,1),h.userData.on=h.emissiveIntensity,x.add(h);else if(f.lamp)h=new l({...m,emissive:`#ffb45e`,emissiveIntensity:6}),h.userData.on=6,x.add(h);else if(f.lace)h=new l({...m,side:2,transparent:!0,alphaTest:.25}),E(`lace`)?h.map=T(`/bendery-hour/img/lace.webp`,{srgb:!0}):h.opacity=.75;else if(f.img)h=new l(m),E(f.img)?(h.map=T(`/bendery-hour/img/${f.img}.webp`,{srgb:!0,clamp:!0}),f.dial&&(h.emissiveMap=h.map,h.emissive.set(`#9fd8b0`),h.emissiveIntensity=.22)):h.color.set(f.color);else{if(h=new l(m),E(t)){let e=D(t);h.map=T(`/bendery-hour/tex/${t}_c.webp`,{srgb:!0,repeat:e}),h.normalMap=T(`/bendery-hour/tex/${t}_n.webp`,{repeat:e}),h.normalScale.set(o,o),h.roughnessMap=T(`/bendery-hour/tex/${t}_r.webp`,{repeat:e}),h.roughness=Math.min(1,r*1.12)}else t&&h.color.set(p[t]||n).multiply(new i(n));O(h,{wall:f.wall,snowTop:s,grime:c,snow:f.snow,ground:f.ground,grey:f.grey,wood:f.wood})}return(e===`black_rubber`||e===`leather`)&&O(h,{snowTop:s}),h.name=e,h}let j=e=>{let t=String(e||``).replace(/\.\d+$/,``).trim();return d[t]?t:f[t]?f[t]:t};function M(e){let t=j(e);if(!S.has(t)){let e=A(t);S.set(t,e),x.has(e)&&!w&&(e.emissiveIntensity=e.userData.on*.004)}return S.get(t)}return{get:M,names:Object.keys(d),has:e=>!!d[j(e)],applyTo(e){return e?.traverse?.(e=>{if(!e.isMesh)return;let t=e=>e&&d[j(e.name)]?M(e.name):(e&&/^glass_lit_/.test(e.name)&&!x.has(e)&&(e.userData.on=e.emissiveIntensity,x.add(e),w||(e.emissiveIntensity*=.004)),e);e.material=Array.isArray(e.material)?e.material.map(t):t(e.material);let n=Array.isArray(e.material)?``:e.material?.name;(n===`icicle`||n===`lace`||n===`glass_lit`)&&(e.castShadow=!1)}),e},setPower(e){w=!!e,b.uPower.value=+!!e;for(let t of x)t.emissiveIntensity=e?t.userData.on:t.userData.on*.004},setSnowAmount(e){b.uSnow.value=e},uniforms:b,tex:(e,t=`c`)=>E(e)?T(`/bendery-hour/tex/${e}_${t}.webp`,{srgb:t===`c`,repeat:D(e)}):null,_solid:function(e){let t=new i(e).getRGB({},n),r=new s(new Uint8Array([t.r*255,t.g*255,t.b*255,255]),1,1);return r.needsUpdate=!0,r},_fall:p,_rep:D,_has:E,_tex:T,_U:b}}function b(e,t,r,i=null,s=null){let u=e.materials||e.mats,d=u._fall,f=(e,t)=>{if(!u._has(e)){let r=t===`c`?u._solid(d[e]):t===`n`?u._solid(`#8080ff`):u._solid(`#cccccc`);return t===`c`&&(r.colorSpace=n),r.wrapS=r.wrapT=o,r}return u._tex(`/bendery-hour/tex/${e}_${t}.webp`,{srgb:t===`c`})};t&&(t.colorSpace=``,t.flipY=!1,t.wrapS=t.wrapT=a,t.anisotropy=4,t.needsUpdate=!0);let p=u._solid(`#000000`),m={uSplat:{value:t||p},uB:{value:(e=>new c(e.x0,e.z0,1/(e.x1-e.x0),1/(e.z1-e.z0)))(r)},uTrack:{value:i||p},uTW:{value:new c(0,0,0,1/36)},uSc:{value:f(`snow`,`c`)},uSn:{value:f(`snow`,`n`)},uAc:{value:f(`asphalt`,`c`)},uMc:{value:f(`mud`,`c`)},uMn:{value:f(`mud`,`n`)},uIc:{value:f(`ice`,`c`)},uPc:{value:f(`stone_steps`,`c`)},uNz:u._U.uNz,uRep:{value:new c(u._rep(`snow`),u._rep(`asphalt`),u._rep(`mud`),u._rep(`stone_steps`)*.8)},uFresh:{value:.35},uSnow:u._U.uSnow,uThin:{value:p},uThinB:{value:new c(0,0,1,1)}},h=new l({color:`#ffffff`,roughness:.9,metalness:0});return h.name=`ground`,r.x1===512&&(h.defines={...h.defines,BN_RIVER:``}),h.userData={uniforms:m,setFresh:e=>{m.uFresh.value=e}},h.onBeforeCompile=e=>{Object.assign(e.uniforms,m),e.vertexShader=_+e.vertexShader.replace(`#include <fog_vertex>`,v);let t=`// 16 texture units are the limit and the lights need up to 6: relief of stone comes from its colour, asphalt shares the grain of mud
uniform sampler2D uSplat,uSc,uSn,uAc,uMc,uMn,uIc,uPc,uTrack;
#ifdef BN_RIVER
uniform sampler2D uThin;
#endif
uniform vec4 uB,uRep,uTW,uThinB; uniform float uFresh,uSnow;
${_}${g}
vec3 gN=vec3(0.,0.,1.); float gRough=.9, gSnow=0., gTr=0., gAO=1.;
float bnDepth(vec2 w,float river){ vec4 s=texture2D(uSplat,(w-uB.xy)*uB.zw); float bare=mix(max(s.r,s.g),s.b,river);
  vec4 b=texture2D(uNz,w*.071+.13), c=texture2D(uNz,w*.27); vec2 a=texture2D(uNz,mat2(.8,.6,-.6,.8)*w*.021).rg;
  return 1.06-bare-.07*s.a*(1.-river)+(a.r-.5)*.5*(1.-.5*river)+(b.r-.5)*mix(.95,.5,river)+(c.r-.5)*.42+(c.a-.35)*.16*(1.-river)+(uFresh-.35)*.4; }
// tracks: height of the pressed snow, 0 = untouched surface. s scales it by how much snow there is
vec2 gTw=vec2(0.),gTx=vec2(0.),gTy=vec2(0.); float gTs=0.,gTh=0.;
float trH(vec2 p){ vec2 t=textureGrad(uTrack,p*uTW.w,gTx,gTy).rg; return (t.g*(1.-smoothstep(0.,.008,t.r))-t.r)*gTs; }
vec3 two(sampler2D t,vec2 p,float k){ return mix(texture2D(t,p).rgb, texture2D(t,mat2(.8,.6,-.6,.8)*p*.41+.37).rgb, k); }
`+e.fragmentShader;t=t.replace(`#include <map_fragment>`,`
  {
    vec2 w=vBWp.xz; float dist=length(cameraPosition-vBWp), nearK=smoothstep(16.,3.,dist);
    float river=smoothstep(-2.05,-2.35,vBWp.y);
    float tD=0.,tP=0.; vec2 tG=vec2(0.);
    { vec2 dc=abs(w-uTW.xy); float tm=1.-smoothstep(uTW.z-2.5,uTW.z-.8,max(dc.x,dc.y)); gTx=dFdx(w)*uTW.w; gTy=dFdy(w)*uTW.w; float px=max(length(dFdx(w)),length(dFdy(w)));
      if(tm>0.){ vec2 pr=textureLod(uTrack,w*uTW.w,5.5).rg; if(pr.r+pr.g>1e-5){
        gTs=tm*mix(.14,1.,smoothstep(.44,.62,bnDepth(w,river)));
        vec3 V=normalize(cameraPosition-vBWp); vec2 sl=V.xz/max(V.y,.24); float pk=smoothstep(11.,7.,dist);
        if(pk>0.){ sl*=pk; float y=.026,st=.0125,h0=trH(w+sl*y),d0=y-h0; // walk down the view ray until it meets the pressed surface
          for(int i=0;i<12;i++){ float y1=y-st,d1=y1-trH(w+sl*y1); if(d1<=0.){ y-=st*d0/max(d0-d1,1e-5); break; } y=y1; d0=d1; }
          w+=sl*y*step(.0004,abs(trH(w+sl*y))+abs(trH(w))); }
        float te=max(.0088,px*.6); gTh=trH(w); tD=max(-gTh,0.);
        tG=vec2(trH(w+vec2(te,0.))-trH(w-vec2(te,0.)),trH(w+vec2(0.,te))-trH(w-vec2(0.,te)))/(2.*te); tG*=min(1.,2.2/max(length(tG),.001));
        tP=smoothstep(.10,.62,tD/max(gTs*.03,.001)); gTw=w; } } }
    float k=smoothstep(.38,.62,bnF(w*.21+3.)), mac=bnF(w*.06+20.), n1=bnF(w*.5+13.);
    vec4 sp=texture2D(uSplat,(w-uB.xy)*uB.zw);
    // base layers
    vec3 cP=texture2D(uPc,w*uRep.w).rgb, cA=two(uAc,w*uRep.y,k), cM=two(uMc,w*uRep.z,k*.7), cS=two(uSc,w*uRep.x,k);
    vec2 slab=floor(w*uRep.w*2.)+floor(n1*3.);
    cP*=(.62+.5*mac+.22*bnH(slab+.5))*vec3(1.02,.98,.93);
    float pv=smoothstep(.4,.6,sp.a);
    vec3 cH=mix(cA*1.15,cP*.8,pv);
    float hH=mix(dot(cA,vec3(.45)),smoothstep(.12,.42,dot(cP,vec3(.333))),pv), hM=clamp(dot(cM,vec3(.6)),0.,1.);
    float wM=smoothstep(-.09,.09,sp.g-sp.r*.75+(hM-hH)*.35+(n1-.5)*.5)*(1.-river);
    vec3 base=mix(cH,cM*vec3(1.45,1.36,1.27),wM); float hB=mix(hH,hM,wM);
    vec3 cI=vec3(0.); float crack=0.,ice3=0.,thin=0.;
    if(river>.001){ vec3 i1=texture2D(uIc,w*.21).rgb, i2=texture2D(uIc,mat2(.8,.6,-.6,.8)*w*.043+.3).rgb;
      crack=smoothstep(.10,.42,max(i1.g*.9,i2.g*1.1)); cI=mix(vec3(.05,.085,.11),vec3(.13,.19,.235),mac)+i1*.35; cI=mix(cI,vec3(.62,.72,.79),crack*.75);
      // looking into the ice: cracks and strings of gas bubbles lie at several depths and slide against each other
      vec3 iv=normalize(cameraPosition-vBWp); vec2 id=-iv.xz/max(iv.y,.35)*nearK; float clear=(1.-crack)*smoothstep(.62,.40,bnF(w*.13+40.));
      vec3 dk=mix(vec3(.040,.078,.095),vec3(.075,.13,.155),mac); cI=mix(cI,dk+i1*.22,clear*.6); crack*=1.-.35*clear;
      float f1=smoothstep(.12,.5,texture2D(uIc,(w+id*.09)*.37+.61).g), f2=smoothstep(.14,.5,texture2D(uIc,mat2(.6,.8,-.8,.6)*(w+id*.24)*.16+.17).g);
      cI+=(vec3(.20,.29,.33)*f1*.55+vec3(.09,.15,.18)*f2*.6)*(.4+.6*clear);
      if(nearK>0.){ float gas=smoothstep(.52,.68,bnF(w*.37+61.)); if(gas>0.)for(int i=0;i<4;i++){ float fi=float(i); vec2 q=(w+id*(.03+.055*fi))*5.2, c0=floor(q), o=vec2(bnH(c0),bnH(c0+17.3)); float r=(.10+.22*bnH(c0+5.1))*(1.-.16*fi), dd=length(q-c0-.5-(o-.5)*.62);
          float disc=smoothstep(r,r-.07,dd)*step(.58,bnH(c0+9.7)); cI=mix(cI,mix(vec3(.46,.58,.63),vec3(.74,.83,.87),smoothstep(r-.16,r,dd)),disc*gas*smoothstep(8.,3.5,dist)*(.62-.13*fi)); } }
      // pressure ridges: long seams where two sheets were pushed over each other
      vec2 rw=w+(vec2(bnF(w*.6),bnF(w*.6+31.))-.5)*1.1; float r0=bnF(rw*.045+7.)-.5, rm=abs(r0)/max(length(vec2(bnF((rw+vec2(1.5,0.))*.045+7.),bnF((rw+vec2(0.,1.5))*.045+7.))-.5-r0)/1.5,.012); // metres from the seam
      float sl=bnF(w*2.6+3.)*.6+bnF(w*8.+3.)*.4; ice3=smoothstep(.07,-.05,rm-.05-.34*sl*smoothstep(.40,.62,bnF(w*.33+50.)))*smoothstep(.38,.5,bnF(w*.12+50.)); sl=smoothstep(.38,.62,sl); cI=mix(cI,mix(vec3(.34,.50,.57),vec3(.72,.81,.86),sl),ice3*.85); crack=max(crack,ice3*.8);
#ifdef BN_RIVER
      // weak places: black water right under a thin clear skin, no snow holds on it, fine stress cracks and a torn ring at the rim
      vec2 tq=(w+(vec2(bnF(w*.9),bnF(w*.9+21.))-.5)*1.5-uThinB.xy)*uThinB.zw; float tf=texture2D(uThin,tq).r+(bnF(w*2.4+5.)-.5)*.10; thin=smoothstep(.10,.34,tf);
      if(thin>0.){ float c1=texture2D(uIc,w*.47+.23).g, c2=texture2D(uIc,mat2(.6,-.8,.8,.6)*w*.95+.4).g, web=max(smoothstep(.20,.46,c1),smoothstep(.26,.5,c2)*.55)*(.35+.65*smoothstep(.75,.3,tf));
        float rg2=smoothstep(.030,.006,abs(tf-.30+(bnF(w*1.3+70.)-.5)*.10))*.7+smoothstep(.022,.004,abs(tf-.56+(bnF(w*1.7+33.)-.5)*.13))*.45;
        vec3 wt=mix(vec3(.010,.020,.026),vec3(.022,.040,.046),bnF(w*.8+12.)); float cr=clamp(max(web*.62,rg2*smoothstep(.35,.6,bnF(w*1.1+90.))),0.,1.);
        cI=mix(cI,mix(wt,vec3(.50,.62,.68),cr*.8),thin); crack=mix(crack,cr*.35,thin); ice3*=1.-thin; }
#endif
      base=mix(base,cI,river); hB=mix(hB,crack*.5,river); }
    // snow depth over the base: broad drifts, hand sized patches, clods. It fills joints first and breaks up on high spots
    float e=.055; float D=bnDepth(w,river), Dx=bnDepth(w+vec2(e,0.),river), Dz=bnDepth(w+vec2(0.,e),river);
    float edge=D-.5-(hB-.42)*.42-tD*1.6-thin*1.4, wd=.028+dist*.0022;
    float cov=smoothstep(-wd,wd,edge), lip=cov*smoothstep(.26,.0,edge);
    gTr=tP; gSnow=cov;
    // slush: thin snow is wet and grey, thickest next to mud
    float soil=wM*.85+.15; vec3 snowC=cS*vec3(.95,.975,1.02)*(.93+.12*mac);
    snowC=mix(snowC,mix(vec3(.44,.45,.47),cM*1.6,.35),lip*(.25+.6*soil)*(1.-river));
    // grit thrown on the snow beside the wheels, pressed tread bars
    float grit=smoothstep(.60,.80,texture2D(uNz,w*.83).b+.22*(bnF(w*.8+3.)-.5)+.16*smoothstep(1.,.35,D)); float roady=smoothstep(.02,.22,max(sp.r,sp.g));
    snowC*=mix(vec3(1.),vec3(.40,.36,.33),grit*(.12+.6*roady)*(1.-river)); snowC*=mix(vec3(1.),vec3(.86,.85,.84),roady*(1.-river)*smoothstep(.4,.65,n1));
    // a print: squeezed snow is smoother, denser and bluer the deeper it goes
    snowC*=mix(vec3(1.),vec3(.80,.86,.95),tP*.8)*mix(vec3(1.),vec3(.74,.82,.94),smoothstep(.03,.10,tD));
    base*=1.-.34*tP;
    // ground next to melting snow is soaked, lowest parts hold frozen puddles
    float damp=smoothstep(-.30,-.02,edge)*(1.-river);
    float pool=sp.b*1.7*(1.-river)+(n1-.5)*.9-(hB-.4)*.55-.62; pool*=1.-cov;
    float pud=smoothstep(-.02,.05,pool)*step(.02,sp.b), shore=smoothstep(-.16,-.01,pool)*(1.-pud)*step(.02,sp.b);
    base*=1.-.38*damp-.4*shore*(1.-damp); base=mix(base,base*.32+vec3(.008,.011,.014),pud);
    vec3 col=mix(base,snowC,cov);
    col*=mix(1.,.72+.56*mac,1.-.6*cov);
    diffuseColor.rgb*=col;
    float rB=mix(mix(.86,.8,pv)-.12*(1.-hB),.72,wM); rB=mix(rB,.46,max(damp*.8,shore)); rB=mix(rB,.13+.5*crack,river);
    // skin of ice with trapped frost on the puddles
    float frost=smoothstep(.5,.72,bnF(w*1.9+31.)); rB=mix(rB,.055+.2*frost,pud); diffuseColor.rgb+=vec3(.10,.12,.14)*frost*pud*(1.-cov)*.5;
    gRough=mix(rB,mix(.84,.5,lip*soil*(1.-river)),cov);
    vec3 nS=two(uSn,w*uRep.x,k)*2.-1., nM=two(uMn,w*uRep.z,k*.7)*2.-1.;
    vec3 nP; if(pv>.5){ vec2 pq=w*uRep.w; float pe=max(.0022,length(fwidth(pq))*.7); vec3 o3=vec3(.333); float p0=dot(texture2D(uPc,pq).rgb,o3); nP=vec3((p0-dot(texture2D(uPc,pq+vec2(pe,0.)).rgb,o3))*.0065/pe,(p0-dot(texture2D(uPc,pq+vec2(0.,pe)).rgb,o3))*.0065/pe,1.); nP.xy*=min(1.,1./max(length(nP.xy),.001)); } else nP=(two(uMn,w*uRep.y*2.7,k)*2.-1.)*vec3(.55,.55,1.);
    nS.xy=nS.xy*.9+(texture2D(uSn,w*uRep.x*4.3+.2).xy*2.-1.)*.9*nearK;
    vec2 nb=mix(nP.xy*vec2(1.25),nM.xy*1.7,wM);
    nb+=(texture2D(uMn,w*uRep.y*3.7).xy*2.-1.)*.7*nearK; nb.y=-nb.y; nS.y=-nS.y;
    nb*=1.-pud*.97; nb+=pud*(vec2(bnF(w*3.),bnF(w*3.+17.))-.5)*.05;
    nb=mix(nb,nb*.12+(vec2(bnF(w*1.1),bnF(w*1.1+9.))-.5)*.10,river);
    if(ice3>0.)nb+=(vec2(bnF(w*2.3+3.),bnF(w*2.3+23.))-.5)*1.6*ice3*river+(vec2(bnF(w*7.),bnF(w*7.+9.))-.5)*.7*ice3*river;
    // the lip of the snow layer is a real step, drifts are soft
    vec2 gd=vec2(D-Dx,-(D-Dz))/e; float gl=length(gd); gd*=min(1.,1.6/max(gl,.001));
    vec2 ns=nS.xy*(1.-.6*tP)+vec2(-tG.x,tG.y)+gd*(.10+.62*lip)*smoothstep(60.,10.,dist);
    gN=normalize(vec3(mix(nb,ns,cov),1.));
    nb+=vec2(-tG.x,tG.y);
    gAO=mix(1.-.4*smoothstep(-.12,0.,edge)*(1.-river)-.3*pv*(1.-hH)*(1.-wM),1.-.42*smoothstep(.004,.05,tD),cov);
    gRough=mix(gRough,max(gRough,.42),smoothstep(35.,160.,dist)*(1.-.6*river));
    gRough=bnAA(gRough,gN);
  }`),t=t.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`),t=t.replace(`#include <normal_fragment_maps>`,`{ vec3 wn=normalize(vBWn); vec3 T=normalize(vec3(1.,0.,0.)-wn*wn.x); vec3 B=cross(wn,T);
      vec3 pn=normalize(T*gN.x+B*gN.y+wn*gN.z); normal=normalize((viewMatrix*vec4(pn,0.)).xyz); }`),t=t.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
  { float sk=gSnow*(1.-gTr*.7); vec3 vd=normalize(cameraPosition-vBWp);
    reflectedLight.indirectDiffuse*=gAO; reflectedLight.directDiffuse*=mix(1.,gAO,.5);
#if NUM_DIR_LIGHTS > 0
    if(gTs>0.&&gTh<-.002){ vec3 L=(vec4(directionalLights[0].direction,0.)*viewMatrix).xyz; vec2 ls=L.xz/max(L.y,.22); float sh=0.; // the wall of the print shades its bottom
      for(int i=1;i<7;i++){ float dy=(.012-gTh)*float(i)/6.; sh=max(sh,(trH(gTw+ls*dy)-gTh-dy)/.007); } sh=clamp(sh,0.,1.)*.78; reflectedLight.directDiffuse*=1.-sh; reflectedLight.directSpecular*=1.-sh; }
#endif
    reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.86,.98,1.2),sk);
    float s=bnSparkle(vBWp,vd,vBWn);
    reflectedLight.directSpecular+=sk*s*reflectedLight.directDiffuse*7.;
    reflectedLight.indirectSpecular+=sk*s*reflectedLight.indirectDiffuse*1.2; }`),e.fragmentShader=t},h.customProgramCacheKey=()=>`bnGround7`,h}export{y as createMaterials,b as makeGroundMaterial};