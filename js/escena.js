// Escena 3D: una sola nube de partículas que cambia de forma en cada capítulo.
window.Escena=(()=>{
const cv=document.getElementById('gl'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const api={ok:false,go(){},pal(){},orden(){},pulso(){},mercado(){},tenue(){}};
let R;try{R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'high-performance'})}catch(e){document.documentElement.classList.add('nogl');return api}
api.ok=true;
const small=()=>innerWidth<=820,N=small()?26000:62000;
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(35,1,.1,60);C.position.z=10;
const G=new THREE.BufferGeometry(),at=(n,s)=>{const a=new THREE.BufferAttribute(new Float32Array(N*s),s);G.setAttribute(n,a);return a};
const pA=at('position',3),pB=at('pB',3),cA=at('cA',3),cB=at('cB',3),rn=at('rn',4);
for(let i=0;i<N*4;i++)rn.array[i]=Math.random();
const U={t:{value:0},m:{value:1},dpr:{value:1},sz:{value:1},op:{value:1},back:{value:0},caos:{value:0},wave:{value:0},mouse:{value:new THREE.Vector3(99,99,0)},pul:{value:new THREE.Vector3(0,0,9)},hh:{value:900}};
const M=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`
attribute vec3 pB,cA,cB;attribute vec4 rn;uniform float t,m,dpr,sz,back,caos,wave,hh;uniform vec3 mouse,pul;varying vec3 vC;varying float vA;
void main(){
 float k=clamp(m*1.7-rn.x*.7,0.,1.);k=k*k*(3.-2.*k);
 vec3 p=mix(position,pB,k);float b=sin(k*3.14159)*smoothstep(0.,2.2,distance(position,pB));
 vec3 q=p*.9+rn.xyz*2.;
 p+=b*vec3(sin(q.y*2.1+t*.9),cos(q.z*1.9+t*.7),sin(q.x*2.3-t*.8))*(.5+rn.w*1.3);
 p+=vec3(sin(t*.8+rn.x*40.),cos(t*.7+rn.y*40.),sin(t*.6+rn.z*40.))*.011;
 p.y+=wave*(sin(p.x*1.1+t*.9)*.22+cos(p.z*1.4+t*.7)*.16);
 vec3 d=rn.xyz-.5;
 p+=caos*(d*vec3(9.,5.,4.)+.35*vec3(sin(t*.5+rn.y*30.),cos(t*.4+rn.z*30.),sin(t*.6+rn.x*30.)));
 vec4 w=modelMatrix*vec4(p,1.);
 vec2 e=w.xy-mouse.xy;float r=length(e);float f=exp(-r*r*2.6)*mouse.z;
 w.xy+=normalize(e+1e-4)*f*(.18+rn.w*.4);w.z+=f*(.3+rn.x*.9);
 float a=pul.z,rr=length(w.xy-pul.xy),ring=exp(-pow((rr-a*7.)*1.5,2.))*exp(-a*1.5);
 w.z+=ring*1.6;w.xy+=normalize(w.xy-pul.xy+1e-4)*ring*.5;
 vec4 v=viewMatrix*w;gl_Position=projectionMatrix*v;
 vec3 n=normalize(mat3(modelMatrix)*p);
 vA=mix(1.,smoothstep(-.25,.35,n.z)*.92+.08,back);
 vC=mix(cA,cB,k)+ring*.25;
 gl_PointSize=max(1.,sz*(.75+rn.w*.5+f*1.2+ring)*hh/900.*dpr*24./-v.z);
}`,fragmentShader:`
uniform float op;varying vec3 vC;varying float vA;
void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.32,d)*op*vA;if(a<.01)discard;gl_FragColor=vec4(vC,a);}`});
const P=new THREE.Points(G,M),W=new THREE.Group();P.frustumCulled=false;W.add(P);S.add(W);

