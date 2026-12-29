// Projekt und Über: Sätze leuchten beim Lesen auf, Bilder wechseln, Bögen schweben
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,alle=s=>[...document.querySelectorAll(s)],klemm=x=>Math.min(1,Math.max(0,x));
 const seh=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seh.unobserve(e.target)}}),{rootMargin:'0px 0px -12%'});alle('.felder li').forEach(e=>seh.observe(e));
 const kapitel=alle('.folge [id]:not(path)'),marken=alle('.rail .toc a');
 // Wörter einzeln fassen, Auszeichnungen wie kursiv bleiben erhalten
 const teile=n=>{[...n.childNodes].forEach(k=>{if(k.nodeType===3){const f=document.createDocumentFragment();k.data.split(/([ \n]+)/).forEach(w=>{if(!w)return;if(/^[ \n]+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='w';s.textContent=w;f.append(s)});k.replaceWith(f)}else if(k.nodeType===1)teile(k)})};
 const licht=still?[]:alle('.licht').map(e=>{teile(e);e.classList.add('wartet');return{e,w:[...e.querySelectorAll('.w')],n:-1}});
 const treib=still?[]:alle('[data-t]').map(e=>({e})),laeufe=still?[]:alle('.lauf').map(e=>({e,z:[...e.querySelectorAll('.zeile')],f:[...e.querySelectorAll('.vier figure')],r:[...e.querySelectorAll('.ringe g')],i:-2}));
 let y=scrollY,an=false,alt=0,kap=[],cur=-2;
 const mass=()=>{const h=o=>{let e=o.e,t=0;o.h=e.offsetHeight;while(e){t+=e.offsetTop;e=e.offsetParent}o.o=t};[...licht,...treib,...laeufe].forEach(h);kap=kapitel.map(e=>e.getBoundingClientRect().top+scrollY)};
 const bild=t=>{const H=innerHeight;y+=(scrollY-y)*(1-Math.exp(-Math.min(64,t-alt||16)/100));alt=t;if(Math.abs(scrollY-y)<.5)y=scrollY;
  let c=-1;kap.forEach((k,i)=>{if(k-scrollY<H*.5)c=i});if(c!==cur){cur=c;marken.forEach((m,i)=>{m.classList.toggle('on',i===c);i===c?m.setAttribute('aria-current','true'):m.removeAttribute('aria-current')})}
  for(const o of treib){const a=o.o-y;if(a<H*1.2&&a+o.h>-H*.2)o.e.style.setProperty('--t',klemm((H-a)/(H+o.h)).toFixed(4))}
  // am Seitenende ist früher Schluss mit Scrollen: die Zeile muss kurz davor ganz leuchten
  const unten=document.documentElement.scrollHeight-H;
  for(const o of licht){const von=o.o-H*.86,bis=Math.min(o.o+o.h*.6-H*.44,unten-H*.08),n=Math.round(klemm((y-von)/Math.max(1,bis-von))*o.w.length);if(n!==o.n){o.n=n;o.w.forEach((w,i)=>w.classList.toggle('an',i<n))}}
  for(const o of laeufe){const a=o.o-y;if(a>H*1.2||a+o.h<-H*.2)continue;// beginnt schon beim Hereinkommen und ist nach kurzem Halt fertig
   const p=klemm((H*.6-a)/(o.h-H+H*.4)),n=o.z.length,i=Math.min(n,Math.floor(p*(n+1)))-1;
   if(i!==o.i){o.i=i;o.z.forEach((z,j)=>{z.classList.toggle('an',j<=i);z.classList.toggle('jetzt',j===i)});const b=Math.max(0,i);o.f.forEach((f,j)=>{f.classList.toggle('an',j===b);f.classList.toggle('war',j<b)})}
   const k=klemm(p*1.08),s=1-k*k*(3-2*k);o.r.forEach((r,j)=>r.setAttribute('transform',`translate(${[-1,1,1,-1][j]*(70+s*76)} ${[-1,-1,1,1][j]*(70+s*76)}) rotate(${(j%2?1:-1)*s*160})`))}
  if(y!==scrollY)requestAnimationFrame(bild);else an=false};
 const weck=()=>{if(!an){an=true;alt=performance.now();requestAnimationFrame(bild)}};
 addEventListener('scroll',weck,{passive:true});leistung.vermessen(()=>{mass();weck()})})();
