const grad=tex(3,1,g=>{['#777','#bbb','#fff'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i,0,1,1)})});grad.minFilter=grad.magFilter=T.NearestFilter;
const std=(c,r=.7,o={})=>new T.MeshToonMaterial({color:c,gradientMap:grad,...o});
const ink=new T.MeshBasicMaterial({color:0x05060c,side:T.BackSide});
const skin=std(0xc98d68,.65),navy=std(0x14245c,.85),white=std(0xf2f2f2,.9),hair=std(0x24160d,.55),boot=std(0x101014,.3),lip=std(0x9c5a4e,.5),eye=std(0xf4f0ea,.3),iris=std(0x3a2414,.2),gold=std(0xffd23f,.8);
const kit=std(0xffffff,.85,{map:tex(512,256,g=>{g.fillStyle='#f4f4f8';g.fillRect(0,0,512,256);g.fillStyle='#d3d7e2';for(let x=0;x<512;x+=32)g.fillRect(x,0,14,256);
g.fillStyle='#15161f';g.fillRect(0,0,512,22);g.fillRect(0,244,512,12);g.fillRect(122,0,12,256);g.fillRect(378,0,12,256);
g.textAlign='center';g.font='bold 30px sans-serif';g.fillText('EGO',256,72);g.font='900 92px sans-serif';g.fillText('10',256,160);
g.font='44px sans-serif';g.fillText('★',46,92);g.fillText('★',466,92);g.font='bold 40px sans-serif';g.fillText('10',0,150);g.fillText('10',512,150)})});
const shadowM=new T.MeshBasicMaterial({map:tex(64,64,g=>{const k=g.createRadialGradient(32,32,2,32,32,31);k.addColorStop(0,'#000b');k.addColorStop(1,'#0000');g.fillStyle=k;g.fillRect(0,0,64,64)}),transparent:true,depthWrite:false});
function make(kit,hc){const hair=std(hc);const P=new T.Group();S.add(P);const body=new T.Group();P.add(body);
const add=(g,m,x,y,z,p,sh)=>mesh(g,m,x,y,z,p,sh);
const edge=(o,x,y)=>{add(o.geometry,ink,0,0,0,o).scale.set(x,y,x);return o};
const lathe=(pts,m,p,sh=true)=>edge(add(new T.LatheGeometry(pts.map(a=>new T.Vector2(a[0],a[1])),10),m,0,0,0,p,sh),1.14,1);
function ell(r,m,x,y,z,p,sx=1,sy=1,sz=1,sh){const o=add(new T.SphereGeometry(r,10,8),m,x,y,z,p,sh);o.scale.set(sx,sy,sz);o.visible=r>=.014;return o}
lathe([[.17,1],[.165,1.1],[.185,1.22],[.228,1.38],[.232,1.47],[.17,1.555],[.07,1.595]],kit,body).scale.z=.64;
lathe([[0,.86],[.15,.9],[.19,.97],[.175,1.04]],navy,body).scale.z=.7;
lathe([[.066,1.56],[.058,1.63],[.062,1.69]],skin,body);
const head=new T.Group();head.position.y=1.75;body.add(head);
ell(.122,skin,0,0,0,head,.93,1.1,1,false);ell(.085,skin,0,-.058,.028,head,1,.85,1);
edge(head.children[0],1.09,1.09);
for(const s of[-1,1]){ell(.032,eye,s*.046,.008,.104,head,1.15,.85,.45);ell(.019,new T.MeshBasicMaterial({color:hc}),s*.044,.006,.118,head,.9,1.25,.4);ell(.014,new T.MeshBasicMaterial({color:0xffffff}),s*.039,.018,.128,head,.5,.5,.3);
const b=add(new T.BoxGeometry(.066,.012,.02),ink,s*.047,.048,.116,head);b.rotation.z=s*.28}
for(let i=0;i<12;i++){const a=i*.5236,f=Math.cos(a)>.6,c=add(new T.ConeGeometry(.052,f?.13:.21,5),hair,Math.sin(a)*.095,f?.085:.11,Math.cos(a)*.095-.012,head);c.rotation.set(f?2.5:Math.cos(a)*1.05,0,-Math.sin(a)*1.05);edge(c,1.18,1.04)}
const nose=add(new T.ConeGeometry(.019,.062,8),skin,0,-.017,.127,head);nose.rotation.x=-.25;
ell(.03,lip,0,-.063,.108,head,1,.24,.45);
const ciuffo=add(new T.SphereGeometry(.132,22,12,0,Math.PI*2,0,Math.PI*.36),hair,0,.012,-.004,head,false);ciuffo.scale.set(.96,1.12,1.04);ciuffo.rotation.x=-.28;
add(new T.SphereGeometry(.128,18,10,Math.PI*.92,Math.PI*1.16,Math.PI*.25,Math.PI*.42),hair,0,.005,-.004,head).scale.set(.96,1.08,1.02);
for(let i=-2;i<=2;i++)ell(.033,hair,i*.032,.108-Math.abs(i)*.008,.07,head,1,.7,1.3).rotation.y=.4;
function limb(x,y,leg){const a=new T.Group();a.position.set(x,y,0);body.add(a);const j=new T.Group();a.add(j);
if(leg){j.position.y=-.45;
lathe([[.075,-.45],[.082,-.3],[.11,-.12],[.105,.02],[0,.05]],skin,a);
lathe([[.103,-.25],[.116,-.1],[.115,.02],[0,.06]],navy,a);
ell(.074,skin,0,0,0,j);
lathe([[.047,-.43],[.052,-.34],[.08,-.14],[.072,-.04],[.066,0]],white,j);
lathe([[.075,-.1],[.076,-.07]],navy,j,false);
ell(.075,boot,0,-.46,.055,j,.85,.68,1.85,false);ell(.077,gold,0,-.488,.058,j,.86,.2,1.8)}
else{const s=Math.sign(x);j.position.y=-.3;
ell(.083,kit,-s*.012,-.015,0,a,1,1,.9,false);
lathe([[.05,-.3],[.058,-.18],[.066,-.04]],skin,a);
lathe([[.068,-.17],[.082,0],[.06,.04]],kit,a);
ell(.05,skin,0,0,0,j);
lathe([[.03,-.27],[.04,-.18],[.055,-.06],[.048,0]],skin,j);
ell(.042,skin,0,-.315,0,j,.6,1.25,.95);ell(.017,skin,-s*.012,-.3,.035,j,1,1.7,1)}
return[a,j]}
const legs=[limb(-.11,.97,1),limb(.11,.97,1)],arms=[limb(-.265,1.48),limb(.265,1.48)];
const sh=mesh(new T.PlaneGeometry(1.5,1.5),shadowM,0,.02,0,P);sh.rotation.x=-Math.PI/2;
return{P,body,head,legs,arms}}
