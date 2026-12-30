// Schluss der Startseite: Vor der Kuppel (raum.js) steigen Kopf, Mittelstück und Fuß einer Blockflöte auf und schrauben sich beim Scrollen zusammen.
// Zuerst liegt die Kuppel im Dunkeln. Je näher sich die Teile kommen, desto heller wird sie. Ist die Flöte ganz, lässt sich
// „Agony of the Flower“ (2:03 bis 2:35) abspielen: Grifflöcher und Licht folgen der wirklichen Lautstärke.
// Ohne Grafikbeschleunigung läuft dieselbe Bewegung mit vorgerechneten Ansichten der Flöte.
(()=>{const D=document,q=s=>D.querySelector(s),A=q('.einklang');if(!A)return;
const B=q('.ek-buehne'),UE=q('#ek-titel'),L=q('.ek-licht'),l=L.getContext('2d'),N=[...D.querySelectorAll('.ek-teile li')],K=q('.ek-spiel'),Z=q('.lauf-ring'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,F=FLOETE,PI=Math.PI,
 klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sanft=x=>{x=klemm(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,
 // Lautstärke des Liedes, zehnmal je Sekunde gemessen
 PEGEL='01223221278555468666556667776665565444555554466667787787754567754444565544344333453343466575555555565455545554545555686767545776767655579765555665544555546554333333366677669868676777676554545344332321254567757789667556565567865766666654454445665676988988888877655676645556444554333356544445553398754434443332111121100000',
 MITTE=[114,354,546],LAENGE=[228,279,127],
 // Anfang je Teil: Ort im Bild (Anteil von Breite und Höhe, unten am Rand), Tiefe in mm, Neigung, Schwenk, Drehung um die eigene Achse
 FREI=[[.40,.95,90,.95,-.75,-5.4],[.63,1.10,-60,-.7,.62,4.2],[.83,.90,170,1.25,.7,-6.6]],FREI_HOCH=[[.24,.84,70,.8,-.6,-5.4],[.60,.98,-60,-.75,.6,4.2],[.84,.58,110,1.1,.7,-6.6]];
let ul='',C=q('.ek-floete'),b=0,h=0,dp=1,o=0,male=null,blatt=null,g2=null,p=0,ziel=0,e=0,roll=0,vr=0,zieh=null,an=false,alt=0,skala=1,langsam=0,ruhig=0,da=false,uhr=0,pegel=0,glut=new Float32Array(8),neu=true;
// Lage der drei Teile für Fortschritt p; V = sichtbare Höhe in mm
const lage=()=>{const hoch=b<h*.8,quer=h<500,lang=hoch?Math.min(h*.62,b*1.42):Math.min(b*.76,h*1.5),V=610*h/lang,dist=V/(2*Math.tan(.21)),mm=V/h,tilt=hoch?-1.0:.27,
 cx=(hoch?.52:quer?.6:.57)*b,cy=(hoch?.51:quer?.5:.53)*h,T=F.mal(F.schieb((cx-b/2)*mm,(h/2-cy)*mm,-dist),F.mal(F.dz(tilt),F.dy(.12*(1-sanft((p-.7)/.3))))),ct=Math.cos(tilt),st=Math.sin(tilt),
 fuegen=sanft((p-.40)/.34),ganz=sanft((p-.72)/.28)*2*PI+roll,teil=[0,1,2].map(k=>{const f=1-sanft((p-k*.045)/.5),a=(hoch?FREI_HOCH:FREI)[k],w=still?0:Math.sin(uhr*.0007+k*2.1)*f,luft=(k-1)*46*(1-fuegen),spin=k===1?0:(k?1:-1)*(1-fuegen)*4*PI,m=MITTE[k]-305,
  X=(a[0]*b-cx)*mm-m*ct,Y=(cy-a[1]*h)*mm-m*st;return{x:m+(X*ct+Y*st)*f+luft,y:(Y*ct-X*st)*f+w*6,z:a[2]*f,a:a[3]*f+w*.06,b:a[4]*f,r:a[5]*f+spin+ganz}});
 return{hoch,quer,V,dist,mm,tilt,cx,cy,T,teil,pr:F.blick(b,h),licht:sanft((p-.5)/.2)*(1-.8*sanft((p-.74)/.2)),G:teil.map((t,k)=>F.mal(T,F.mal(F.schieb(t.x,t.y,t.z),F.mal(F.dz(t.a),F.mal(F.dy(t.b),F.mal(F.dx(PI/2+t.r),F.schieb(-MITTE[k],0,0)))))))}};
const ort=(S,k)=>{const m=S.G[k],c=MITTE[k],X=m[0]*c+m[12],Y=m[1]*c+m[13],W=S.dist/-(m[2]*c+m[14]);return[b/2+X*W/S.mm,h/2-Y*W/S.mm,W]};
const messen=()=>{b=B.clientWidth;h=B.clientHeight;if(!b)return;let t=0,x=A;while(x){t+=x.offsetTop;x=x.offsetParent}o=t;const f=Math.min(devicePixelRatio||1,leistung.stufe?1.25:2,Math.sqrt(3.2e6/(b*h)))*skala,X=Math.round(b*f),Y=Math.round(h*f);if(C.width!==X||C.height!==Y){C.width=X;C.height=Y}dp=X/b;L.width=240;L.height=Math.max(60,Math.round(240*h/b));neu=true;wecke()};
const ansichten=S=>{g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,C.width,C.height);for(const k of[1,0,2]){const t=S.teil[k],[x,y,W]=ort(S,k),n=blatt.reihen,i=((Math.round(t.r/(2*PI)*n)%n)+n)%n,s=W/S.mm*dp/blatt.mm,[u,br]=blatt.x[k];
  g2.setTransform(Math.cos(S.tilt+t.a)*s*Math.cos(t.b),-Math.sin(S.tilt+t.a)*s*Math.cos(t.b),Math.sin(S.tilt+t.a)*s,Math.cos(S.tilt+t.a)*s,x*dp,y*dp);const q=blatt.bild.naturalWidth/1400;g2.drawImage(blatt.bild,u*q,i*blatt.hoch*q,br*q,blatt.hoch*q,-blatt.m[k],-blatt.hoch/2,br,blatt.hoch)}
 if(pegel>.02&&p>.99){g2.globalCompositeOperation='lighter';[270,305,343,388,424,458].forEach((z,i)=>{const c=(z-305)/S.mm,x=(S.cx+c*Math.cos(S.tilt))*dp,y=(S.cy-c*Math.sin(S.tilt))*dp,r=9/S.mm*dp,v=g2.createRadialGradient(x,y,0,x,y,r);g2.setTransform(1,0,0,1,0,0);v.addColorStop(0,`rgba(255,196,96,${Math.min(.9,glut[i+1]*1.1)})`);v.addColorStop(1,'rgba(255,150,50,0)');g2.fillStyle=v;g2.fillRect(x-r,y-r,2*r,2*r)});g2.globalCompositeOperation='source-over'}};
// Dunkelheit vor der Kuppel, um die Flöte herum aufgehellt; klein gerechnet und weich vergrößert. Beim Zusammenfinden weicht sie zurück
const nacht=S=>{const w=L.width,H=L.height,x=S.cx/b*w,y=(S.cy/h-.08)*H,d=Math.hypot(w,H),q=sanft((p-.3)/.66),k=klemm(q+pegel*.3,0,1.25),a=n=>Math.max(0,n).toFixed(3);l.clearRect(0,0,w,H);
 let v=l.createRadialGradient(x,y,0,x,y,d*(.5+.2*k));v.addColorStop(0,`rgba(22,14,8,${a(.66-.40*k)})`);v.addColorStop(.45,`rgba(17,11,7,${a(.76-.34*k)})`);v.addColorStop(1,`rgba(12,9,7,${a(.88-.16*k)})`);l.fillStyle=v;l.fillRect(0,0,w,H);
 v=l.createRadialGradient(x,y,0,x,y,d*.42);v.addColorStop(0,`rgba(255,190,110,${a(.09*q+.16*pegel)})`);v.addColorStop(1,'rgba(255,170,90,0)');l.fillStyle=v;l.fillRect(0,0,w,H)};
const T=new Audio;T.preload='none';T.src='assets/ton/agony-of-the-flower.m4a';let will=false,blende=0;
const zeig=()=>{K.classList.toggle('an',will);K.setAttribute('aria-pressed',will);K.setAttribute('aria-label',will?'Agony of the Flower anhalten':'Agony of the Flower abspielen')};
// Auf iPhone und iPad lässt sich die Lautstärke nicht von der Seite ändern: Bleibt sie stehen, hält das Lied sofort an
const halt=()=>{if(!will)return;will=false;zeig();clearInterval(blende);const aus=()=>{clearInterval(blende);T.pause();T.volume=1},leiser=()=>{const v=T.volume;if(v<=.06)return aus();T.volume=v-.05;if(T.volume>v-.01)aus()};blende=setInterval(leiser,25);leiser()};
// Hält das Gerät das Lied selbst an (Anruf, Kopfhörer), zeigt der Knopf es an
T.addEventListener('pause',()=>{if(will&&!T.ended){will=false;clearInterval(blende);zeig()}});
K.addEventListener('click',()=>{if(will)return halt();clearInterval(blende);T.volume=1;will=true;zeig();const r=T.play();if(r)r.catch(()=>{will=false;zeig()});wecke()});
T.addEventListener('ended',()=>{will=false;T.currentTime=0;zeig()});D.addEventListener('visibilitychange',()=>{if(D.hidden)halt()});addEventListener('pagehide',()=>T.pause());
const klang=dt=>{const t=T.currentTime*10,i=Math.floor(t),z=will&&!T.paused?mix(+PEGEL[i]||0,+PEGEL[i+1]||0,t-i)/9:0;pegel+=(z-pegel)*(1-Math.exp(-dt/90));if(pegel<.004)pegel=0;
 // Griffe wechseln mit dem Klang: offene Löcher glühen, gedeckte glimmen nur
 const offen=will?1+Math.round(pegel*6+Math.sin(Math.floor(t/3)*2.4)*1.6):0,ruhe=.05*sanft((p-.8)/.2);for(let k=0;k<8;k++){const w=ruhe+pegel*(k===0?.5:8-k<=offen?1.25:.16);glut[k]+=(w-glut[k])*(1-Math.exp(-dt/110))}
 if(will&&T.duration)Z.style.setProperty('--z',(T.currentTime/T.duration).toFixed(4))};
const bild=t=>{const dt=Math.min(60,t-alt||16);alt=t;uhr+=dt;p=still?1:p+(ziel-p)*(1-Math.exp(-dt/120));if(Math.abs(ziel-p)<.0004)p=ziel;
 if(!zieh&&(vr||roll)){roll+=vr*dt;vr*=Math.exp(-dt/420);if(Math.abs(vr)<2e-5)vr=0;if(!vr){const n=Math.round(roll/6.2832)*6.2832;roll+=(n-roll)*(1-Math.exp(-dt/900));if(Math.abs(n-roll)<.002)roll=0}}
 klang(dt);
 const S=lage();nacht(S);const l=(Math.round(p*60)/60).toFixed(3);if(l!==ul)UE.style.setProperty('--l',ul=l);
 if(male)male(S,glut,0);else if(blatt)ansichten(S);
 const weg=1-sanft((p-.9)/.1)*.12;N.forEach((n,k)=>{const[x,y]=ort(S,k),w=n.offsetWidth,z=n.offsetHeight,r=S.teil[k].a+S.tilt,f=1-sanft((p-k*.035)/.44),dick=30/S.mm,X=S.hoch?(k===2?x-dick-14-w:x+dick+10):x-w/2,Y=S.hoch?y-z/2-(k?0:8):y+dick+Math.abs(Math.sin(r))*LAENGE[k]*.5/S.mm*f+12;n.style.transform=`translate(${klemm(X,12,b-w-12).toFixed(1)}px,${klemm(Y,0,h-z-8).toFixed(1)}px)`;n.style.opacity=weg});
 B.classList.toggle('eins',p>.86);
 if(male&&!still){if(dt>38&&dt<60&&p!==ziel&&t>ruhig){if(++langsam>16&&skala>.6){langsam=0;skala*=.72;messen()}}else langsam=Math.max(0,langsam-.2)}
 const lebt=da&&!still;if(da&&(p!==ziel||zieh||vr||roll||pegel||will||lebt||neu)){neu=false;blatt&&p===ziel&&!zieh&&!vr?setTimeout(()=>requestAnimationFrame(bild),45):requestAnimationFrame(bild)}else an=false};
const wecke=()=>{const y=scrollY-o,ende=A.offsetHeight-h;da=y>-h*.05&&y<ende+2||still&&Math.abs(y)<h;
 // erst wird es in der Kuppel dunkel, dann zeigt sich die Szene; am Ende umgekehrt
 const aus=(y-ende+h*.48)/(h*.47);e=still?1:sanft(y/(h*.2))*(1-sanft((aus-.5)/.5));const innen=still?1:sanft((y-h*.13)/(h*.24))*(1-sanft(aus/.55));B.style.setProperty('--e',e.toFixed(3));B.style.setProperty('--i',innen.toFixed(3));B.classList.toggle('fern',!still&&e<.003);B.classList.toggle('blass',innen<.35);if(innen<.35)halt();
 ziel=still?1:klemm((y-h*.16)/Math.max(1,ende-h*.96));if(!da)p=ziel;if(da&&!an){an=true;alt=performance.now();requestAnimationFrame(bild)}};
const greifbar=C=>{C.addEventListener('pointerdown',v=>{zieh=[v.clientY,v.clientX,v.timeStamp];C.setPointerCapture(v.pointerId);wecke()});C.addEventListener('pointermove',v=>{if(!zieh)return;const k=((b<h*.8?0:v.clientY-zieh[0])+(b<h*.8?v.clientX-zieh[1]:0))*.012,dt=Math.max(8,v.timeStamp-zieh[2]);roll+=k;vr=k/dt;zieh=[v.clientY,v.clientX,v.timeStamp];wecke()});for(const n of['pointerup','pointercancel'])C.addEventListener(n,()=>{zieh=null;wecke()});};greifbar(C);
addEventListener('scroll',wecke,{passive:true});
const start=()=>{const sparsam=()=>{g2=C.getContext('2d');const i=new Image;i.onload=()=>{blatt={bild:i,...ANSICHT};neu=true;wecke()};i.onerror=()=>{if(!/png$/.test(i.src))i.src='assets/images/floete/ansichten.png'};i.src='assets/images/floete/ansichten.avif'};
 if(leistung.stufe>1||/ansichten/.test(location.search))return sparsam();const H=new Image;H.onload=()=>{try{male=F.maler(C,H)}catch(x){male=null}if(!male){const n=C.cloneNode();C.replaceWith(n);C=n;greifbar(C);messen();return sparsam()}neu=true;ruhig=performance.now()+2500;wecke()};H.src='assets/images/floete/holz.jpg'};
// 16 Ansichten je Teil, gerechnet mit demselben Modell; Maße des Bilderbogens
const ANSICHT={reihen:16,hoch:112,mm:2,x:[[0,480],[480,640],[1120,280]],m:[240,320,140]};
window.EINKLANG={stand:()=>({p,ziel,e,male:!!male,blatt:!!blatt,skala,pegel,o}),ton:T,ANSICHT};
leistung.vermessen(messen);
if(window.IntersectionObserver)new IntersectionObserver((v,O)=>{if(v.some(x=>x.isIntersecting)){O.disconnect();start()}},{rootMargin:'250% 0px'}).observe(A);else start()})();
