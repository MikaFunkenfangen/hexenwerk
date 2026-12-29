// Reise durch vier römische Kuppeln. Jede Aufnahme zeigt eine Kuppel senkrecht von unten. Bögen, Trommel, Kuppelschale
// und Laterne werden als Körper berechnet und das Foto vom Aufnahmepunkt aus daraufgeworfen: So entsteht beim Fahren echte Tiefe.
// Die Kamera steigt auf, schwebt durch die Öffnung im Scheitel und ist in der nächsten Kuppel.
window.raum=(()=>{const c=document.querySelector('.raum'),foto=document.querySelector('.raum-foto'),welt=c.parentElement;
 // je Kuppel: Mitte im Foto (x,y), Seitenverhältnis | Höhe der Bögen, Ansatz der Schale, Höhe der Schale, Radius der Öffnung (Kuppelradius = 1)
 const K=[{m:[.4906,.502],a:4/3,g:[2.68,3.72,1,.35]},{m:[.5015,.517],a:1.504,g:[.6,.6,1.3,.3]},{m:[.4965,.459],a:1.504,g:[.95,1.67,1.6,.245]},{m:[.506,.497],a:1.5,g:[.6,.6,1.9,.28]}],T=.55,LAENGE=3.72;
 for(const k of K)k.o=k.g[1]+k.g[2]*Math.sqrt(1-k.g[3]*k.g[3]); // Höhe der Öffnung
 const rest=i=>K[i].g[3]/1.25,klemm=x=>Math.min(1,Math.max(0,x)),weich=(a,b,x)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)};
 // Fortschritt 0…1 → Kuppel i, Anteil u, Höhe der Kamera; am Übergang schließt die nächste Kuppel nahtlos an
 const ort=z=>{const t=klemm(z)*LAENGE,i=Math.min(3,Math.floor(t)),u=t-i,start=K[i].o+(i?rest(i-1):0),D=start*Math.exp(-Math.log(start/rest(i))*(.3*u+.7*u*u));return{t,i,u,D,h:K[i].o-D}};
 const sicht=ar=>Math.min(.37,.64/ar);

 // Sparstufe: dieselbe Reise mit fertigen Fotos – die vordere Kuppel hat ein Loch, dahinter wächst die nächste heran
 let lagen=null;
 const ruhig=z=>{if(!lagen){const endung=/\.avif/.test(foto.currentSrc)?'.avif':'.jpg';welt.classList.add('reise');
   // je Kuppel zwei Lagen: Schale mit Loch und darüber die Laterne, die sich beim Näherkommen öffnet
   const lage=(i,l)=>{const e=new Image();e.alt='';e.className='kuppel';e.decoding='async';e.hidden=true;e.style.zIndex=8-i*2+l;e.dataset.src=foto.dataset.raum+(i+1)+'-klein'+endung;c.parentNode.insertBefore(e,c);return e};
   lagen=K.map((k,i)=>i<3?[lage(i,0),lage(i,1)]:[lage(i,0)])}
  const b=welt.clientWidth,h=welt.clientHeight,p=ort(z),H=T*1.12/sicht(b/h)*h;
  lagen.forEach((L,i)=>{const k=K[i],vorn=i===p.i,D=vorn?p.D:k.o+p.D,offen=vorn?weich(.4,.78,p.u):0;L.forEach((e,l)=>{const da=(vorn||i===p.i+1)&&!(l&&offen>=1);if(e.hidden===da)e.hidden=!da;if(!da)return;if(!e.src)e.src=e.dataset.src;
   if(e.H!==H+b){e.H=H+b;const t=e.style,o=k.m[0]*100+'% '+k.m[1]*100+'%';t.width=H*k.a+'px';t.height=H+'px';t.left=b/2-k.m[0]*H*k.a+'px';t.top=h/2-k.m[1]*H+'px';t.transformOrigin=o;
    if(i<3){const r=k.g[3]/k.o/T*H/2;if(l)t.webkitClipPath=t.clipPath=`circle(${r.toFixed(1)}px at ${o})`;else t.webkitMaskImage=t.maskImage=`radial-gradient(circle at ${o},transparent ${(r*.96).toFixed(1)}px,#000 ${r.toFixed(1)}px)`}}
   if(l)e.style.opacity=(1-offen).toFixed(3);
   e.style.transform=`rotate(${(Math.sin(Math.PI*p.t)*9).toFixed(3)}deg) scale(${(k.o/D).toFixed(4)})`})})};
 if(leistung.stufe>1)return ruhig;
 const wahl={alpha:false,antialias:false,powerPreference:'low-power'},g2=c.getContext('webgl2',wahl),g=g2||c.getContext('webgl',wahl);if(!g)return ruhig;
 const V='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
 const F=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D ta,tb;uniform vec4 ga,gb;uniform vec3 ma,mb,k;uniform vec4 b;uniform vec4 w; // k: Kamera, b: Bildwinkel, Neigung, Drehung; w: Öffnungshöhe a, b, Durchblick, Lichtschein
 // trifft Bögen (Kegel), Trommel (Zylinder), Schale (Ellipsoid) oder Laterne; l = Anteil Öffnung
 vec3 treff(vec3 o,vec3 d,vec4 g,float oh,out float l){
  float A=max(dot(d.xy,d.xy),1e-7),B=dot(o.xy,d.xy),C=dot(o.xy,o.xy),y=(o.z-g.y)/g.z,e=d.z/g.z;
  float a=A+e*e,q=B+y*e,s=(-q+sqrt(max(q*q-a*(C+y*y-1.),0.)))/a;vec3 p=o+d*s;l=0.;
  if(p.z<g.y){s=(-B+sqrt(max(B*B-A*(C-1.),0.)))/A;p=o+d*s;
   if(p.z<g.x){float n=.8,h=g.x+n-o.z;a=d.z*d.z-n*n*A;q=-h*d.z-n*n*B;s=(h*h-n*n*C)/max(-q+sqrt(max(q*q-a*(h*h-n*n*C),0.)),1e-4);p=o+d*s;}}
  else{float r=length(p.xy);l=1.-smoothstep(g.w*.965,g.w*.995,r);
   if(r<g.w){s=(-B+sqrt(max(B*B-A*(C-g.w*g.w),0.)))/A;s=min(s,(oh+g.w*.45-o.z)/d.z);p=o+d*s;}}
  return p;}
 vec3 bild(sampler2D t,vec3 p,vec3 m){vec2 q=p.xy/max(p.z,.05)/1.1,u=vec2(m.x+q.x/m.z,m.y-q.y);u=1.-abs(1.-mod(u,2.));return texture2D(t,clamp(u,.002,.998)).rgb;}
 float ferne(vec3 p,vec3 o){return mix(.62,1.1,smoothstep(.1,2.6,length(p-o)));}
 void main(){
  float cr=cos(b.w),sr=sin(b.w);vec2 m=vec2(v.x*b.x,v.y*b.y);
  vec3 d=normalize(vec3(m.x*cr-m.y*sr,m.x*sr+m.y*cr,1.));d=normalize(vec3(d.x+b.z*d.z,d.y+b.z*.6*d.z,d.z));
  float la,lb;vec3 o=vec3(k.xy,k.z-w.x),p=treff(k,d,ga,w.x,la),n=treff(o,d,gb,w.y,lb);
  vec3 fa=bild(ta,p,ma)*ferne(p,k),fb=bild(tb,n,mb)*ferne(n,o);
  vec3 z=vec3(-k.xy,w.x-k.z);float s=z.z/max(d.z,.05),r=length(d.xy*s+k.xy)/ga.w; // Abstand zur Öffnung
  vec3 f=mix(fa,fb,la*w.z);
  f*=1.-.55*w.z*smoothstep(1.35,1.,r)*step(1.,r);                 // Schattenkante am Rand der Öffnung
  f+=vec3(.34,.29,.21)*w.w*(exp(-r*r*.55)*.55+exp(-r*.75)*.34);    // Licht fällt durch die Öffnung
  f*=1.-.3*dot(v*.72,v*.72);
  gl_FragColor=vec4(f,1.);}`;
 const sh=(a,q)=>{const s=g.createShader(a);g.shaderSource(s,q);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(s));return s};
 const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,F));g.bindAttribLocation(p,0,'a');g.linkProgram(p);
 if(!g.getProgramParameter(p,g.LINK_STATUS))return ruhig;
 g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const U={};for(const n of['ta','tb','ga','gb','ma','mb','k','b','w'])U[n]=g.getUniformLocation(p,n);g.uniform1i(U.ta,0);g.uniform1i(U.tb,1);
 const tex=[];let alt='',letzt=[0,0,0,1],weg=false;
 const male=(z,x,y,an)=>{letzt=[z,x,y,an];if(leistung.stufe>1)return ruhig(z);if(weg||!tex[0]||!an)return;
  // was noch nicht geladen ist, wird auch nicht betreten
  let da=0;while(da<3&&tex[da+1])da++;z=Math.min(z,(da+(da<3?.5:1))/LAENGE);
  const d=Math.min(devicePixelRatio||1,leistung.stufe?.8:1.5),b=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d),n=[z.toFixed(5),x.toFixed(3),y.toFixed(3),b,h,da].join();
  if(n===alt)return;alt=n;if(c.width!==b||c.height!==h){c.width=b;c.height=h;g.viewport(0,0,b,h)}
  const ar=b/h,H=sicht(ar),q=ort(z),i=q.i,j=Math.min(3,i+1),A=K[i],B=K[j],schmal=Math.min(1,ar*1.1),frei=.1+.9*Math.sin(Math.PI*q.u)*Math.min(1,q.D/A.o*1.5),t=q.t;
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex[i]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tex[j]||tex[i]);
  g.uniform4f(U.ga,...A.g);g.uniform4f(U.gb,...B.g);g.uniform3f(U.ma,...A.m,A.a);g.uniform3f(U.mb,...B.m,B.a);
  g.uniform3f(U.k,(Math.sin(t*2.6+.6)*.3*schmal+x*.16)*frei,(Math.cos(t*2.1)*.26-y*.14)*frei,q.h);
  g.uniform4f(U.b,H*ar,H,Math.sin(Math.PI*q.u)*(i%2?-.11:.11)*schmal,Math.sin(Math.PI*t)*.34);
  g.uniform4f(U.w,A.o,B.o,i<3&&tex[j]?weich(.4,.78,q.u):0,(i?weich(0,.3,q.u):1)*(1-weich(.62,1,q.u)));
  g.drawArrays(g.TRIANGLES,0,3)};
 const lade=(i,b)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,b);
  if(g2)g.generateMipmap(g.TEXTURE_2D);for(const[a,w]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g2?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,w);
  tex[i]=t;alt='';male(...letzt);if(!i)c.classList.add('da')};
 c.addEventListener('webglcontextlost',()=>{weg=true;c.classList.remove('da')});
 leistung.bei.push(n=>{if(n>1){weg=true;c.classList.remove('da');const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext();ruhig(letzt[0])}else{alt='';male(...letzt)}});
 // die Kuppeln nacheinander holen; entpackt wird, wo möglich, neben dem Seitenaufbau
 const hol=i=>{if(i>3||weg)return;const avif=/\.avif/.test(foto.currentSrc),gross=!leistung.stufe&&Math.max(innerWidth,innerHeight)*(devicePixelRatio||1)>1500&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096,b=new Image();b.fetchPriority='low';
  const fertig=q=>{if(weg)return;try{lade(i,q);q.close&&q.close()}catch(e){console.warn('Raum: Foto nicht nutzbar',e);return}setTimeout(()=>hol(i+1),120)};
  b.onload=()=>{window.createImageBitmap?createImageBitmap(b).then(fertig,()=>fertig(b)):fertig(b)};b.src=foto.dataset.raum+(i+1)+(gross?'':'-klein')+(avif?'.avif':'.jpg')};
 const los=()=>hol(0);foto.complete?los():(foto.addEventListener('load',los,{once:true}),foto.addEventListener('error',los,{once:true}));
 return male})();
