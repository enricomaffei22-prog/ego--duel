
const $=id=>document.getElementById(id);
if(!window.THREE){$('msg').textContent='Controlla la connessione';}
const T=THREE,R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,1.5));$('game').prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x0a1430);S.fog=new T.Fog(0x0a1430,110,220);
const C=new T.PerspectiveCamera(32,1,1,400);
let rot=false;
let force=false;
function resize(){rot=force&&innerHeight>innerWidth;const w=rot?innerHeight:innerWidth,h=rot?innerWidth:innerHeight,g=$('game').style;g.width=w+'px';g.height=h+'px';g.transform=rot?`translateX(${innerWidth}px) rotate(90deg)`:'';g.setProperty&&g.setProperty('--s',Math.min(w*.26,h*.42)+'px');R.setSize(w,h);C.aspect=w/h;C.fov=h>w?68:40;C.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
S.add(new T.HemisphereLight(0xcfe0ff,0x2a4a2a,.75));
const sun=new T.DirectionalLight(0xffffff,.7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14});S.add(sun,sun.target);
const mat=c=>new T.MeshLambertMaterial({color:c});
function mesh(g,m,x=0,y=0,z=0,p=S,shadow){const o=new T.Mesh(g,typeof m=='number'?mat(m):m);o.position.set(x,y,z);o.castShadow=!!shadow;p.add(o);return o}
const box=(w,h,d,c,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p);
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=8;return t};

