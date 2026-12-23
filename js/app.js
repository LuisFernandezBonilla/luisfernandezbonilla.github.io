{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,raton=matchMedia('(hover:hover) and (pointer:fine)').matches,movil=()=>innerWidth<=820;
gsap.registerPlugin(ScrollTrigger,SplitText);

/* ---------- mundos de color: [fondo, acento] por capítulo ---------- */
const CAP=['hero','mani','b2b','casos','gastro','archivo','ia','marcas','via','form','contacto'];
const FORMA={hero:'voz',mani:'campo',b2b:'globo',casos:'cebolla',gastro:'olla',archivo:'nube',ia:'criterio',marcas:'nube',via:'helice',form:'libro',contacto:'hola'};
const PAL={
 Huerta:['#e8371f,#ffc93c','#2b0f2e,#ff6a3d','#1230c4,#ffd23f','#ffb81c,#d6281a','#5b1220,#ffb81c','#fff3dc,#e8371f','#c6f24e,#5a1cc9','#ff9ecb,#a3102f','#fff3dc,#1230c4','#5a1cc9,#c6f24e','#e8371f,#ffc93c'],
 Noche:['#12062e,#ff3d7f','#02102b,#ffc93c','#1c0b4a,#35e0c0','#3b0a2e,#ffb81c','#1a0512,#ff6a3d','#0a1f33,#ffd23f','#07302e,#c6f24e','#33106b,#ff9ecb','#12062e,#35e0c0','#3b0a2e,#ff8fb8','#02102b,#ff3d7f'],
 Costa:['#0a5cff,#ffe14d','#ffe14d,#d6281a','#00263f,#ff7a4d','#ff7a4d,#00263f','#04385c,#ffe14d','#eaf6ff,#0a5cff','#7ce0ff,#0a1fa8','#ffd9c7,#d63a1a','#eaf6ff,#e0421a','#0a5cff,#ffe14d','#ff7a4d,#00263f'],
 Especias:['#c2410c,#ffe08a','#3d0c11,#ff9f1c','#7a1f5c,#ffcf4a','#ffcf4a,#8a1538','#8a1538,#ffcf4a','#fdebd0,#b3310e','#ff9f1c,#3d0c11','#f7b7a3,#8a1538','#fdebd0,#7a1f5c','#3d0c11,#ff9f1c','#c2410c,#ffe08a'],
 Mercado:['#ff4f9a,#ffe94a','#5a1cc9,#ff9ecb','#ff5a1f,#3a0a5e','#ffe94a,#5a1cc9','#3a0a5e,#ff4f9a','#fff0f6,#d61c6e','#8df0c6,#5a1cc9','#5a1cc9,#ffe94a','#fff0f6,#5a1cc9','#ff5a1f,#3a0a5e','#ff4f9a,#ffe94a']};
const lum=h=>{const c=[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16)/255;return v<=.04?v/12.92:((v+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const tinta=h=>lum(h)>.27?'#1d0a12':'#fff6e8';
const mezcla=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
let pal='Huerta',cap='hero';try{pal=PAL[localStorage.lfbE]?localStorage.lfbE:pal}catch{}
const mundo=c=>{const [bg,acc]=PAL[pal][CAP.indexOf(c)].split(','),ink=tinta(bg);return{bg,acc,ink,on:tinta(acc),ac2:mezcla(ink,acc,.5)}};
const viste=()=>{const m=mundo(cap),s=document.documentElement.style;for(const k of['bg','ink','acc','on'])s.setProperty('--'+k,m[k]);return m};
const ir=c=>{if(c===cap&&ir.ya)return;ir.ya=1;cap=c;const m=viste();Escena.go(FORMA[c],m);Escena.pal&&FORMA[c]==='nube'&&Escena.pal(m);$$('nav div a').forEach(a=>a.classList.toggle('on',a.hash==='#'+({b2b:'b2b',casos:'casos',gastro:'casos',archivo:'casos',ia:'ia',via:'trayectoria',form:'trayectoria',contacto:'contacto'}[c]||'')))};
$('pal').innerHTML=Object.entries(PAL).map(([n,p])=>`<button aria-label="Paleta ${n}" title="${n}" data-p="${n}" style="${['a','b','c','d'].map((v,i)=>`--${v}:${p[[0,3,2,6][i]].split(',')[0]}`).join(';')}"></button>`).join('');
const marca=()=>$$('#pal button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===pal));marca();
$('pal').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!matchMedia('(hover:hover)').matches&&!$('pal').classList.contains('ab')){$('pal').classList.add('ab');return}$('pal').classList.remove('ab');pal=b.dataset.p;try{localStorage.lfbE=pal}catch{}marca();Escena.pal(viste())};

/* ---------- datos ---------- */
const P=id=>PF.find(p=>p.id===id),src=n=>'img/'+n+'.jpg';
const CASOS=[
 {id:'ajf',t:'Productos AJF',p:'Modernizar la imagen de un fabricante de insumos agrícolas con más de 50 años: marca, web, landings y campañas.',r:'Del envase a la feria, una sola voz',im:['ajf-web','ajf-fachada','ajf-posts'],k:['#0c5538','#fff6e2','#f2b322','#10291d']},
 {id:'ajf',t:'Sulfega',p:'Un escudo para el cultivo. Una trama que forma cruces sanitarias y que funciona igual en una valla, un saco o una furgoneta.',r:'De la guía de marca a la carretera',im:['sulfega-valla','sulfega-stories','sulfega-flota'],k:['#df203b','#ffffff','#ffffff','#c4162f']},
 {id:'nesbo',t:'Nesbo Export',p:'Una exportadora de ajo y cebolla creada desde cero: marca, catálogo, packaging, web y desarrollo de negocio.',r:'Europa, Canadá, EE. UU., Emiratos y Brasil',im:['nesbo-cebolla','nesbo-tarjeta','nesbo-roja'],k:['#14747d','#ffffff','#e5b837','#0d3a3f']},
 {id:'capital',t:'Periodismo en el diario líder de Almería',p:'Más de seis años en La Voz de Almería y Cadena SER: cultura, entrevistas, reportajes, radio, edición web y redes. Y la gastronomía, contada desde las barras y las cocinas.',r:'La Voz de Almería · Cadena SER',im:['prensa-tony','prensa-tomate','prensa-landin'],k:['#fbf6ec','#1b1513','#e61636','#ffffff']}];
$('tr').insertAdjacentHTML('beforeend',CASOS.map((c,i)=>`<article class="cs cs-${c.id}" data-i="${i}"><div class="tx"><h3>${c.t}</h3><p>${c.p}</p><p class="rs">${c.r}</p><button data-open="${c.id}">Ver el caso</button></div><div class="im">${c.im.map(n=>`<img src="${src(n)}" alt="">`).join('')}</div></article>`).join(''));
// cada caso lleva los colores de su marca: [fondo, texto, botón, texto del botón]
$$('.cs').forEach((e,i)=>['--cb','--ci','--ca','--co'].forEach((v,n)=>e.style.setProperty(v,CASOS[i].k[n])));

const GR={b2b:['ajf','nesbo','hmclause','webs'],food:['nesbo','casi','lover','tribelli','biosabor','alejandro','pizzavega','gastro','capital'],rel:['gala','capital','landin','tomate','estefania','gastro']};
const FIL=[['todo','Todo'],['b2b','B2B'],['food','Alimentación y restauración'],['rel','Artículos y entrevistas']];
const ORD=['ajf','nesbo','gastro','hmclause','casi','tribelli','biosabor','alejandro','lover','pizzavega','capital','gala','landin','tomate','estefania','ecobanda','webs'].filter(P);
const foto=p=>p.img?[src(p.img[0][0]),'']:[src('logos/'+p.logo),'lg'];
$('fil').innerHTML=FIL.map(([k,n],i)=>`<button data-f="${k}" aria-pressed="${!i}">${n}</button>`).join('');
const lista=f=>{$('lista').innerHTML=ORD.filter(i=>f==='todo'||GR[f].includes(i)).map(i=>{const p=P(i),[u,c]=foto(p);return`<button class="li" data-open="${i}"><img class="th ${c}" src="${u}" alt="" loading="lazy"><b>${p.t}</b><span>${p.s}</span><i>${p.y||''}</i></button>`}).join('');if(!quieto)gsap.from('.li',{y:40,opacity:0,stagger:.035,duration:.6,ease:'power3.out',clearProps:'all'});ScrollTrigger.refresh()};
$('fil').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#fil button').forEach(x=>x.setAttribute('aria-pressed',x===b));lista(b.dataset.f)};

/* ficha */
const fi=$('fi');let act=0;
const ficha=i=>{act=(i+ORD.length)%ORD.length;const p=P(ORD[act]);$('fb').innerHTML=`<p><b>${p.y||''}</b></p><h3>${p.t}</h3><p>${p.s}</p><blockquote>«${p.idea}»</blockquote><div class="d2"><div><h4>El reto</h4><p>${p.reto}</p></div><div><h4>Lo que hice</h4><ul>${p.hice.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>${p.img?`<h4>Piezas</h4><div class="pz">${p.img.map(([f,c])=>`<figure><button aria-label="Ampliar: ${c}"><img src="${src(f)}" alt="${c}" loading="lazy"></button><figcaption>${c}</figcaption></figure>`).join('')}</div>`:''}<div class="d2">${p.res?`<div><h4>Resultado</h4><p>${p.res}</p></div>`:''}${p.rol?`<div><h4>Mi papel</h4><p>${p.rol}</p></div>`:''}</div>${p.links.length?`<h4>Verlo en vivo</h4><div class="dl">${p.links.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>`:''}`;fi.scrollTop=0;if(!fi.open){fi.showModal();lenis&&lenis.stop()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)ficha(ORD.indexOf(b.dataset.open))});
fi.addEventListener('close',()=>lenis&&lenis.start());fi.addEventListener('click',e=>{if(e.target===fi)return fi.close();const f=e.target.closest('.pz figure');f&&f.classList.toggle('big')});
fi.addEventListener('keydown',e=>{if(e.key==='ArrowRight')ficha(act+1);if(e.key==='ArrowLeft')ficha(act-1)});
$('fx').onclick=()=>fi.close();$('fp').onclick=()=>ficha(act-1);$('fn').onclick=()=>ficha(act+1);

/* mercados */
const MER=[['Europa',50,8,'Ventas en Europa y ferias en Madrid y Berlín.'],['Canadá',48,-82,'Apertura y gestión del canal, en trato directo con importadores.'],['EE. UU.',38,-88,'Apertura del canal con importadores y distribuidores.'],['Brasil',-14,-50,'Ajo y cebolla por contenedor marítimo.'],['Emiratos',25,52,'Operaciones por vía marítima para Oriente Medio.']];
$('mk').innerHTML=MER.map((m,i)=>`<button data-i="${i}">${m[0]}</button>`).join('');
let mAuto=!quieto,mi=0;const mer=i=>{mi=i;const m=MER[i];$$('#mk button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('mkt').textContent=m[3];Escena.mercado(m[1],m[2])};mer(0);
$('mk').onclick=e=>{const b=e.target.closest('button');if(b){mAuto=false;mer(+b.dataset.i)}};
setInterval(()=>{if(mAuto&&cap==='b2b'&&!document.hidden)mer((mi+1)%MER.length)},3600);

/* trayectoria y formación */
$('via').innerHTML=[
['2025 – hoy','Productos AJF','Responsable de marketing · Sevilla','Estrategia, marca, campañas y web de un fabricante de insumos agrícolas. Coordino diseño interno y proveedores.'],
['2021 – 2024','Nesbo Export','Cofundador y director de marketing y desarrollo empresarial','Marca, web, ferias y apertura de canal internacional para ajo y cebolla. Dos personas a mi cargo.'],
['2021','Onlinemente','Marketing, redes sociales y SEO · Almería','Más de 10 marcas, entre ellas Tribelli, Biosabor y Pizza Vega.'],
['2018 – 2021','El Gastrolopitecus','Comunicación gastronómica, autónomo','Blog propio, redes y servicios para hostelería.'],
['2018 – 2020','Fama Publicidad','Marketing, redes sociales, SEO y SEM · Almería','CASI, HM.Clause, Restaurante Alejandro, Tomate Lover y la campaña La Ecobanda para la Universidad de Almería.'],
['2015','Contraportada','Consultor de comunicación','Ayuntamiento de Almería y Patronato Municipal de Deportes: redes, notas de prensa y discursos.'],
['2012 – 2018','La Voz de Almería y Cadena SER','Redacción y social media','Edición web y redes, cultura, entrevistas y radio. Mentor de compañeros y becarios.']
].map(j=>`<article class="jb"><time>${j[0]}</time><div><h3>${j[1]}</h3><b>${j[2]}</b><p>${j[3]}</p></div></article>`).join('');
$('fo').innerHTML=[
['2006 – 2011','Licenciatura en Periodismo y Comunicación Social','Universidad Miguel Hernández, Elche'],['2012 – 2013','Máster en Gestión, Comunicación y Marketing Deportivo','ESCO Business School, Granada'],
['Dic. 2026','AI Fluency: Framework and foundations','Claude Academy, Anthropic'],['Nov. 2026','Introduction to Claude Cowork','Claude Academy, Anthropic'],['Nov. 2026','Claude 101','Claude Academy, Anthropic'],
['2024','Google Ads Search','Google Skillshop'],['2024','Google AI-Powered Ads','Google Skillshop'],['2021','Experto en SEO, Marketing','Webpositer Academy'],
['2016','Community Manager y Experto en Reputación Online','Escuela de Negocios y Dirección'],['2017','CAE, inglés C1','Cambridge']
].map(f=>`<article><time>${f[0]}</time><div><h3>${f[1]}</h3><p style="margin-top:10px">${f[2]}</p></div></article>`).join('');
$$('#fo article').slice(-2).forEach(a=>a.style.gridColumn=movil()?'':'span 6');

/* criterio */
const cri=$('cri'),crt=$('crt');let tocado=false;
const pon=v=>{cri.value=v;Escena.orden(v/100);crt.textContent=v<30?'Sin criterio: mucho ruido y ninguna idea.':v<75?'Con dirección: empieza a tener sentido.':'Con criterio: un mensaje que se entiende.'};pon(matchMedia('(prefers-reduced-motion:reduce)').matches?100:8);
cri.oninput=()=>{tocado=true;pon(+cri.value)};

/* email */
const aviso=t=>{const o=$('toast');o.textContent=t;o.classList.add('on');clearTimeout(aviso.h);aviso.h=setTimeout(()=>o.classList.remove('on'),2000)};
$('mail').onclick=()=>navigator.clipboard.writeText('luisfezbonilla@gmail.com').then(()=>aviso('Correo copiado'),()=>aviso('luisfezbonilla@gmail.com'));

/* ---------- scroll suave ---------- */
let lenis=null;
if(!quieto&&raton){lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const d=document.querySelector(a.hash);if(!d)return;e.preventDefault();lenis?lenis.scrollTo(d,{duration:1.6}):d.scrollIntoView({behavior:quieto?'auto':'smooth'})});

/* ---------- nombre elástico ---------- */
const NM=$$('.nm');NM.forEach(n=>n.innerHTML=[...n.textContent].map(c=>`<span>${c===' '?'&nbsp;':c}</span>`).join(''));
const letras=NM.map(n=>$$('span',n));
// anchura de partida de cada línea (LUIS, FERNÁNDEZ, BONILLA); el cuerpo lo marca la más larga
const BASE=[138,84,116,116];
const ajusta=()=>{const b=NM[1];b.style.fontSize='100px';letras.forEach((l,k)=>l.forEach(s=>s.style.setProperty('--w',BASE[k])));const w=letras[1].reduce((a,s)=>a+s.offsetWidth,0),W=innerWidth-2*parseFloat(getComputedStyle(b).left);let f=100*W/w*.985;if(!movil())f=Math.min(100*innerWidth*.585/w,innerHeight*.225);NM.forEach(n=>n.style.fontSize=f+'px');const R=document.documentElement.style;R.setProperty('--fs',f+'px');
 // la foto de Sevilla ocupa lo que le falta a LUIS para llegar al ancho de FERNÁNDEZ
 const an=k=>letras[k].reduce((a,s)=>a+s.offsetWidth,0),x0=parseFloat(getComputedStyle(b).left),lu=an(0)+f*.13;R.setProperty('--sx',x0+lu+'px');R.setProperty('--sw',Math.max(0,an(1)-lu-f*.02)+'px')};
document.fonts.ready.then(()=>{ajusta();ScrollTrigger.refresh()});addEventListener('resize',ajusta);ajusta();
if(!quieto){let X=innerWidth*.5,Y=innerHeight*.5,on=false;
 addEventListener('pointermove',e=>{X=e.clientX;Y=e.clientY;on=e.pointerType!=='touch'},{passive:true});
 const cur=letras.map((l,k)=>l.map(()=>BASE[k]));
 gsap.ticker.add(t=>{if(scrollY>innerHeight)return;letras.forEach((l,k)=>{if(k===3){l.forEach((s,i)=>s.style.setProperty('--w',cur[2][i].toFixed(1)));return}const n=l.length,r=NM[k].getBoundingClientRect(),paso=r.width/n;let g=l.map((_,i)=>{const c=r.left+paso*(i+.5),x=on?X:innerWidth*(.5+.5*Math.sin(t*.7+k*2));return Math.exp(-(((c-x)/(paso*1.5))**2))*(on?Math.exp(-(((Y-r.top-r.height/2)/(r.height*1.6))**2)):.75)});
  const m=g.reduce((a,b)=>a+b,0)/n;l.forEach((s,i)=>{const w=Math.max(55,Math.min(150,BASE[k]+(g[i]-m)*62));cur[k][i]+=(w-cur[k][i])*.12;s.style.setProperty('--w',cur[k][i].toFixed(1))})})});
 gsap.from('.nm.back span',{yPercent:120,rotate:12,stagger:.05,duration:1.3,ease:'expo.out',delay:.1});gsap.from('.nm.front',{opacity:0,duration:1,delay:1.4});gsap.from('.hero .in>*',{y:40,opacity:0,stagger:.12,duration:1,ease:'power3.out',delay:.6});
 // la foto entra, sigue al ratón y se deshace en puntos al bajar
 gsap.from('#yo img',{yPercent:18,opacity:0,duration:1.2,ease:'expo.out',delay:.25});
 gsap.fromTo('#yo',{'--r':'8px'},{'--r':'0px',ease:'none',scrollTrigger:{trigger:'.hero',start:'top top-=6%',end:()=>movil()?'60% top':'bottom 42%',scrub:true,onToggle:t=>$('yo').classList.toggle('pt',t.isActive||t.progress>0)}});
 if(raton)addEventListener('pointermove',e=>gsap.to('#yo img',{x:(e.clientX/innerWidth-.5)*-26,y:(e.clientY/innerHeight-.5)*-10,duration:.9,overwrite:'auto'}),{passive:true});
 gsap.from('.sev',{clipPath:'inset(0 100% 0 0 round 99px)',duration:1.2,ease:'expo.inOut',delay:.5});gsap.from('.rug',{xPercent:120,rotate:40,duration:1.3,ease:'back.out(1.3)',delay:.7});
 gsap.to('.sev',{x:()=>innerWidth*.5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 if(raton)addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;gsap.to('.sev img',{xPercent:x*-7,yPercent:y*-5,duration:.9,overwrite:'auto'});gsap.to('.rug img',{scale:1.12,xPercent:x*8,yPercent:y*6,duration:1.1,overwrite:'auto'})},{passive:true});
 gsap.to('.nm.f',{xPercent:14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});gsap.to('.nm.a',{xPercent:-45,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});gsap.to('.nm.b',{xPercent:45,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})}

/* ---------- casos en horizontal ---------- */
const mm=gsap.matchMedia();
mm.add('(min-width:821px)',()=>{const tr=$('tr'),d=()=>tr.scrollWidth-innerWidth;
 const an=gsap.to(tr,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'#casos',start:'top top',end:()=>'+='+d(),pin:true,scrub:quieto?true:.6,invalidateOnRefresh:true,anticipatePin:1}});
 if(!quieto)$$('.cs').forEach(c=>{gsap.fromTo(c,{rotateY:-24,scale:.86,transformPerspective:1500},{rotateY:14,scale:.94,ease:'none',keyframes:{'50%':{rotateY:0,scale:1}},scrollTrigger:{trigger:c,containerAnimation:an,start:'left right',end:'right left',scrub:true}});
  $$('.im img',c).forEach((m,i)=>gsap.fromTo(m,{x:[90,190,130][i],rotate:[2,-5,4][i]},{x:[-50,-130,-80][i],rotate:[-2,4,-4][i],ease:'none',scrollTrigger:{trigger:c,containerAnimation:an,start:'left right',end:'right left',scrub:true}}))})});
lista('todo');

/* ---------- capítulos ---------- */
$$('[data-w]').forEach(s=>ScrollTrigger.create({trigger:s,start:()=>movil()?'top 38%':'top 55%',end:()=>movil()?'bottom 38%':'bottom 55%',onToggle:x=>x.isActive&&ir(s.dataset.w)}));
gsap.to('#prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
ir('hero');
for(const [a,z] of[['#st','#b2b'],['.gg','#gastro'],['.her','#formacion']])ScrollTrigger.create({trigger:a,start:'top 72%',endTrigger:z,end:t=>a==='.her'?'bottom 12%':'bottom 38%',onToggle:x=>Escena.tenue(x.isActive)});

if(!quieto){
 const pal2=SplitText.create('#man',{type:'words',wordsClass:'w'}).words;
 gsap.fromTo(pal2,{opacity:.14,scaleY:.3,y:30},{opacity:1,scaleY:1,y:0,stagger:.12,ease:'power2.out',scrollTrigger:{trigger:'.mani',start:'top 40%',end:'bottom 115%',scrub:.4}});
 document.fonts.ready.then(()=>$$('h2:not(.glogo)').forEach(h=>{SplitText.create(h,{type:'words,chars',autoSplit:true,onSplit:s=>gsap.from(s.chars,{yPercent:110,rotate:()=>gsap.utils.random(-28,28),opacity:0,stagger:.018,duration:.95,ease:'back.out(1.7)',scrollTrigger:{trigger:h,start:'top 88%',toggleActions:'play none none none'}})})}));
 gsap.from('.glogo span',{clipPath:'inset(0 100% 0 0)',duration:1.8,ease:'power2.inOut',scrollTrigger:{trigger:'.glogo',start:'top 75%'}});
 $$('.lead').forEach(l=>gsap.from(l,{y:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:l,start:'top 90%'}}));
 for(const [s,v] of[['.how',{y:140,rotate:8}],['.iag',{y:120,rotateX:-40}],['#fo',{y:160,rotateX:-55,z:-200}]])ScrollTrigger.batch($$(s+' article'),{start:'top 94%',once:true,onEnter:b=>gsap.fromTo(b,{...v,opacity:0,transformPerspective:1300},{x:0,y:0,z:0,rotate:0,rotateX:0,opacity:1,stagger:.1,duration:1.1,ease:'expo.out'})});
 $$('.jb').forEach(j=>gsap.fromTo(j,{'--k':0},{'--k':1,ease:'none',scrollTrigger:{trigger:j,start:'top 85%',end:'top 45%',scrub:true}}));
 $$('.jb h3').forEach(h=>gsap.from(h,{x:-70,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 90%'}}));
 const nf=new Intl.NumberFormat('es-ES',{useGrouping:'always'});
 $$('[data-n]').forEach(b=>{const o={v:0},n=+b.dataset.n;gsap.to(o,{v:n,duration:1.8,ease:'power3.out',snap:{v:1},onUpdate:()=>b.textContent=(b.dataset.p||'')+nf.format(o.v)+(b.dataset.s||''),scrollTrigger:{trigger:b,start:'top 92%'}})});
 ScrollTrigger.create({trigger:'#pin',start:'top top',end:'bottom bottom',onUpdate:s=>{if(!tocado)pon(Math.round(8+Math.min(1,s.progress*1.35)*92))}});
 if(raton){
  // inclinación 3D
  $$('.iag article,#fo article,.how article').forEach(a=>{a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();gsap.to(a,{rotateY:((e.clientX-r.left)/r.width-.5)*16,rotateX:-((e.clientY-r.top)/r.height-.5)*16,scale:1.03,transformPerspective:900,duration:.4,overwrite:'auto'})});a.addEventListener('pointerleave',()=>gsap.to(a,{rotateX:0,rotateY:0,scale:1,duration:.9,ease:'elastic.out(1,.5)',overwrite:'auto'}))});
  $$('.btn').forEach(a=>{a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();gsap.to(a,{x:(e.clientX-r.left-r.width/2)*.28,y:(e.clientY-r.top-r.height/2)*.35,duration:.4})});a.addEventListener('pointerleave',()=>gsap.to(a,{x:0,y:0,duration:.8,ease:'elastic.out(1,.4)'}))});
 }}
// imagen que sigue al ratón en el archivo
if(raton){const fl=$('fl'),im=fl.firstChild,x=gsap.quickTo(fl,'x',{duration:.55,ease:'power3'}),y=gsap.quickTo(fl,'y',{duration:.55,ease:'power3'}),r=gsap.quickTo(fl,'rotate',{duration:.7}),k=gsap.quickTo(fl,'skewX',{duration:.5});let lx=0;
 $('lista').addEventListener('pointermove',e=>{const l=e.target.closest('.li');if(!l)return;const p=P(l.dataset.open),[u,c]=foto(p);if(fl.dataset.u!==u){fl.dataset.u=u;im.src=u;fl.className=c;if(!quieto)gsap.fromTo(im,{scale:1.35},{scale:1,duration:.7,ease:'power3.out'})}
  gsap.to(fl,{opacity:1,scale:1,duration:.3,overwrite:'auto'});const w=fl.offsetWidth,v=Math.max(-22,Math.min(22,e.clientX-lx));lx=e.clientX;x(Math.min(innerWidth-w-20,e.clientX+50));y(Math.max(10,Math.min(innerHeight-fl.offsetHeight-10,e.clientY-fl.offsetHeight/2)));if(!quieto){r(v*.7);k(-v*.6)}});
 $('lista').addEventListener('pointerleave',()=>gsap.to(fl,{opacity:0,scale:.7,duration:.3,overwrite:'auto'}))}

/* ---------- marcas con física ---------- */
const LG=[['ajf','Productos AJF'],['sulfega','Sulfega'],['nesbo','Nesbo Export'],['gastro','El Gastrolopitecus'],['casi','CASI'],['hmclause','HM.Clause'],['enza','Enza Zaden'],['tribelli','Tribelli'],['biosabor','Biosabor'],['tomatelover','Tomate Lover'],['alejandro','Restaurante Alejandro'],['pizzavega','Pizza Vega'],['lavoz','La Voz de Almería'],['ser','Cadena SER'],['fomento','Fomento Meridional']];
const caja=$('caja');caja.innerHTML=LG.map(([k,n])=>`<div class="tk" title="${n}"><img src="${src('logos/'+k)}" alt="${n}" draggable="false"></div>`).join('');
if(quieto){$('marcas').classList.add('quiet');$('mah').textContent='Clientes, medios y proyectos propios.'}
else{if(!raton)$('mah').textContent='Tócalas para que salten.';
 const {Engine,Bodies,Body,Composite,Constraint}=Matter,en=Engine.create({gravity:{y:1.1},enableSleeping:true}),tk=$$('.tk',caja);let B=[],Wl=[],vivo=false,cogido=null;
 const monta=()=>{const w=caja.clientWidth,h=caja.clientHeight,a=tk[0].offsetWidth,b=tk[0].offsetHeight;Composite.clear(en.world,false);
  Wl=[Bodies.rectangle(w/2,h+100-(movil()?70:10),w*3,200,{isStatic:true}),Bodies.rectangle(-100,h/2-600,200,h+3000,{isStatic:true}),Bodies.rectangle(w+100,h/2-600,200,h+3000,{isStatic:true})];
  B=tk.map((_,i)=>Bodies.rectangle(a*.7+Math.random()*(w-a*1.4),-120-i*(b*1.15),a,b,{chamfer:{radius:b*.26},restitution:.55,friction:.25,density:.0016,angle:(Math.random()-.5)*1.2}));Composite.add(en.world,[...Wl,...B])};
 const pinta=()=>B.forEach((o,i)=>tk[i].style.transform=`translate(${o.position.x-tk[i].offsetWidth/2}px,${o.position.y-tk[i].offsetHeight/2}px) rotate(${o.angle}rad)`);
 monta();pinta();let ini=false;
 ScrollTrigger.create({trigger:caja,start:'top 80%',end:'bottom top',onToggle:s=>{vivo=s.isActive;if(vivo&&!ini){ini=true;monta()}}});
 gsap.ticker.add((t,dt)=>{if(!vivo)return;const n=Math.max(1,Math.min(3,Math.round(dt/16.7)));for(let i=0;i<n;i++)Engine.update(en,16.6);pinta()});
 tk.forEach((e,i)=>e.addEventListener('pointerdown',v=>{const o=B[i];Matter.Sleeping.set(o,false);if(v.pointerType==='touch'){Body.setVelocity(o,{x:(Math.random()-.5)*14,y:-18});Body.setAngularVelocity(o,(Math.random()-.5)*.35);return}
  v.preventDefault();const r=caja.getBoundingClientRect(),p={x:v.clientX-r.left,y:v.clientY-r.top};cogido=Constraint.create({pointA:p,bodyB:o,pointB:{x:p.x-o.position.x,y:p.y-o.position.y},stiffness:.12,damping:.08,length:0});Composite.add(en.world,cogido)}));
 addEventListener('pointermove',v=>{if(!cogido)return;const r=caja.getBoundingClientRect();cogido.pointA={x:v.clientX-r.left,y:v.clientY-r.top};Matter.Sleeping.set(cogido.bodyB,false)});addEventListener('pointerup',()=>{if(cogido){Composite.remove(en.world,cogido);cogido=null}});
 let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ww){ww=innerWidth;monta()}})}
addEventListener('load',()=>ScrollTrigger.refresh());
}
