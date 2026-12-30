document.documentElement.classList.add('js');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fein=matchMedia('(hover:hover) and (pointer:fine)').matches;
// Titel in Buchstaben teilen; Vorlesegeräte bekommen das ganze Wort
// jeder Buchstabe bekommt seinen Ton zwischen den beiden Farben des Gemäldes (--c1, --c2 in folge.css)
document.querySelectorAll('.mega').forEach(m=>{const w=m.textContent,st=getComputedStyle(m),z=n=>(st.getPropertyValue(n).match(/[0-9a-f]{2}/gi)||[]).map(x=>parseInt(x,16)),A=z('--c1'),B=z('--c2');m.style.setProperty('--n',w.length-1);m.textContent='';if(!m.closest('.ghost'))m.setAttribute('aria-label',w);
 [...w].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;s.style.setProperty('--i',i);if(A.length===3&&B.length===3)s.style.setProperty('--c','rgb('+A.map((v,k)=>Math.round(v+(B[k]-v)*i/Math.max(1,w.length-1)))+')');s.setAttribute('aria-hidden','true');m.append(s)})});
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seen.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>seen.observe(e));
const chaps=[...document.querySelectorAll('.chap')],links=[...document.querySelectorAll('.toc a')],karten=[...document.querySelectorAll('.essay-card-image')];
const buehnen=[...document.querySelectorAll('.track')].map((t,i)=>({t,b:t.querySelector('.plate'),p:0,q:i?0:0,erste:!i}));
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// Auftakt: erst wenn das Titelgemälde wirklich da ist, glüht es auf; der Raum dahinter bleibt bis dahin dunkel (Klasse auftakt)
let auf=0;const held=buehnen[0].b,wurzel=document.documentElement,frei=()=>wurzel.classList.remove('auftakt'),
 warte=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]),
 da=b=>new Promise(r=>{const f=()=>b.decode?b.decode().then(r,r):r();if(b.complete)f();else{b.addEventListener('load',f,{once:true});b.addEventListener('error',r,{once:true})}});
warte(Promise.all([...held.querySelectorAll('.grund,.fig')].map(da)),9000).then(()=>{if(still)return frei();auf=performance.now();weck();setTimeout(frei,1100)});
warte(document.fonts&&document.fonts.load?document.fonts.load('40px Hermis').catch(()=>{}):Promise.resolve(),3000).then(()=>held.classList.add('seen'));
// wer gleich weiter unten einsteigt oder schon scrollt, braucht den Hintergrund sofort
const tiefer=()=>{if(scrollY>innerHeight*.6){frei();removeEventListener('scroll',tiefer)}};addEventListener('scroll',tiefer,{passive:true});tiefer();
let mx=0,my=0,zx=0,zy=0,laeuft=false,letzt=0,start=0;
// Alle Lagen im Dokument, einmal vermessen; beim Scrollen wird nur noch gerechnet
const hoehe=e=>e.getBoundingClientRect().top+scrollY;let M=null;
function vermessen(){const id=s=>hoehe(document.querySelector(s));
 for(const o of buehnen){o.o=hoehe(o.t);o.h=o.t.offsetHeight}
 M={kap:chaps.map(hoehe),kar:karten.map(k=>[hoehe(k.parentElement.parentElement)+k.parentElement.offsetTop-k.parentElement.parentElement.offsetTop,k.parentElement.offsetHeight]),t:id('#titelgeschichten'),z:id('#zwischentoene'),k:id('#kern'),e:id('#ausblick'),u:document.documentElement.scrollHeight,p:id('#projekt')};weck()}
// schreibt nur, was sich geändert hat
const setz=(o,n,w)=>{const s=o._s||(o._s={});if(s[n]!==w){s[n]=w;o.style.setProperty(n,w)}},an=(e,n,w)=>{if(e.classList.contains(n)!==w)e.classList.toggle(n,w)};
function ziel(o,h,y,jetzt){const top=o.o-y;o.nah=top<h*1.1&&top+o.h>-h*.1;
 const vor=o.erste?0:h,weg=Math.max(1,o.h-h-vor);
 return{p:klemm((-top-vor)/weg),q:o.erste?(auf?klemm((jetzt-auf)/1300):0):klemm((-top-h*.18)/(h*.74))}}
