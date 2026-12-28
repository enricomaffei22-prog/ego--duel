function hold(el,down,move,up2){let id=null;el.onpointerdown=e=>{id=e.pointerId;el.setPointerCapture(id);down(e)};el.onpointermove=e=>{if(e.pointerId===id&&move)move(e)};el.onpointerup=el.onpointercancel=e=>{if(e.pointerId===id){id=null;up2&&up2()}}}
function stick(e){const r=$('stick').getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/45,y=(e.clientY-r.top-r.height/2)/45;if(rot)[x,y]=[y,-x];const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jx=x;jy=y;$('knob').style.transform=`translate(${x*35}px,${y*35}px)`}
hold($('stick'),stick,stick,()=>{jx=jy=0;$('knob').style.transform=''});
hold($('sprint'),()=>sprint=true,null,()=>sprint=false);
hold($('shoot'),()=>{if(owner!=me&&!duel&&me.i&&!me.slide&&!(me.stun>0))me.slide=.65;charge=owner==me?0:-1},null,()=>{if(charge>=0&&owner==me){if(piece&&piece.name=='RIMESSA')pass(me,Math.sin(me.face),Math.cos(me.face));else shoot(me,charge);if(!me.i){bv.y=7+charge*3}}charge=-1});
hold($('pass'),()=>{if(duel)return;if(owner==me)pass(me,jx||Math.sin(me.face),jy||Math.cos(me.face));else{const n=near(0,ball.position);me=n[0]==me?n[1]:n[0]}});
$('full').onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}};

function move(q,wx,wz,dt){const p=q.P.position,D=q.dive;
 if(D){D.t-=dt;q.v.set(0,0,D.t>.35?clamp(D.z-p.z,.6)*11:0)}else q.v.lerp(new T.Vector3(wx,0,wz),Math.min(1,dt*14));
 p.addScaledVector(q.v,dt);p.x=clamp(p.x,35);p.z=clamp(p.z,23);if(!q.i&&q==me){p.x=Math.min(p.x,-22);p.z=clamp(p.z,8)}
 const v=D?0:q.v.length();let turn=0;if(v>.4){let a=Math.atan2(q.v.x,q.v.z)-q.face;turn=Math.atan2(Math.sin(a),Math.cos(a));q.face+=turn*Math.min(1,dt*20)}
 if(!q.i&&v<3)q.face=Math.atan2(ball.position.x-p.x,ball.position.z-p.z);q.P.rotation.y=q.face;
 q.amp+=(Math.min(1,v/6)-q.amp)*Math.min(1,dt*12);q.phase+=dt*(v>.2?5+v*1.25:0);q.lean=(q.lean||0)+(clamp(turn*-.6,.3)*q.amp-(q.lean||0))*Math.min(1,dt*8);
 const A=q.amp,keep=!q.i&&!D?1-A:0,br=Math.sin(last/380+q.i)*.012;
 q.legs.forEach((l,i)=>{const t=q.phase+i*Math.PI,c=Math.max(0,Math.cos(t));l[0].rotation.set(-Math.sin(t)*1.1*A-.15*A-.5*keep,0,(i?1:-1)*.22*keep);l[1].rotation.x=.08+A*(c*c*2+.25)+.85*keep});
 q.arms.forEach((a,i)=>{const d=i?1:-1;a[0].rotation.set(Math.sin(q.phase+i*Math.PI)*1.3*A-.3*keep,0,d*(.14+br+.8*keep));a[1].rotation.x=-.25-1.35*A-.5*keep});
 q.body.rotation.set(q.stun>0?.6:.05+.28*A+.18*keep,Math.sin(q.phase)*.22*A,q.lean);q.head.rotation.set(-.2*A,-q.body.rotation.y,-q.lean*.6);
 q.body.position.y=Math.abs(Math.cos(q.phase))*.11*A-.04*A-.12*keep+br;
 if(D){const k=Math.min(1,(.8-D.t)*5)*Math.min(1,D.t*4);q.body.rotation.set(0,0,D.s*q.dir*1.35*k);q.body.position.y=(.25+D.h)*k;q.arms.forEach((a,i)=>a[0].rotation.set(-2.9*k,0,(i?1:-1)*.25));if(D.t<=0)q.dive=null}
 pose(q,dt);
 let sy=1;if(q.kick>0){q.kick-=dt;const k=Math.min(1,1-q.kick/.45),L=q.legs[1];if(k<.2){const n=k/.2;L[0].rotation.x=1.1*n;L[1].rotation.x=1.8*n;q.body.rotation.x-=.12*n;sy=1-.09*n}else if(k<.5){const n=(k-.2)/.3;L[0].rotation.x=1.1-2.8*n;L[1].rotation.x=1.8-1.75*n;sy=1.08}else{const n=(1-k)*2;L[0].rotation.x=-1.7*n;q.body.rotation.x+=.25*n;sy=1-.04*n}q.arms[0][0].rotation.x=-1.2*Math.sin(k*3.14)}
 if(v>8){q.body.rotation.x+=.16;sy*=1+Math.sin(q.phase*2)*.03}
 if(D&&D.t>.7){sy=.86;q.legs.forEach(l=>l[1].rotation.x=1.2)}
 q.body.scale.set(1/Math.sqrt(sy),sy,1/Math.sqrt(sy));}
