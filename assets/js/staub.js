// Goldstaub: schwebt langsam, reagiert auf Scrollen; näher = größer, weicher, schneller
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const wind=()=>window.zeiger||0;const c=document.querySelector('.staub'),g=c.getContext('2d');let B,Hh,d,T=[],ys=scrollY,schub=0,tz=0,an=true,nr=0;
 const korn=(kern,rand)=>{const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),v=x.createRadialGradient(32,32,0,32,32,32);v.addColorStop(0,kern);v.addColorStop(.18,rand);v.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=v;x.fillRect(0,0,64,64);return s};
 const scharf=korn('rgba(255,244,214,1)','rgba(255,206,130,.42)'),weich=korn('rgba(255,214,150,.5)','rgba(255,190,110,.3)');
 const mass=()=>{d=Math.min(devicePixelRatio||1,[1.5,1,.6][leistung.stufe]);B=innerWidth;Hh=innerHeight;c.width=B*d;c.height=Hh*d;const n=Math.round((B<861?55:150)*[1,.55,.25][leistung.stufe]);
  T=Array.from({length:n},()=>{const t=Math.pow(Math.random(),2.2);return{x:Math.random()*B,y:Math.random()*Hh,t,r:2.6+t*17,a:.55+Math.random()*.45-t*.3,f:Math.random()*6.28,v:.25+Math.random()*.6}})};
 const lauf=t=>{if(!an)return;leistung.takt(t);requestAnimationFrame(lauf);
  // schwächere Geräte: Staub nur bei jedem 2. bzw. 3. Bild neu zeichnen
  if(nr++%(leistung.stufe+1))return;const dt=Math.min(50,t-tz||16);tz=t;const y=scrollY;schub+=((y-ys)-schub)*.25;ys=y;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,B,Hh);
  for(const p of T){p.y-=(p.v*.012*dt)*(1+p.t*2)+schub*(.05+p.t*.55);p.x+=Math.sin(t*.00035*p.v+p.f)*.012*dt*(1+p.t*2)-wind()*p.t*.05*dt*.3;
   const m=30;if(p.y<-m)p.y=Hh+m;if(p.y>Hh+m)p.y=-m;if(p.x<-m)p.x=B+m;if(p.x>B+m)p.x=-m;
   g.globalAlpha=Math.max(0,p.a*(.6+.4*Math.sin(t*.0011*p.v+p.f*3)));const s=p.r*2;g.drawImage(p.t>.35?weich:scharf,p.x-p.r,p.y-p.r,s,s)}};
 mass();leistung.bei.push(mass);let bw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==bw||innerHeight>Hh+120){bw=innerWidth;mass()}});
 document.addEventListener('visibilitychange',()=>{const vor=an;an=!document.hidden;if(an&&!vor)requestAnimationFrame(lauf)});requestAnimationFrame(lauf)}