function bild(jetzt){if(!start)start=jetzt;const h=innerHeight,y=scrollY,dt=Math.min(64,jetzt-letzt||16);letzt=jetzt;const f=1-Math.exp(-dt/110);let offen=false,cur='';
 chaps.forEach((c,i)=>{if(M.kap[i]-y<(still?h*.5:-h*.5))cur='#'+c.id});
 for(const l of links){const on=l.hash===cur;if(l.classList.contains('on')!==on){l.classList.toggle('on',on);on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')}}
 zx+=(mx-zx)*f;window.zeiger=zx;zy+=(my-zy)*f;if(Math.abs(mx-zx)+Math.abs(my-zy)>.004)offen=true;
 for(const o of buehnen){const z=ziel(o,h,y,jetzt);
  if(!o.nah){o.p=z.p;o.q=z.q;an(o.b,'fern',true);continue}
  o.p+=(z.p-o.p)*f;o.q+=(z.q-o.q)*f;
  if(Math.abs(z.p-o.p)+Math.abs(z.q-o.q)>.0008||(o.erste&&z.q<1))offen=true;else{o.p=z.p;o.q=z.q}
  if(o.q>.55)an(o.b,'seen',true);
  // noch nicht aufgeglüht oder schon ausgeblendet: gar nicht zeichnen
  an(o.b,'fern',!o.erste&&o.q<.002||o.t.id!=='kern'&&o.p>.999);
  setz(o.b,'--p',o.p.toFixed(4));setz(o.b,'--q',o.q.toFixed(4));setz(o.b,'--mx',zx.toFixed(3));setz(o.b,'--my',zy.toFixed(3))}
 karten.forEach((k,i)=>{const[o,g]=M.kar[i],t=o-y;if(t+g>0&&t<h)setz(k,'--k',klemm((h-t)/(h+g)).toFixed(4))});
 welt(h,y);
 if(offen)requestAnimationFrame(bild);else laeuft=false}
// Hintergrundwelt: Raum, danach zwei Landschaften (die zweite trägt auch die Hexe im Kern), im Ausblick wieder der Raum
const W=document.querySelector('.welt'),berge=W.querySelector('.berge'),land=W.querySelector('.land'),saal=[W.querySelector('.raum'),W.querySelector('.raum-foto')],sanft=x=>{x=klemm(x);return x*x*(3-2*x)};
function welt(h,y){const v=still?0:h,t=M.t-y+v,z=M.z-y+v,k=M.k-y+v,a=M.e-y;
 const ende=1-sanft((h*.95-a)/(h*.55)),b=sanft((-t-h*.6)/(h*.5))*ende,l=sanft((h*.1-z)/(h*.4))*ende,frei=b<.999&&l<.999;
 setz(W,'--b',b.toFixed(3));setz(W,'--l',l.toFixed(3));an(berge,'aus',b<.002||l>.999);an(land,'aus',l<.002);for(const e of saal)an(e,'aus',!frei);
 // Kamerafahrt: im Projektteil einmal ganz auf die Kuppel zu, am Seitenende noch einmal langsam bis hinauf in die Laterne
 const hz=still?.08:(a<h?klemm(.16+(h-a)/Math.max(1,M.u-M.e)*.84):y<M.p-h*.75?klemm(y/Math.max(1,M.p-h*.75))*.06:.06+klemm((y-M.p+h*.75)/Math.max(1,M.t-M.p+h*1.25))*.94);if(frei)raum(hz,zx,zy,true);
 setz(W,'--bx',klemm(-t/Math.max(1,z-t)).toFixed(4));
 setz(W,'--lx',(klemm(-z/Math.max(1,a-z))*(innerWidth<h?.62:.4)).toFixed(4))}
function weck(){if(!laeuft){laeuft=true;letzt=performance.now();requestAnimationFrame(bild)}}
if(still){document.querySelectorAll('.plate').forEach(b=>b.classList.add('seen'));buehnen.length=0;karten.length=0}
addEventListener('scroll',weck,{passive:true});
if(fein&&!still)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;weck()},{passive:true});
leistung.vermessen(vermessen);
document.querySelectorAll('.mob a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));

