import{Dt as e,Lt as t,an as n,ar as r,on as i,pn as a,ro as o,ta as s}from"./three.core-DN3qcTQh.js";import{t as c}from"./fx_sky-DINDMi2u.js";var l=class{constructor(l,u,d=160){this.max=d,this.c=0,this.buf=new Float32Array(d*16),this.ib=new i(this.buf,16,1),this.ib.setUsage(e);let f=new n,p=[],m=[];for(let e=0;e<=18;e++){let t=(e/18)**1.5;if(p.push(-1,t,0,1,t,0),e<18){let t=e*2;m.push(t,t+1,t+3,t,t+3,t+2)}}f.setAttribute(`position`,new t(p,3)),f.setIndex(m),[`iA`,`iB`,`iC`,`iD`].forEach((e,t)=>f.setAttribute(e,new a(this.ib,4,t*4))),f.instanceCount=0,this.geo=f,this.lean={value:new o(.8,0,.2)};let h=new s({transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:{...u,uLean:this.lean},vertexShader:`attribute vec4 iA,iB,iC,iD;varying vec4 vD;uniform vec3 uLean;varying vec2 vQ;varying vec4 vB,vC;varying float vZ,vF,vR0;varying vec3 vFog,vR;uniform vec3 fogColor;uniform float fogDensity;uniform vec4 fxFog;uniform vec3 fxGlowDir;uniform vec3 fxGlowCol;${c}
      void main(){float v=position.y,H=iB.x,r0=iA.w,y=v*H;vec3 b=iA.xyz-cameraPosition;vec3 r=normalize(vec3(-b.z,0.,b.x)+vec3(1e-4,0.,0.));
        vec3 c=iA.xyz+vec3(0.,y,0.)+uLean*iC.x*H*pow(v,1.45);float w=r0*(.62+.38*smoothstep(0.,.05,v))+y*iC.y*(1.+.35*v);
        vec3 p=c+r*position.x*w*1.75;vQ=vec2(position.x*1.75,v);vB=iB;vC=iC;vD=iD;vR0=r0;vR=r;
        vec4 mv=viewMatrix*vec4(p,1.);vZ=-mv.z;vec3 rw=p-cameraPosition;vF=fxFogAmt(rw,fogDensity);vFog=fxHaze(normalize(rw),fogColor);gl_Position=projectionMatrix*mv;gl_Position.z=0.;}`,fragmentShader:`varying vec2 vQ;varying vec4 vB,vC,vD;varying float vZ,vF,vR0;varying vec3 vFog,vR;uniform sampler2D noise,tDepth;uniform vec2 res,nf;uniform float time;uniform vec3 uSunC,uAmb,uKeyW;
      float dens(vec2 u,float x,float v,float t,out float bil){vec4 a=texture2D(noise,u);vec4 b=texture2D(noise,u*vec2(2.1,1.9)+(a.rb-.5)*.16+vec2(.37,-t*.35));
        float bl=1.-abs(b.b*2.-1.);bil=(a.b-.5)*1.25+(b.b-.5)*.95+(bl-.7)*.35;vec4 e=texture2D(noise,u*vec2(5.3,4.7)+(b.rb-.5)*.10+vec2(.11,-t*.8));bil+=(e.b-.5)*.42;float body=1.-x*x;return body*1.05+bil-.16+vC.w-.72*smoothstep(.35,1.,v)-.2*v;}
      void main(){float d0=texture2D(tDepth,gl_FragCoord.xy/res).r;float sz=nf.x*nf.y/(nf.y-d0*(nf.y-nf.x));float df=(d0>.99999?1e6:sz)-vZ;if(df<0.)discard;
        float v=vQ.y,H=vB.x,y=v*H,sd=vB.y;float h0=H*.11,v0=(2.6*sqrt(vR0)+.6)*vD.w;
        // travel time along the column: fast at the source, slowing as it entrains air
        float T=.667*h0/v0*(pow(1.+y/h0,1.5)-1.);float wm=vR0+H*.05,vm=v0/sqrt(1.+.4*H/h0);float per=8.*wm/vm;
        float s=(T-time)/per;float mw=texture2D(noise,vec2(sd*.7+.2,s*.35+sd)).r-.5;float x=vQ.x+mw*(.25+2.1*smoothstep(0.,.5,v));
        float wy=vR0+y*vC.y*(1.+.35*v),vy=v0/sqrt(1.+y/h0);float fx=clamp(wy*vm/(8.*wm*vy),.10,.42);vec2 u=vec2(x*fx+sd*3.17,s+sd);float bil;float t=time/per;float de=dens(u,x,v,t,bil);
        if(de<=.0)discard;
        vec3 vd=normalize(cross(vR,vec3(0.,1.,0.)));vec3 L=vec3(dot(uKeyW,vR),uKeyW.y,dot(uKeyW,vd));vec2 st=normalize(L.xy+1e-3)*vec2(.055,.04);
        float b1,b2;float d1=dens(u+st*vec2(.4,1.),x+st.x*6.,v,t,b1),d2=dens(u+st*vec2(1.,2.4),x+st.x*14.,v,t,b2);
        float tau=max(d1,0.)*1.0+max(d2,0.)*1.5;float sh=exp(-tau*1.15);
        float nz=sqrt(max(1.-x*x,0.));vec3 N=normalize(vec3(x*.9-(b1-bil)*1.2,.25+bil*1.1,nz*.8+.15));
        float lam=max(dot(N,vec3(L.xy,abs(L.z)*.6))*.65+.35,0.);
        vec3 alb=mix(vD.rgb,vD.rgb*1.6+.035,smoothstep(.05,.8,v));
        float back=pow(max(-L.z,0.),2.)*(1.-smoothstep(0.,.55,de))*.55;
        vec3 c=alb*(uSunC*(lam*(.12+1.5*sh)+back)+uAmb*(.42+.42*N.y+.3*smoothstep(-.4,.5,bil)));
        float g=exp(-y/(vR0*3.))*vB.w;c+=vec3(1.,.25,.035)*g*(.05+.20*smoothstep(.7,.0,de)+.62*smoothstep(.15,-.5,bil));
        float a=smoothstep(-.02,.62+.35*v,de)*smoothstep(1.,.55,abs(vQ.x)/1.75)*vB.z*(.97-.35*v)*pow(smoothstep(1.,.42,v),1.25)*(vC.z>0.?smoothstep(vC.z-.05,vC.z+.28,v+mw*.45):smoothstep(0.,.03,v))*clamp(df/(vR0*1.2),0.,1.)*smoothstep(vR0*.8,vR0*3.,vZ);
        c=mix(c,vFog,vF);gl_FragColor=vec4(c*a,a);}`});this.mesh=new r(f,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=.5,l.add(this.mesh)}begin(){this.c=0}push(e,t,n,r,i,a,o,s,c,l=.125,u=0,d=0,f=.06,p=.058,m=.06,h=1){if(this.c>=this.max)return;let g=this.buf,_=this.c++*16;g[_]=e,g[_+1]=t,g[_+2]=n,g[_+3]=r,g[_+4]=i,g[_+5]=a,g[_+6]=o,g[_+7]=s,g[_+8]=c,g[_+9]=l,g[_+10]=u,g[_+11]=d,g[_+12]=f,g[_+13]=p,g[_+14]=m,g[_+15]=h}end(){this.geo.instanceCount=this.c,this.mesh.visible=this.c>0,this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,this.c*16),this.ib.needsUpdate=!0}};export{l as t};