/* ---- formas: cada una devuelve [Float32Array xyz, papel de color por punto o rgb] ---- */
const rnd=Math.random,TAU=6.28318,xyz=(la,lo,r=1)=>{la*=Math.PI/180;lo*=Math.PI/180;return[r*Math.cos(la)*Math.sin(lo),r*Math.sin(la),r*Math.cos(la)*Math.cos(lo)]};
const make=f=>{const p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const o=f(i/N,i);p[i*3]=o[0];p[i*3+1]=o[1];p[i*3+2]=o[2];if(o.length>4){c[i*3]=o[3];c[i*3+1]=o[4];c[i*3+2]=o[5]}else{c[i*3]=-1;c[i*3+1]=o[3]||0}}return{p,c}};
const letras=s=>{const k=document.createElement('canvas');k.width=1400;k.height=360;const x=k.getContext('2d',{willReadFrequently:true});x.font='900 260px Anybody, Arial Black, sans-serif';x.letterSpacing='12px';x.textAlign='center';x.textBaseline='middle';const w=x.measureText(s).width,e=Math.min(1,1340/w);x.save();x.translate(700,190);x.scale(e,e);x.fillText(s,0,0);x.restore();
 const d=x.getImageData(0,0,1400,360).data,L=[];for(let j=0;j<360;j+=2)for(let i=0;i<1400;i+=2)if(d[(j*1400+i)*4+3]>120)L.push(i,j);
 return L};
