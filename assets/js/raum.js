// Echter Raum aus einem Foto: Gewölbe und Kuppel werden als Modell (Wände, Tonnengewölbe, Abschluss)
// berechnet und das Foto vom Aufnahmepunkt aus daraufgeworfen. So entsteht beim Fahren echte Tiefe.
// Die Kamera schwebt unter der Decke nach vorn und hebt den Blick; der Altar kommt nie ins Bild.
window.raum=(()=>{const c=document.querySelector('.raum'),foto=document.querySelector('.raum-foto'),wurzel=c.parentElement.style;
 // Sparstufe: statt des berechneten Raums fährt das fertige Foto heran
 const ruhig=z=>wurzel.setProperty('--hz',z.toFixed(4));if(leistung.stufe>1)return ruhig;const bild=new Image();bild.fetchPriority='low';
 const g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return ruhig;
 const V='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
 const F=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D t;uniform vec3 k;uniform vec4 b; // b: Bildwinkel quer, Bildwinkel hoch, Neigung, Drehung
 const float SP=2.35,EN=8.35;const vec2 VP=vec2(.503,.705);
 void main(){
  float cr=cos(b.w),sr=sin(b.w),cn=cos(b.z),sn=sin(b.z);
  vec2 m=vec2(v.x*b.x,v.y*b.y);m=vec2(m.x*cr-m.y*sr,m.x*sr+m.y*cr);
  vec3 d=vec3(m.x,m.y*cn+sn,cn-m.y*sn);                  // Blick nach oben ins Gewölbe
  float s=d.z>.001?(EN-k.z)/d.z:1e3;                     // Kuppel hinter dem letzten Bogen
  float w=(sign(d.x)-k.x)/(abs(d.x)<1e-4?1e-4:d.x);      // Seitenwände
  if(w>0.&&k.y+d.y*w<SP)s=min(s,w);
  vec2 o=vec2(k.x,k.y-SP),e=d.xy;                        // Tonnengewölbe, Radius 1
  float A=dot(e,e),B=dot(o,e),C=dot(o,o)-1.,D=B*B-A*C;
  if(D>0.&&A>1e-6){float r=(-B+sqrt(D))/A;if(r>0.&&k.y+d.y*r>=SP)s=min(s,r);}
  vec3 p=k+d*s;vec2 q=p.xy/p.z;                          // zurück ins Foto (nur dessen obere 43,2 %)
  vec2 uv=clamp(vec2(VP.x+q.x/1.1222,(VP.y-q.y)/.432),.002,.998);
  vec3 f=texture2D(t,uv).rgb;
  float l=dot(f,vec3(.3,.59,.11));
  f=mix(vec3(l),f,.55);
  f=pow(f,vec3(1.42))*.86;
  float tiefe=clamp((p.z-k.z)/5.,0.,1.);
  f*=mix(vec3(.40,.46,.52),vec3(1.16,1.07,.9),tiefe);    // vorn kühler Schatten, hinten warmes Licht
  vec3 z=normalize(vec3(-k.x,3.3-k.y,EN-k.z)),r=normalize(d);float n=max(0.,1.-dot(r,z));
  vec2 a=vec2(r.x-z.x,r.y-z.y);float w2=atan(a.x,a.y);
  float strahl=.5+.5*sin(w2*11.+k.z*1.3)*sin(w2*19.-k.z*2.1); // Lichtstrahlen wandern mit der Fahrt
  f+=vec3(.30,.27,.21)*exp(-n*34.)+vec3(.15,.135,.11)*strahl*exp(-n*7.)*(1.-exp(-n*70.))+vec3(.03,.032,.034)*tiefe;
  f*=1.-.32*dot(v*.7,v*.7);
  gl_FragColor=vec4(f,1.);}`;
 const sh=(a,q)=>{const s=g.createShader(a);g.shaderSource(s,q);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(s));return s};
 const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,F));g.linkProgram(p);
 if(!g.getProgramParameter(p,g.LINK_STATUS))return ruhig;
 g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 const uk=g.getUniformLocation(p,'k'),ub=g.getUniformLocation(p,'b');let bereit=false,alt='',letzt=[0,0,0,1];
 const male=(z,x,y,an)=>{letzt=[z,x,y,an];if(leistung.stufe>1)return ruhig(z);if(!bereit||!an)return;const d=Math.min(devicePixelRatio||1,leistung.stufe?.8:1.5),b=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d),n=[z.toFixed(4),x.toFixed(3),y.toFixed(3),b,h].join();
  if(n===alt)return;alt=n;if(c.width!==b||c.height!==h){c.width=b;c.height=h;g.viewport(0,0,b,h)}
  const ar=b/h,H=ar<1?.33:.24,kz=(ar<1?2.9:1.9)+z*(ar<1?2.7:3.5),ky=.03+z*.32-y*.05;
  g.uniform3f(uk,x*.14+Math.sin(z*5)*.1,ky,kz);
  // untere Bildkante liegt immer knapp unter den Kuppelfenstern
  g.uniform4f(ub,H*ar,H,Math.atan((2.74-ky)/(8.35-kz))+Math.atan(H),(z-.4)*.2+x*.012);g.drawArrays(g.TRIANGLES,0,3)};
 const lade=()=>{try{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,bild);
  for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
  bereit=true;male(...letzt);c.classList.add('da')}catch(e){console.warn('Raum: Foto nicht nutzbar',e)}};
 c.addEventListener('webglcontextlost',()=>{bereit=false;c.classList.remove('da')});
 // großes Foto erst laden, wenn das ruhige Ersatzbild schon steht
 leistung.bei.push(n=>{if(n>1){bereit=false;c.classList.remove('da');const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext();ruhig(letzt[0])}else{alt='';male(...letzt)}});
 const hol=()=>{if(leistung.stufe>1)return;const avif=/\.avif/.test(foto.currentSrc),gross=!leistung.stufe&&Math.max(innerWidth,innerHeight)*(devicePixelRatio||1)>1500&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096;
  bild.onload=()=>{if(leistung.stufe<2)lade()};bild.src=foto.dataset.raum+(gross?'':'-klein')+(avif?'.avif':'.jpg')};
 foto.complete?hol():(foto.addEventListener('load',hol,{once:true}),foto.addEventListener('error',hol,{once:true}));
 return male})();
