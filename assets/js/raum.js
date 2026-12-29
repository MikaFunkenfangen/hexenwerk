// Blick in die Kuppel des Petersdoms: ein einziges Foto, zerlegt in seine vier großen Flächen (Pfeiler, Wand, Gewölbe, Kuppel).
// Für jede Fläche wird die Bewegung einer echten Kamera berechnet (Homografie). Nahes zieht schneller vorbei als Fernes,
// gerade Linien bleiben gerade. Das übernimmt die Grafikkarte über CSS, deshalb läuft es überall gleich.
window.raum=(()=>{const halle=document.querySelector('.raum'),foto=document.querySelector('.raum-foto'),welt=halle.parentElement;
 // Fläche: [Bild, Abstand als Ebene im Raum (1/Tiefe = a + b·x + c·y), Umriss im Foto]; Maße in einem Foto von 1500 × 855
 const F=[['hinten',[.088,0,.064]],
  ['vorn',[.0062,.1516,-.291],[[738,-1],[676,315],[740,312],[800,322],[850,340],[885,352],[930,375],[980,398],[1010,417],[1060,455],[1084,474],[1110,500],[1300,300],[1500,-1]]],
  ['vorn',[.0023,.344,-.0646],[[1501,-1],[1452,-1],[1240,281],[1228,305],[1061,551],[1116,567],[1147,691],[1114,725],[1185,749],[1185,770],[1212,787],[1190,806],[1237,856],[1501,856]]],
  ['vorn',[.162,-.5,-.05],[[-1,-1],[749,-1],[737,60],[732,85],[717,150],[695,250],[676,315],[658,380],[641,427],[611,418],[607,440],[600,462],[579,476],[572,482],[558,520],[547,521],[530,561],[518,600],[503,650],[488,700],[469,750],[452,800],[436,856],[-1,856]]]];
 const mal=(A,B)=>[0,1,2].map(i=>[0,1,2].map(j=>A[i][0]*B[0][j]+A[i][1]*B[1][j]+A[i][2]*B[2][j])),eins=v=>{const l=Math.hypot(v[0],v[1],v[2]);return v.map(x=>x/l)},
  kreuz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>a+(b-a)*t,weich=t=>t*t*(3-2*t);
 let lagen=null,alt='',letzt=[0,0,0,true],groesse='';
 const male=(z,x,y,an)=>{letzt=[z,x,y,an];if(!lagen||!an)return;const b=welt.clientWidth,h=welt.clientHeight,n=[z.toFixed(5),x.toFixed(3),y.toFixed(3),b,h].join();if(n===alt)return;alt=n;
  const ar=b/h,hoch=ar<1,e=weich(Math.min(1,Math.max(0,z)))*.5+z*.5,s=Math.sin(Math.PI*z);
  // Kamera: hebt ab, gleitet auf die Kuppel zu und blickt dabei vom Gewölbe über den Fensterkranz hinauf in die Laterne
  const H=Math.min(hoch?mix(.385,.29,e):mix(.31,.225,e),.56/ar),T=[-.35*e+.12*s+x*.12,-.25*s+y*.08,1.3*e];
  let qx=mix(hoch?.2:.13,-.005,weich(Math.min(1,z*1.5)))-.05*s,qy=mix(-.2,-.17,z)+.13*s;qy=Math.max(-.51+H,Math.min(.265-H,qy));
  const w=.088+.064*qy,f=eins([qx/w-T[0],qy/w-T[1],1/w-T[2]]),roll=mix(.05,-.09,e);let r=eins(kreuz([0,1,0],f)),u=kreuz(f,r);
  const cr=Math.cos(roll),sr=Math.sin(roll);[r,u]=[r.map((v,i)=>v*cr+u[i]*sr),u.map((v,i)=>v*cr-r[i]*sr)];
  const k=h/2/H,B=1.5*h/2/(hoch?.36:.27)*(leistung.stufe>1?.6:1),E=B*.57,g=B+'/'+E;
  if(g!==groesse){groesse=g;for(const l of lagen){l.style.width=B+'px';l.style.height=E+'px'}}
  const S=mal([[k,0,b/2],[0,k,h/2],[0,0,1]],[r,u,f]),A=[[1.5/B,0,-.75],[0,.855/E,-.562],[0,0,1]];
  lagen.forEach((l,i)=>{const[a,bx,cy]=F[i][1],N=[bx,cy,a],M=mal(mal(S,[0,1,2].map(p=>[0,1,2].map(q=>(p===q?1:0)-T[p]*N[q]))),A),t=M[2][2],m=(p,q)=>(M[p][q]/t).toFixed(9);
   l.style.transform=`matrix3d(${m(0,0)},${m(1,0)},0,${m(2,0)},${m(0,1)},${m(1,1)},0,${m(2,1)},0,0,1,0,${m(0,2)},${m(1,2)},0,1)`})};
 // Lagen erst zeigen, wenn beide Bilder da sind; bis dahin steht das ganze Foto
 const bau=()=>{const klein=leistung.stufe||Math.max(innerWidth,innerHeight)*(devicePixelRatio||1)<=1100,endung=(klein?'-klein':'')+(/\.avif/.test(foto.currentSrc)?'.avif':'.jpg');
  const L=F.map(([n,,P])=>{const e=new Image();e.alt='';e.decoding='async';e.fetchPriority='low';e.className='flaeche';if(P)e.style.webkitClipPath=e.style.clipPath='polygon('+P.map(p=>(p[0]/15).toFixed(2)+'% '+(p[1]/8.55).toFixed(2)+'%').join()+')';e.src=foto.dataset.raum+n+endung;halle.appendChild(e);return e});
  let da=0;const fertig=()=>{if(++da===L.length){lagen=L;male(...letzt);halle.classList.add('da')}};for(const e of L)e.complete?fertig():(e.onload=fertig)};
 leistung.bei.push(()=>{alt='';male(...letzt)});
 foto.complete?bau():(foto.addEventListener('load',bau,{once:true}),foto.addEventListener('error',bau,{once:true}));
 return male})();
