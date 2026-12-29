// --e: Lage einer Tafel im Fenster, 1 = kommt von unten, 0 = Mitte, -1 = verschwindet oben
(()=>{const T=[...document.querySelectorAll('#titelgeschichten .essay-card')].map(el=>({el,e:null})),berg=document.querySelector('.archiv .welt');
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let an=false,alt=0;
let ganz=1;const mass=()=>{for(const k of T){const p=k.el.parentElement;k.o=p.getBoundingClientRect().top+scrollY+k.el.offsetTop-p.offsetTop;k.h=k.el.offsetHeight}ganz=document.documentElement.scrollHeight;weck()};
const lauf=t=>{const h=innerHeight,y=scrollY,f=1-Math.exp(-Math.min(64,t-alt||16)/90);alt=t;let offen=false;
 // offsetTop statt Bildschirmlage, damit die eigene Verschiebung nicht mitgemessen wird
 for(const k of T){const p=k.o-y,H=k.h,
  z=Math.max(-1,Math.min(1,(p+H/2-h/2)/((h+H)/2)));
  k.e=k.e===null?z:k.e+(z-k.e)*f;if(Math.abs(z-k.e)>.001)offen=true;else k.e=z;const w=k.e.toFixed(4);if(w!==k.w){k.w=w;k.el.style.setProperty('--e',w)}}
 if(berg)berg.style.setProperty('--bx',(scrollY/Math.max(1,ganz-h)).toFixed(4));
 if(offen)requestAnimationFrame(lauf);else an=false};
const weck=()=>{if(!an){an=true;alt=performance.now();requestAnimationFrame(lauf)}};
addEventListener('scroll',weck,{passive:true});leistung.vermessen(mass)})();
// Rückweg aus dem Archiv: sofort zur Archiv-Tafel springen, ohne lange Scrollfahrt
if(/^#zum-archiv(-zwischentoene|-fundstuecke)?$/.test(location.hash)){const hin=()=>{const z=document.getElementById(location.hash.slice(1));z&&z.scrollIntoView({behavior:'instant',block:'center'})};
 let ruhig=true;for(const n of['wheel','touchstart','keydown','pointerdown'])addEventListener(n,()=>{ruhig=false},{once:true,passive:true});
 hin();document.fonts.ready.then(()=>ruhig&&hin());addEventListener('load',()=>requestAnimationFrame(()=>ruhig&&hin()))}
