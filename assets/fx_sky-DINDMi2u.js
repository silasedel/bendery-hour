import{n as e,r as t}from"./three.module-M06T9AWy.js";import{Dr as n,Hn as r,L as i,Lt as a,Rn as o,U as s,V as c,ar as l,do as u,ea as d,io as f,j as p,jr as m,no as h,pa as g,ro as _,ta as v}from"./three.core-DN3qcTQh.js";var y=e=>(e.clone=function(){return this},e),b={fxFog:{value:y(new f(0,8,1,0))},fxGlowDir:{value:y(new _(1,0,0))},fxGlowCol:{value:y(new s(0,0,0))}},x=`
vec3 fxHaze(vec3 d,vec3 base){float h=max(dot(d,fxGlowDir),0.);float p=max(fxFog.y,.5);return base+fxGlowCol*(.45*pow(h,p)+.8*pow(h,p*7.));}
float fxFogAmt(vec3 w,float dens){float L=length(w);float k=fxFog.x;float t=w.y*k;float hf=exp(-clamp(cameraPosition.y,0.,400.)*k);
 float s=abs(t)<1e-3?1.:(1.-exp(-clamp(t,-8.,30.)))/t;float o=dens*L*hf*s;return fxFog.w>.5?min(1.-exp(-o),fxFog.z):1.-exp(-dens*dens*L*L);}`,S=!1;function C(){if(S)return;S=!0;let n=e;n.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;varying vec3 vFogW;
#endif`,n.fog_vertex=`#ifdef USE_FOG
vFogDepth=-mvPosition.z;vFogW=mvPosition.xyz*mat3(viewMatrix);
#endif`,n.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;varying float vFogDepth;varying vec3 vFogW;uniform vec4 fxFog;uniform vec3 fxGlowDir;uniform vec3 fxGlowCol;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;uniform float fogFar;
#endif
${x}
#endif`,n.fog_fragment=`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor=fxFogAmt(vFogW,fogDensity);
#else
float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fxHaze(normalize(vFogW),fogColor),fogFactor);
#endif
gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(48.));`;for(let e in t){let n=t[e];n.uniforms&&n.uniforms.fogColor&&Object.assign(n.uniforms,b)}}var w=new m(2,2),T=new n(-1,1,1,-1,0,1);function E(e,t,n,i={}){let a=new u(t,t,{type:i.type||1009,generateMipmaps:!0,minFilter:r,magFilter:o,wrapS:i.wrap||1e3,wrapT:i.wrap||1e3,depthBuffer:!1});a.texture.anisotropy=4,a.texture.wrapS=a.texture.wrapT=i.wrap||1e3;let s=new v({uniforms:i.uniforms||{},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:n,depthTest:!1,depthWrite:!1}),c=new d,f=new l(w,s);f.frustumCulled=!1,c.add(f);let p=e.getRenderTarget();return e.setRenderTarget(a),e.render(c,T),e.setRenderTarget(p),s.dispose(),a.texture}var D=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 #define H(o) h21(floor(mod(i+o+.5,per))+per*.13)
 return mix(mix(H(vec2(0,0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1,1)),f.x),f.y);}
float fbmT(vec2 u,float per,int oct){float a=.5,s=0.,n=0.;for(int i=0;i<oct;i++){s+=a*vn(u*per,per);n+=a;a*=.5;per*=2.;u+=.0;}return s/n;}
float ridT(vec2 u,float per,int oct){float a=.5,s=0.,n=0.;for(int i=0;i<oct;i++){float v=1.-abs(vn(u*per,per)*2.-1.);s+=a*v*v;n+=a;a*=.5;per*=2.;}return s/n;}`;function O(e){return E(e,1024,`varying vec2 vUv;${D}
  void main(){vec2 u=vUv;float a=fbmT(u,6.,7);float b=ridT(u+.37,8.,6);vec2 w=vec2(fbmT(u+.1,5.,4),fbmT(u+.6,5.,4))-.5;
  float c=fbmT(fract(u+w*.12),10.,6);gl_FragColor=vec4(a,b,c,fbmT(u+.5,24.,4));}`)}function k(){let e=4096,t=document.createElement(`canvas`);t.width=e,t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,e,256);let r=7,a=()=>(r=r*16807%0x7fffffff)/0x7fffffff,o=(e,t,n)=>`rgb(${e|0},${t|0},${n|0})`;for(let t=0;t<3;t++){let r=-20;for(;r<e;){let e=.45+.55*Math.sin(r*.0021+1.2)**2,i=16+a()*46,s=(12+a()*a()*70+(a()<.12?34:0))*(1.1-t*.22)*e+(2-t)*9,c=70+t*45+a()*60;n.fillStyle=o(255,0,c),n.fillRect(r,256-s,i,s),n.fillStyle=o(255,0,Math.min(255,c+70)),n.fillRect(r,256-s,i,2),a()<.4&&n.fillRect(r+i*a()*.8,256-s-3,5,3);for(let e=256-s+5;e<253;e+=5)for(let t=r+3;t<r+i-3;t+=4)a()<.085?(n.fillStyle=o(255,120+a()*135,c),n.fillRect(t,e,1.8,2.2)):(n.fillStyle=o(255,0,c*.55),n.fillRect(t,e,1.8,2.2));r+=i+a()*22*(1+t*.4)}if(t<2)for(let t=0;t<7;t++){let t=a()*e,r=70+a()*60;n.fillStyle=o(255,0,60),n.beginPath(),n.moveTo(t-3.5,256),n.lineTo(t-2,256-r),n.lineTo(t+2,256-r),n.lineTo(t+3.5,256),n.fill()}}for(let t=0;t<e;t+=2){let e=7+6*Math.sin(t*.05)*Math.sin(t*.013)+a()*6;n.fillStyle=o(255,0,40+a()*25),n.fillRect(t,256-e,2,e)}let s=new i(t);return s.colorSpace=``,s.anisotropy=8,s.wrapS=c,s}function A(e,t){let n={noise:{value:t},time:{value:0},uTop:{value:new s},uMid:{value:new s},uHor:{value:new s},uGround:{value:new s},uSunDir:{value:new _(0,1,0)},uSunCol:{value:new s},uSun:{value:1},uMoonDir:{value:new _(0,1,0)},uMoon:{value:0},uStars:{value:0},uCloud:{value:0},uCloudLit:{value:new s},uCloudDark:{value:new s},uEnv:{value:0},uHazeK:{value:8},uCloudOff:{value:new h},uLight:{value:0},...b},r=new v({uniforms:n,side:1,depthWrite:!1,depthTest:!0,fog:!1,vertexShader:`varying vec3 vD;void main(){vD=position;mat4 v=viewMatrix;v[3]=vec4(0,0,0,1);vec4 p=projectionMatrix*v*vec4(position,1.);gl_Position=p.xyww;gl_Position.z*=.999999;}`,fragmentShader:`varying vec3 vD;uniform sampler2D noise;uniform float time,uSun,uMoon,uStars,uCloud,uEnv,uHazeK;uniform vec3 uTop,uMid,uHor,uGround,uSunDir,uSunCol,uMoonDir,uCloudLit,uCloudDark;uniform vec2 uCloudOff;
    uniform vec4 fxFog;uniform vec3 fxGlowDir;uniform vec3 fxGlowCol;${x}
    float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    void main(){vec3 d=normalize(vD);float e=d.y,ep=max(e,0.);
      vec3 c=mix(uHor,uMid,smoothstep(0.,.28,e));c=mix(c,uTop,smoothstep(.1,.8,e));
      vec3 hz=fxHaze(d,uHor);
      // warm band wraps the horizon near the sun, wide and thin
      c=mix(c,hz,exp(-ep*uHazeK));
      float sd=max(dot(d,uSunDir),0.);
      if(uStars>0.&&e>0.){vec3 g=d*170.;vec3 id=floor(g);float h=h3(id);if(h>.9875){vec3 f=fract(g)-.5;float m=smoothstep(.32,.0,length(f));float b=fract(h*913.7);c+=uStars*m*(.25+b*b*2.2)*(.75+.25*sin(time*(2.+b*5.)+h*600.))*mix(vec3(.7,.8,1.),vec3(1.,.9,.75),fract(h*77.))*smoothstep(.02,.3,e);}}
      vec3 moonC=vec3(0);float md=dot(d,uMoonDir);
      if(uMoon>0.){vec3 mr=normalize(cross(uMoonDir,vec3(0,1,0)));vec3 mu=cross(mr,uMoonDir);vec2 mp=vec2(dot(d,mr),dot(d,mu))/.0098;float mm=length(mp);
        float disc=smoothstep(1.,.93,mm)*step(0.,md);float tex=texture2D(noise,mp*.07+.31).r*.7+texture2D(noise,mp*.16+.7).r*.5;
        moonC=disc*vec3(.92,.96,1.)*(.42+.62*smoothstep(.35,.72,tex))*(uEnv>.5?0.:1.);c=mix(c,vec3(0),disc*.9);
        float ma=acos(clamp(md,-1.,1.));c+=uMoon*vec3(.42,.58,1.)*(.016*exp(-ma*9.)+.075*exp(-ma*46.));}
      vec3 cl=vec3(0);float ca=0.;
      if(uCloud>0.&&e>.0){vec2 p=d.xz/(e+.16);vec2 q=p*vec2(.055,.085)+uCloudOff;
        float n=texture2D(noise,q).r*.62+texture2D(noise,q*2.7+uCloudOff*.6).b*.28+texture2D(noise,q*8.+uCloudOff).r*.12;
        float th=.68-uCloud*.32;ca=smoothstep(th,th+.24,n)*smoothstep(.0,.13,e)*.92;
        vec2 ld=normalize(uSunDir.xz+1e-4)*.02;float n2=texture2D(noise,q+ld).r*.62+texture2D(noise,(q+ld)*2.7+uCloudOff*.6).b*.28;
        float lit=clamp((n-n2-.06)*4.+.45,0.,1.);
        cl=mix(uCloudDark,uCloudLit,lit*(1.-ca*.45));cl+=uCloudLit*pow(sd,5.)*(1.-ca*.6)*1.2+fxGlowCol*pow(sd,2.)*.35*(1.-lit);
        cl+=uMoon*vec3(.5,.62,.85)*pow(max(md,0.),160.)*.10*(1.-ca*.5);}
      c+=moonC*uMoon*(1.-ca*.75);
      c=mix(c,cl,ca*(1.-exp(-ep*9.)*.55));
      if(uSun>0.){float a=acos(clamp(dot(d,uSunDir),-1.,1.));float disc=smoothstep(.0165,.0145,a)*(uEnv>.5?.0:1.);
        c+=uSun*uSunCol*(disc*26.+.55*exp(-a*30.)+.16*exp(-a*7.))*(1.-ca*.55);}
      if(uEnv>.5)c=mix(c,uGround,smoothstep(.02,-.08,e));else c=mix(c,hz*.92,smoothstep(0.,-.06,e));
      gl_FragColor=vec4(max(c,0.),1.);}`}),i=new l(new g(1,48,32),r);i.frustumCulled=!1,i.renderOrder=-1e3,i.name=`fx_sky`,i.raycast=()=>{},i.castShadow=i.receiveShadow=!1,e.scene.add(i);let o=new v({uniforms:{...n,uEnv:{value:1}},side:1,depthWrite:!1,fog:!1,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),c=new d,u=new l(new g(50,48,32),o);o.vertexShader=`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,u.frustumCulled=!1,c.add(u);let f=.46,m=new p,y=[],S=[],C=[];for(let e=0;e<=96;e++){let t=(-80+166*e/96)*Math.PI/180;for(let e=0;e<2;e++)y.push(Math.sin(t),e?f:-.012,-Math.cos(t)),S.push(t*180/Math.PI,e?f:-.012);if(e<96){let t=e*2;C.push(t,t+1,t+2,t+2,t+1,t+3)}}m.setAttribute(`position`,new a(y,3)),m.setAttribute(`uv`,new a(S,2)),m.setIndex(C);let w={noise:n.noise,time:n.time,uCity:{value:k()},uImg:{value:null},uHasImg:{value:0},uFace:{value:new s(.1,.1,.12)},uWin:{value:1},uFire:{value:1},uSmoke:{value:1},uSmokeCol:{value:new s(.05,.05,.06)},uSmokeLit:{value:new s(.2,.2,.2)},uHor:n.uHor,uDrop:{value:0},uScale:{value:1},uHazeAmt:{value:.35},uKeyC:{value:new s},uKeyD:{value:new _(1,0,0)},uSnowC:{value:new s},uCamXZ:{value:new h},uCamY:{value:2},...b},T=new v({uniforms:w,side:2,depthWrite:!1,transparent:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,vertexShader:`varying vec2 vU;varying vec3 vD;uniform float uDrop,uScale;void main(){vU=uv;vec3 q=position;q.y=q.y*uScale-.10-uDrop*0.;vD=q;mat4 v=viewMatrix;v[3]=vec4(0,0,0,1);vec4 p=projectionMatrix*v*vec4(q,1.);gl_Position=p.xyww;gl_Position.z*=.999998;}`,fragmentShader:`varying vec2 vU;varying vec3 vD;uniform sampler2D noise,uCity,uImg;uniform float time,uHasImg,uWin,uFire,uSmoke,uHazeAmt;uniform vec3 uFace,uSmokeCol,uSmokeLit,uHor;
    uniform vec4 fxFog;uniform vec3 fxGlowDir;uniform vec3 fxGlowCol;${x}
    uniform vec3 uKeyC,uKeyD,uSnowC;uniform vec2 uCamXZ;uniform float uCamY;
    vec4 row(vec3 d,float D,float Hb,float T,float off,float hz,vec3 haze){float cz=max(-d.z,.03);float dist=(D+uCamXZ.y)/cz;if(dist<0.)return vec4(0.);
      float wy=uCamY+d.y*dist;float v=wy/Hb+.12;if(v<=0.||v>=1.)return vec4(0.);float wx=uCamXZ.x+d.x*dist+off;float tu=wx/T;float id=floor(tu);float f=fract(tu);if(mod(id,2.)>.5)f=1.-f;f=mix(.04,.96,f);
      vec2 dx=vec2(dFdx(wx),dFdy(wx))/T*.92,dy=vec2(dFdx(wy),dFdy(wy))/Hb;vec2 uv=vec2(f,v);vec4 t=textureGrad(uImg,uv,vec2(dx.x,dy.x)*.8,vec2(dx.y,dy.y)*.8);float m=smoothstep(.3,.7,t.a)*smoothstep(1.,.97,v);if(m<.004)return vec4(0.);
      float dir=mod(id,2.)>.5?-1.:1.;float fk=smoothstep(.34,.40,hz);float ex=1.8/T*dir*sign(uKeyD.x+1e-3);float aR=texture2D(uImg,uv+vec2(ex*2.6,.004)).a,aT=texture2D(uImg,uv+vec2(0.,2.2/Hb)).a;
      float hot=clamp((t.r-t.b*1.35)*2.2-.12,0.,1.),lum=mix(.10,1.,fk)*dot(t.rgb,vec3(.3,.5,.2))+(1.-fk)*.11;hot*=fk;vec3 tint=mix(vec3(.96,.99,1.06),t.rgb/max(lum,.02)*.3+.7,fk);
      vec3 c=mix(dot(uFace,vec3(.4,.4,.2))*vec3(.92,1.,1.12)*3.2,uFace,fk)*tint*(.25+lum*3.2);                                         // shaded south faces
      float side=(1.-smoothstep(.2,.8,aR));c+=uKeyC*(.030+.34*side)*(.35+lum*1.6)*smoothstep(.05,.5,v);   // faces turned to the key light
      c=mix(c,uSnowC,(1.-smoothstep(.2,.8,aT))*.75);                           // snow on the roof edges
      float cell=fract(sin(dot(floor(vec2(wx/3.1,wy/2.9)),vec2(12.99,78.23)))*43758.5);c+=uWin*vec3(1.9,.95,.30)*hot*(1.-smoothstep(.30,.7,hot))*(.3+cell);{vec2 wq=vec2(wx/3.1,wy/2.9),wf=fract(wq);float wm=smoothstep(.18,.26,wf.x)*smoothstep(.82,.74,wf.x)*smoothstep(.22,.30,wf.y)*smoothstep(.80,.72,wf.y)*(1.-fk);c=mix(c,c*.45,wm);c+=uWin*vec3(1.5,.85,.40)*.20*wm*step(.86,cell);}
      float fire=smoothstep(.45,1.,hot)*fk;c+=uFire*vec3(3.6,.95,.10)*fire*fire*(.75+.25*sin(time*8.+wx*.13)+.25*sin(time*13.+wy*.4));
      float gl=0.;vec4 g=textureLod(uImg,vec2(f,min(v,.6)),6.2);gl=clamp((g.r-g.b*1.05)*2.6,0.,1.);c+=uFire*vec3(1.,.30,.06)*gl*(.12+lum)*.55*fk;  // fire glow on neighbours
      c=mix(c,haze,clamp(hz*uHazeAmt*2.4*(1.15-.45*v),0.,.94));return vec4(c*m,m);}
    void main(){vec3 d=normalize(vD);vec4 o=vec4(0);vec3 haze=fxHaze(d,uHor);
      if(uHasImg>.5&&d.z<0.){float fade=d.x>0.?smoothstep(.08,.34,-d.z):smoothstep(.185,.46,-d.z);vec4 a=row(d,3100.,118.,900.,310.,1.,haze);vec4 b=row(d,2000.,92.,660.,-140.,.66,haze);vec4 c=row(d,1250.,70.,500.,60.,.40,haze);
        o=a;o=b+o*(1.-b.a);o=c+o*(1.-c.a);
        float wn=uCamXZ.x+d.x*(560.+uCamXZ.y)/max(-d.z,.03);float cell=floor(wn/38.);float rg=fract(sin(cell*91.7)*4375.3)*150.;   // the modelled city spans x -250..1100: carry the near bank on past both ends
        if(wn<-256.-rg*.0||wn>1060.){vec4 n=row(d,560.,74.,560.,75.,.33,haze);float th=max(-256.-wn,wn-1060.);n*=step(rg*.55,th);o=n+o*(1.-n.a);}
        o*=fade;
        float gl=exp(-abs(d.y-.012)*22.)*.10*(.55+.45*texture2D(noise,vec2(atan(d.x,-d.z)*.6,.3)).r);o.rgb+=uFire*vec3(1.,.28,.05)*gl*fade*uSmoke*(1.-o.a*.92);}
      gl_FragColor=o;}`}),E=new l(m,T);return E.frustumCulled=!1,E.renderOrder=-999,E.name=`fx_skyline`,E.raycast=()=>{},e.scene.add(E),{U:n,SU:w,dome:i,skyline:E,envScene:c}}export{O as a,E as i,D as n,A as o,b as r,C as s,x as t};