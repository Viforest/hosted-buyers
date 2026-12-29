import * as T from './three.module.min.js';
import{RoomEnvironment}from'./room.js';
import{GEO,maker}from'./model.js';
const V=window.VIWE;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
const RED='#b51a32',INK='#161616';
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const txt=(s,w,h,px,col='#fff',wt=700)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let f=px;do{g.font=`${wt} ${f}px "Be Vietnam Pro",sans-serif`;f-=2}while(g.measureText(s).width>w*.94&&f>8);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+px*.04);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const box=(w,h,d,m,x,y,z,p)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const rig=(cv,fov,span,bg)=>{const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;
const s=new T.Scene(),c=new T.PerspectiveCamera(fov,1,.5,3500);const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(r),.04).texture;pm.dispose();if(bg)s.background=new T.Color(bg);s.add(new T.HemisphereLight('#eef4ff','#cdbda8',bg?.75:.7));const l=new T.DirectionalLight('#fff0da',bg?2.9:2.4);l.position.set(-.62*span,.72*span,-.42*span);if(!bg)l.position.set(-span*.45,span*.9,span*.5);l.castShadow=true;l.shadow.mapSize.set(4096,2048);l.shadow.normalBias=.06;
Object.assign(l.shadow.camera,{left:-span*.62,right:span*.62,top:span*.5,bottom:-span*.5,near:1,far:span*3});s.add(l);return{r,s,c}};
const loop=(el,step)=>{let on=false,id=0,last=0;const f=t=>{id=0;const d=Math.min(.05,(t-last)/1000||.016);last=t;try{if(step(d)&&on)id=requestAnimationFrame(f)}catch(e){console.error(e);step=()=>false;V.flat()}};const go=()=>{if(!id&&on){last=performance.now();id=requestAnimationFrame(f)}};
new IntersectionObserver(e=>{on=e[0].isIntersecting;go()}).observe(el);return go};

