// Tenorblockflöte als 3D-Modell. Form nach dem Tenor von Thomas Stanesby (London, frühes 18. Jh., Auckland Museum, 610 mm).
// Dasselbe Modell wie auf der Musikseite. Den Ablauf beim Scrollen bestimmt einklang.js.
// Alle Maße in Millimetern, z läuft vom Mundstück (0) zum Fuß (610). Kein fremdes Programm nötig, nur WebGL des Browsers.
window.FLOETE=(()=>{
 const PI=Math.PI,L=610,TEILE=[[0,228],[202,507],[483,610]],
 // Grifflöcher: Lage, Winkel (0 = vorn, π = Daumen), Halbmesser
 LOECHER=[[252,PI,3.3],[270,0,3.3],[305,0,3.5],[343,0,3.4],[388,0,3.6],[424,0,3.7],[458,0,3.2],[508,.36,3.3]],
 F0=72,F1=78,FB=6.6,rampe=z=>z<F1?0:11.3+(z-F1)*.33;
 const s=t=>t*t*(3-2*t),kurve=(K,z)=>{let i=0;while(i<K.length-2&&K[i+1][0]<=z)i++;const a=K[i],b=K[i+1],t=Math.min(1,Math.max(0,(z-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*s(t)},
  wulst=(z,m,w,h)=>{const q=(z-m)/w;return Math.abs(q)<1?h*Math.sqrt(1-q*q):0},kerbe=(z,m,t=.55)=>-t*Math.exp(-Math.pow((z-m)/.75,2));
 const KOPF=[[0,14],[21,21.6],[52,21.9],[62,19],[84,18.4],[171,16.7],[180,18.2],[203,23.2],[221,20.4],[228,20.4]],MITTE=[[228,16.7],[300,16.3],[483,14.1]],FUSS=[[483,16.6],[489,16.4],[521,19.4],[526,17.4],[533,12.6],[556,12.9],[582,17],[592,21],[610,22.4]];
 const radius=[z=>kurve(KOPF,z)+wulst(z,57.5,2.9,3)+wulst(z,175,2.6,2.9)+wulst(z,225,2.6,1.9)+kerbe(z,53.6)+kerbe(z,62)+kerbe(z,170.8)+kerbe(z,179)+kerbe(z,196)+kerbe(z,199)+kerbe(z,221),
  z=>z<228?13+(z<205?-.5*(205-z)/3:0)-.35*(.5+.5*Math.cos(z*2.4)):z>483?11.4-(z>504?.5*(z-504)/3:0)-.3*(.5+.5*Math.cos(z*2.4)):kurve(MITTE,z),
  z=>kurve(FUSS,z)+wulst(z,486,2.6,1.7)+wulst(z,525,2.5,1.6)+wulst(z,598.5,7.5,4.6)+kerbe(z,490)+kerbe(z,520.5)+kerbe(z,590)+kerbe(z,530)+kerbe(z,507,.35)],
 bohrung=[z=>z>202?13.3:9.7,z=>9.5-(z-202)*.0105,z=>z<507?11.7:6.4+(z-507)*.012];
 // Mundstück unten schräg geschnitten
 const punkt=(t,z,w,r)=>{let y=r*Math.cos(w),x=r*Math.sin(w);if(t===0&&z<50){const g=-24+27*Math.pow(1-z/50,1.75);if(y<g)y=g+(y-g)*.04}return[z,y,x]};
 const kreuz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
 // Punkt: Ort 3, Richtung 3, Maserung (z, Winkel) 2, Art 1, Rundung 1  (Art: 0 Holz, 1 Kork, 2 innen, 3 helles Holz)
 const bau=t=>{const V=[],I=[],[A,B]=TEILE[t],R=radius[t],N=72,setz=(p,n,z,w,art,k)=>V.push(...p,...n,z,w,art,k)/10-1;
  const Z=[];for(let z=A;z<B;){Z.push(z);const kr=Math.abs(R(z+.5)-2*R(z)+R(Math.max(A,z-.5)));z+=kr>.03||(z<50&&t===0)?.5:Math.min(3,.7+.2/(kr+.08))}Z.push(B);
  let v=V.length/10;Z.forEach(z=>{const e=.12,a=Math.max(A,z-e),b=Math.min(B,z+e),r=R(z),k=r-(R(Math.max(A,z-2.6))+R(Math.min(B,z+2.6)))/2;
   for(let i=0;i<=N;i++){const w=-2+i*2*PI/N,p=punkt(t,z,w,r),n=norm(kreuz(minus(punkt(t,b,w,R(b)),punkt(t,a,w,R(a))),minus(punkt(t,z,w+.03,r),punkt(t,z,w-.03,r)))),kork=t===1&&(z<227.9||z>483.1);
    setz(p,n[1]*Math.cos(w)+n[2]*Math.sin(w)<-.2?n.map(q=>-q):n,z,w,kork?1:0,k)}});
  for(let j=0;j<Z.length-1;j++)for(let i=0;i<N;i++){const a=v+j*(N+1)+i,b=a+N+1;I.push(a,b,a+1,a+1,b,b+1)}
  // Bohrung innen
  const C=bohrung[t],zi=t===0?[F0,201.9,202,228]:t===1?[202,350,507]:[483,506.9,507,610];v=V.length/10;zi.forEach(z=>{for(let i=0;i<=N;i++){const w=-2+i*2*PI/N;setz([z,C(z)*Math.cos(w),C(z)*Math.sin(w)],[0,-Math.cos(w),-Math.sin(w)],z,w,2,0)}});
  for(let j=0;j<zi.length-1;j++)for(let i=0;i<N;i++){const a=v+j*(N+1)+i,b=a+N+1;I.push(a,b,a+1,a+1,b,b+1)}
  // Stirnflächen
  const ring=(z,ra,ri,n,art)=>{const v=V.length/10;for(let i=0;i<=N;i++){const w=-2+i*2*PI/N;setz(punkt(t,z,w,ra),[n,0,0],z,w,art,0);setz(ri?[z,ri*Math.cos(w),ri*Math.sin(w)]:[z,8,0],[n,0,0],z+3,w,art,0)}for(let i=0;i<N;i++)I.push(v+2*i,v+2*i+2,v+2*i+1,v+2*i+1,v+2*i+2,v+2*i+3)};
  if(t===0){ring(0,R(0),0,-1,3);ring(228,R(228),13.3,1,0)}if(t===1){ring(202,R(202),C(202),-1,0);ring(507,R(507),C(507),1,0);ring(228,16.7,12.8,-1,2);ring(483,14.1,11,1,2)}if(t===2){ring(483,R(483),11.7,-1,0);ring(610,R(610),C(610),1,0)}
  const vier=(p,n,art)=>{const v=V.length/10;p.forEach(q=>setz(q,n,q[0],Math.atan2(q[2],q[1]),art,0));I.push(v,v+1,v+2,v,v+2,v+3)};
  if(t===0){// Aufschnitt mit Labium
   for(let i=0;i<14;i++)for(let j=0;j<8;j++){const z0=F1+i*2,z1=z0+2,q=(z,x)=>[z,Math.min(rampe(z),Math.sqrt(R(z)*R(z)-x*x))-.06,x],x0=-FB+j*FB/4,x1=x0+FB/4;vier([q(z0,x0),q(z1,x0),q(z1,x1),q(z0,x1)],norm([-.33,1,0]),3)}
   for(const x of[-FB,FB])for(let i=0;i<16;i++){const z0=F0+i*2,z1=z0+2,o=z=>Math.sqrt(R(z)*R(z)-x*x),u=z=>z<F1?6:Math.min(rampe(z),o(z));vier([[z0,o(z0),x],[z1,o(z1),x],[z1,u(z1),x],[z0,u(z0),x]],[0,0,x>0?-1:1],3)}
   vier([[F0,Math.sqrt(R(F0)**2-FB*FB),-FB],[F0,Math.sqrt(R(F0)**2-FB*FB),FB],[F0,5,FB],[F0,5,-FB]],[1,0,0],3);vier([[F1,11.25,-FB],[F1,11.25,FB],[F1,9.4,FB],[F1,9.4,-FB]],[-1,0,0],3)}
  // Wände der Grifflöcher
  LOECHER.forEach((l,k)=>{if((k===7?2:1)!==t)return;const[z,w,r]=l,M=24,v=V.length/10;for(let i=0;i<=M;i++){const a=i*2*PI/M,c=Math.cos(a),d=Math.sin(a),rad=R(z),zz=z+r*c;for(const q of[R(zz),C(z)]){const W=w+r*d/rad;setz([zz,q*Math.cos(W),q*Math.sin(W)],[-c,d*Math.sin(w),-d*Math.cos(w)],zz,W,2,q>rad-2?1:0)}}for(let i=0;i<M;i++)I.push(v+2*i,v+2*i+1,v+2*i+2,v+2*i+1,v+2*i+3,v+2*i+2)});
  return{v:new Float32Array(V),i:new Uint16Array(I),n:I.length}};
 const VS=`attribute vec3 ort,nrm;attribute vec2 mas;attribute vec2 art;uniform mat4 mv,pr;varying vec3 P,N,O;varying vec2 U,K;
void main(){vec4 p=mv*vec4(ort,1.);P=p.xyz;N=mat3(mv[0].xyz,mv[1].xyz,mv[2].xyz)*nrm;O=ort;U=mas;K=art;gl_Position=pr*p;}`,
 FS=`#extension GL_OES_standard_derivatives:enable
precision highp float;varying vec3 P,N,O;varying vec2 U,K;uniform sampler2D holz;uniform vec4 loch[8];uniform float glut[8];uniform float teil,mond,licht;uniform mat4 mv;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
// Lichtraum: großes warmes Fenster oben links, schmaler Streifen darunter, schwaches Licht von hinten (hier warm, passend zur Kuppel)
vec3 raum(vec3 r){float f=smoothstep(.25,.62,r.y)*smoothstep(-.95,-.1,-abs(r.x+.25)+.35)*smoothstep(-.35,.35,r.z);float s=smoothstep(.10,.0,abs(r.y+.42))*smoothstep(-.2,.5,r.z)*.32;float m=smoothstep(.0,.9,-r.z)*smoothstep(-.2,.8,r.y);return vec3(1.,.86,.66)*f*1.5+vec3(.8,.62,.46)*s*.7+vec3(1.,.78,.55)*m*(.14+mond*.8)+vec3(.05,.075,.11);}
void main(){vec3 n=normalize(N),v=normalize(-P);bool innen=K.x>1.5&&K.x<2.5;float auf=1.,glanz=1.;vec3 g=vec3(0.);
 if(K.x<.5){float rr=length(O.yz);
  if(teil<.5&&U.x>${F0}.&&U.x<${F1+28}.&&abs(O.z)<${FB}&&O.y>0.&&(U.x<${F1}.||11.3+(U.x-${F1}.)*.33<O.y))discard;
  for(int i=0;i<8;i++){if(loch[i].w!=teil)continue;float dw=U.y-loch[i].y;vec2 d=vec2(U.x-loch[i].x,dw*rr);float l=length(d);if(l<loch[i].z)discard;
   float k=smoothstep(loch[i].z+1.1,loch[i].z,l);if(k>0.){float c=cos(U.y),s=sin(U.y);vec3 t=(d.x*vec3(1,0,0)+d.y*vec3(0,-s,c))/l;n=normalize(n-mat3(mv[0].xyz,mv[1].xyz,mv[2].xyz)*t*k*.75);}
   g+=vec3(1.,.72,.3)*glut[i]*exp(-max(0.,l-loch[i].z)*.42)*1.1;}}
 if(dot(n,v)<0.&&(innen||K.x>2.5))n=-n;
 vec4 m=texture2D(holz,vec2(U.x/209.,U.y*.6366+teil*.37));float fl=m.r*2.318,po=(m.g-.5)*2.;po+=(texture2D(holz,vec2(U.x/61.,U.y*1.91)).g-.5)*1.1;
 float ader=ns(vec2(U.x*.05,U.y*17.))*.55+ns(vec2(U.x*.22,U.y*62.))*.45;
 float hell=pow(clamp(fl,.3,1.9),1.35)*(.78+.44*ader);
 // dunkle Beize in den Kerben, abgegriffene helle Kanten auf den Ringen
 hell*=1.+clamp(K.y*.42,-.62,.62);vec3 al=mix(vec3(.020,.0045,.0025),vec3(.34,.082,.022),clamp(pow(hell,1.25)*.36,0.,1.));al*=1.+po*.42;
 if(K.x>.5&&K.x<1.5){float k=ns(vec2(U.x*1.5,U.y*20.))*.6+ns(vec2(U.x*4.,U.y*60.))*.5;al=mix(vec3(.20,.105,.05),vec3(.50,.32,.17),k);al*=1.-.6*smoothstep(.72,.8,ns(vec2(U.x*2.3+9.,U.y*31.)));glanz=.10;}
 if(K.x>2.5){al=mix(vec3(.07,.02,.008),vec3(.25,.085,.03),.25+.6*ader)*(1.+po*.3);glanz=.45;if(teil<.5&&U.x<4.&&O.x<.01){float sp=step(abs(O.y-9.4-(-O.z*O.z)*.03),.75)*step(abs(O.z),6.);al*=1.-sp*.93;glanz*=1.-sp;}}
 if(innen){al=vec3(.055,.016,.007);glanz=.05;auf=.12+.75*K.y;}
 auf*=1.-clamp(-K.y*.30,0.,.6);
 vec3 l=normalize(vec3(-.45,.8,.75));float d=max(0.,(dot(n,l)+.22)/1.22);vec3 li=vec3(1.,.86,.68)*d*d*2.3+vec3(.35,.5,.75)*(.25+.25*n.y)+vec3(.3,.42,.62)*max(0.,-n.y)*.22+vec3(1.,.78,.55)*pow(1.-max(0.,dot(n,v)),3.)*.5*(.12+mond);
 vec3 r=reflect(-v,n);float fr=.045+.955*pow(1.-max(0.,dot(n,v)),5.);r=normalize(r+vec3(0.,po*.022,0.));
 vec3 c=al*li*auf+raum(r)*fr*glanz*auf*(1.+po*.25)*1.9;c+=vec3(1.,.9,.72)*pow(max(0.,dot(r,l)),70.)*.95*glanz*auf;c+=g;c+=(al*2.3+.03)*vec3(1.,.70,.36)*licht*exp(-abs(U.x-215.)*.020)*auf;
 if(innen){for(int i=0;i<8;i++)if(loch[i].w==teil)c+=vec3(1.,.66,.24)*glut[i]*exp(-length(vec2(U.x-loch[i].x,(U.y-loch[i].y)*12.))*.2)*1.6;}
 c=c*(1.+c*.12)/(1.+c*.75);c=pow(c*1.32,vec3(.4545));gl_FragColor=vec4(c,1.);}`;
 const mal=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[i*4+j]+=b[i*4+k]*a[k*4+j];return o},
  schieb=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),dx=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])},dy=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},dz=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])},
  blick=(b,h)=>{const f=1/Math.tan(.21),a=b/h;return new Float32Array([f/a,0,0,0,0,f,0,0,0,0,-1.02,-1,0,0,-202,0])};
 const maler=(cv,bild,streng)=>{const o={alpha:true,antialias:true,premultipliedAlpha:true,failIfMajorPerformanceCaveat:!!streng},g=cv.getContext('webgl',o);if(!g)return null;g.getExtension('OES_standard_derivatives');
  const sh=(a,q)=>{const s=g.createShader(a);g.shaderSource(s,q);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));return s},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P));g.useProgram(P);
  const u=n=>g.getUniformLocation(P,n),T=[0,1,2].map(t=>{const m=bau(t),v=g.createBuffer(),i=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,v);g.bufferData(g.ARRAY_BUFFER,m.v,g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,i);g.bufferData(g.ELEMENT_ARRAY_BUFFER,m.i,g.STATIC_DRAW);if(m.v.length/10>65535)throw Error('zu viele Punkte');return{v,i,n:m.n}});
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,bild);g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT],[g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);const an=g.getExtension('EXT_texture_filter_anisotropic');an&&g.texParameteri(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
  g.uniform4fv(u('loch'),new Float32Array([].concat(...LOECHER.map((l,k)=>[...l,k===7?2:1]))));g.enable(g.DEPTH_TEST);g.clearColor(0,0,0,0);const U={mv:u('mv'),pr:u('pr'),glut:u('glut'),teil:u('teil'),mond:u('mond'),licht:u('licht')},A=[['ort',3,0],['nrm',3,12],['mas',2,24],['art',2,32]].map(([n,c,o])=>[g.getAttribLocation(P,n),c,o]);A.forEach(a=>g.enableVertexAttribArray(a[0]));
  return(S,glut,mond)=>{g.viewport(0,0,cv.width,cv.height);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniformMatrix4fv(U.pr,false,S.pr);g.uniform1fv(U.glut,glut);g.uniform1f(U.mond,mond);g.uniform1f(U.licht,S.licht);T.forEach((m,t)=>{g.bindBuffer(g.ARRAY_BUFFER,m.v);A.forEach(a=>g.vertexAttribPointer(a[0],a[1],g.FLOAT,false,40,a[2]));g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.i);g.uniformMatrix4fv(U.mv,false,S.G[t]);g.uniform1f(U.teil,t);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_SHORT,0)})}};
 return{maler,mal,schieb,dx,dy,dz,blick}})();