function pose(q,dt){const B=q.body,[a,c]=q.arms,[l,m]=q.legs,w=Math.sin(last/90);
 if(piece&&piece.q==q&&piece.name=='RIMESSA'){a[0].rotation.set(-2.9,0,-.2);c[0].rotation.set(-2.9,0,.2)}
 else if(q.slide>0){q.slide-=dt;B.rotation.set(-1.15,0,.25);B.position.y=-.55;l[0].rotation.x=-.5;m[0].rotation.x=-.2;l[1].rotation.x=1.2;m[1].rotation.x=.05;a[0].rotation.set(.9,0,-.9);c[0].rotation.set(.9,0,.9);if(q.slide<=0){q.slide=0;q.stun=.35}}
 else if(q.fall>0){q.fall-=dt;const k=Math.min(1,(1.2-q.fall)*4)*Math.min(1,q.fall*2.5);B.rotation.set(1.45*k,0,.3*k);B.position.y=-.45*k;a[0].rotation.set(-2.2*k,0,-.5);c[0].rotation.set(-2.2*k,0,.5)}
 else if(goalT>0&&q.t==scorer){const j=Math.abs(Math.sin(last/170+q.i));B.position.y=j*.55;B.rotation.x=-.15;a[0].rotation.set(-2.8,0,-.4+w*.2);c[0].rotation.set(-2.8,0,.4-w*.2);l[1].rotation.x=m[1].rotation.x=1-j}
 else if(q==me&&charge>0){B.rotation.y=-.45*charge;B.rotation.x+=.15;a[0].rotation.z=-1.2*charge;c[0].rotation.z=1*charge;m[0].rotation.x=.9*charge;m[1].rotation.x=1.7*charge}
 else if(q==owner&&q.i&&q.amp>.2){a[0].rotation.z-=.45;c[0].rotation.z+=.45;B.rotation.z+=Math.sin(q.phase)*.09;q.head.rotation.x=.3}}
function ai(q,dt){if(piece&&piece.q==q)return[0,0];
const p=q.P.position,b=ball.position;let tx,tz,sp=5.4;
 if(q==target){tx=b.x;tz=b.z;sp=7}
 else if(!q.i){tx=-q.dir*(GX-1.2);tz=clamp(b.z*.55,1.9);sp=7;
  if(!owner&&!q.dive&&bv.x*q.dir<-7){const tt=(p.x-b.x)/bv.x,pz=b.z+bv.z*tt;if(tt>0&&tt<.6&&Math.abs(pz)<3)q.dive={t:.8,z:pz,s:Math.sign(pz-p.z)||1,h:Math.max(0,Math.min(1,b.y+bv.y*tt-4.9*tt*tt-.9))}}if(owner==q){if((hold0+=dt)>.8)pass(q,q.dir,0)}}
 else if(owner==q){tx=q.dir*GX;tz=p.z*.6;sp=5;q.think-=dt;if(q.think<0){q.think=.35;const press=all.some(o=>o.t!=q.t&&d(o.P.position,p)<2.5);if(Math.abs(q.dir*GX-p.x)<13)shoot(q,.6);else if(press&&Math.random()<.45)pass(q,q.dir,0)}}
 else{const chase=near(q.t,b)[0]==q&&(!owner||owner.t!=q.t);if(chase){tx=b.x;tz=b.z;sp=6}else{tx=clamp(q.hx*.6+b.x*.6+(owner&&owner.t==q.t?q.dir*7:0),27);tz=q.hz+b.z*.25}}
 const dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz),k=l>.4?Math.min(sp,l*3)/l:0;return[dx*k,dz*k]}