const texto=(s,ancho)=>{const L=letras(s);return make(()=>{const q=(rnd()*L.length/2|0)*2;return[(L[q]/1400-.5+rnd()*.0014)*ancho,-(L[q+1]/360-.5+rnd()*.005)*ancho*360/1400,(rnd()-.5)*.35,rnd()<.22?1:0]})};
const land=(()=>{const b=atob(LAND),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer)})();
const DEST=[[45.5,-73.6],[40.7,-74],[-23.9,-46.3],[25.2,55.3],[51.9,4.5],[25.8,-80.2]],ORI=xyz(36.84,-2.46);
const F={
 campo:()=>make(()=>{const f=(rnd()*34|0),x=(rnd()-.5)*22,z=-13+f*.62+(rnd()-.5)*.13,h=rnd();return[x,-1.5+(h<.5?0:Math.pow(rnd(),2)*.34),z,h<.5?0:(f%5==0?1:2)]}),
 globo:()=>make(u=>{const r=rnd();
   if(r<.70){const i=(rnd()*land.length/2|0)*2,p=xyz(land[i]/100+(rnd()-.5)*1.3,land[i+1]/100+(rnd()-.5)*1.3,2.2);return[...p,0]}
   if(r<.86){const y=rnd()*2-1,a=rnd()*TAU,s=Math.sqrt(1-y*y);return[2.17*s*Math.cos(a),2.17*y,2.17*s*Math.sin(a),2]}
   const d=xyz(...DEST[rnd()*DEST.length|0]),k=rnd(),o=[0,1,2].map(i=>ORI[i]*(1-k)+d[i]*k),l=Math.hypot(...o),h=2.2+Math.sin(k*Math.PI)*.62,j=.014;return[o[0]/l*h+(rnd()-.5)*j,o[1]/l*h+(rnd()-.5)*j,o[2]/l*h+(rnd()-.5)*j,1]}),
 cebolla:()=>make(()=>{const s=1-(rnd()*5|0)*.17,a=rnd()*TAU,k=rnd();let r,y;if(k<.86){const f=k/.86*Math.PI;r=Math.sin(f)*(1+.12*Math.sin(f));y=-Math.cos(f)*.86}else{const h=(k-.86)/.14;r=.13*(1-h*.4)+.02;y=.84+h*1.05}
   const g=Math.round(a/TAU*26)/26*TAU,b=rnd()<.6?g+(rnd()-.5)*.05:a;return[Math.cos(b)*r*2*s,y*2*(k<.86?s:1)-.3,Math.sin(b)*r*2*s,s>.95?0:s>.6?1:2]}),
 olla:()=>make(()=>{const r=rnd(),a=rnd()*TAU;if(r<.5){const k=rnd(),R=1.75+Math.sin(k*2.6)*.38;return[Math.cos(a)*R,-1.9+k*1.7,Math.sin(a)*R,1]}
   if(r<.58){return[Math.cos(a)*(2.02+rnd()*.1),-.2+rnd()*.16,Math.sin(a)*(2.02+rnd()*.1),0]}
   if(r<.72){const q=Math.sqrt(rnd())*1.9;return[Math.cos(a)*q,-.32+Math.sin(q*6)*.05,Math.sin(a)*q,2]}
   if(r<.76){const s=rnd()<.5?-1:1,b=(rnd()-.5)*Math.PI;return[s*(2.05+Math.cos(b)*.42),-.55+Math.sin(b)*.3,(rnd()-.5)*.16,0]}
   const c=(rnd()*5|0),k=rnd(),x=(c-2)*.62;return[x+Math.sin(k*7+c*1.7)*(.12+k*.42)+(rnd()-.5)*.06*(1+k*3),-.1+k*3.1,Math.cos(k*5+c)*.4+(rnd()-.5)*.08,0]}),
 voz:()=>voz(0),
 nube:()=>make(()=>[(rnd()-.5)*15,(rnd()-.5)*8,(rnd()-.5)*7,rnd()*3|0]),
 helice:()=>make(()=>{const k=rnd(),r=rnd(),y=(k-.5)*9,a=k*15;if(r<.76){const s=r<.38?0:Math.PI;return[Math.cos(a+s)*1.15+(rnd()-.5)*.16,y,Math.sin(a+s)*1.15+(rnd()-.5)*.16,s?1:0]}
   const st=Math.round(k*36)/36,b=st*15,q=rnd()*2-1;return[Math.cos(b)*1.15*q,(st-.5)*9+(rnd()-.5)*.03,Math.sin(b)*1.15*q,2]}),
 libro:()=>make(()=>{const s=rnd()<.5?-1:1,u=rnd(),r=rnd(),x=s*u*2.5,c=Math.sin(u*2.4)*.55-u*.12;if(r<.45){const f=(rnd()*13|0)/13,ok=u>.12&&u<.9;return[x,c+.02,(ok?f-.46:rnd()-.5)*3.2,ok?1:0]}
   if(r<.8)return[x,c-(rnd()*6|0)*.055-.05,(rnd()<.5?-1:1)*1.75+(rnd()-.5)*.03,0];return[s*2.5+(rnd()-.5)*.03,Math.sin(2.4)*.55-.12-rnd()*.3,(rnd()-.5)*3.5,2]}),
 criterio:()=>texto('CRITERIO',7.6),hola:()=>texto('¡HOLA!',6.2)
};
const cache={};
/* ---- bocadillo que habla: el globo se queda quieto y solo cambian las letras ---- */
const VOZ=['¡HOLA!','MARCAS','CAMPO','COCINA','PALABRAS','NEGOCIO'];let globo=null,dice=0;const frases={};
const enGlobo=(x,y)=>{const dx=Math.max(0,Math.abs(x)-1.45),dy=Math.max(0,Math.abs(y)-.23);if(dx*dx+dy*dy<.2025)return true;
 const k=(-.6-y)/.62;return k>=0&&k<=1&&x>.35-k*.2&&x<1.02-k*.85};// cola hacia la boca
const voz=n=>{if(frases[n])return frases[n];
 if(!globo){globo=new Float32Array(N*2);for(let i=0;i<N;i++){let x,y;do{x=(rnd()-.5)*3.8;y=.68-rnd()*1.9}while(!enGlobo(x,y));globo[i*2]=x;globo[i*2+1]=y}}
 const L=letras(VOZ[n]);return frases[n]=make((u,i)=>{if((u*4|0)%2===0)return[globo[i*2],globo[i*2+1],(rnd()-.5)*.1,1];
  const q=(rnd()*L.length/2|0)*2;return[(L[q]/1400-.5+rnd()*.0014)*3.35,-(L[q+1]/360-.5+rnd()*.005)*3.35*360/1400,.12+rnd()*.05,3]})};
