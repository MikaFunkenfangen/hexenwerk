// Passt den Aufwand ans Gerät an. Stufe 0 = alles, 1 = ohne teure Beigaben, 2 = sparsam (z. B. Rechner ohne Grafikbeschleunigung).
// Erst ein Blick auf das Gerät, danach zählt nur noch, wie flüssig es wirklich läuft. Es wird nichts gespeichert oder übertragen.
window.leistung=(()=>{const wurzel=document.documentElement,L={stufe:0,bei:[]},n=navigator;
 L.setze=s=>{if(s<=L.stufe)return;L.stufe=Math.min(2,s);wurzel.classList.add('stufe-1');if(L.stufe>1)wurzel.classList.add('stufe-2');for(const f of L.bei)f(L.stufe)};
 try{const c=document.createElement('canvas'),g=c.getContext('webgl',{failIfMajorPerformanceCaveat:true});
  if(!g)L.setze(2);else{const e=g.getExtension('WEBGL_lose_context');e&&e.loseContext()}}catch(e){L.setze(2)}
 if((n.deviceMemory||8)<=2||(n.hardwareConcurrency||8)<=2||(n.connection&&n.connection.saveData))L.setze(1);
 let alt=0,D=[],schlecht=0,ab=performance.now()+2500;
 // wird vom Goldstaub bei jedem Bild aufgerufen
 L.takt=t=>{const d=t-alt;alt=t;if(L.stufe>1||t<ab||d>400||d<=0)return;D.push(d);if(D.length<30)return;
  D.sort((a,b)=>a-b);const mitte=D[15],gedrosselt=D[3]>31&&D[26]<36; // gleichmäßig 30 Bilder: Stromsparmodus, kein Ruckeln
  D=[];if(mitte>23&&!(gedrosselt&&L.stufe)){if(++schlecht>1){schlecht=0;ab=t+1200;L.setze(L.stufe+1)}}else schlecht=0};
 // Bilder ohne eingebaute Freistellung (ältere Safari-Versionen) bekommen eine Maske
 for(const b of document.querySelectorAll('.fig,.rauch')){const p=()=>{if(b.currentSrc&&!/\.avif/.test(b.currentSrc))b.classList.add('maske')};p();b.addEventListener('load',p)}
 // Lagen einmal vermessen statt bei jedem Bild
 L.vermessen=f=>{let w=false;const g=()=>{if(!w){w=true;requestAnimationFrame(()=>{w=false;f()})}};f();addEventListener('resize',g);addEventListener('load',g);document.fonts&&document.fonts.ready.then(g);
  if(window.ResizeObserver)new ResizeObserver(g).observe(document.body);else setInterval(g,1500)};
 return L})();