/* ---------- one stand ---------- */
const booth=()=>{
const cv=$('booth3'),{r,s,c}=rig(cv,30,14);const fl=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.18}));fl.rotation.x=-Math.PI/2;fl.position.y=-.03;fl.receiveShadow=true;s.add(fl);
const w=std('#fff'),al=std('#b9bcc0',{metalness:.5,roughness:.4}),dk=std('#2b2b2b'),red=std(RED),wood=std('#e0b077');
const shell=new T.Group(),raw=new T.Group(),side=new T.Group(),two=new T.Group();s.add(shell,raw);shell.add(side,two);
box(3,.04,3,std('#7c8087'),0,0,0,shell);box(3,2.5,.05,w,0,1.25,-1.5,shell);box(.05,2.5,3,w,-1.5,1.25,0,shell);box(.05,2.5,3,w,1.5,1.25,0,side);
[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]].forEach(p=>box(.07,2.55,.07,al,p[0],1.27,p[1],shell));[-.5,.5].forEach(x=>box(.03,2.5,.07,al,x,1.25,-1.48,shell));[-.5,.5].forEach(z=>box(.07,2.5,.03,al,-1.48,1.25,z,shell));
const fas=new T.MeshBasicMaterial({color:RED,toneMapped:false});box(3.06,.34,.05,fas,0,2.33,1.5,shell);box(.05,.34,3.06,fas,1.5,2.33,0,two);
const lab=()=>new T.Mesh(new T.PlaneGeometry(2.7,.26),new T.MeshBasicMaterial({transparent:true})),f1=lab(),f2=lab();f1.position.set(0,2.33,1.532);f2.position.set(1.532,2.33,0);f2.rotation.y=Math.PI/2;shell.add(f1);two.add(f2);
const glow=new T.MeshBasicMaterial({color:'#fff6d8'});[-.75,.75].forEach(x=>{box(1.1,.06,.1,al,x,2.42,-1.38,shell);const t=box(1.05,.04,.06,glow,x,2.37,-1.36,shell);t.castShadow=false});
box(1,.74,.5,w,.55,.39,.75,shell);box(1.04,.03,.54,wood,.55,.77,.75,shell);
[[.3,.1],[.95,.1]].forEach(p=>{const g=new T.Group();box(.42,.04,.4,dk,0,.45,0,g);box(.42,.42,.04,dk,0,.72,-.19,g);[[-.19,-.17],[.19,-.17],[-.19,.17],[.19,.17]].forEach(q=>box(.03,.45,.03,al,q[0],.22,q[1],g));g.position.set(p[0],0,p[1]);shell.add(g)});
const bin=new T.Mesh(new T.CylinderGeometry(.14,.11,.3,24),dk);bin.position.set(-1.2,.17,-1.2);bin.castShadow=true;shell.add(bin);box(.16,.1,.03,dk,-.9,.3,-1.46,shell);
box(6,.03,3,std('#f1ede7'),0,-.005,0,raw);for(let x=-3;x<=3;x++)box(.025,.01,3,std('#b9b4ac'),x,.02,0,raw);for(let z=-1.5;z<=1.5;z++)box(6,.01,.025,std('#b9b4ac'),0,.02,z,raw);[[-3,-1.5],[3,-1.5],[-3,1.5],[3,1.5]].forEach(p=>box(.22,.04,.22,red,p[0],.02,p[1],raw));
const inst=(fn,par)=>{const B=maker(),G=GEO(),d=new T.Object3D(),C=new T.Color(),g=new T.Group(),M={matte:std('#fff',{roughness:.75}),gloss:std('#fff',{roughness:.28}),metal:std('#fff',{roughness:.32,metalness:.75}),glass:std('#fff',{roughness:.08}),glow:new T.MeshBasicMaterial({toneMapped:false})};d.rotation.order='YXZ';fn(B,B.at(0,0,0,-1));for(const k in B.L){const[a,b]=k.split('|'),A=B.L[k],m=new T.InstancedMesh(G[a],M[b],A.length);A.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.scale.set(q[3],q[4],q[5]);d.rotation.set(q[9],q[8],q[10]);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,C.set(q[6]))});m.castShadow=b!=='glow';m.receiveShadow=true;m.frustumCulled=false;g.add(m)}par.add(g);return g};
inst((B,f)=>{B.cnc(f,-.7,-.35,RED,.82);B.timber(f,2.2,-.7,1.1,.8,5)},raw);
const man=new T.Group();inst((B,f)=>B.person(f,0,0,2.7,'#24406b'),man);s.add(man);
let W=0,H=0,az=.55,ga=.55,D=11,gD=11,drag=null,ty=1.1;
const step=d=>{if(!W)return false;const e=calm?1:1-Math.exp(-d*6);az+=(ga-az)*e;D+=(gD-D)*e;c.position.set(D*Math.sin(az)*.95,ty+D*.34,D*Math.cos(az)*.95);c.lookAt(0,ty,0);r.render(s,c);return Math.abs(ga-az)+Math.abs(gD-D)>.002||drag};
const go=loop(cv,step);
const set=()=>{const b=V.booth;shell.visible=b.t<3;raw.visible=b.t===3;side.visible=b.t===1;two.visible=b.t===2;man.position.set(b.t===3?2.3:-.7,0,b.t===3?1.9:2.1);const k=(b.t===3?12.5:9.6)*Math.max(1,1.32/(W/H||1));gD=k;ty=b.t===3?.7:1.15;const n=(b.name||['Your company','Công ty bạn'][V.lang()]).toUpperCase();[f1,f2].forEach(m=>{m.material.map=txt(n,1080,104,80);m.material.needsUpdate=true});go()};
new ResizeObserver(()=>{const q=cv.parentElement;W=q.clientWidth;H=q.clientHeight;if(!W)return;r.setSize(W,H,false);c.aspect=W/H;c.updateProjectionMatrix();set()}).observe(cv.parentElement);
cv.addEventListener('pointerdown',e=>drag={x:e.clientX,a:ga});addEventListener('pointermove',e=>{if(drag){ga=Math.max(-.9,Math.min(1.25,drag.a-(e.clientX-drag.x)*.008));go()}});['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>drag=null));
V.turn=v=>{ga=Math.max(-.9,Math.min(1.25,ga+v));go()};V.on.push(set);Promise.all([600,700,800].map(w=>document.fonts.load(w+' 20px "Be Vietnam Pro"','Sảnh A'))).finally(set)};
try{booth();document.documentElement.classList.add('has3d')}catch(e){console.warn('3D view unavailable',e);V.flat()}