document.fonts&&document.fonts.load('900 260px Anybody',VOZ.join('')).then(()=>{for(const k in frases)delete frases[k];delete cache.voz;if(cur==='voz'){cur='';api.go('voz',mundo)}}).catch(()=>{});
/* ---- composición por capítulo: x,y (fracción de media pantalla), escala, giro ---- */
const L={voz:{x:.61,y:.59,s:1,mx:-.03,ms:.62,z:1.75,mouse:1},campo:{x:0,y:-.3,s:1,ms:.8,z:1.7,wave:1,op:.9,mop:.75},globo:{x:.57,y:0,s:1.12,mx:0,my:.42,ms:.52,back:1,z:1.35},cebolla:{x:.5,y:0,s:1.35,ms:.9,z:1.6,spin:.16,op:.55,mop:.1},
 olla:{x:.5,y:-.12,s:.92,mx:0,my:.5,ms:.4,z:1.6,spin:.14,rx:.3},nube:{x:0,y:0,s:1,ms:.8,z:2,spin:.03,op:.16,mop:.1},criterio:{x:0,y:.02,s:1,ms:.36,z:1.7,mouse:1},helice:{x:.72,y:0,s:1,mx:1.2,ms:.8,z:1.6,spin:.3,op:.95,mop:.2},
 libro:{x:.56,y:.52,s:.6,mx:0,my:.6,ms:.36,z:1.7,rx:.62,ry:-.35,op:.95},hola:{x:.5,y:.46,s:.95,my:.44,ms:.42,z:1.8,mouse:1}};
