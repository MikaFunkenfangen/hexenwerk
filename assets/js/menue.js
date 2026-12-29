// Menü: Siegel und Himmelsscheibe. Ohne JavaScript bleiben die einfachen Menüs der Seiten stehen
(()=>{const D=document,R=D.documentElement,start=!!D.getElementById('titelgeschichten'),hier=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'')+'.html',k=h=>start?'#'+h:'index.html#'+h;
 const P=[['Startseite',start?'#top':'index.html','kreis'],['Titelgeschichten',k('titelgeschichten'),'baldung'],['Zwischentöne',k('zwischentoene'),'goya'],['Fundstücke',k('fundstuecke'),'duerer'],['Im Kern',k('kern'),'trank'],['Archiv','archiv.html','seaspell'],['Projekt',k('projekt'),'morgan'],['Über','ueber.html','mika'],['Musikprojekt','https://www.mikamariamausshammer.com/musik/','fuller']],Z=['','I','II','III','IV','V','VI','VII','VIII'];
 // Startseite trägt statt einer Zahl einen Stern
 const stern='M0-26L5-9 18-18 9-5 26 0 9 5 18 18 5 9 0 26-5 9-18 18-9 5-26 0-9-5-18-18-5-9Z';
 const strahl=(n,a,b)=>{let d='';for(let i=0;i<n;i++){const w=i*2*Math.PI/n,c=Math.cos(w),s=Math.sin(w);d+=`M${(500+a*c).toFixed(1)} ${(500+a*s).toFixed(1)}L${(500+b*c).toFixed(1)} ${(500+b*s).toFixed(1)}`}return d};
 const quadrat=w=>`<rect x="21" y="21" width="58" height="58" transform="rotate(${w} 50 50)"/>`;
 const knopf=D.createElement('button');knopf.type='button';knopf.className='siegel';knopf.setAttribute('aria-expanded','false');knopf.setAttribute('aria-controls','menue');knopf.setAttribute('aria-label','Menü öffnen');
 knopf.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.500" stroke-width="1.500"/><g class="dreh"><circle cx="50" cy="50" r="45" stroke-width="3.500" stroke-dasharray=".8 3.912"/></g><g class="a">${quadrat(0)}${quadrat(45)}</g><g class="b">${quadrat(22.5)}${quadrat(67.5)}</g><circle class="kern" cx="50" cy="50" r="30"/><path class="kreuz" style="transform-origin:50px 50px" d="M39 39L61 61M61 39L39 61"/></svg><span class="wort" aria-hidden="true">Menü</span>`;
 const M=D.createElement('div');M.className='menue';M.id='menue';M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label','Menü');
 M.innerHTML=`<div class="menue-innen"><div class="scheibe" aria-hidden="true"><svg viewBox="0 0 1000 1000"><g class="netz"><path class="zug" pathLength="1" d="M500 20L915.700 740H84.300ZM500 980L84.300 260H915.700Z"/><path class="zug" pathLength="1" d="M20 500L740 84.300V915.700ZM980 500L260 915.700V84.300Z"/></g><circle class="zug" pathLength="1" cx="500" cy="500" r="480"/><circle class="zug" pathLength="1" cx="500" cy="500" r="385"/><circle class="zug" pathLength="1" cx="500" cy="500" r="325" stroke-width="3"/><g class="ring"><path d="${strahl(108,385,397)}"/><path d="${strahl(27,385,410)}"/>${Z.map((z,i)=>z?`<text class="zahl" x="932" y="514" transform="rotate(${i*40} 500 500)">${z}</text>`:`<path class="zahl stern" transform="translate(932 500)" d="${stern}"/>`).join('')}</g><path class="zeiger" d="M1000 484L972 500L1000 516Z"/></svg><div class="tondo"></div></div>
 <nav aria-label="Hauptmenü"><ol>${P.map((p,i)=>`<li${i==5?' class="neu"':''}><a style="--i:${i}" href="${p[1]}"${/^http/.test(p[1])?' target="_blank" rel="noopener"':''}${p[1]==hier?' aria-current="page"':''}><span aria-hidden="true">${Z[i]||`<svg viewBox="-28 -28 56 56"><path d="${stern}"/></svg>`}</span><b>${p[0]}${/^http/.test(p[1])?' ↗':''}</b>${p[1]==hier?'<small>hier</small>':''}</a></li>`).join('')}</ol><p class="klein"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></p></nav></div>`;
 const marke=D.createElement('a');marke.className='marke';marke.href=start?'#top':'index.html';marke.textContent='Hexenwerk';
 const skip=D.querySelector('.skip');skip?skip.after(knopf,M):D.body.prepend(knopf,M);if(D.querySelector('.mob'))M.after(marke);
 R.classList.add('mit-menue');
 const links=[...M.querySelectorAll('ol a')],liste=M.querySelector('ol'),ring=M.querySelector('.scheibe'),zahlen=[...M.querySelectorAll('.zahl')],tondo=M.querySelector('.tondo');
 let bilder=null,jetzt=-1,w=0;
 // Gemälde erst laden, wenn das Menü gebraucht wird
 const lade=()=>{if(bilder)return;bilder=P.map(p=>{const b=D.createElement('picture'),s=D.createElement('source'),i=new Image();s.type='image/avif';s.srcset=`assets/images/renaissance/menue/${p[2]}.avif`;i.alt='';i.decoding='async';b.append(s,i);tondo.append(b);i.src=`assets/images/renaissance/menue/${p[2]}.${p[2]=="fuller"?"png":"jpg"}`;return i})};
 const zeig=i=>{if(i===jetzt)return;let d=(-i*40-w)%360;if(d>180)d-=360;if(d<-180)d+=360;w+=d;jetzt=i;ring.style.setProperty('--w',w+'deg');[links,zahlen,bilder].forEach(l=>l.forEach((e,j)=>e.classList.toggle('da',j===i)))};
 const eigen=()=>{const s=P.findIndex(p=>p[1]===hier);if(s>=0)return s;const an=D.querySelector('.toc a.on');return start&&an?Math.max(0,P.findIndex(p=>p[1]===an.hash)):hier==='essay.html'||hier==='die-heckensitzende.html'||hier==='archiv-zwischentoene.html'?5:0};
 const rest=()=>[...D.body.children].filter(e=>e!==M&&e!==knopf&&!/SCRIPT/.test(e.tagName));
 let offen=false;
 const stell=(o,fokus)=>{if(o===offen)return;offen=o;if(o){lade();const i=eigen();if(jetzt<0){w=-i*40-150;ring.style.setProperty('--w',w+'deg');void ring.offsetWidth}zeig(i);M.scrollTop=0}
  R.classList.toggle('menue-offen',o);knopf.classList.remove('weg');knopf.setAttribute('aria-expanded',o);knopf.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');
  rest().forEach(e=>{if('inert' in e)e.inert=o});if(!o&&fokus)knopf.focus()};
 knopf.addEventListener('pointerenter',lade);knopf.addEventListener('focus',lade);
 knopf.addEventListener('click',()=>stell(!offen,true));
 links.forEach((a,i)=>{a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){liste.classList.add('zeigt');zeig(i)}});a.addEventListener('focus',()=>{if(offen)zeig(i)})});
 liste.addEventListener('pointerleave',()=>liste.classList.remove('zeigt'));
 M.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target==='_blank')return;stell(false);
  // Startseite: unter dem sich schließenden Menü sofort ganz nach oben, ohne lange Scrollfahrt
  if(a.getAttribute('href')==='#top'){e.preventDefault();R.style.scrollBehavior='auto';scrollTo(0,0);R.style.scrollBehavior='';history.replaceState(null,'',location.pathname+location.search)}});
 addEventListener('pageshow',e=>{if(e.persisted)stell(false)});
 addEventListener('keydown',e=>{if(!offen)return;if(e.key==='Escape')return stell(false,true);if(e.key!=='Tab')return;const a=[knopf,...M.querySelectorAll('a')],i=a.indexOf(D.activeElement);e.preventDefault();a[(i+(e.shiftKey?-1:1)+a.length)%a.length].focus({preventScroll:true})});
 // Handy: Siegel macht beim Lesen Platz und kommt beim Hochwischen wieder
 let alt=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-alt)<12)return;knopf.classList.toggle('weg',!offen&&y>alt&&y>200);alt=y},{passive:true})})();
