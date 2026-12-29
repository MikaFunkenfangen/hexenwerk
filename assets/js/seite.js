// Unterseiten: Fahrt durch Raum oder Landschaft, schwebendes Bild im Kopf, Einblenden der Texte
document.documentElement.classList.add('js');
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fein=matchMedia('(hover:hover) and (pointer:fine)').matches,
 klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),kopf=document.querySelector('.kopf'),W=document.querySelector('.welt'),luecken=document.querySelectorAll('.essay-fullbleed'),beide=luecken.length&&W.querySelector('.land')&&W.querySelector('.berge');
 const seh=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seh.unobserve(e.target)}}),{rootMargin:'0px 0px -6%'});
 document.querySelectorAll('.rv').forEach(e=>seh.observe(e));requestAnimationFrame(()=>kopf.classList.add('seen'));
 const wechsel=document.querySelector('[data-wechsel]');let wo=0;
 let mx=0,my=0,zx=0,zy=0,y=scrollY,an=false,alt=0,ganz=1,lo=0;
 const bild=t=>{const h=innerHeight,f=1-Math.exp(-Math.min(64,t-alt||16)/110);alt=t;
  if(still)y=0;else{y+=(scrollY-y)*f;if(Math.abs(scrollY-y)<.5)y=scrollY}
  zx+=(mx-zx)*f;zy+=(my-zy)*f;window.zeiger=zx;
  const k=klemm(y/Math.max(1,ganz-h)),s=W.style;
  window.raum&&raum(still?.2:k*.85,zx,zy,true);s.setProperty('--bx',k.toFixed(4));s.setProperty('--lx',k.toFixed(4));
  if(beide){s.setProperty('--b',klemm((h*1.7-lo+scrollY)/(h*.5)).toFixed(3))}
  if(wechsel)s.setProperty(wechsel.dataset.wechsel,klemm((h*1.05-wo+scrollY)/(h*.6)).toFixed(3));
  kopf.style.setProperty('--p',still?0:klemm(y/h).toFixed(4));kopf.style.setProperty('--mx',zx.toFixed(3));kopf.style.setProperty('--my',zy.toFixed(3));
  if((!still&&y!==scrollY)||Math.abs(mx-zx)+Math.abs(my-zy)>.004)requestAnimationFrame(bild);else an=false};
 const weck=()=>{if(!an){an=true;alt=performance.now();requestAnimationFrame(bild)}};
 addEventListener('scroll',weck,{passive:true});
 if(fein&&!still)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;weck()},{passive:true});
 leistung.vermessen(()=>{ganz=document.documentElement.scrollHeight;if(wechsel)wo=wechsel.getBoundingClientRect().top+scrollY;if(beide)lo=luecken[luecken.length-1].getBoundingClientRect().top+scrollY;weck()})})();
