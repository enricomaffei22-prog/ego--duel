// EGO DUEL
const ATT=['Finta','Scatto','Protezione'],DEF=['Anticipo','Contrasto','Contenimento'],BEAT={Finta:'Contrasto',Protezione:'Anticipo',Scatto:'Contenimento',Contrasto:'Protezione',Anticipo:'Scatto',Contenimento:'Finta'};
const ROSTER=['Gagamaru','Chigiri','Nagi','Isagi','Bachira','Aryu','Barou','Reo','Rin','Kunigami'].map((name,i)=>({id:'p'+i,name,portraitUrl:''}));
let saved={},menu=false;try{saved=JSON.parse(localStorage.getItem('egoP'))||{}}catch(e){}
ROSTER.forEach(p=>p.portraitUrl=saved[p.id]||'');
const HAIR=['M45 105L30 55L58 62L55 18L88 42L108 6L122 40L162 22L143 62L175 66L152 108L138 68L122 90L108 58L86 88L80 62L62 100Z','M48 128Q30 20 108 24Q172 30 154 112L140 66Q108 94 62 100Z','M58 86Q52 30 100 30Q148 30 142 86L130 60L112 68L96 58L72 68Z','M46 165Q28 30 100 24Q172 30 154 165L136 120L135 70L112 92L100 58L86 94L66 72L64 120Z','M56 96L44 62L64 58L58 34L84 42L92 18L112 36L134 20L136 46L160 44L146 68L156 98L134 64L96 74L68 68Z'];
function svg(i){const n=ROSTER[i].name;return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#0a1230"/><path d="M0 150L200 20V70L0 200Z" fill="${i<5?'#16306e':'#5c1626'}"/><text x="100" y="135" text-anchor="middle" font-family="sans-serif" font-style="italic" font-weight="900" font-size="105" fill="#ffd23f" stroke="#000" stroke-width="4">${n[0]}</text></svg>`)}
function cards(){$('cards').innerHTML=ROSTER.map((p,i)=>`<label><img src="${p.portraitUrl||svg(i,all[i].hc)}" alt=""><span>${p.name}</span><input type="file" accept="image/*" data-i="${i}" hidden>${p.portraitUrl?`<button data-del="${i}">Rimuovi</button>`:''}</label>`).join('')}
function store(i,url){ROSTER[i].portraitUrl=saved[ROSTER[i].id]=url;try{localStorage.setItem('egoP',JSON.stringify(saved))}catch(e){}cards()}
$('rb').onclick=()=>{menu=true;cards();$('roster').style.display='block'};
$('rx').onclick=()=>{menu=false;$('roster').style.display='none'};
$('cards').onclick=e=>{const i=e.target.dataset.del;if(i!==undefined){e.preventDefault();store(+i,'')}};
$('cards').onchange=e=>{const f=e.target.files[0],i=+e.target.dataset.i;if(!f)return;const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=320;const n=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-n)/2,(im.height-n)/2,n,n,0,0,320,320);store(i,c.toDataURL('image/jpeg',.85))};im.src=fr.result};fr.readAsDataURL(f)};
