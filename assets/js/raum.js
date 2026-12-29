// Echter Raum aus einem Foto: Das Kirchenschiff wird als Modell (Wände, Tonnengewölbe, Abschluss)
// berechnet und das Foto vom Aufnahmepunkt aus daraufgeworfen. So entsteht beim Fahren echte Tiefe.
window.raum=(()=>{const c=document.querySelector('.raum'),bild=document.querySelector('.raum-foto');
 const g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return()=>{};
 const V='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
 const F=`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec3 k;uniform float ar;
 const float SP=2.35,EN=9.4;const vec2 VP=vec2(.503,.705);
 void main(){
  vec3 d=vec3(v.x*.352*ar,(v.y*.5+.5)*.7,1.);            // Blick geradeaus, Horizont am unteren Rand
  float s=(EN-k.z);                                      // Abschlusswand
  float w=(sign(d.x)-k.x)/(abs(d.x)<1e-4?1e-4:d.x);      // Seitenwände
  if(w>0.&&k.y+d.y*w<SP)s=min(s,w);
  vec2 o=vec2(k.x,k.y-SP),e=d.xy;                        // Tonnengewölbe, Radius 1
  float A=dot(e,e),B=dot(o,e),C=dot(o,o)-1.,D=B*B-A*C;
  if(D>0.&&A>1e-6){float r=(-B+sqrt(D))/A;if(r>0.&&k.y+d.y*r>=SP)s=min(s,r);}
  vec3 p=k+d*s;vec2 q=p.xy/p.z;                          // zurück ins Foto (untere 28 % sind abgeschnitten)
  vec2 uv=clamp(vec2(VP.x+q.x/1.1222,(VP.y-q.y)/.72),.002,.998);
  vec3 f=texture2D(t,uv).rgb;
  float l=dot(f,vec3(.3,.59,.11));
  f=mix(vec3(l),f,.34)*vec3(1.05,.96,.82);
  f=pow(f,vec3(1.18))*.74;
  float tiefe=clamp((p.z-k.z)/7.,0.,1.);
  f*=mix(.62,1.12,tiefe);                                // vorn dunkler, Licht aus der Kuppel
  f+=vec3(.075,.058,.036)*tiefe*tiefe;                   // Dunst in der Ferne
  gl_FragColor=vec4(f,1.);}`;
 const sh=(a,q)=>{const s=g.createShader(a);g.shaderSource(s,q);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(s));return s};
 const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,F));g.linkProgram(p);
 if(!g.getProgramParameter(p,g.LINK_STATUS))return()=>{};
 g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 const uk=g.getUniformLocation(p,'k'),ua=g.getUniformLocation(p,'ar');let bereit=false,alt='',letzt=[0,0,0,1];
 const male=(z,x,y,an)=>{letzt=[z,x,y,an];if(!bereit||!an)return;const d=Math.min(devicePixelRatio||1,1.5),b=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d),n=[z.toFixed(4),x.toFixed(3),y.toFixed(3),b,h].join();
  if(n===alt)return;alt=n;if(c.width!==b||c.height!==h){c.width=b;c.height=h;g.viewport(0,0,b,h)}
  g.uniform3f(uk,x*.16,y*-.07+.03,.5+z*4.7);g.uniform1f(ua,b/h);g.drawArrays(g.TRIANGLES,0,3)};
 const lade=()=>{try{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,bild);
  for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
  bereit=true;male(...letzt);c.classList.add('da')}catch(e){console.warn('Raum: Foto nicht nutzbar',e)}};
 c.addEventListener('webglcontextlost',()=>{bereit=false;c.classList.remove('da')});
 bild.complete&&bild.naturalWidth?lade():bild.addEventListener('load',lade,{once:true});
 return male})();
