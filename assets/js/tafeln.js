// --e: Lage einer Tafel im Fenster, 1 = kommt von unten, 0 = Mitte, -1 = verschwindet oben
(()=>{const T=[...document.querySelectorAll('#titelgeschichten .essay-card')].map(el=>({el,e:null})),berg=document.querySelector('.archiv .welt');
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let an=false,alt=0;
const lauf=t=>{const h=innerHeight,f=1-Math.exp(-Math.min(64,t-alt||16)/90);alt=t;let offen=false;
 // offsetTop statt Bildschirmlage, damit die eigene Verschiebung nicht mitgemessen wird
 for(const k of T){const p=k.el.parentElement.getBoundingClientRect().top+k.el.offsetTop-k.el.parentElement.offsetTop,H=k.el.offsetHeight,
  z=Math.max(-1,Math.min(1,(p+H/2-h/2)/((h+H)/2)));
  k.e=k.e===null?z:k.e+(z-k.e)*f;if(Math.abs(z-k.e)>.001)offen=true;else k.e=z;k.el.style.setProperty('--e',k.e.toFixed(4))}
 if(berg)berg.style.setProperty('--bx',(scrollY/Math.max(1,document.documentElement.scrollHeight-h)).toFixed(4));
 if(offen)requestAnimationFrame(lauf);else an=false};
const weck=()=>{if(!an){an=true;alt=performance.now();requestAnimationFrame(lauf)}};
addEventListener('scroll',weck,{passive:true});addEventListener('resize',weck);weck()})();
// Rückweg aus dem Archiv: sofort zur Archiv-Tafel springen, ohne lange Scrollfahrt
if(location.hash==='#zum-archiv'){const hin=()=>document.getElementById('zum-archiv')?.scrollIntoView({behavior:'instant',block:'center'});
 let ruhig=true;for(const n of['wheel','touchstart','keydown','pointerdown'])addEventListener(n,()=>{ruhig=false},{once:true,passive:true});
 hin();document.fonts.ready.then(()=>ruhig&&hin());addEventListener('load',()=>requestAnimationFrame(()=>ruhig&&hin()))}