const $yo=document.getElementById('yo'),$pie=document.getElementById('contacto');let baja=0,cur='',mundo=null,T={},t0=performance.now(),mT=1.7,mS=0,spin=0,glo={la:36,lo:-25},ord=.1,ten=0;
const V={x:0,y:0,s:1,op:0,rx:0,ry:0,back:0,wave:0,sz:1.4,caos:0};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const pinta=(c,o)=>{const k=[hex(mundo.ink),hex(mundo.acc),hex(mundo.ac2),hex(mundo.on)];for(let i=0;i<N;i++){if(c[i*3]<0){const q=k[c[i*3+1]|0];o[i*3]=q[0];o[i*3+1]=q[1];o[i*3+2]=q[2]}else{o[i*3]=c[i*3];o[i*3+1]=c[i*3+1];o[i*3+2]=c[i*3+2]}}};
const congela=()=>{const m=U.m.value;if(m<=0)return;const a=pA.array,b=pB.array,ca=cA.array,cb=cB.array;for(let i=0;i<N;i++){let k=Math.min(1,Math.max(0,m*1.7-rn.array[i*4]*.7));k=k*k*(3-2*k);for(let c=0;c<3;c++){const j=i*3+c;a[j]+=(b[j]-a[j])*k;ca[j]+=(cb[j]-ca[j])*k}}};
const sube=()=>{pA.needsUpdate=pB.needsUpdate=cA.needsUpdate=cB.needsUpdate=true;U.m.value=reduce?1:0;mS=performance.now()};
api.go=(n,w)=>{mundo=w;if(n===cur)return;const f=cache[n]||(F[n]&&(cache[n]=F[n]()));cur=n;T=L[n];if(!f)return;congela();pB.array.set(f.p);pinta(f.c,cB.array);sube()};
api.pal=w=>{mundo=w;const f=cache[cur];if(!f)return;congela();pB.array.set(f.p);pinta(f.c,cB.array);sube()};
api.orden=v=>{ord=v};api.tenue=v=>{ten=v};api.mercado=(la,lo)=>{glo={la,lo}};
const aMundo=(x,y)=>{const h=Math.tan(17.5*Math.PI/180)*10;return[(x/innerWidth*2-1)*h*C.aspect,-(y/innerHeight*2-1)*h]};
api.pulso=(x,y)=>{if(reduce)return;const p=aMundo(x,y);U.pul.value.set(p[0],p[1],0)};
let mx=99,my=99,mk=0,px=0,py=0;addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;[mx,my]=aMundo(e.clientX,e.clientY);mk=1;px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1},{passive:true});
addEventListener('pointerdown',e=>api.pulso(e.clientX,e.clientY),{passive:true});
let cal=1;const size=()=>{const d=Math.min(devicePixelRatio||1,small()?1.6:1.75)*cal;R.setPixelRatio(d);R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();U.dpr.value=d;U.hh.value=innerHeight};
let iw=0;addEventListener('resize',()=>{if(small()&&innerWidth===iw)return;iw=innerWidth;size()});iw=innerWidth;size();
let last=performance.now(),lento=0,n=0;
const loop=now=>{requestAnimationFrame(loop);if(document.hidden){last=now;n=0;return}
 const raw=now-last,dt=Math.min(.3,raw/1000);last=now;const mob=small(),h=Math.tan(17.5*Math.PI/180)*10,e=reduce?1:1-Math.exp(-dt*3.2),g=(a,b)=>V[a]+=(b-V[a])*e;
 if(n++>12&&raw<3000){lento+=raw>34?Math.min(8,raw/34):-.5;lento=Math.max(0,lento);if(lento>45&&cal>.5){cal*=.75;lento=0;G.setDrawRange(0,Math.round(N*Math.max(.5,cal)));size()}}
 U.t.value=reduce?2:(now-t0)/1000;if(U.m.value<1)U.m.value=Math.min(1,(now-mS)/1900);
 U.pul.value.z=Math.min(9,U.pul.value.z+dt);
 g('x',(mob?(T.mx??0):T.x||0)*h*C.aspect);if(!(mob&&cur==='voz'))g('y',(mob?(T.my??0):T.y||0)*h);let s=mob?(T.ms||1):T.s||1;
 if(cur==='voz'){if(!mob)s=Math.min(1,h*C.aspect/5.6);else{const y=$yo?$yo.offsetTop:290;V.y+=((1-2*(y-52)/innerHeight)*h-V.y)*e}
  if(!reduce&&scrollY<innerHeight*.5&&now-mS>3600){dice=(dice+1)%VOZ.length;const f=cache.voz=voz(dice);congela();pB.array.set(f.p);pinta(f.c,cB.array);sube()}}
 if(mob&&cur==='criterio')s=2*h*C.aspect/7.9;if(!mob&&cur==='criterio')s=Math.min(1.25,2*h*C.aspect/9);
 g('s',s);g('op',(mob?(T.mop??T.op??1):T.op??1)*(ten?(mob?0:.08):1));g('back',T.back||0);g('wave',T.wave||0);g('sz',(T.z||1.4)*(mob?.95:1));
 g('caos',cur==='criterio'?Math.pow(1-ord,1.4):0);
 if(!reduce)spin+=dt*(T.spin||0);let ry=(T.ry||0),rx=T.rx||0;
 if(cur==='globo'){ry=-glo.lo*Math.PI/180;rx=glo.la*Math.PI/180*.75}else if(T.spin)ry+=spin%TAU;
 if(!reduce&&!mob){ry+=px*.22;rx+=py*.1}
 let d=(ry-V.ry)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;V.ry+=d*e;V.rx+=(rx-V.rx)*e;
 baja=cur==='voz'?scrollY/innerHeight*2*h:cur==='hola'&&$pie?-Math.max(0,$pie.getBoundingClientRect().top)/innerHeight*2*h:baja*(1-e);W.position.set(V.x,V.y+baja,0);W.scale.setScalar(V.s);W.rotation.set(V.rx,V.ry,0);
 U.op.value=V.op;U.back.value=V.back;U.wave.value=reduce?0:V.wave;U.sz.value=V.sz;U.caos.value=V.caos;
 mk*=.985;U.mouse.value.set(U.mouse.value.x+(mx-U.mouse.value.x)*.16,U.mouse.value.y+(my-U.mouse.value.y)*.16,reduce?0:mk*(T.mouse?1:.7));
 R.render(S,C)};
// arranque: polvo disperso
for(let i=0;i<N*3;i++){pA.array[i]=pB.array[i]=(rnd()-.5)*(i%3==0?16:9);cA.array[i]=cB.array[i]=1}
requestAnimationFrame(loop);
api._=()=>({cur,cal,m:U.m.value,x:V.x});
return api})();
