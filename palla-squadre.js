// pallone
const ball=mesh(new T.SphereGeometry(.22,24,16),new T.MeshLambertMaterial({map:tex(256,128,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,128);g.fillStyle='#152050';for(let i=0;i<14;i++){g.beginPath();g.arc(i*37%256,20+i*53%90,11,0,7);g.fill()}})}),0,.22,0,S,true);
const bv=new T.Vector3(),pv=new T.Vector3(),up=new T.Vector3(0,1,0);


const red=std(0xd8344a,.85),green=std(0x2fbf71,.85),pink=std(0xb05cff,.85);
const spots=[[-30,0],[-18,-9],[-18,9],[-5,-5],[-4,6]];
const all=[];for(let t=0;t<2;t++)spots.forEach((p,i)=>{const q=make(i?(t?red:kit):(t?pink:green),[0x2b2f55,0xf4d35e,0x1b9aaa,0xf2f2f2,0xd1495b,0x7b2cbf,0x151515,0xff8c42,0x3a86ff,0x8ac926][t*5+i]);Object.assign(q,{hc:[0x2b2f55,0xf4d35e,0x1b9aaa,0xf2f2f2,0xd1495b,0x7b2cbf,0x151515,0xff8c42,0x3a86ff,0x8ac926][t*5+i],t,i,dir:t?-1:1,hx:p[0]*(t?-1:1),hz:p[1],v:new T.Vector3(),face:t?-Math.PI/2:Math.PI/2,phase:0,amp:0,kick:0,stun:0,think:0,stat:60+Math.random()*25});all.push(q)});
const flatM=c=>new T.MeshBasicMaterial({color:c,depthWrite:false});
const disc=(a,b,c,y,p)=>{const o=mesh(new T.RingGeometry(a,b,32),flatM(c),0,y,0,p);o.rotation.x=-Math.PI/2;return o};
all.forEach(q=>{disc(.6,.82,0x05060c,.025,q.P);disc(.65,.77,q.t?0xff4d68:0xffffff,.03,q.P)});
const ring=new T.Group();S.add(ring);disc(.78,1.2,0x05060c,.045,ring);disc(.85,1.12,0xffd23f,.05,ring);
const arrow=mesh(new T.ConeGeometry(.32,.55,4),new T.MeshBasicMaterial({color:0xffd23f}),0,3,0,ring);arrow.rotation.x=Math.PI;
let me=all[3],owner=null,jx=0,jy=0,sprint=false,charge=-1,lock=0,goalT=0,score=[0,0],time=180,cool=3,duel=null,close=false,hold0=0,target=null,scorer=0,pending=null,stop=0,shake=0,pop=0,piece=null,lastT=0;
const d=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),say=t=>$('msg').textContent=t;
function reset(){ball.position.set(0,.22,0);bv.set(0,0,0);owner=null;target=null;piece=null;all.forEach(q=>{q.dive=null;q.slide=q.fall=0;q.P.position.set(q.hx,0,q.hz);q.v.set(0,0,0);q.stun=0});me=all[3];cool=3}
function kick(q,dx,dz,v,up){const l=Math.hypot(dx,dz)||1;pending={t:.09,x:dx/l*v,y:up,z:dz/l*v};bv.set(0,0,0);q.face=Math.atan2(dx,dz);q.kick=.45;owner=null;lastT=q.t;piece=null;lock=.3}
function mate(q,fx,fz){let best,bs=-1e9;for(const m of all){if(m.t!=q.t||m==q||!m.i)continue;const dx=m.P.position.x-q.P.position.x,dz=m.P.position.z-q.P.position.z,l=Math.hypot(dx,dz)||1;
 const free=Math.min(...all.filter(o=>o.t!=q.t).map(o=>d(o.P.position,m.P.position)));const n=(dx*fx+dz*fz)/(l*(Math.hypot(fx,fz)||1))*28+Math.min(free,8)-l*.2;if(n>bs){bs=n;best=m}}return best}
function pass(q,fx,fz){const m=mate(q,fx,fz),al=m?((m.P.position.x-q.P.position.x)*fx+(m.P.position.z-q.P.position.z)*fz)/((d(m.P.position,q.P.position)||1)*(Math.hypot(fx,fz)||1)):-1;
 if(q==me&&al<.75){kick(q,fx,fz,18,.5);target=null;return}const p=m.P.position,dx=p.x+m.v.x*.4-ball.position.x,dz=p.z+m.v.z*.4-ball.position.z;const L=Math.hypot(dx,dz)||1,A=Math.hypot(fx,fz)||1,w=q==me?.35:0;kick(q,dx/L*(1-w)+fx/A*w,dz/L*(1-w)+fz/A*w,Math.min(24,9+L*.75),.5);target=m;if(!q.t)me=m}
function shoot(q,p){target=null;const gx=q.dir*GX,tz=q==me&&Math.abs(jy)>.2?jy*2:(Math.random()-.5)*3.6;kick(q,gx-ball.position.x,tz-ball.position.z,16+p*14,1.5+p*4)}
const near=(t,p)=>all.filter(q=>q.t==t&&q.i).sort((a,b)=>d(a.P.position,p)-d(b.P.position,p));
function setPiece(){const b=ball.position,sz=Math.sign(b.z)||1,sx=Math.sign(b.x)||1;let t=1-lastT,x,z,name;
 if(Math.abs(b.x)>31.8){const def=sx<0?0:1;if(lastT==def){t=1-def;name="CALCIO D'ANGOLO";x=sx*31.3;z=sz*20.2}else{t=def;name='RINVIO';x=sx*27;z=0}}
 else{name='RIMESSA';x=clamp(b.x,31);z=sz*20.6}
 const at={x,z},q=name=='RINVIO'?all[t*5]:near(t,at)[0];q.P.position.set(x,0,z);q.v.set(0,0,0);q.stun=q.slide=q.fall=0;q.dive=null;q.face=Math.atan2(-x,-z);
 all.forEach(o=>o.slide=0);owner=q;lastT=t;target=null;charge=-1;bv.set(0,0,0);me=t?near(0,at)[0]:q;piece={q,name,t:0};say(name)}
function hold2(dt){const q=piece.q,p=q.P.position,th=piece.name=='RIMESSA';piece.t+=dt;if(q==me&&Math.hypot(jx,jy)>.2)q.face=Math.atan2(jx,jy);
 for(const o of all){const l=d(o.P.position,p);if(o.t!=q.t&&l<4){o.P.position.x+=(-p.x)/(Math.hypot(p.x,p.z)||1)*(4-l);o.P.position.z+=(-p.z)/(Math.hypot(p.x,p.z)||1)*(4-l)}}
 ball.position.set(th?p.x:p.x+Math.sin(q.face)*.7,th?2.15:.22,th?clamp(p.z,20.2):p.z+Math.cos(q.face)*.7);bv.set(0,0,0);
 if(piece.t>1.5)say('');if(piece.t>(q.t?1.3:9))pass(q,-p.x,-p.z)}

