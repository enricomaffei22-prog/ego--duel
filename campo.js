// campo (10 px = 1 m)
const field=tex(1150,780,g=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#3d7a39':'#498c41';g.fillRect(i*72,0,72,780)}
g.strokeStyle='#eef';g.lineWidth=2;const r=(x,y,w,h)=>g.strokeRect(x,y,w,h),a=(x,y,rad,s=0,e=7)=>{g.beginPath();g.arc(x,y,rad,s,e);g.stroke()};
r(50,50,1050,680);g.beginPath();g.moveTo(575,50);g.lineTo(575,730);g.stroke();a(575,390,91.5);
r(50,188,165,404);r(935,188,165,404);r(50,298,55,184);r(1045,298,55,184);
a(160,390,91.5,-.93,.93);a(990,390,91.5,Math.PI-.93,Math.PI+.93);
g.fillStyle='#fff';for(const x of[160,575,990]){g.beginPath();g.arc(x,390,4,0,7);g.fill()}});
const ground=mesh(new T.PlaneGeometry(115,78),new T.MeshLambertMaterial({map:field}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;

// porte
const netM=new T.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.25});
for(const s of[-1,1]){const x=s*52.5,post=mat(0xffffff);
for(const z of[-3.66,3.66])mesh(new T.CylinderGeometry(.09,.09,2.44,8),post,x,1.22,z);
mesh(new T.CylinderGeometry(.09,.09,7.4,8),post,x,2.44,0).rotation.x=Math.PI/2;
mesh(new T.BoxGeometry(2,2.44,7.32,5,6,18),netM,x+s,1.22,0)}

// stadio ridotto per il 5 contro 5
const st=new T.Group();S.children.filter(o=>!o.isLight&&o!==sun.target).forEach(o=>st.add(o));st.scale.set(.6,1,.6);S.add(st);
S.fog=null;S.background=new T.Color(0x1c2536);
const flat=c=>new T.MeshBasicMaterial({color:c});
const crowdT=tex(512,64,g=>{g.fillStyle='#29344a';g.fillRect(0,0,512,64);const c=['#46536e','#55607a','#3b4862','#625a6a'];for(let i=0;i<700;i++){g.fillStyle=c[i%4];g.fillRect(i*37%512,i*23%60,5,6)}});
const crowdM=new T.MeshBasicMaterial({map:crowdT}),boardM=flat(0x22345c);
const sky=tex(8,256,g=>{const k=g.createLinearGradient(0,0,0,256);k.addColorStop(0,'#050916');k.addColorStop(1,'#2a4a78');g.fillStyle=k;g.fillRect(0,0,8,256)});
mesh(new T.PlaneGeometry(160,30),new T.MeshBasicMaterial({map:sky}),0,12,-42);
for(let x=-36;x<=36;x+=12){box(3.2,.7,.2,flat(0xf4f8ff),x,11.3,-33);box(4.4,1.5,.1,new T.MeshBasicMaterial({color:0x9fc8ff,transparent:true,opacity:.22}),x,11.3,-33.2)}
for(let i=0;i<5;i++){mesh(new T.PlaneGeometry(86+i*3,2.2),crowdM,0,2+i*2,-28-i*2);for(const k of[-1,1])mesh(new T.PlaneGeometry(56,2.2),crowdM,k*(40+i*2),2+i*2,0).rotation.y=-k*Math.PI/2}
box(76,1.1,.3,boardM,0,.55,-26);for(const k of[-1,1])box(.3,1.1,52,boardM,k*38,.55,0);
const under=mesh(new T.PlaneGeometry(92,72),new T.MeshBasicMaterial({color:0x35602f}),0,-.05,5);under.rotation.x=-Math.PI/2;
const cv=document.createElement('canvas');cv.width=256;cv.height=128;const boardT=new T.CanvasTexture(cv);
function board(){const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,128);g.strokeStyle='#111';g.lineWidth=8;g.strokeRect(0,0,256,128);g.fillStyle='#111';g.textAlign='center';g.font='bold 20px sans-serif';g.fillText('BIANCHI',64,30);g.fillText('ROSSI',192,30);g.font='900 64px sans-serif';g.fillText(score.join(' - '),128,100);boardT.needsUpdate=true}
const GX=31.5,clamp=(v,a)=>Math.max(-a,Math.min(a,v));
