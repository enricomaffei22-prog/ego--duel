function step(dt){
 if(duel){duel.t-=dt;if(!duel.res){$('left').textContent=Math.ceil(duel.t);if(duel.t<=0)choose((duel.a==me?ATT:DEF)[0])}else{move(duel.a,0,0,dt*.5);move(duel.b,0,0,dt*.5);const k=Math.sin(last/110);duel.a.body.rotation.z=k*.45;duel.b.body.rotation.z=-k*.35;duel.a.legs[0][0].rotation.set(-.6*Math.max(0,k),0,-.6*Math.max(0,k));duel.a.legs[1][0].rotation.set(-.6*Math.max(0,-k),0,.6*Math.max(0,-k));if(duel.t<=0)endDuel()}return}
 if(time<=0)return;
 if(goalT<=0){time-=dt;if(time<=0){say('FINE '+score.join(' - '));return}}
 cool-=dt;lock-=dt;const b=ball.position;
 if(owner!=all[0]&&owner!=all[5])hold0=0;
 for(const q of all){q.stun-=dt;let w;if(q==me&&!(piece&&piece.q==q)){const m=Math.hypot(jx,jy),s=m>.12?(sprint?10:7.2)/m:0;w=[jx*s,jy*s];if(m<=.12&&target==q)w=ai(q,dt)}else w=ai(q,dt);if(q.stun>0)w=[0,0];if(q.slide>0)w=[Math.sin(q.face)*11,Math.cos(q.face)*11];move(q,w[0],w[1],dt)}
 if(piece){if(charge>=0)charge=Math.min(1,charge+dt*1.4);hold2(dt);return}
 if(goalT<=0){
  if(lock<=0){for(const q of all){if(q==owner||q.stun>0)continue;
   if(q.slide>0&&d(b,q.P.position)<1.5&&b.y<1&&!(owner&&!owner.i)){lastT=q.t;stop=.05;shake=.3;if(owner){owner.fall=owner.stun=1.2}owner=null;target=null;bv.set(Math.sin(q.face)*9,.5,Math.cos(q.face)*9);lock=.3;break}const k=!q.i;if(d(b,q.P.position)<(k?(q.dive?1.8:1.2):q==target?1.5:1)&&b.y<(k?2.4:.8)){
     if(owner){if(owner.i&&Math.random()<dt*1.5){owner.stun=.5;owner=q}}
     else if(k&&bv.length()>17&&Math.random()<.4){bv.x*=-.4;bv.z+=(Math.random()-.5)*8;lock=.5}
     else owner=q;
     if(owner==q){lastT=q.t;target=null;lock=.3;if(!q.t)me=q}}}}
  if(owner&&owner.i&&cool<=0){const o=near(1-owner.t,owner.P.position)[0];
   if((owner==me||o==me)&&d(o.P.position,owner.P.position)<2&&all.filter(q=>q!=o&&q!=owner&&d(q.P.position,owner.P.position)<3).length==0){startDuel(owner,o);return}}
 }
 if(pending&&(pending.t-=dt)<=0){bv.set(pending.x,pending.y,pending.z);pop=.25;if(bv.length()>22){stop=.05;shake=.25}pending=null}
 if(target&&!owner&&!pending){const p=target.P.position,x=p.x-b.x,z=p.z-b.z,l=Math.hypot(x,z)||1,v=Math.max(9,Math.hypot(bv.x,bv.z)),k=Math.min(1,dt*1.3);bv.x+=(x/l*v-bv.x)*k;bv.z+=(z/l*v-bv.z)*k}
 if((!owner||owner.t)&&!target){const n=near(0,b)[0];if(n!=me&&d(me.P.position,b)>d(n.P.position,b)+6)me=n}
 if(owner){const p=owner.P.position;bv.set(owner.v.x+(p.x+Math.sin(owner.face)*.7-b.x)*9,bv.y,owner.v.z+(p.z+Math.cos(owner.face)*.7-b.z)*9)}
 if(owner&&!owner.i){b.y=1.15;bv.y=0}
 const ox=b.x;bv.y-=9.8*dt;b.addScaledVector(bv,dt);
 if(b.y<.22){b.y=.22;bv.y=bv.y<-2?-bv.y*.55:0;const f=Math.exp(-dt*.8);bv.x*=f;bv.z*=f}
 const ax=Math.abs(b.x),sx=Math.sign(b.x);
 if(goalT>0){if(ax>32.5){b.x=sx*32.5;bv.multiplyScalar(.2)}b.z=clamp(b.z,2);goalT-=dt;if(goalT<=0){say('');reset()}}
 else{if(Math.abs(ox)<=GX&&ax>GX){if(Math.abs(b.z)<2.2&&b.y<2.4){scorer=sx>0?0:1;score[scorer]++;board();goalT=2.5;owner=null;say('GOL!')}}if(Math.abs(b.x)>35){b.x=sx*35;bv.x*=-.5}
  if(Math.abs(b.z)>23){b.z=clamp(b.z,23);bv.z*=-.5}}
 if(goalT<=0&&(Math.abs(b.z)>20.6||Math.abs(b.x)>31.8))setPiece();
 if(charge>=0)charge=Math.min(1,charge+dt*1.4);
 const h=Math.hypot(bv.x,bv.z);if(h>.05)ball.rotateOnWorldAxis(new T.Vector3(bv.z/h,0,-bv.x/h),h*dt/.22);
}
const aura=[0x35e8ff,0xff3b5c].map(c=>{const m=mesh(new T.ConeGeometry(.9,2.8,12,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.visible=false;return m});
const trail=[...Array(8)].map((_,i)=>mesh(new T.SphereGeometry(.17-i*.017,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5-i*.055})));
resize();board();const bsh=mesh(new T.PlaneGeometry(1.2,1.2),shadowM,0,.03,0);bsh.rotation.x=-Math.PI/2;
const setOk=v=>{$('game').ok=v;document.body.classList[v?'add':'remove']('ok')};
$('go').onclick=()=>setOk(true);
$('ori').onclick=()=>{force=!force;setOk(force);$('ori').textContent=force?'Orizzontale':'Auto';resize()};
reset();
const look=new T.Vector3();let last=performance.now();
R.setAnimationLoop(now=>{const dt=Math.min(.033,(now-last)/1000);last=now;if(menu||innerWidth<innerHeight&&!$('game').ok){}else if(stop>0)stop-=dt;else step(dt);
 pop=Math.max(0,pop-dt*1.5);ball.scale.set(1+pop,1+pop,1+pop);bsh.position.set(ball.position.x,.03,ball.position.z);const bs=.7/(1+ball.position.y*.3);bsh.scale.set(bs,bs,bs);
 ring.position.set(me.P.position.x,0,me.P.position.z);arrow.position.y=3+Math.sin(now/160)*.15;$('gol').textContent=score.join(' - ');const s=Math.max(0,Math.ceil(time));$('time').textContent=(s/60|0)+':'+String(s%60).padStart(2,'0');$('power').firstChild.style.width=Math.max(0,charge)*100+'%';
 look.lerp(new T.Vector3(clamp(ball.position.x,22),0,ball.position.z*.7),Math.min(1,dt*4));
 {C.position.set(look.x,12,look.z+30);C.lookAt(look.x,2.5,look.z)}
 sun.position.set(10,25,12);$('fx').style.display=duel||goalT>0?'block':'none';
 aura.forEach((m,i)=>{const q=duel?(i?duel.b:duel.a):null;m.visible=!!q;if(q){m.position.set(q.P.position.x,1.3,q.P.position.z);m.scale.set(1+Math.sin(now/60)*.12,1+Math.sin(now/90)*.2,1+Math.sin(now/60)*.12)}});
 for(let i=7;i>=0;i--){trail[i].visible=bv.length()>13;trail[i].position.copy(i?trail[i-1].position:ball.position)}
 shake=Math.max(0,shake-dt);C.position.x+=(Math.random()-.5)*shake*.8;C.position.y+=(Math.random()-.5)*shake*.5;R.render(S,C)});

