document.documentElement.classList.add('js');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fein=matchMedia('(hover:hover) and (pointer:fine)').matches;
// Titel in Buchstaben teilen; Vorlesegeräte bekommen das ganze Wort
document.querySelectorAll('.mega').forEach(m=>{const w=m.textContent;m.textContent='';if(!m.closest('.ghost'))m.setAttribute('aria-label',w);
 [...w].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;s.style.setProperty('--i',i);s.setAttribute('aria-hidden','true');m.append(s)})});
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seen.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>seen.observe(e));
const chaps=[...document.querySelectorAll('.chap')],links=[...document.querySelectorAll('.toc a')],karten=[...document.querySelectorAll('.essay-card-image')];
const buehnen=[...document.querySelectorAll('.track')].map((t,i)=>({t,b:t.querySelector('.plate'),p:0,q:i?0:0,erste:!i}));
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
let mx=0,my=0,zx=0,zy=0,laeuft=false,letzt=0,start=0;
function ziel(o,h,jetzt){const r=o.t.getBoundingClientRect();o.nah=r.top<h*1.1&&r.bottom>-h*.1;
 const vor=o.erste?0:h,weg=Math.max(1,r.height-h-vor);
 return{p:klemm((-r.top-vor)/weg),q:o.erste?klemm((jetzt-start)/1700):klemm((-r.top-h*.18)/(h*.74))}}
function bild(jetzt){if(!start)start=jetzt;const h=innerHeight,dt=Math.min(64,jetzt-letzt||16);letzt=jetzt;const f=1-Math.exp(-dt/110);let offen=false,cur='';
 for(const c of chaps)if(c.getBoundingClientRect().top<(still?h*.5:-h*.5))cur='#'+c.id;
 for(const l of links){const on=l.hash===cur;if(l.classList.contains('on')!==on){l.classList.toggle('on',on);on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')}}
 zx+=(mx-zx)*f;window.zeiger=zx;zy+=(my-zy)*f;if(Math.abs(mx-zx)+Math.abs(my-zy)>.004)offen=true;
 for(const o of buehnen){const z=ziel(o,h,jetzt);
  if(!o.nah){o.p=z.p;o.q=z.q;continue}
  o.p+=(z.p-o.p)*f;o.q+=(z.q-o.q)*f;
  if(Math.abs(z.p-o.p)+Math.abs(z.q-o.q)>.0008||(o.erste&&z.q<1))offen=true;else{o.p=z.p;o.q=z.q}
  if(o.q>.55)o.b.classList.add('seen');
  const s=o.b.style;s.setProperty('--p',o.p.toFixed(4));s.setProperty('--q',o.q.toFixed(4));s.setProperty('--mx',zx.toFixed(3));s.setProperty('--my',zy.toFixed(3))}
 for(const k of karten){const r=k.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<h)k.style.setProperty('--k',klemm((h-r.top)/(h+r.height)).toFixed(4))}
 welt(h);
 if(offen)requestAnimationFrame(bild);else laeuft=false}
// Hintergrundwelt: gemalte Kuppel, danach zwei Landschaften, am Ende wieder die Kuppel
const W=document.querySelector('.welt').style,oben=s=>document.querySelector(s).getBoundingClientRect().top,sanft=x=>{x=klemm(x);return x*x*(3-2*x)};
function welt(h){const v=still?0:h,t=oben('#titelgeschichten')+v,z=oben('#zwischentoene')+v,k=oben('#kern')+v,y=scrollY;
 const ende=1-sanft((h*1.55-k)/(h*.45)),b=sanft((-t-h*.6)/(h*.5))*ende,l=sanft((h*.1-z)/(h*.4))*ende;
 W.setProperty('--b',b.toFixed(3));W.setProperty('--l',l.toFixed(3));
 const hz=still?.3:(k<h*1.6?.35+klemm((h*1.6-k)/(h*3.5))*.5:klemm(y/Math.max(1,y+t+h)));raum(hz,zx,zy,b<.999&&l<.999);
 W.setProperty('--bx',klemm(-t/Math.max(1,z-t)).toFixed(4));
 W.setProperty('--lx',klemm(-z/Math.max(1,k-z)).toFixed(4))}
function weck(){if(!laeuft){laeuft=true;letzt=performance.now();requestAnimationFrame(bild)}}
if(still){document.querySelectorAll('.plate').forEach(b=>b.classList.add('seen'));buehnen.length=0;karten.length=0}
addEventListener('scroll',weck,{passive:true});addEventListener('resize',weck);
if(fein&&!still)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;weck()},{passive:true});
weck();
document.querySelectorAll('.mob a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));

