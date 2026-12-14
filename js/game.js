var NOP=0;
const SPR={"attack_01": _AV[37], "attack_02": _AV[38], "attack_03": _AV[39], "attack_04": _AV[40], "attack_05": _AV[41], "death_01": _AV[42], "death_02": _AV[43], "death_03": _AV[44], "death_04": _AV[45], "death_05": _AV[46], "hurt_01": _AV[47], "hurt_02": _AV[48], "hurt_03": _AV[49], "idle_01": _AV[50], "idle_02": _AV[51], "idle_03": _AV[52], "idle_04": _AV[53], "jump_01": _AV[54], "jump_02": _AV[55], "jump_03": _AV[56], "jump_04": _AV[57], "jump_05": _AV[58], "walk_01": _AV[59], "walk_02": _AV[60], "walk_03": _AV[61], "walk_04": _AV[62], "walk_05": _AV[63], "walk_06": _AV[64]};
Object.assign(SPR,{"idle_nb_01": _AV[65], "idle_nb_02": _AV[66], "idle_nb_03": _AV[67], "idle_nb_04": _AV[68], "walk_nb_01": _AV[69], "walk_nb_02": _AV[70], "walk_nb_03": _AV[71], "walk_nb_04": _AV[72], "walk_nb_05": _AV[73], "walk_nb_06": _AV[74]});
const BRI=new Image();BRI.src=_AV[75];
const ANIMS={idle_nb:[1,2,3,4],walk_nb:[1,2,3,4,5,6],idle:[1,2,3,4],walk:[1,2,3,4,5,6],jump:[1,2,3,4,5],attack:[1,2,3,4,5],hurt:[1,2,3],death:[1,2,3,4,5]};
const LA={"h_door":_AV[76],"h_lock":_AV[77],"h_ped":_AV[78],"h_pedlit":_AV[79],"h_sign":_AV[80],"h_title":_AV[81],"d_ren_l":_AV[82],"d_ren_o":_AV[83],"d_imp_l":_AV[84],"d_imp_o":_AV[85],"d_cub_l":_AV[86],"d_cub_o":_AV[87],"d_sur_l":_AV[88],"d_sur_o":_AV[89],"plaque":_AV[90],"wall":_AV[91],"floor":_AV[92],"rbg1":_AV[93],"rbg2":_AV[94],"rground":_AV[95],"rplat":_AV[96],"rblock":_AV[97],"rspike":_AV[98],"rpit":_AV[99],"rframe":_AV[100],"rmaestro":_AV[101],"rblob0":_AV[102],"rdrop":_AV[103],"rexit":_AV[104],"clock":_AV[105],"sconce":_AV[106],"pillar":_AV[107],"tea":_AV[108],"desk":_AV[109]};
const IMG={},LI={};let loaded=0;const names=Object.keys(SPR),lnames=Object.keys(LA),TOTAL=names.length+lnames.length+10;
names.forEach(n=>{const i=new Image();i.onload=()=>{if(++loaded===TOTAL)start()};i.src='data:image/webp;base64,'+SPR[n];IMG[n]=i});
lnames.forEach(n=>{const i=new Image();i.onload=i.onerror=()=>{if(++loaded===TOTAL)start()};i.src='data:image/webp;base64,'+LA[n];LI[n]=i});
// Room 2 (Movements) art: r2bg1 sky, r2bg2 floating isles, r2ground, r2plat, r2spike (crystals), r2exit (portal)
const R2A={"r2bg1": _AV[110], "r2bg2": _AV[111], "r2ground": _AV[112], "r2plat": _AV[113], "r2spike": _AV[114], "r2exit": _AV[115]};Object.keys(R2A).forEach(n=>{const i=new Image();i.src='data:image/webp;base64,'+R2A[n];LI[n]=i});
// Room 3 (Installation) art: r3bg1 sky, r3bg2 floating gallery isles, r3ground, r3plat (glass shelf), r3spike (crystals), r3exit (mirror portal), r3block (glass-cube pedestal)
const R3A={"r3bg1": _AV[116], "r3bg2": _AV[117], "r3ground": _AV[118], "r3plat": _AV[119], "r3spike": _AV[120], "r3exit": _AV[121], "r3block": _AV[122]};Object.keys(R3A).forEach(n=>{const i=new Image();i.src='data:image/webp;base64,'+R3A[n];LI[n]=i});
// Room 4 (Music) art
const R4A={"r4bg1": _AV[123], "r4ground": _AV[124], "r4plat": _AV[125], "r4spike": _AV[126], "r4exit": _AV[127], "r4block": _AV[128], "r4bg2": _AV[129]};Object.keys(R4A).forEach(n=>{const i=new Image();i.src='data:image/webp;base64,'+R4A[n];LI[n]=i});
const EXT64={"sky": _AV[130], "village": _AV[131], "hedge": _AV[132], "museum": _AV[133], "fg": _AV[134]};const EXI={};Object.keys(EXT64).forEach(n=>{const i=new Image();i.onload=i.onerror=()=>{if(++loaded===TOTAL)start()};i.src='data:image/webp;base64,'+EXT64[n];EXI[n]=i});
const CURA={"walk0": {"x": 4, "y": 4, "w": 112, "h": 205, "ax": 53.1}, "walk1": {"x": 124, "y": 4, "w": 115, "h": 205, "ax": 58.6}, "walk2": {"x": 247, "y": 4, "w": 112, "h": 205, "ax": 53.1}, "walk3": {"x": 367, "y": 4, "w": 115, "h": 205, "ax": 58.6}, "walk4": {"x": 490, "y": 4, "w": 112, "h": 205, "ax": 53.1}, "walk5": {"x": 610, "y": 4, "w": 115, "h": 205, "ax": 58.6}, "stand": {"x": 733, "y": 4, "w": 131, "h": 211, "ax": 65.5}, "talk": {"x": 872, "y": 4, "w": 131, "h": 211, "ax": 65.5}, "shock": {"x": 1011, "y": 4, "w": 134, "h": 215, "ax": 67.0}, "watch": {"x": 1153, "y": 4, "w": 131, "h": 211, "ax": 65.5}, "hum": {"x": 1292, "y": 4, "w": 131, "h": 211, "ax": 65.5}, "idle0": {"x": 1431, "y": 4, "w": 127, "h": 211, "ax": 58.1}, "idle1": {"x": 1566, "y": 4, "w": 125, "h": 211, "ax": 56.4}, "idle2": {"x": 1699, "y": 4, "w": 126, "h": 216, "ax": 54.9}, "idle3": {"x": 1833, "y": 4, "w": 127, "h": 212, "ax": 58.2}, "idle4": {"x": 1968, "y": 4, "w": 125, "h": 212, "ax": 56.8}, "idle5": {"x": 2101, "y": 4, "w": 128, "h": 211, "ax": 55.7}};const CURI=new Image();CURI.onload=CURI.onerror=()=>{if(++loaded===TOTAL)start()};CURI.src=_AV[135];
const GUSA={asleep:_AV[136],alarm:_AV[137],drowsy:_AV[138],stand:_AV[139]},GUSI={};
Object.keys(GUSA).forEach(n=>{const i=new Image();i.onload=i.onerror=()=>{if(++loaded===TOTAL)start()};i.src='data:image/webp;base64,'+GUSA[n];GUSI[n]=i});
function gusSprite(cx,x,y,t,mode){const A=GUSI[mode===1?'alarm':mode===2?'drowsy':mode===3?'stand':'asleep'];if(!A||!A.naturalWidth)return false;
 const H=153,W=A.naturalWidth*H/A.naturalHeight,br=mode===0?1+Math.sin(t*.06)*.006:1;
 cx.save();cx.translate(x+(mode===3?-30:-60)+(mode===1?Math.sin(t*.6)*.8:0),y);cx.scale(1,br);cx.imageSmoothingEnabled=true;cx.drawImage(A,0,-H,W,H);cx.restore();return true}
function staffHall(tt){// Gus (asleep at his desk) + the Curator stay in the real Artifact Hall
 const y=GROUND+12;
 g.save();g.translate(HO+96,y);g.scale(.72,.72);gusSprite(g,0,0,tt,0);g.restore();
 if(CURI&&CURI.naturalWidth){const f=CURA['idle'+(Math.floor(tt/14)%6)],G=.55;g.save();g.translate(HO+800,y);g.scale(G,G);g.drawImage(CURI,f.x,f.y,f.w,f.h,-f.ax,-f.h,f.w,f.h);g.restore()}}
const cv=document.getElementById('c');let g=cv.getContext('2d'),ui=document.getElementById('ui');
const W=900,H=450,GROUND=390,SC=.72,HW=13,PH=82;
let NEAR=null,actPrev=false,QMX=5150,mode='lobby',uiOpen=false,P,enemies=[],blobs=[],splats=[],parts=[],hp=5,cam=0,t=0,lastSafe,GR,BLK,OW,SPK,EX=[],LEVEL=900,S,O,score=0,state='play',toast='',toastT=0;
let prog={cleared:[0,0,0,0],stars:[0,0,0,0]};
try{const s=localStorage.getItem('phmq');if(s)prog=JSON.parse(s)}catch(e){}
prog.stamps=prog.stamps||[0,0,0,0];prog.notes=prog.notes||{};prog.artifacts=prog.artifacts||prog.cleared.map(x=>x?1:0);prog.artNew=prog.artNew||[0,0,0,0];prog.curator=prog.curator||0;prog.hasKey=prog.hasKey||0;prog.bag=prog.bag||[];if(prog.hasKey&&prog.bag.indexOf('key')<0)prog.bag.unshift('key');prog.dk=prog.dk||[0,0,0,0];prog.cleared.forEach((x,i)=>{if(x)prog.dk[i]=1});
const save=()=>{try{localStorage.setItem('phmq',JSON.stringify(prog))}catch(e){}};
let DOPEN=null;function openThen(k,i,cb){if(!DOPEN)DOPEN={k,i,t:0,cb}}
const DHL=[],OUTL={};let hintDoor=-1,lockTap=0;const DN=['Timeline','Movements','Installation','Music'],DX=[170,360,550,740],KX=70;
const unlocked=i=>!!(prog.dk&&prog.dk[i]);
let KEYFX=0;
const keys={};
const map={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',' ':'jump',w:'jump',ArrowUp:'jump',j:'atk',x:'atk',e:'act',Enter:'act',ArrowDown:'act'};
const kk=e=>map[e.key.length>1?e.key:e.key.toLowerCase()];
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='n'&&!e.repeat)openNotes();const k=kk(e);if(k){keys[k]=true;e.preventDefault()}if(e.key.toLowerCase()==='r'&&mode==='run'&&!uiOpen)startRun();if((e.key==='Escape'||e.key.toLowerCase()==='l')&&mode==='run'){uiOpen?(ui.querySelector('button:not(.p)')&&hide()):askLobby()}});
addEventListener('keyup',e=>{const k=kk(e);if(k)keys[k]=false});
cv.addEventListener('pointerdown',e=>{if(mg||mode!=='run'||uiOpen)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(x>=84&&x<=208&&y>=54&&y<=88){e.preventDefault();askLobby()}});
document.querySelectorAll('.b').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();if(k==='notes'){b.classList.add('on');openNotes();return}if(k==='bag'){b.classList.add('on');bagOpen()?closeBag():openBag();return}keys[k]=true;b.classList.add('on')},off=e=>{e.preventDefault();keys[k]=false;b.classList.remove('on')};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(x=>b.addEventListener(x,off))});
function show(h){ui.innerHTML='<div class="card">'+h+'</div>';ui.style.display='flex';uiOpen=true;document.body.classList.add('uiopen')}
function hide(){musStop();ui.style.display='none';uiOpen=false;document.body.classList.remove('uiopen')}
const pips=(i,n)=>'<div class="pips">'+Array.from({length:n},(_,k)=>'<b class="'+(k<i?'d':k===i?'c':'')+'"></b>').join('')+'</div>';
const optBtn=(fn,j,txt,cls)=>`<div class="opt"><button${cls?' class="'+cls+'"':''} onclick="${fn}(${j})"><i>${'ABCD'[j]}</i><span>${txt}</span></button></div>`;
// Shared "you didn't make it" screen: Try again / Review notes / Back to game
function failCard(o){window.__f=o;
 show(`<div class="fail"><div class="fi">${o.icon||'💥'}</div><h2 class="no">${o.title}</h2>${o.score?`<div class="fs">${o.score}</div>`:''}${o.say||''}${o.sub?`<p>${o.sub}</p>`:''}<div class="fb"><button class="p" onclick="window.__f.retry()">🔁 ${o.retryLabel||'Try again'}</button><button class="n" onclick="reviewNotes()">📜 Review notes</button><button class="g" onclick="window.__f.back()">🎮 ${o.backLabel||'Back to game'}</button></div></div>`)}
function reviewNotes(){const o=window.__f||{};NTAB=o.allRooms?0:RI;
 show('<h2>📜 Review notes</h2>'+notesTabs(NTAB,!o.allRooms)+'<div class="fb"><button class="p" onclick="window.__f.retry()">🔁 '+(o.retryLabel||'Try again')+'</button><button class="g" onclick="failCard(window.__f)">◀ Back</button></div>')}

const li=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
// ---------- content (from Module 4) ----------
let LESSON=[
 {t:'🎨 Welcome, Restorer!',b:['The museum\'s art has faded. Restore it by learning how to read it.','Run through the Timeline Hall and walk up to each exhibit and press E (or tap 👆) to learn about it. Study all 7, then talk to the Era Devourer!']},
 {t:'Reading an Image',b:['<b>Describe</b>: what is visible? (figures, materials, scale, color, setting)','<b>Analyze</b>: how is it organized? (proportion, perspective, pose, composition)','<b>Interpret</b>: why might it have been made? (belief, patronage, function, history)']},
 {t:'Sorting tips',b:['<b>Describe</b>: could you <i>point to it</i>? Colors, shapes, figures, materials.','<b>Analyze</b>: how do the parts <i>fit together</i>? Balance, scale, perspective, color balance.','<b>Interpret</b>: <i>why</i> was it made, and what did it mean then?','Color can be both: naming a color is <b>Describe</b>; how colors balance or lead the eye is <b>Analyze</b>.']},
 {t:'Context matters',b:['A work\'s period, purpose, materials, setting and audience help explain its meaning.','Don\'t assume one culture follows the same visual rules as another.','Controls: ← → move, Space jump, J paint-attack, E / 👆 interact. Stomp or splat ink blobs!']}];
let EXD=[
 {x:200,y:390,k:'cave',t:'Prehistoric / Cave',b:['Animal imagery, hand marks and natural pigments.','Example: the Altamira cave paintings.','<b>Describe</b>: red and black animals and hand prints on a rock wall.<br><b>Analyze</b>: the animals use bumps and curves in the rock to look rounded.<br><b>Interpret</b>: it may have been tied to ritual, hunting or storytelling.']},
 {x:900,y:305,k:'egypt',t:'Ancient Egypt',b:['Hierarchical scale: more important figures are drawn bigger.','Profile conventions; funerary and religious themes (tomb and temple paintings).','<b>Describe</b>: side-view figures; the pharaoh is drawn larger than the servants.<br><b>Analyze</b>: scale shows rank and importance.<br><b>Interpret</b>: it shows power and belief in the afterlife.']},
 {x:1700,y:215,k:'greece',t:'Ancient Greece',b:['Idealized figures and careful proportion.','Human-centered sculpture and architecture.','<b>Describe</b>: a standing marble figure with a calm face.<br><b>Analyze</b>: the pose and proportions are carefully balanced.<br><b>Interpret</b>: the idealized body expresses harmony and ideals.']},
 {x:2400,y:390,k:'rome',t:'Ancient Rome',b:['Portraiture, engineering and public monuments.','Mosaics, roman portraits and architecture.','<b>Describe</b>: a marble bust of a stern man with deep wrinkles.<br><b>Analyze</b>: realistic detail makes the face direct and strong.<br><b>Interpret</b>: portraits showed age, experience and status.']},
 {x:3105,y:215,k:'gothic',t:'Medieval Europe',b:['Christian iconography and symbolic scale.','Illuminated manuscripts, churches, Gothic cathedrals and stained glass (religious imagery, color and transmitted light).','<b>Describe</b>: saints with halos on a gold background; colored glass.<br><b>Analyze</b>: color and light shining through the glass guide the eye.<br><b>Interpret</b>: the imagery taught and inspired faith in a church.']},
 {x:3830,y:390,k:'ren',t:'Renaissance Europe',b:['Perspective, humanism, classical references and anatomical study.','Leonardo and Michelangelo — <i>The Creation of Adam</i> is a famous figural composition.','<b>Describe</b>: two hands almost touch.<br><b>Analyze</b>: perspective and balanced proportion organize the scene.<br><b>Interpret</b>: it was painted for a church ceiling, shaped by patronage.']},
 {x:4470,y:390,k:'chjp',t:'China and Japan',b:['Diverse traditions of ink, brushwork, landscapes and printmaking.','Examples: ink painting and Japanese woodblock prints.','<b>Describe</b>: ink lines, mountains or a wave, and a small boat.<br><b>Analyze</b>: brushwork and empty space create depth and balance.<br><b>Interpret</b>: it reflects ideas about nature and daily life.']}];
let CL=[
 {q:'“Two hands almost touch.”',a:0,e:'It states what is visible, so it is a Description.'},
 {q:'“The figure\'s pose and proportion are carefully balanced.”',a:1,e:'It talks about how the work is organized: Formal analysis.'},
 {q:'“It was painted for a church ceiling, shaped by patronage.”',a:2,e:'Purpose and patronage explain why it was made: Interpretation.'},
 {q:'“Tomb scenes show religious, funerary themes.”',a:2,e:'Belief and function are context: Interpretation.'},
 {q:'“Perspective lines lead the eye to the center.”',a:1,e:'Perspective is part of Formal analysis.'},
 {q:'“Red, blue and gold colors; painted on plaster.”',a:0,e:'Color and materials are things you can see: Description.'}];
let QZ=[
 {q:'Which step asks “Why might it have been made?”',o:['Description','Formal analysis','Contextual interpretation'],a:2,f:'the “Reading an Image” lesson card',e:'Interpretation uses belief, patronage and function.'},
 {q:'Which exhibit is this?',img:'egypt',o:['Ancient Egypt','Ancient Greece','Ancient Rome'],a:0,f:'the Ancient Egypt exhibit',e:'Egyptian art used hierarchical scale and profile conventions.'},
 {q:'Which step is this? “The statue rests its weight on one leg, balancing the body.”',o:['Description','Formal analysis','Contextual interpretation'],a:1,f:'the Ancient Greece exhibit',e:'How the parts are balanced and organized: Formal analysis.'},
 {q:'Christian iconography, symbolic scale and stained glass are typical of…',o:['Ancient Rome','Renaissance Europe','Medieval Europe'],a:2,f:'the Medieval Europe exhibit',e:'Gothic cathedrals used stained glass for religious imagery and transmitted light.'},
 {q:'Which step is this? “A woodblock print shows a huge wave and a small boat.”',o:['Description','Formal analysis','Contextual interpretation'],a:0,f:'the China and Japan exhibit',e:'It names what is visible: Description.'}];
// ---------- flow ----------
function cardSeq(a,i,done){const c=a[i];show(`<h2>${c.t}</h2>${li(c.b)}<button class="p" onclick="window.__n()">${i<a.length-1?'Next ▶':'Start! ▶'}</button>`);window.__n=()=>{i<a.length-1?cardSeq(a,i+1,done):(hide(),done())}}
function askLobby(){if(mode!=='run'||uiOpen)return;show('<h2>🏛 Back to the lobby?</h2><p>Your progress in this room will restart next time. Finished rooms stay saved.</p><button class="p" onclick="goLobby()">Back to lobby ▶</button><button onclick="hide()">Stay here</button>')}
function toLobby(){mg=null;document.body.classList.remove('mg');mode='lobby';hide();loadLobby();}
function loadLobby(){grantKeys();DOPEN=null;NEAR=null;HFX=null;GR=[[-LL,1800]];BLK=[];OW=[];SPK=[];EX=[];enemies=[];blobs=[];LEVEL=1800;build();P={x:prog.artNew.some(v=>v)?860:455,y:GROUND,vx:0,vy:0,face:1,ground:true,on:null,anim:'idle',ft:0,atk:0,atkT:0,inv:0,hurt:0};state='play';cam=Math.max(0,P.x-W*.5);hp=5}
function enter(i){if(!unlocked(i)){const now=performance.now();if(now-lockTap<1000)return;lockTap=now;note('🔒 Find the '+DN[i]+' key first!');hintDoor=i;return}
 applyRoom(i);
 if(prog.cleared[i]){show(`<h2>${ROOMS[i].ve} Rematch with ${ROOMS[i].vn}?</h2>${say('proud',ROOMS[i].rm)}<p>Current: ${'⭐'.repeat(prog.stars[i]||1)} ${prog.stamps[i]?'🏅':''}</p><button class="p" onclick="rematchQuiz()">⚔ Rematch the game</button><button onclick="hide();replayRun()">🏃 Replay the run</button><button onclick="hide()">Cancel</button>`);return}
 replayRun()}
function replayRun(){mode='run';if(!(window.__read&&window.__read[RI])){(window.__read=window.__read||{})[RI]=1;cardSeq(LESSON,0,startRun);loadRun()}else startRun()}
function rematchQuiz(){hide();mode='run';QF=null;loadRun();EX.forEach(e=>e.seen=1);P.x=QMX-130;cam=Math.max(0,Math.min(LEVEL-W,P.x-W*.4));lastSafe={x:P.x,y:GROUND};note('Talk to '+ROOMS[RI].vn+' (E) to rematch!')}
function note(s){toast=s;toastT=150;hintDoor=-1}
function loadRun(){PORTAL=null;QD=0;TK=0;NEAR=null;const G=ROOMS[RI].geo;GR=G.gr;BLK=G.blk;OW=G.ow;SPK=G.spk;LEVEL=5500;build();
 EX=EXD.map(e=>({...e,seen:0}));
 enemies=G.en.map((a,i)=>({a:a[0],b:a[1],x:(a[0]+a[1])/2,y:GROUND,vx:i%2?.6:-.6,dead:0,ph:i,c:['#a9602c','#f26d72','#3f93a6','#3d4290'][RI]||'#4b3060'}));
 blobs=[];const add=(x,y)=>blobs.push({x,y,got:0,c:`hsl(${(x/6)%360|0},80%,55%)`});
 OW.forEach(p=>{for(let i=0;i<3;i++)add(p[0]+p[2]*(i+.5)/3,p[1]-28)});
 [[1000,1090],[1900,1990],[2800,2890],[3700,3790],[4600,4690]].forEach(p=>{const c=(p[0]+p[1])/2;for(let i=-1;i<=1;i++)add(c+i*28,GROUND-70-(1-Math.abs(i))*20)});
 P={x:80,y:GROUND,vx:0,vy:0,face:1,ground:true,on:null,anim:'idle',ft:0,atk:0,atkT:0,inv:0,hurt:0};lastSafe={x:80,y:GROUND};hp=5;score=0;state='play';cam=0;splats=[];parts=[]}
function startRun(){mg=null;document.body.classList.remove('mg');hide();mode='run';loadRun()}
function build(){S=GR.map(a=>({x:a[0],y:GROUND,w:a[1]-a[0],h:80,k:'g'})).concat(BLK.map(a=>({x:a[0],y:a[1],w:a[2],h:a[3],k:'b'})));O=OW.map(a=>({x:a[0],y:a[1],w:a[2],dx:0,dy:0}))}
function exPic(e){try{const fh=134,fw=fh*FAR,k=3,pc=document.createElement('canvas');pc.width=Math.round(fw*k);pc.height=Math.round(fh*k);const x=pc.getContext('2d');x.scale(k,k);const old=g;g=x;try{art(e.k,FIN[0]*fw,FIN[1]*fh,FIN[2]*fw,FIN[3]*fh);if(LI.rframe&&LI.rframe.naturalWidth)g.drawImage(LI.rframe,0,0,fw,fh)}finally{g=old}return pc}catch(_){return null}}
function popup(e){e.seen=1;noteLearn(e);
 const n=e.b.length,IC={Describe:'1',Analyze:'2',Interpret:'3'};
 const pages=e.b.map((h,i)=>{if(h.indexOf('<b>Describe</b>')===0){const rows=h.split('<br>').map(r=>{const m=r.match(/<b>(\w+)<\/b>\s*:?\s*([\s\S]*)/);return m?'<div class="xr3"><span class="sl"><i>'+(IC[m[1]]||'◆')+'</i>'+m[1]+'</span><span class="st">'+m[2]+'</span></div>':'<div class="xr3"><span class="st">'+r+'</span></div>'}).join('');return '<section class="xg"><div class="tag">Exhibit notes · '+(i+1)+'/'+n+'</div>'+rows+'</section>'}
  return '<section class="xg"><div class="tag">Exhibit notes · '+(i+1)+'/'+n+(i===0&&n>1?' · swipe ▶':'')+'</div><div class="xtx">'+h+'</div></section>'}).join('');
 show('<h2>🖼 '+e.t+'</h2><div class="xb"><div class="xpic" id="xpic"></div><div class="xr"><div class="xs" id="xs">'+pages+'</div><div class="xn"><button id="xpv" onclick="window.__xp(-1)">◀ Prev</button><div class="xd" id="xd">'+e.b.map(()=>'<i></i>').join('')+'</div><button class="p" id="xnx" onclick="window.__xp(1)">Next ▶</button></div></div></div>');
 const card=ui.firstChild;card.classList.add('xcard');
 const pc=exPic(e),pl=document.getElementById('xpic');if(pc)pl.appendChild(pc);else pl.style.display='none';
 const sc=document.getElementById('xs'),ds=[...document.querySelectorAll('#xd i')],pv=document.getElementById('xpv'),nx=document.getElementById('xnx');
 const cur=()=>Math.max(0,Math.min(n-1,Math.round(sc.scrollLeft/Math.max(1,sc.clientWidth))));
 const upd=()=>{const i=cur();ds.forEach((d,k)=>d.classList.toggle('on',k===i));pv.disabled=i<=0;nx.textContent=i>=n-1?'Got it ✓':'Next ▶'};
 sc.addEventListener('scroll',upd,{passive:true});upd();
 window.__xp=d=>{const i=cur();if(d>0&&i>=n-1){kd(0);hide();return}sc.scrollTo({left:Math.max(0,Math.min(n-1,i+d))*sc.clientWidth,behavior:'smooth'})};
 window.__n=()=>hide();
 function kd(on){if(window.__xk){document.removeEventListener('keydown',window.__xk,true);window.__xk=null}if(on){window.__xk=ev=>{if(!uiOpen||!document.getElementById('xs')){kd(0);return}if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();ev.stopImmediatePropagation();window.__xp(ev.key==='ArrowRight'?1:-1)}};document.addEventListener('keydown',window.__xk,true)}}
 kd(1)}
const seenN=()=>EX.filter(e=>e.seen).length;let QD=0,TK=0;const GN=['Guardian of Time','Guardian of Movements','Guardian of Space','Guardian of Sound'],titleOf=i=>prog.finale?GN[i]:GT[i];const GT=['Era Devourer', 'Canvas Trickster', 'Space Warper', 'Phantom Composer'];
const QM={m:null,u:0},MOOD={happy:['😄','✨'],sad:['😢','💧'],think:['🤔','💭'],proud:['🤩','🌟']};
function mood(m,d){QM.m=m;QM.u=t+(d||180)}
const say=(m,x)=>`<p class="hint" style="font-style:italic">${ROOMS[RI].ve} ${MOOD[m][0]} <b>${ROOMS[RI].vn}:</b> “${x}”</p>`;
let YES=['Bellissimo!','Perfetto! A true restorer!','Magnifico — the proportions of your mind are divine!','Bravo, bravo!'],NO=['Courage! Even Michelangelo chipped a few marbles.','Not yet — but every master began with a smudge.','Ah, a happy little accident. Look closely next time!'];
const pickR=a=>a[Math.random()*a.length|0];
// ================= ROOMS (0 = Timeline, 1 = Movements) =================
let RI=0;
const ROOMS=[
{ve:'🎩',vn:'Zaldy',tint:'rgba(120,50,45,.32)',lesson:LESSON,exd:EXD,cl:CL,qz:QZ,yes:YES,no:NO,go:()=>mini(),
 hi:'Ah, you have arrived at last! I am Zaldy, keeper of this gallery. Perspective! Proportion! Passion!',
 ch:'Now I challenge you! Paint the mural by sorting my clues — finish it to earn the Ancient Scroll! Keep all 3 brushes for a perfect score.',
 rm:'Back for more? Beat your score — keep all 3 brushes for the golden stamp!',
 recap:['Describe → Analyze → Interpret (read an image 3 ways)'],
 f3:'PERFETTO! Not one smudge — you earn my golden stamp!',f2:'Magnifico! Return and keep all 3 brushes for my golden stamp.',
 cardT:'Reading the Image & early traditions',card:['Describe → Analyze → Interpret','Egypt: hierarchical scale · Greece: idealized figures','Medieval: Christian iconography, stained glass','Renaissance: perspective, humanism, anatomy','China and Japan: ink, brushwork, woodblock prints'],
 unl:'🔑 The Azure Key was added to your bag. Use it on the Movements door in the lobby.',
 geo:{gr:[[0,1000],[1090,1900],[1990,2800],[2890,3700],[3790,4600],[4690,5500]],blk:[[1360,345,70,45],[2200,345,70,45]],ow:[[450,305,130],[640,225,140],[815,305,170],[1480,305,120],[1625,215,150],[2560,300,120],[2900,305,120],[3030,215,150],[3470,290,130],[4000,300,130]],spk:[[1200,80],[3300,70]],en:[[490,670],[1460,1575],[2020,2160],[2645,2775],[3430,3610],[4715,4850]]}},
{ve:'🌫',vn:'Aubrey',tint:'rgba(255,225,240,.06)',go:()=>doorIntro('catch'),
 yes:['Lovely!','Beautifully seen!','You read the movement like a pro!','Bravo!'],no:['Hmm, my mist hides it. Look again!','Close! Remember, movements overlap.','Not yet. Think about the approach.'],
 hi:'Ah, a visitor in my mist! I am Aubrey. Light, color, feeling, form… every movement left its mark here.',
 ch:'Now a game! Win <b>Paint Catch</b> to earn back the Artist Palette. Keep all 3 brushes for a perfect score.',
 rm:'Back into the mist? Keep all 3 brushes for the golden stamp!',
 recap:['Movements are <b>guides</b>, not rigid boxes. They overlap.'],
 f3:'Radiant! Not one brush lost — my golden stamp is yours!',f2:'Well seen! Keep all 3 brushes next time for my golden stamp.',
 cardT:'Major Modern & Contemporary Movements',card:['Light and Color: Impressionism, Fauvism','Inner World: Symbolism, Expressionism, Surrealism, Dada','Form: Cubism, Abstract Art, Constructivism','Motion and Tech: Futurism','Gesture and Perception: Abstract Expressionism, Op Art','Image and Idea: Pop, Minimalism, Conceptual, Photorealism'],
 unl:'🔑 The Violet Key was added to your bag. Use it on the Installation door in the lobby.',
 geo:{gr:[[0,1000],[1090,1900],[1990,2800],[2890,3700],[3790,4600],[4690,5500]],blk:[[1750,345,70,45],[3300,345,70,45]],ow:[[500,300,120],[680,220,140],[1300,305,150],[1500,230,140],[2250,300,130],[2430,225,140],[2900,305,120],[3030,215,150],[3950,300,130],[4120,225,140]],spk:[[1180,80],[3400,70]],en:[[620,800],[1510,1690],[2310,2490],[2645,2775],[3520,3670],[4715,4850]]},
 lesson:[
  {t:'🌫 Welcome to the Movements Gallery',b:['Modern movements often questioned conventions of representation and artistic materials.','Walk up to each of the <b>6 stops</b> (E / tap 👆) to learn how artists approached light, feeling, form, motion, gesture and ideas. Then face Aubrey!']},
  {t:'Movements overlap',b:['The dates, boundaries and memberships of movements overlap.','They are <b>guides</b> to artistic approaches, <b>not rigid boxes</b>.','Contemporary art may involve digital media, social participation, conceptual practice and mixing fields.']},
  {t:'How to look',b:['Ask: what is the <b>approach</b>? Light? Feeling? Geometry? Motion? Gesture? Ideas?','Controls: ← → move, Space jump, J paint-attack, E / 👆 interact. Stomp or splat ink blobs!']}],
 exd:[
  {x:300,y:390,k:'light',t:'Light and Color',b:['<b>Impressionism</b>: transient light, atmosphere and visible brushwork.','<b>Fauvism</b>: expressive and frequently non-naturalistic color.']},
  {x:1375,y:305,k:'inner',t:'Inner World',b:['<b>Symbolism</b>: dreams, myths and suggestions beyond literal appearance.','<b>Expressionism</b>: emotional intensity and distortion.','<b>Surrealism</b>: dream imagery and unexpected associations.','<b>Dadaism</b>: anti-conventional strategies, chance and provocation.']},
  {x:2150,y:390,k:'cubism',t:'Form',b:['<b>Cubism</b>: fragmented viewpoints and geometric reorganization (Picasso, <i>Head of a Woman</i>).','<b>Abstract Art</b>: reduced or nonrepresentational visual forms.','<b>Constructivism</b>: geometric abstraction and structural experimentation.']},
  {x:3105,y:215,k:'motion',t:'Motion and Tech',b:['<b>Futurism</b>: speed, motion, technology and modern life.','Ask: how does the work show speed or machines?']},
  {x:3900,y:390,k:'pollock',t:'Gesture and Perception',b:['<b>Abstract Expressionism</b>: gesture, scale, improvisation and abstraction (Pollock, <i>Number 1A</i>).','<b>Op Art</b>: optical effects and visual perception.']},
  {x:4450,y:390,k:'idea',t:'Image and Idea',b:['<b>Pop Art</b>: mass-media images, consumer culture and popular motifs.','<b>Minimalism</b>: reduction, repetition and attention to material or space.','<b>Conceptual Art</b>: ideas and questions may take priority over object-making.','<b>Photorealism</b>: highly detailed rendering often informed by photographs.']}],
 cl:[
  {q:'“Transient light, atmosphere and visible brushwork.”',o:['Impressionism','Cubism','Pop Art'],a:0,e:'Impressionism is about changing light and visible brushwork.'},
  {q:'“Fragmented viewpoints and geometric reorganization.”',o:['Futurism','Cubism','Fauvism'],a:1,e:'Cubism breaks a subject into geometric pieces.'},
  {q:'“Speed, motion, technology and modern life.”',o:['Minimalism','Futurism','Symbolism'],a:1,e:'Futurism celebrates speed and the modern world.'},
  {q:'“Gesture, scale and improvisation.”',o:['Abstract Expressionism','Photorealism','Constructivism'],a:0,e:'Abstract Expressionism: gesture, scale, improvisation and abstraction.'},
  {q:'“Mass-media images and consumer culture.”',o:['Op Art','Pop Art','Dadaism'],a:1,e:'Pop Art borrows from mass media and popular motifs.'},
  {q:'“Optical effects and visual perception.”',o:['Op Art','Surrealism','Expressionism'],a:0,e:'Op Art plays with how we perceive.'}],
 qz:[
  {q:'Which movement does this work belong to?',img:'cubism',o:['Cubism','Impressionism','Pop Art'],a:0,f:'the Form stop',e:'Fragmented viewpoints and geometric reorganization, as in Picasso’s Head of a Woman: Cubism.'},
  {q:'Which movement does this work belong to?',img:'pollock',o:['Abstract Expressionism','Photorealism','Minimalism'],a:0,f:'the Gesture and Perception stop',e:'Pollock’s Number 1A is gestural and nonrepresentational: Abstract Expressionism.'},
  {q:'Speed, motion, technology and modern life are the focus of…',o:['Futurism','Fauvism','Dadaism'],a:0,f:'the Motion and Tech stop',e:'Futurism: speed, motion, technology and modern life.'},
  {q:'Which movement lets ideas and questions come before making an object?',o:['Conceptual Art','Photorealism','Impressionism'],a:0,f:'the Image and Idea stop',e:'In Conceptual Art, ideas may take priority over object-making.'},
  {q:'Why are movements called “guides, not rigid boxes”?',o:['Their dates and memberships overlap','Each has exactly one artist','They never influence each other'],a:0,f:'the “Movements overlap” lesson card',e:'Dates, boundaries and memberships overlap; movements are guides to approaches.'}]},
{ve:'🔷',vn:'Lhoel',tint:'rgba(200,170,255,.07)',go:()=>doorIntro('spot'),
 yes:['Precisely!','Every angle considered!','A sharp eye!','Correct, and quickly!'],no:['Hmm, look at it from another angle.','Not quite. Which question is the viewer asking?','Close! Think about the whole space.'],
 hi:'Welcome to my gallery of glass! I am Lhoel. You think art hangs on a wall? In my room, the room <b>is</b> the art.',
 ch:'Now a game! Win <b>Spotlight Stop</b> to earn back the Glass Cube. Keep all 3 brushes for a perfect score.',
 rm:'Another angle? Keep all 3 brushes for the golden stamp!',
 recap:['Installation art makes the <b>whole space</b> and the <b>viewer’s experience</b> part of the work.'],
 f3:'Flawless! Every angle considered. My golden stamp is yours!',f2:'Well reasoned! Keep all 3 brushes next time for my golden stamp.',
 cardT:'Installation Art & Spatial Experience',card:['Site and context: how does the place contribute?','Materials and arrangement: what objects and senses are used?','Movement and scale: how does the viewer move through it?','Participation: does it change when people interact?','Meaning: what experience or question does it create?'],
 unl:'🔑 The Rose Key was added to your bag. Use it on the Music door in the lobby.',
 geo:{gr:[[0,1000],[1090,1900],[1990,2800],[2890,3700],[3790,4600],[4690,5500]],blk:[[1750,345,70,45],[3450,345,70,45]],ow:[[500,300,120],[680,220,140],[1300,305,150],[1500,230,140],[2250,300,130],[2430,225,140],[3150,305,120],[3280,215,150],[3950,300,130],[4120,225,140]],spk:[[1180,80],[3600,70]],en:[[620,800],[1525,1705],[2310,2490],[2645,2775],[3270,3420],[4715,4850]]},
 lesson:[
  {t:'🔷 Welcome to the Installation Gallery',b:['Installation art organizes objects, images, sound, light, digital media or found materials <b>in a space</b>.','Walk up to each of the <b>5 stops</b> (E / tap 👆). Each one is a question a viewer can ask. Then face Lhoel!']},
  {t:'Not an isolated object',b:['A painting can be looked at on its own. An installation considers the <b>total environment</b> and how viewers encounter it.','<b>Site-specific</b> works depend partly on their location.','Others are <b>immersive</b> or invite <b>active participation</b>.']},
  {t:'How to look',b:['Ask: where am I? What is here? How do I move? Can I change it? What does it make me feel or wonder?','Controls: ← → move, Space jump, J paint-attack, E / 👆 interact.']}],
 exd:[
  {x:320,y:390,k:'site',t:'Site and context',b:['<b>Question:</b> how does this place contribute to the work?','A site-specific work would mean something different somewhere else.']},
  {x:1400,y:390,k:'materials',t:'Materials and arrangement',b:['<b>Question:</b> what objects, surfaces or sensory components are used?','Light, sound, video and found objects can all be materials.']},
  {x:2150,y:390,k:'moving',t:'Movement and scale',b:['<b>Question:</b> how does the viewer navigate or physically relate to it?','An installation may <b>structure your route</b>: entry → artwork/space → viewer.']},
  {x:3000,y:390,k:'particip',t:'Participation',b:['<b>Question:</b> does the work change when the audience interacts?','Some works only “complete” when people step in, touch or move.']},
  {x:4300,y:390,k:'meaning',t:'Meaning',b:['<b>Question:</b> what experience or question does the environment communicate?','Interpret from what you observed: the site, materials, movement and participation.']}],
 cl:[
  {q:'“Why put this work in an old train station?”',o:['Site and context','Participation','Materials and arrangement'],a:0,e:'It asks how the place contributes: site and context.'},
  {q:'“It is built from hundreds of plastic bottles.”',o:['Movement and scale','Materials and arrangement','Meaning'],a:1,e:'It names the objects used: materials and arrangement.'},
  {q:'“I had to crouch to get through the tunnel.”',o:['Movement and scale','Site and context','Participation'],a:0,e:'It is about how the body moves through the space: movement and scale.'},
  {q:'“The lights changed when I clapped.”',o:['Meaning','Materials and arrangement','Participation'],a:2,e:'The work changed because a viewer acted: participation.'},
  {q:'“I left thinking about waste.”',o:['Meaning','Site and context','Movement and scale'],a:0,e:'It describes the experience or question the space creates: meaning.'}],
 qz:[
  {q:'How is installation art different from a single painting on a wall?',o:['It treats the whole environment and the viewer’s encounter as the work','It is always larger','It never uses images'],a:0,f:'the “Not an isolated object” lesson card',e:'Installation art considers the total environment and how viewers encounter it.'},
  {q:'What does “site-specific” mean?',o:['Its meaning depends partly on its location','It can be moved anywhere unchanged','It is only shown once'],a:0,f:'the Site and context stop',e:'A site-specific work’s significance depends partly on the location.'},
  {q:'Visitors’ footsteps trigger sounds in a room. Which feature is this mainly about?',o:['Participation','Site and context','Meaning'],a:0,f:'the Participation stop',e:'The work changes when the audience interacts: participation.'},
  {q:'Which could ALL be installation materials?',o:['Objects, sound, light, digital media and found materials','Oil paint only','Marble only'],a:0,f:'the Materials and arrangement stop',e:'Installations can organize objects, images, sound, light, digital media or found materials.'},
  {q:'The path Entry → Artwork/Space → Viewer shows that an installation can…',o:['Shape the viewer’s route and change the experience','Hide the entrance','Make viewers leave quickly'],a:0,f:'the Movement and scale stop',e:'An installation may structure the viewer’s route and change the experience.'}]},
{ve:'🌙',vn:'Corinne',tint:'rgba(70,40,140,.10)',go:()=>doorIntro('echo'),
 yes:['Sweetly heard!','Music to my ears!','You listen like a maestro!','Bravo, dreamer!'],no:['Hmm, the music drifted away. Listen again!','Close! Describe the sound first.','Not yet. What can you actually hear?'],
 hi:'Shhh… listen. I am Corinne, conductor of sleeping sounds. Every note drifts through my night sky. Can you hear what is really there?',
 ch:'Now a game! Win <b>Echo the Melody</b> to earn back the Golden Tuning Fork. Keep all 3 brushes for a perfect score.',
 rm:'Back for another lullaby? Keep all 3 brushes for the golden stamp!',
 recap:['<b>Describe the sound first</b>, interpret second, and point to <b>audible evidence</b>.'],
 f3:'Harmonious! Not one brush lost. My golden stamp is yours!',f2:'Sweetly heard! Keep all 3 brushes next time for my golden stamp.',
 cardT:'Instrumental Music as Artistic Expression',card:['Pitch and melody: higher or lower, smooth or leaps','Rhythm and tempo: how beats are grouped, slow or fast','Dynamics: where the sound is soft or loud','Timbre: the quality that distinguishes instruments','Harmony and texture: dense or sparse','Form: what repeats, varies or contrasts'],
 unl:'🎓 That is every room! Place your artifacts in the Artifact Hall, then take the Curator Trial.',
 geo:{gr:[[0,1000],[1090,1900],[1990,2800],[2890,3700],[3790,4600],[4690,5500]],blk:[[1790,345,70,45],[3420,345,70,45]],ow:[[520,300,120],[700,225,140],[1580,305,130],[1760,230,130],[2450,300,130],[2630,225,140],[3020,305,120],[3500,215,150],[4250,300,130],[4420,225,140]],spk:[[1180,80],[3600,70]],en:[[620,800],[1525,1705],[2430,2610],[2945,3125],[3875,4025],[4465,4575]]},
 lesson:[
  {t:'🌙 Welcome to the Music Hall',b:['Instrumental music communicates through <b>organized sound</b> without relying on sung words.','Walk up to each of the <b>6 stops</b> (E / tap 👆). Press ▶ to <b>hear</b> each idea. Then face Corinne!','<span class="hint">🔊 Turn your sound on. All sounds are made right here in the browser.</span>']},
  {t:'Describe first, interpret second',b:['Describe what the music <b>does</b>: its pace, intensity, texture, melodic contour and changes.','Only then offer a personal <b>interpretation</b>.','Meaning is shaped by performance, listening context and cultural familiarity. One passage can support <b>more than one</b> interpretation.']},
  {t:'Audible evidence',b:['Point to what you can <b>actually hear</b>, for example a <b>crescendo</b> or a <b>repeated pulse</b>.','Avoid claiming a single fixed emotion or story.','Controls: ← → move, Space jump, J paint-attack, E / 👆 interact.']}],
 exd:[
  {x:350,y:390,k:'pitch',t:'Pitch and melody',b:['<b>Pitch</b>: how high or low a tone is. <b>Melody</b>: a line of pitches.','<b>Listen for:</b> are tones higher or lower, moving smoothly or by leaps?'+'<br>'+sndBtn('pit_hi','High')+sndBtn('pit_lo','Low')+sndBtn('mel_smooth','Smooth')+sndBtn('mel_leap','Leaps')]},
  {x:1400,y:390,k:'rhythm',t:'Rhythm and tempo',b:['<b>Rhythm</b>: how beats are grouped. <b>Tempo</b>: the pace, slow or fast.','<b>Listen for:</b> where the strong beat falls, and how fast the pulse moves.'+'<br>'+sndBtn('tempo_slow','Slow')+sndBtn('tempo_fast','Fast')+sndBtn('grp2','Groups of 2')+sndBtn('grp3','Groups of 3')]},
  {x:2300,y:390,k:'dynamics',t:'Dynamics',b:['<b>Dynamics</b>: how soft or loud the sound is, and when it changes.','<b>Listen for:</b> where does the sound become soft or loud? A <b>crescendo</b> gets louder.'+'<br>'+sndBtn('soft_loud','Soft, then loud')+sndBtn('cresc','Crescendo')]},
  {x:3250,y:390,k:'timbre',t:'Timbre',b:['<b>Timbre</b>: the quality that distinguishes one instrument or voice from another, even on the <b>same pitch</b>.','<b>Listen for:</b> bright, dull, buzzy, smooth, ringing or plucked.'+'<br>'+sndBtn('tim_pure','Smooth')+sndBtn('tim_buzz','Buzzy')+sndBtn('tim_bell','Bell-like')+sndBtn('tim_pluck','Plucked')]},
  {x:4150,y:390,k:'harmony',t:'Harmony and texture',b:['<b>Harmony</b>: sounds combined together. <b>Texture</b>: how dense or sparse they are.','<b>Listen for:</b> do sounds combine densely or remain sparse?'+'<br>'+sndBtn('tex_sparse','Sparse')+sndBtn('tex_dense','Dense')+sndBtn('tex_grow','Layers join')]},
  {x:4780,y:390,k:'form',t:'Form',b:['<b>Form</b>: the shape of a piece. Ideas can <b>repeat</b>, <b>vary</b> or <b>contrast</b>.','<b>Listen for:</b> which passages come back, and which are new?'+'<br>'+sndBtn('form_aba','A–B–A')+sndBtn('form_aab','A–A–B')]}],
 cl:[
  {q:'🔊 Listen to the melody. How do the tones move?',snd:'mel_leap',o:['By leaps','Smoothly, step by step','On one repeated note'],a:0,e:'The tones jump up and down by leaps. That is melodic contour: pitch and melody.'},
  {q:'🔊 Listen to the beats. How are they grouped?',snd:'grp3',o:['In groups of 2','In groups of 3','Not grouped at all'],a:1,e:'One strong beat, then two weak ones: groups of 3. That is rhythm.'},
  {q:'🔊 Listen. What happens to the sound?',snd:'cresc',o:['It gets louder','It gets softer','It stays the same'],a:0,e:'A pulse that grows louder is a crescendo: dynamics.'},
  {q:'🔊 Listen. Which tone quality did you hear?',snd:'tim_buzz',o:['Smooth and pure','Buzzy and bright','Bell-like'],a:1,e:'Same pitch, different tone quality. That is timbre.'},
  {q:'🔊 Listen. How would you describe the texture?',snd:'tex_dense',o:['Sparse, a single line','Dense, many sounds together','Only one repeated beat'],a:1,e:'Many sounds combine at once: a dense texture.'},
  {q:'🔊 Listen to the three phrases. Which pattern?',snd:'form_aba',o:['A–B–A','A–A–A','A–B–C'],a:0,e:'The first idea returns after a contrast: A–B–A. That is form.'}],
 qz:[
  {q:'🔊 What do you notice about the pitch?',snd:'scale_up',o:['It rises step by step','It leaps down, then stops','It stays on one note'],a:0,f:'the Pitch and melody stop',e:'The tones climb smoothly upward, step by step.'},
  {q:'🔊 The same pitch plays twice. What changes between the two sounds?',snd:'tim_two',o:['The timbre (tone quality)','The dynamics','The form'],a:0,f:'the Timbre stop',e:'Pitch and loudness stay the same, but the quality changes: timbre.'},
  {q:'🔊 How does the texture change?',snd:'tex_grow',o:['More layers join, so it gets denser','It gets sparser as layers leave','It never changes'],a:0,f:'the Harmony and texture stop',e:'A single line gains more layers: the texture becomes denser.'},
  {q:'What should you do FIRST when listening to instrumental music?',o:['Describe what the music does (pace, intensity, texture)','Decide the one true story it tells','Name the composer’s exact feeling'],a:0,f:'the “Describe first, interpret second” lesson card',e:'Describe the sound first, then offer a personal interpretation.'},
  {q:'🔊 Someone says, “This music builds tension.” Which is the best AUDIBLE EVIDENCE?',snd:'evid',o:['A repeated pulse that gets louder (a crescendo)','Music like this always means danger','I felt nervous, so it must be about a storm'],a:0,f:'the “Audible evidence” lesson card',e:'Audible evidence is something you can point to in the sound: a repeated pulse and a crescendo.'}]}
];
function applyRoom(i){RI=i;const r=ROOMS[i];LESSON=r.lesson;EXD=r.exd;CL=r.cl;QZ=r.qz;YES=r.yes;NO=r.no}
function grantKeys(){for(let i=1;i<4;i++)if(prog.cleared[i-1]&&!prog.dk[i]&&prog.bag.indexOf(KEYIDS[i])<0){prog.bag.push(KEYIDS[i]);save();BAGPULSE=26;note('🔑 You got the '+DN[i]+' Key! Use it on the '+DN[i]+' door.')}}
// ---- Room 2 warm-up: Movement Match (cards) ----
let WI=0,WO=[];
function wuStart(){WI=0;wuCard()}
function wuCard(){const c=CL[WI],T=RI===3?['Listen & Choose','Listen, then choose what you heard.','🎧']:RI===2?['Feature Finder','Which feature is this viewer asking about?','🖌']:['Movement Match','Which movement is this?','🖌'];WO=shuf(c.o.map((x,i)=>[x,i]));musStop();show(`<h2>${T[2]} ${T[0]} </h2>${pips(WI,CL.length)}<p class="q">${c.q}</p>${c.snd?'<button class="p" onclick="musPlay(\''+c.snd+'\')">🔊 Play again</button>':''}<p class="hint">${T[1]} Warm-up: no penalty!</p>`+WO.map((x,j)=>optBtn('wuAns',j,x[0])).join(''));if(c.snd)setTimeout(()=>musPlay(c.snd),250)}
function wuAns(j){musStop();const c=CL[WI],r=WO[j][1]===c.a;mood(r?'happy':'sad',150);show(`<h2 class="${r?'ok':'no'}">${r?'Correct! ✔':'Not quite ✖'}</h2>${say(r?'happy':'sad',pickR(r?YES:NO))}<p>${r?'':'Answer: <b>'+c.o[c.a]+'</b>. '}${c.e}</p><button class="p" onclick="wuNext()">Next ▶</button>`)}
function wuNext(){WI++;WI>=CL.length?show(`<h2>${ROOMS[RI].ve} ${ROOMS[RI].vn}</h2>${say('think','Warm brushes? Then the real test: five questions, and you need four!')}<button class="p" onclick="quizStart()">Start the quiz ▶</button>`):wuCard()}
// ================= ROOM 2 PLACEHOLDER ART (swap for sprites) =================
const ART2={
light(x,y,w,h){const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#f6b26b');q.addColorStop(.6,'#ffe3a1');q.addColorStop(1,'#6fa8dc');g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle='#fff3b0';g.beginPath();g.arc(x+w*.68,y+h*.38,w*.14,0,7);g.fill();for(let i=0;i<28;i++){g.fillStyle=['#e06666','#6aa84f','#3d85c6','#f1c232','#8e7cc3'][i%5];g.fillRect(x+rnd(i+1)*w*.9,y+h*.5+rnd(i+9)*h*.45,w*.12,h*.05)}},
inner(x,y,w,h){g.fillStyle='#1d1640';g.fillRect(x,y,w,h);g.fillStyle='#ffe9a8';g.beginPath();g.arc(x+w*.72,y+h*.25,w*.12,0,7);g.fill();g.fillStyle='#1d1640';g.beginPath();g.arc(x+w*.77,y+h*.22,w*.11,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x+w*.4,y+h*.55,w*.3,h*.16,0,0,7);g.fill();g.fillStyle='#6a4bb0';g.beginPath();g.arc(x+w*.4,y+h*.55,h*.12,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(x+w*.4,y+h*.55,h*.05,0,7);g.fill();g.fillStyle='#c97b84';g.fillRect(x,y+h*.86,w,h*.14)},
cubism(x,y,w,h){const C=['#d9a066','#8aa4c8','#e8d5b5','#b5602f','#6b7a5a','#c9a6ff'],P=[[.1,.1,.55,.05,.45,.5],[.55,.05,.95,.2,.7,.55],[.2,.55,.7,.5,.5,.95],[.7,.55,.95,.5,.9,.95],[.1,.1,.45,.5,.15,.6],[.45,.5,.7,.55,.5,.95]];g.fillStyle='#e8dcc6';g.fillRect(x,y,w,h);P.forEach((p,i)=>{g.fillStyle=C[i];g.beginPath();g.moveTo(x+p[0]*w,y+p[1]*h);g.lineTo(x+p[2]*w,y+p[3]*h);g.lineTo(x+p[4]*w,y+p[5]*h);g.closePath();g.fill();g.strokeStyle='#2b2433';g.lineWidth=1.2;g.stroke()});g.fillStyle='#fff';g.beginPath();g.ellipse(x+w*.42,y+h*.36,w*.07,h*.05,0,0,7);g.fill();g.fillStyle='#2b2433';g.beginPath();g.arc(x+w*.42,y+h*.36,w*.025,0,7);g.fill()},
motion(x,y,w,h){g.fillStyle='#16324f';g.fillRect(x,y,w,h);g.strokeStyle='#8ecae6';g.lineWidth=1.2;for(let i=0;i<8;i++){g.beginPath();g.moveTo(x,y+h*(.15+i*.11));g.lineTo(x+w*.9,y+h*(.05+i*.11));g.stroke()}for(let i=0;i<6;i++){g.globalAlpha=.25+i*.13;g.fillStyle=i%2?'#ffb703':'#fb8500';g.beginPath();g.ellipse(x+w*(.15+i*.13),y+h*(.7-i*.08),w*.12,h*.07,-.5,0,7);g.fill()}g.globalAlpha=1},
pollock(x,y,w,h){g.fillStyle='#d9c9a3';g.fillRect(x,y,w,h);for(let i=0;i<70;i++){g.strokeStyle=['#1d1d1d','#f2f2f2','#7a5a2a','#3b5a7a'][i%4];g.lineWidth=.7+rnd(i+3)*1.4;g.beginPath();g.moveTo(x+rnd(i)*w,y+rnd(i+70)*h);g.bezierCurveTo(x+rnd(i+140)*w,y+rnd(i+210)*h,x+rnd(i+280)*w,y+rnd(i+350)*h,x+rnd(i+420)*w,y+rnd(i+490)*h);g.stroke()}},
site(x,y,w,h){g.fillStyle='#cfc6b8';g.fillRect(x,y,w,h);g.fillStyle='#8a7f72';for(let i=0;i<4;i++)g.fillRect(x+w*(.08+i*.24),y+h*.1,w*.12,h*.5);g.fillStyle='#5b5048';g.fillRect(x,y+h*.78,w,h*.05);g.fillRect(x,y+h*.9,w,h*.05);g.fillStyle='#c78bff';g.fillRect(x+w*.38,y+h*.42,w*.24,h*.3)},
materials(x,y,w,h){g.fillStyle='#22283a';g.fillRect(x,y,w,h);for(let i=0;i<24;i++){g.fillStyle=['#8ecae6','#bde0fe','#a2d2ff','#cdb4db'][i%4];g.globalAlpha=.75;g.fillRect(x+rnd(i)*w*.85,y+h*.35+rnd(i+30)*h*.55,w*.07,h*.14)}g.globalAlpha=1;g.fillStyle='rgba(255,245,180,.5)';g.beginPath();g.moveTo(x+w*.5,y);g.lineTo(x+w*.15,y+h);g.lineTo(x+w*.85,y+h);g.fill()},
moving(x,y,w,h){g.fillStyle='#efe7f7';g.fillRect(x,y,w,h);g.strokeStyle='#6a4bb0';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(x+w*.08,y+h*.85);g.bezierCurveTo(x+w*.4,y+h*.9,x+w*.2,y+h*.3,x+w*.6,y+h*.4);g.lineTo(x+w*.92,y+h*.15);g.stroke();g.setLineDash([]);g.fillStyle='#2b2433';g.beginPath();g.arc(x+w*.08,y+h*.85,h*.04,0,7);g.fill();g.fillStyle='#c78bff';g.fillRect(x+w*.86,y+h*.08,w*.1,h*.14)},
particip(x,y,w,h){g.fillStyle='#1b1530';g.fillRect(x,y,w,h);for(let r=0;r<4;r++)for(let c=0;c<6;c++){const on=(r+c+Math.floor(t/20))%3===0;g.fillStyle=on?'#ffd166':'#3a3160';g.fillRect(x+w*(.04+c*.16),y+h*(.12+r*.21),w*.13,h*.17)}},
meaning(x,y,w,h){const q=g.createRadialGradient(x+w/2,y+h/2,2,x+w/2,y+h/2,w*.6);q.addColorStop(0,'#fff6d6');q.addColorStop(1,'#6a4bb0');g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle='#2b2433';g.font='bold '+Math.round(h*.5)+'px system-ui';g.textAlign='center';g.fillText('?',x+w/2,y+h*.68);g.textAlign='left'},
idea(x,y,w,h){g.fillStyle='#ffe66d';g.fillRect(x,y,w,h);g.fillStyle='#e63946';g.beginPath();g.arc(x+w*.5,y+h*.42,w*.3,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x+w*.2,y+h*.38,w*.6,h*.07);g.fillStyle='#1d1d1d';for(let r=0;r<3;r++)for(let c=0;c<6;c++){g.beginPath();g.arc(x+w*(.1+c*.16),y+h*(.78+r*.07),w*.025,0,7);g.fill()}}
},ARTC={};
// ================= ROOM 4 (MUSIC): generated sound, no audio files =================
const MUS={g:null},mf=m=>440*Math.pow(2,(m-69)/12);
function musStop(){try{const a=AU,o=MUS.g;MUS.g=null;if(a&&o){o.gain.cancelScheduledValues(a.currentTime);o.gain.setTargetAtTime(0,a.currentTime,.02);setTimeout(()=>{try{o.disconnect()}catch(e){}},300)}}catch(e){}}
function musNote(a,out,m,t0,d,v,w,o){const f=mf(m),at=(o&&o.atk)||.02,rl=(o&&o.rel)||Math.min(.25,d*.6);
 const mk=(ty,fr,vol)=>{const os=a.createOscillator(),gn=a.createGain(),pk=Math.max(.0003,v*vol);os.type=ty;os.frequency.value=fr;
  gn.gain.setValueAtTime(.0001,t0);gn.gain.exponentialRampToValueAtTime(pk,t0+at);gn.gain.setValueAtTime(pk,t0+Math.max(at,d-rl));gn.gain.exponentialRampToValueAtTime(.0001,t0+d+.02);
  os.connect(gn);gn.connect(out);os.start(t0);os.stop(t0+d+.05)};
 if(w==='bell')[[1,1],[2.76,.5],[5.4,.3],[8.93,.15]].forEach(p=>mk('sine',f*p[0],p[1]));
 else if(w==='pluck'){mk('triangle',f,1);mk('sine',f*2,.3)}
 else if(w==='buzz')mk('sawtooth',f,.5);
 else if(w==='pure')mk('sine',f,1);
 else if(w==='low'){mk('triangle',f,1);mk('sine',f*2,.4)}
 else mk(w||'triangle',f,1)}
const SND={
 pit_hi:N=>N(84,0,1.3,.5,'pure'),
 pit_lo:N=>N(46,0,1.5,.8,'low'),
 scale_up:N=>[60,62,64,65,67,69,71,72].forEach((m,i)=>N(m,i*.34,.3,.4)),
 mel_smooth:N=>[64,65,67,65,64,62,64].forEach((m,i)=>N(m,i*.36,.33,.4)),
 mel_leap:N=>[60,72,64,79,55,76,60].forEach((m,i)=>N(m,i*.38,.3,.4)),
 tempo_slow:N=>{for(let i=0;i<4;i++)N(55,i*1,.2,.8,'pluck',{rel:.2,atk:.004})},
 tempo_fast:N=>{for(let i=0;i<12;i++)N(55,i*.2,.12,.8,'pluck',{rel:.12,atk:.004})},
 grp3:N=>{for(let i=0;i<12;i++)i%3?N(70,i*.4,.15,.3,'pluck',{rel:.15,atk:.004}):N(52,i*.4,.22,.9,'pluck',{rel:.22,atk:.004})},
 grp2:N=>{for(let i=0;i<8;i++)i%2?N(70,i*.4,.15,.3,'pluck',{rel:.15,atk:.004}):N(52,i*.4,.22,.9,'pluck',{rel:.22,atk:.004})},
 soft_loud:N=>{[64,67,72].forEach((m,i)=>N(m,i*.45,.42,.1));[64,67,72].forEach((m,i)=>N(m,1.8+i*.45,.42,.75))},
 cresc:N=>{for(let i=0;i<10;i++)N(67,i*.34,.3,.05+i*.08,'triangle',{rel:.2})},
 evid:N=>{for(let i=0;i<14;i++)N(48,i*.3,.22,.06+i*.055,'pluck',{rel:.22,atk:.004})},
 tim_pure:N=>N(69,0,1.1,.4,'pure'),
 tim_buzz:N=>N(69,0,1.1,.4,'buzz'),
 tim_bell:N=>N(69,0,2,.5,'bell',{rel:2,atk:.003}),
 tim_pluck:N=>N(69,0,1,.6,'pluck',{rel:1,atk:.003}),
 tim_two:N=>{N(69,0,1,.4,'pure');N(69,1.4,1,.4,'buzz')},
 tex_sparse:N=>[60,64,67,64].forEach((m,i)=>N(m,i*.5,.45,.35)),
 tex_dense:N=>{[36,48,55,60,64,67,72,76].forEach(m=>N(m,0,2.4,.17,'triangle',{atk:.1,rel:.8}));[72,76,79,76].forEach((m,i)=>N(m,i*.55,.5,.25))},
 tex_grow:N=>{[60,64,67,64].forEach((m,i)=>N(m,i*.5,.45,.3));[48,55,52,55].forEach((m,i)=>N(m,2+i*.5,.45,.3));[72,76,79,76].forEach((m,i)=>N(m,4+i*.5,.45,.25));[36,43].forEach((m,i)=>N(m,4+i*1,.95,.4,'low'))},
 form_aba:N=>{const A=[60,62,64,60],B=[67,71,74,71,67],P=(ph,s)=>ph.forEach((m,i)=>N(m,s+i*.3,.28,.4));P(A,0);P(B,1.9);P(A,3.8)},
 form_aab:N=>{const A=[60,62,64,60],B=[67,71,74,71,67],P=(ph,s)=>ph.forEach((m,i)=>N(m,s+i*.3,.28,.4));P(A,0);P(A,1.9);P(B,3.8)}
};
function musPlay(k){const a=au();if(!a||!SND[k])return;musStop();const out=a.createGain();out.gain.value=.6;out.connect(a.destination);MUS.g=out;const t0=a.currentTime+.06;SND[k]((m,st,d,v,w,o)=>musNote(a,out,m,t0+st,d,v,w,o))}
function sndBtn(k,l){return '<button class="snd" onclick="musPlay(\''+k+'\')">▶ '+l+'</button>'}
// ---- exhibit pictures for Room 4 (drawn in code) ----
Object.assign(ART2,{
 pitch(x,y,w,h){const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#2a1f5c');q.addColorStop(1,'#5b4a9a');g.fillStyle=q;g.fillRect(x,y,w,h);g.strokeStyle='rgba(255,240,210,.7)';g.lineWidth=1;for(let i=0;i<5;i++){const yy=y+h*(.34+i*.1);g.beginPath();g.moveTo(x+w*.06,yy);g.lineTo(x+w*.94,yy);g.stroke()}
  const ys=[.74,.66,.58,.5,.42,.34];ys.forEach((v,i)=>{const nx=x+w*(.16+i*.13),ny=y+h*v;g.fillStyle='#ffb3d9';g.beginPath();g.ellipse(nx,ny,w*.055,h*.035,-.3,0,7);g.fill();g.strokeStyle='#ffb3d9';g.lineWidth=1.2;g.beginPath();g.moveTo(nx+w*.05,ny);g.lineTo(nx+w*.05,ny-h*.15);g.stroke()});
  g.fillStyle='#ffe29a';g.font='bold '+Math.round(h*.14)+'px system-ui';g.textAlign='center';g.fillText('▲',x+w/2,y+h*.22);g.textAlign='left'},
 rhythm(x,y,w,h){g.fillStyle='#16394a';g.fillRect(x,y,w,h);g.fillStyle='#d99a55';g.beginPath();g.moveTo(x+w*.32,y+h*.62);g.lineTo(x+w*.68,y+h*.62);g.lineTo(x+w*.58,y+h*.12);g.lineTo(x+w*.42,y+h*.12);g.closePath();g.fill();g.strokeStyle='#fff3d0';g.lineWidth=2;g.beginPath();g.moveTo(x+w*.5,y+h*.58);g.lineTo(x+w*.62,y+h*.1);g.stroke();g.fillStyle='#ffd166';g.beginPath();g.arc(x+w*.6,y+h*.22,w*.05,0,7);g.fill();
  for(let i=0;i<4;i++){g.fillStyle=i===0?'#ff8fab':'#8fd3ff';g.beginPath();g.arc(x+w*(.2+i*.2),y+h*.82,w*(i===0?.075:.05),0,7);g.fill()}},
 dynamics(x,y,w,h){g.fillStyle='#3b1f3f';g.fillRect(x,y,w,h);g.strokeStyle='#fff3d0';g.lineWidth=2;g.beginPath();g.moveTo(x+w*.1,y+h*.3);g.lineTo(x+w*.9,y+h*.15);g.moveTo(x+w*.1,y+h*.3);g.lineTo(x+w*.9,y+h*.45);g.stroke();
  for(let i=0;i<5;i++){const bh=h*(.08+i*.1);g.fillStyle=['#b9a6ff','#c49bff','#e08fe0','#ff8fb8','#ff6f91'][i];g.fillRect(x+w*(.12+i*.16),y+h*.88-bh,w*.11,bh)}
  g.fillStyle='#ffe29a';g.font='italic bold '+Math.round(h*.13)+'px Georgia,serif';g.fillText('p',x+w*.05,y+h*.12);g.fillText('f',x+w*.84,y+h*.12)},
 timbre(x,y,w,h){g.fillStyle='#1d2a4a';g.fillRect(x,y,w,h);g.lineWidth=2;g.lineJoin='round';[['#8fd3ff',.2],['#ffb86b',.5],['#ff8fb8',.8]].forEach((r,k)=>{g.strokeStyle=r[0];g.beginPath();const cy=y+h*r[1],n=24;for(let i=0;i<=n;i++){const u=i/n,px=x+w*(.08+u*.84);let v;if(k===0)v=Math.sin(u*6.283*2);else if(k===1)v=((u*3)%1)*2-1;else v=Math.sin(u*6.283*2)>0?1:-1;const py=cy-v*h*.09;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()})},
 harmony(x,y,w,h){g.fillStyle='#2a1738';g.fillRect(x,y,w,h);const C=['#8fd3ff','#c49bff','#ff8fb8','#ffd166','#7ee0b0','#ffb86b'];for(let r=0;r<6;r++){const sx=r<1?.1:.1+r*.1;g.fillStyle=C[r];g.globalAlpha=.85;g.beginPath();g.roundRect(x+w*sx,y+h*(.14+r*.12),w*(.9-sx),h*.08,4);g.fill()}g.globalAlpha=1;g.fillStyle='#fff3d0';g.font='bold '+Math.round(h*.1)+'px system-ui';g.fillText('+ + +',x+w*.1,y+h*.94)},
 form(x,y,w,h){g.fillStyle='#2b2236';g.fillRect(x,y,w,h);[['A','#ff8fab',.08],['B','#7fd3c4',.38],['A','#ff8fab',.68]].forEach(b=>{g.fillStyle=b[1];g.beginPath();g.roundRect(x+w*b[2],y+h*.32,w*.24,h*.3,5);g.fill();g.fillStyle='#2b2236';g.font='bold '+Math.round(h*.2)+'px Georgia,serif';g.textAlign='center';g.fillText(b[0],x+w*(b[2]+.12),y+h*.54)});g.textAlign='left';g.strokeStyle='#ffe29a';g.lineWidth=1.5;g.beginPath();g.moveTo(x+w*.2,y+h*.26);g.quadraticCurveTo(x+w*.5,y+h*.05,x+w*.8,y+h*.26);g.stroke();g.beginPath();g.moveTo(x+w*.1,y+h*.8);g.lineTo(x+w*.9,y+h*.8);g.stroke()}
});
function dream(x,b){g.save();g.globalAlpha=.55;for(let k=0;k<5;k++){const px=x-34+k*17+Math.sin(t*.04+k)*4,py=GROUND-14-Math.abs(Math.sin(t*.03+k*2))*6,r=15+k%2*5,gr=g.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(200,170,255,.75)');gr.addColorStop(1,'rgba(200,170,255,0)');g.fillStyle=gr;g.fillRect(px-r,py-r,r*2,r*2)}g.restore();
 if(!vilDraw(g,'3',x,GROUND+b,t,1,0,'idle',{eye:'#ffd98a'})){g.fillStyle='#0d0818';g.beginPath();g.moveTo(x-24,GROUND);g.lineTo(x+24,GROUND);g.lineTo(x+15,GROUND-62);g.lineTo(x-15,GROUND-62);g.fill()}
 g.save();g.textAlign='center';['♪','♫','♩'].forEach((n,k)=>{const u=((t*.012+k/3)%1),a=Math.sin(u*Math.PI);g.globalAlpha=.85*a;g.fillStyle=['#ffd98a','#ffb3e6','#c9b6ff'][k];g.font='bold '+(16+k*3)+'px system-ui';g.fillText(n,x-30+k*30+Math.sin(t*.05+k*2)*6,GROUND-70-u*46)});g.restore()}

function art2(k,x,y,w,h){const key=k+'|'+Math.round(w)+'|'+Math.round(h);let c=ARTC[key];if(!c){c=document.createElement('canvas');c.width=Math.round(w*2);c.height=Math.round(h*2);const o=g;g=c.getContext('2d');g.scale(2,2);try{ART2[k](0,0,w,h)}finally{g=o}ARTC[key]=c}g.drawImage(c,x,y,w,h)}
function brume(x,b){g.save();g.globalAlpha=.6;for(let k=0;k<5;k++){const px=x-34+k*17+Math.sin(t*.04+k)*4,py=GROUND-14-Math.abs(Math.sin(t*.03+k*2))*6,r=15+k%2*5,gr=g.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(190,215,255,.75)');gr.addColorStop(1,'rgba(190,215,255,0)');g.fillStyle=gr;g.fillRect(px-r,py-r,r*2,r*2)}g.restore();
 if(!vilDraw(g,'c1',x,GROUND+b,t,1,0,'idle',{eye:RI===2?'#c78bff':'#ffb3e6'})){g.fillStyle='#0d0818';g.beginPath();g.moveTo(x-24,GROUND);g.lineTo(x+24,GROUND);g.lineTo(x+15,GROUND-62);g.lineTo(x-15,GROUND-62);g.fill()}}
function skipToRoom(n){prog.seenIntro=1;for(let i=0;i<n-1;i++){prog.cleared[i]=1;prog.artifacts[i]=prog.artifacts[i]||1;prog.stars[i]=prog.stars[i]||1}for(let i=0;i<n;i++){prog.dk[i]=1;const k=KEYIDS[i];if(prog.bag.indexOf(k)<0)prog.bag.push(k)}save();if(INTRO.on)INTRO.finish();hide();toLobby()}
function skipToRoom2(){prog.seenIntro=1;prog.cleared[0]=1;prog.artifacts[0]=prog.artifacts[0]||1;prog.stars[0]=prog.stars[0]||1;prog.dk[0]=1;prog.dk[1]=1;if(prog.bag.indexOf('key')<0)prog.bag.push('key');save();if(INTRO.on)INTRO.finish();hide();toLobby()}

function talkQM(){const n=seenN(),T=EX.length,R=ROOMS[RI];mood(n<T?'think':'happy',240);
 if(n<T){show(`<h2>${R.ve} ${R.vn}</h2><p>Ah, restorer! You have studied <b>${n}/${T}</b> exhibits.</p><p>Interact with <b>all ${T}</b> exhibits first — then we play a game!</p><button class="p" onclick="window.__n()">OK ▶</button>`);window.__n=()=>hide()}
 else{show(`<h2>${R.ve} ${R.vn}</h2>${say('happy',R.hi)}<p>You studied all <b>${T}/${T}</b> exhibits. Let me recall your journey…</p><button class="p" onclick="window.__n()">Continue ▶</button>`);
  window.__n=()=>{show(`<h2>📜 What you learned</h2>${li(R.recap.concat(EX.map(e=>'<b>'+e.t+'</b> — '+e.b[0])))}<button class="p" onclick="window.__n()">Got it ▶</button>`);
   window.__n=()=>{mood('proud',240);show(`<h2>${R.ve} ${R.vn}</h2>${say('proud',R.ch)}<button class="p" onclick="window.__n()">I accept the challenge ▶</button>`);window.__n=()=>{TK=1;R.go()}}}}}
// minigame
let ci=0;
function miniCard(){const c=CL[ci];show(`<h2>🖌 Three-Step Brush</h2>${pips(ci,CL.length)}<p class="q">${c.q}</p>${1?'<p class="hint">Hint: Describe = what is visible · Analyze = how it is arranged · Interpret = why it was made</p>':''}${optBtn('ans',0,'Describe','c0')}${optBtn('ans',1,'Analyze','c1')}${optBtn('ans',2,'Interpret','c2')}`)}
function ans(i){const c=CL[ci],r=i===c.a;mood(r?'happy':'sad',150);show(`<h2 class="${r?'ok':'no'}">${r?'Correct! ✔':'Not quite ✖'}</h2>${say(r?'happy':'sad',pickR(r?YES:NO))}<p>${c.e}</p><button class="p" onclick="miniNext()">Next ▶</button>`)}
function miniNext(){ci++;ci>=CL.length?quizStart():miniCard()}
// quiz
let QI=0,QS=0,QF=null;
function quizStart(){QI=0;QS=0;nextQ()}
function nextQ(){if(QI>=QZ.length)return quizEnd();const q=QZ[QI];const o=shuf(q.o.map((x,i)=>[x,i]));window.__o=o;musStop();show(`<h2>${ROOMS[RI].ve} ${ROOMS[RI].vn}<small style="display:block;font-size:.65em;font-style:italic">Quiz Master</small></h2>${pips(QI,QZ.length)}<p class="q">${q.q}</p>${q.snd?'<button class="p" onclick="musPlay(\''+q.snd+'\')">🔊 Play again</button>':''}${q.img?'<img src="'+artURL(q.img,160,110)+'" style="border-radius:8px;margin-bottom:.4em">':''}`+o.map((x,j)=>optBtn('pick',j,x[0])).join(''));if(q.snd)setTimeout(()=>musPlay(q.snd),250)}
function pick(j){musStop();const q=QZ[QI],r=window.__o[j][1]===q.a;if(r)QS++;mood(r?'happy':'sad',150);show(`<h2 class="${r?'ok':'no'}">${r?'Correct! ✔':'Not quite ✖'}</h2>${say(r?'happy':'sad',pickR(r?YES:NO))}<p>${r?'':'Answer: <b>'+q.o[q.a]+'</b>. '}${q.e}${r?'':'<br><span class="hint">You learned this at '+q.f+'.</span>'}</p><button class="p" onclick="QI++;nextQ()">Next ▶</button>`)}
function quizEnd(){if(QS>=4){const st=QS===5?3:2;if(!QF)QF=st;mood('proud',400);finish(QF)}else{QF=QF||1;mood('think',300);failCard({icon:'🤔',title:'Not quite yet!',score:QS+' / 5',say:say('think','Hmm… let us look again. Walk back through the exhibits in your mind.'),sub:'You need <b>4 correct</b> to pass.',retry:quizStart,retryLabel:'Try the quiz again',back:()=>{hide();note('Walk up to '+ROOMS[RI].vn+' and press E to try again!')}})}}
function finish(st){QD=1;const ri=RI,R=ROOMS[ri],first=prog.stars[ri]||0,stamp=st===3,isNew=!prog.artifacts[ri],kid=ri<3?KEYIDS[ri+1]:'key_cur',aid='art'+ri;
 prog.cleared[ri]=1;if(isNew){prog.artifacts[ri]=1;prog.artNew[ri]=1;[kid,aid].forEach(id=>{if(prog.bag.indexOf(id)<0)prog.bag.push(id)})}prog.stars[ri]=Math.max(first,st);if(stamp)prog.stamps[ri]=1;save();QF=null;
 const mask=ri<3&&VIL['n'+ri]&&VIL['n'+ri][0];
 show(`<h2>${isNew?'Trial complete!':'Rematch won!'} ${'⭐'.repeat(st)}</h2>${say('proud',stamp?R.f3:st===2?R.f2:'You passed!')}${isNew?`<div class="rw"><figure><img src="${itemIcon(kid,44)}" alt=""><figcaption>${ITEMS[kid].n}</figcaption></figure><figure><img src="${artIcon(ri,48)}" alt=""><figcaption>${ARTS[ri].n}</figcaption></figure></div><p>Carry the <b>${ARTS[ri].n}</b> to the Artifact Hall and <b>press E at its pedestal</b> to place it.</p>`:'<p>You already have this room’s rewards.</p>'}${stamp?'<p class="ok">🏅 Perfect Stamp earned!</p>':''}<button class="p" onclick="claimReward(${isNew?1:0},'${kid}','${aid}')">${isNew?'Claim rewards ▶':'Open exit portal ▶'}</button>`);
}
function claimReward(isNew,kid,aid){hide();if(isNew){pickup(kid);pickup(aid,openPortal)}else openPortal()}
// ---------- physics ----------
function artURL(k,w,h){try{const c=document.createElement('canvas');c.width=w;c.height=h;const old=g;g=c.getContext('2d');art(k,0,0,w,h);g=old;return c.toDataURL()}catch(e){return''}}
function fr(a,i){return IMG[a+'_0'+(i+1)]}
function ov(s){return P.x-HW<s.x+s.w&&P.x+HW>s.x&&P.y-PH<s.y+(s.h||0)&&P.y>s.y}
function splash(x,y,c,n){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*8,vy:-Math.random()*7,l:30+Math.random()*20,c})}
function hit(){if(P.inv>0||state!=='play'||mode!=='run')return;hp--;P.inv=90;P.hurt=26;P.vy=-6;P.vx=-P.face*4;P.ground=false;P.on=null;if(hp<=0){state='dead';P.ft=0}}
function fell(){if(state!=='play')return;if(mode==='lobby'){P.x=455;P.y=GROUND;P.vy=0;return}hp--;splash(P.x,H-30,'#3b8cff',20);P.x=lastSafe.x;P.y=lastSafe.y;P.vx=P.vy=0;P.on=null;P.inv=90;if(hp<=0){state='dead';P.ft=0}}
function kill(e){e.dead=1;score+=50;splash(e.x,e.y-20,e.c,24);splats.push({x:e.x,y:e.y,c:e.c,r:20+Math.random()*10})}
function update(){
 t++;if(toastT>0)toastT--;
 if(state==='play'){
  const run=(keys.right?1:0)-(keys.left?1:0);
  if(P.hurt>0)P.hurt--;else{P.vx=run*3.6*(P.atk>0?.4:1)*(P.ground?1:1.3);if(run)P.face=run;
   if(keys.jump&&P.ground){window.playSfx&&playSfx('jump',(P.jn=!P.jn)?1:1.25);P.vy=-12.5;P.ground=false;P.on=null}
   if(keys.atk&&P.atk===0&&mode==='run'){window.playSfx&&playSfx('attack');P.atk=1;P.atkT=0}}
  if(P.inv>0)P.inv--;
  if(DOPEN||UNL)P.vx=0;
  P.x+=P.vx;P.x=Math.max(mode==='lobby'?20-LL:20,Math.min(LEVEL-20,P.x));
  for(const s of S)if(ov(s)){if(P.vx>0)P.x=s.x-HW;else if(P.vx<0)P.x=s.x+s.w+HW;else P.x+=(P.x<s.x+s.w/2?-1:1)}
  P.vy=Math.min(P.vy+0.62,14);const oy=P.y;P.y+=P.vy;P.ground=false;let st=null;
  for(const s of S)if(ov(s)){if(P.vy>0){P.y=s.y;P.vy=0;P.ground=true;st=s}else if(P.vy<0){P.y=s.y+s.h+PH;P.vy=0}}
  if(P.vy>=0&&!P.ground)for(const o of O){if(P.x+HW>o.x&&P.x-HW<o.x+o.w&&oy<=o.y+6&&P.y>=o.y){P.y=o.y;P.vy=0;P.ground=true}}
  if(P.ground&&st&&st.k==='g'&&P.x>st.x+30&&P.x<st.x+st.w-30)lastSafe={x:P.x,y:P.y};
  if(P.y>H+60)fell();
  if(mode==='lobby'){if(!prog.hasKey&&!prog.cleared[0]&&P.ground&&Math.abs(P.x-KX)<34){prog.hasKey=1;KEYFX=60;pickup('key',()=>note('🔑 You found the key! Now unlock the Timeline door (E).'))}
   LN=DX.findIndex(d=>Math.abs(P.x-d)<45);HN=LN<0?HP.findIndex(x=>Math.abs(P.x-x)<44):-1;
   if(HFX){HFX.t++;if(HFX.t>120){const i=HFX.i,b=prog.bag.indexOf('art'+i);prog.artNew[i]=0;if(b>=0)prog.bag.splice(b,1);save();HFX=null;note('✨ '+ARTS[i].n+' placed! '+placedN()+'/4')}}
   if(UNL){unlStep()}else if(DOPEN){DOPEN.t++;if(DOPEN.t>=60){const f=DOPEN.cb;DOPEN=null;f()}}
   else if(keys.act&&!actPrev&&!uiOpen&&P.ground&&!HFX){
    if(LN>=0){if(unlocked(LN)){if(LN===0)openThen('l',0,()=>enter(0));else enter(LN)}else if(hasKeyFor(LN)){UNL={i:LN,t:0,h:true,hs:0}}else enter(LN)}
    else if(HN>=0){if(HN<4&&prog.artifacts[HN]&&prog.artNew[HN]){HFX={i:HN,t:0};sfx('click')}else if(HN===4&&placedN()>=4)openThen('h',4,()=>hallAct(4));else hallAct(HN)}}}
  if(mode==='run'){
   if(SPK.some(s=>P.x+HW>s[0]&&P.x-HW<s[0]+s[1])&&P.y>GROUND-26&&P.y<=GROUND+2)hit();
   if(P.atk>0){P.atkT++;const D=[2,5,8,6,5];let acc=0,f=0;for(;f<5;f++){acc+=D[f];if(P.atkT<=acc)break}
    if(f>=5){P.atk=0;P.atkT=0}else{P.ft=f;if(f===1||f===2){const ax=P.x+P.face*62;enemies.forEach(e=>{if(!e.dead&&Math.abs(e.x-ax)<55&&Math.abs(e.y-P.y)<60)kill(e)});if(t%3===0)splash(ax,P.y-38,'#3b8cff',2)}}}
   enemies.forEach(e=>{if(e.dead)return;if(Math.abs(e.x-P.x)<200&&Math.abs(e.y-P.y)<60)e.vx=(Math.sign(P.x-e.x)*.8)||e.vx;e.x+=e.vx;
    if(e.x<e.a){e.x=e.a;e.vx=Math.abs(e.vx)}if(e.x>e.b){e.x=e.b;e.vx=-Math.abs(e.vx)}
    if(Math.abs(e.x-P.x)<26&&P.y>e.y-45&&P.y<e.y+30){if(P.vy>2&&P.y<e.y-18){kill(e);P.vy=-8}else hit()}});
   blobs.forEach(b=>{if(!b.got&&Math.abs(b.x-P.x)<26&&Math.abs(b.y-(P.y-38))<42){b.got=1;score+=10;splash(b.x,b.y,b.c,10)}});
   NEAR=EX.find(e=>Math.abs(P.x-e.x)<60&&Math.abs(P.y-e.y)<40)||(Math.abs(P.x-QMX)<70?'qm':null);
   if(keys.act&&!actPrev&&!uiOpen&&NEAR){P.vx=0;NEAR==='qm'?talkQM():popup(NEAR)}
  }
  actPrev=!!keys.act;
  {const want=!uiOpen&&(!!PICK||(mode==='lobby'?(LN>=0||HN>=0):!!NEAR)),pd=document.getElementById('pad');
   if(pd.classList.contains('inter')!==want){pd.classList.toggle('inter',want);keys.act=false;keys.atk=false;pd.querySelectorAll('[data-k="act"],[data-k="atk"]').forEach(b=>b.classList.remove('on'))}}
  let a=P.hurt>0?'hurt':P.atk>0?'attack':!P.ground?'jump':Math.abs(P.vx)>0.1?'walk':'idle';
  if(a!==P.anim){P.anim=a;if(a!=='attack')P.ft=0}
  if(a!=='attack')P.ft+=({idle:.1,walk:.22,jump:0,hurt:.15})[a];
 }else if(state==='dead'){P.ft=Math.min(4.99,P.ft+.12);if(P.ft>=4.9&&!uiOpen)failCard({icon:'💔',title:'Out of hearts!',sub:'Your lessons are saved — just run again!',retry:startRun,back:goLobby})}
 cam+=((P.x-W*(mode==='lobby'?.5:.4))-cam)*(SNAP>0?1:.12);if(SNAP>0)SNAP--;cam=Math.max(mode==='lobby'?-LL:0,Math.min(LEVEL-W,cam));
 parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.4;p.l--});parts=parts.filter(p=>p.l>0);
}
// ---------- drawing ----------
const SIL=new Map();
function sil(im){let c=SIL.get(im);if(!c){c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff1bd';x.fillRect(0,0,c.width,c.height);SIL.set(im,c)}return c}
function drawSprite(a,i,x,y,face,alpha){const im=fr(a,i);if(!im)return;g.save();g.globalAlpha=alpha;g.translate(x,y);g.scale(face*SC,SC);
 const ox=a==='attack'?-51:-im.width/2,oy=-im.height;
 g.drawImage(im,ox,oy);g.restore()}
const PHOTO={};setTimeout(()=>{Object.values(PHOTO).forEach(p=>{p.onload=()=>{LK='#'}});LK='#'},0);(PHOTO['cave']=new Image()).src=_AV[140];(PHOTO['egypt']=new Image()).src=_AV[141];(PHOTO['greece']=new Image()).src=_AV[142];(PHOTO['rome']=new Image()).src=_AV[143];(PHOTO['gothic']=new Image()).src=_AV[144];(PHOTO['ren']=new Image()).src=_AV[145];
function art(k,x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const cx=x+w/2;if(ART2[k]){art2(k,x,y,w,h);g.restore();return}
 {const P=PHOTO[k];if(P&&P.complete&&P.naturalWidth){const s=Math.max(w/P.naturalWidth,h/P.naturalHeight),dw=P.naturalWidth*s,dh=P.naturalHeight*s;g.drawImage(P,x+(w-dw)/2,y+(h-dh)/2,dw,dh);g.restore();return}}
 if(k==='cave'){g.fillStyle='#7b5a44';g.fillRect(x,y,w,h);g.fillStyle='#2e1f17';g.beginPath();g.ellipse(cx,y+h*.55,w*.32,h*.2,0,0,7);g.ellipse(cx-w*.3,y+h*.45,w*.12,h*.12,0,0,7);g.fill();g.fillRect(cx-w*.25,y+h*.65,5,h*.2);g.fillRect(cx+w*.15,y+h*.65,5,h*.2);g.fillStyle='#d9b38c';[0,1,2].forEach(i=>{g.beginPath();g.arc(x+w*.2+i*12,y+h*.2,5,0,7);g.fill()})}
 else if(k==='egypt'){g.fillStyle='#e6c98a';g.fillRect(x,y,w,h);g.fillStyle='#2b5fa8';g.fillRect(x,y+h*.12,w,5);g.fillStyle='#a8602b';g.beginPath();g.arc(cx,y+h*.3,10,0,7);g.fill();g.fillRect(cx-9,y+h*.4,18,h*.35);g.fillStyle='#222';g.fillRect(cx+2,y+h*.27,5,3);g.fillStyle='#a8602b';g.fillRect(cx+8,y+h*.45,24,5)}
 else if(k==='greece'){g.fillStyle='#bcd7e6';g.fillRect(x,y,w,h);g.fillStyle='#f2f0ea';g.beginPath();g.arc(cx,y+h*.28,12,0,7);g.fill();g.beginPath();g.moveTo(cx-18,y+h*.9);g.lineTo(cx-10,y+h*.4);g.lineTo(cx+10,y+h*.4);g.lineTo(cx+18,y+h*.9);g.fill();g.fillStyle='#d6d2c8';g.fillRect(x+6,y+h*.88,w-12,8)}
 else if(k==='rome'){g.fillStyle='#c9946a';g.fillRect(x,y,w,h);g.fillStyle='#e8d5b5';g.fillRect(x+8,y+h*.2,w-16,h*.7);g.fillStyle='#c9946a';g.beginPath();g.arc(cx,y+h*.55,w*.25,Math.PI,0);g.lineTo(cx+w*.25,y+h*.9);g.lineTo(cx-w*.25,y+h*.9);g.fill()}
 else if(k==='gothic'){g.fillStyle='#1c1830';g.fillRect(x,y,w,h);const cs=['#d33','#36c','#e8b830','#2a9','#c3c','#e72'];for(let r=0;r<4;r++)for(let c=0;c<3;c++){g.fillStyle=cs[(r*3+c)%6];g.fillRect(x+8+c*(w-16)/3+1,y+8+r*(h-16)/4+1,(w-16)/3-3,(h-16)/4-3)}}
 else if(k==='chjp'){g.fillStyle='#efe3c6';g.fillRect(x,y,w,h);g.fillStyle='#d9533a';g.beginPath();g.arc(x+w*.72,y+h*.28,w*.09,0,7);g.fill();g.fillStyle='#2a2a33';g.beginPath();g.moveTo(x,y+h*.72);g.lineTo(x+w*.22,y+h*.38);g.lineTo(x+w*.4,y+h*.62);g.lineTo(x+w*.58,y+h*.45);g.lineTo(x+w*.8,y+h*.72);g.closePath();g.fill();g.fillStyle='#2b5fa8';g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+h*.82);g.quadraticCurveTo(x+w*.25,y+h*.7,x+w*.5,y+h*.84);g.quadraticCurveTo(x+w*.75,y+h*.96,x+w,y+h*.8);g.lineTo(x+w,y+h);g.fill();g.fillStyle='#c0392b';g.fillRect(x+w-16,y+8,9,12)}
 else{g.fillStyle='#d9a066';g.fillRect(x,y,w,h);g.fillStyle='#7aa7d9';g.fillRect(x,y,w,h*.5);g.fillStyle='#f0c9a0';g.fillRect(x+6,y+h*.55,w*.42,7);g.fillRect(cx+6,y+h*.4,w*.4,7);g.fillStyle='#7a5a9a';g.beginPath();g.ellipse(x+w*.28,y+h*.8,w*.22,h*.12,0,0,7);g.fill()}
 g.restore()}
const ICON_LOCK=new Image(),ICON_HAND=new Image();ICON_LOCK.src=_AV[146];ICON_HAND.src=_AV[147];
function tapHand(cx,cy,sz,col,pu){const k=sz/24;g.save();g.translate(cx-12*k,cy-12.2*k);g.scale(k,k);g.fillStyle=g.strokeStyle=col;
 g.lineCap='round';g.lineWidth=1.7;g.globalAlpha*=(.55+.45*pu);g.beginPath();g.arc(10.7,9.2,6.4,Math.PI*1.18,Math.PI*1.4);g.stroke();g.beginPath();g.arc(10.7,9.2,6.4,Math.PI*1.6,Math.PI*1.82);g.stroke();g.globalAlpha/=(.55+.45*pu);
 [[9,4.6,3.5,11,1.75],[12.3,10.6,3,7,1.5],[14.9,11.4,3,7,1.5],[17.5,12.6,2.9,6.4,1.45],[8.3,12.6,11.5,8.6,3.8]].forEach(a=>{g.beginPath();g.roundRect(a[0],a[1],a[2],a[3],a[4]);g.fill()});
 g.save();g.translate(6.8,16);g.rotate(-28*Math.PI/180);g.translate(-6.8,-16);g.beginPath();g.roundRect(4.9,13,3.9,6.6,1.95);g.fill();g.restore();g.restore()}
const COARSE=(()=>{try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}})();
function bubble(x,y){
 const label='Interact',pu=.5+.5*Math.sin(t*.08),bob=Math.sin(t*.08)*2.5;
 g.save();g.font='bold 13px Georgia,serif';
 const tw=g.measureText(label).width,w=Math.round(tw+47),h=30,r=9,bx=Math.round(x-w/2),by=Math.round(y-20+bob),ty=by+h;
 // plaque body with a little pointer toward the thing you can use
 g.beginPath();g.moveTo(bx+r,by);g.lineTo(bx+w-r,by);g.arcTo(bx+w,by,bx+w,by+r,r);g.lineTo(bx+w,ty-r);g.arcTo(bx+w,ty,bx+w-r,ty,r);
 g.lineTo(x+7,ty);g.lineTo(x,ty+7);g.lineTo(x-7,ty);g.lineTo(bx+r,ty);g.arcTo(bx,ty,bx,ty-r,r);g.lineTo(bx,by+r);g.arcTo(bx,by,bx+r,by,r);g.closePath();
 const fg=g.createLinearGradient(0,by,0,ty);fg.addColorStop(0,'#3d2763');fg.addColorStop(1,'#23133c');
 g.shadowColor='rgba(255,205,110,'+(.35+.3*pu)+')';g.shadowBlur=12+7*pu;g.fillStyle=fg;g.fill();g.shadowBlur=0;g.shadowColor='transparent';
 g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#d4aa52';g.stroke();
 g.lineWidth=1;g.strokeStyle='rgba(201,162,74,.4)';g.beginPath();g.roundRect(bx+3.5,by+3.5,w-7,h-7,r-3);g.stroke();
 // key cap (keyboard) or tap ring (touch)
 const kx=bx+9,ky=by+5,kc=ky+10;
 if(COARSE){if(ICON_HAND.complete&&ICON_HAND.naturalWidth){const hh=24,hw=hh*ICON_HAND.naturalWidth/ICON_HAND.naturalHeight;g.drawImage(ICON_HAND,kx+10-hw/2,kc-hh/2,hw,hh)}else tapHand(kx+10,kc,22,'#ffd98a',pu)}
 else{g.fillStyle='#8a6a2a';g.beginPath();g.roundRect(kx,ky+2,20,20,5);g.fill();
  const kg=g.createLinearGradient(0,ky,0,ky+19);kg.addColorStop(0,'#f8ebc6');kg.addColorStop(1,'#dcc07f');g.fillStyle=kg;g.beginPath();g.roundRect(kx,ky,20,19,5);g.fill();
  g.fillStyle='#3b2a14';g.textAlign='center';g.fillText('E',kx+10,ky+14)}
 g.textAlign='left';g.shadowColor='rgba(0,0,0,.55)';g.shadowOffsetY=1;g.fillStyle='#f6e6bd';g.fillText(label,bx+37,by+h/2+4.5);
 g.restore()}
function drawQM(){const mo=QM.m&&t<QM.u?QM.m:null,x=QMX+(mo==='sad'?Math.sin(t*.7)*2:0),b=mo==='happy'||mo==='proud'?-Math.abs(Math.sin(t*.22))*9:Math.sin(t*.06)*2,XD=RI>0?LI[(RI===3?'r4':RI===2?'r3':'r2')+'exit']:null,D=(XD&&XD.naturalWidth)?XD:LI.rexit,M=RI?null:LI.rmaestro;
 if(0){const dh=150,dw=dh*D.naturalWidth/D.naturalHeight;g.drawImage(D,x+65-dw/2,GROUND-dh+6,dw,dh)}
 if(RI<3&&(()=>{g.save();if(RI===0){g.translate(x,0);g.scale(-1,1);g.translate(-x,0)}const r=vilDraw(g,'n'+RI,x,GROUND+b+2,t,1,0,'idle',{eye:['#ffd98a','#9fd6ff','#c78bff'][RI]});g.restore();return r})());else if(!M)(RI===3?dream:brume)(x,b);else if(M.naturalWidth){const mh=104,mw=mh*M.naturalWidth/M.naturalHeight;g.drawImage(M,x-mw/2,GROUND-mh+b+2,mw,mh)}
 g.fillStyle='#fff';g.font='bold 12px system-ui';g.textAlign='center';g.fillText(ROOMS[RI].vn,x,GROUND-134);g.font='italic 11px Georgia,serif';g.fillText(titleOf(RI),x,GROUND-121);g.font='bold 12px system-ui';if(mo){const e=MOOD[mo],f=t*.1;g.font='22px system-ui';g.fillText(e[0],x+38,GROUND-96+b);g.globalAlpha=.8;g.fillText(e[1],x-34+Math.sin(f)*4,GROUND-92-((t*.6)%14));g.globalAlpha=1;g.font='bold 12px system-ui'}if(NEAR==='qm')bubble(x,GROUND-145);g.textAlign='left'}
const FIN=[0.185126582278481, 0.13271245634458673, 0.629746835443038, 0.5832363213038417],FAR=0.7357,DROPC=new Map();
function dropTint(c){let o=DROPC.get(c);if(!o){o=document.createElement('canvas');const im=LI.rdrop;o.width=im.naturalWidth;o.height=im.naturalHeight;const x=o.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='color';x.fillStyle=c;x.fillRect(0,0,o.width,o.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);DROPC.set(c,o)}return o}
let FLP=null,FH=450,NOB=0,NOD=0,NOS=0,SNAP=0;
const DK=['ren','imp','cub','sur'],FA=['cave','egypt','greece','rome','gothic','ren'];
function drawLobbyStatic(){
 const wl=LI.wall,ws=150/228;
 // back wall
 const bg=g.createLinearGradient(0,0,0,GROUND);bg.addColorStop(0,'#3d2760');bg.addColorStop(1,'#33204f');g.fillStyle=bg;g.fillRect(0,0,W,GROUND);
 // gallery strip (tiled) with little paintings in the frames
 if(wl.complete&&wl.naturalWidth){wallDraw(wl)}
 // lower wall + wainscot
 g.fillStyle='#2b1a44';g.fillRect(0,GROUND-52,W,52);g.fillStyle='#c9a24a';g.fillRect(0,GROUND-54,W,3);g.fillStyle='rgba(201,162,74,.35)';g.fillRect(0,GROUND-50,W,1);
 // title plaque
 const pl=LI.plaque;if(!NOB&&pl.complete&&pl.naturalWidth){const pw=380,ph=pw*pl.naturalHeight/pl.naturalWidth;g.drawImage(pl,W/2-pw/2,-2,pw,ph);
  g.fillStyle='#3b2a14';g.font='bold 15px Georgia,serif';g.textAlign='center';g.fillText('ARTVENTURE',W/2,ph*.5+5);g.textAlign='left'}
 // doors
 const DH=178,PW=134,PH2=30;
 (NOD?[]:DX).forEach((d,i)=>{const u=unlocked(i),c=prog.cleared[i];
  if(u){const gl=g.createRadialGradient(d,GROUND-90,10,d,GROUND-90,120);gl.addColorStop(0,c?'rgba(255,214,102,.2)':'rgba(255,200,110,.14)');gl.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=gl;g.fillRect(d-130,GROUND-230,260,240)}
  const im=LI['d_'+DK[i]+(u?'_o':'_l')];
  if(im&&im.naturalWidth){const dw=DH*im.naturalWidth/im.naturalHeight,cut=5;g.drawImage(im,0,0,im.naturalWidth,im.naturalHeight-cut,d-dw/2,GROUND-DH+2,dw,DH-cut*DH/im.naturalHeight);
   if(u){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.14;g.drawImage(im,0,0,im.naturalWidth,im.naturalHeight-cut,d-dw/2,GROUND-DH+2,dw,DH-cut*DH/im.naturalHeight);g.restore()}}
  // nameplate
  const np=LI.plaque;if(np.complete&&np.naturalWidth){g.globalAlpha=1;g.drawImage(np,d-PW/2,GROUND-DH-PH2-6,PW,PH2+4);g.globalAlpha=1}
  g.fillStyle=u?'#2a1c0a':'#4a3a28';g.font='bold 12px Georgia,serif';g.textAlign='center';g.fillText(DN[i],d,GROUND-DH-PH2/2-1);
  // status badge on the floor
  const txt=c?'⭐'.repeat(prog.stars[i]||1)+(prog.stamps[i]?' 🏅':''):(u?(i>1?'🚧 Coming soon':'🚪 Enter'):'🔒 Locked');
  if(!NOB){g.font='bold 14px system-ui';const tw=g.measureText(txt).width+22;g.fillStyle='rgba(20,10,35,.85)';g.beginPath();g.roundRect(d-tw/2,GROUND+12,tw,26,13);g.fill();g.lineWidth=1.5;g.strokeStyle=u?'#ffd98a':'#8f9bd6';g.stroke();g.fillStyle=u?'#fff3c4':'#dfe4ff';g.fillText(txt,d,GROUND+30)}g.textAlign='left'});
 // push the whole back wall + doors into the background
 const dim=g.createLinearGradient(0,0,0,GROUND);dim.addColorStop(0,'rgba(22,10,42,.38)');dim.addColorStop(1,'rgba(22,10,42,.22)');g.fillStyle=dim;g.fillRect(0,52,W,GROUND-52);
 (NOD?[]:DX).forEach((d,i)=>{const u=unlocked(i),im=LI['d_'+DK[i]+(u?'_o':'_l')];if(!im||!im.naturalWidth)return;const dw=DH*im.naturalWidth/im.naturalHeight,cut=5,hh=DH-cut*DH/im.naturalHeight;
  g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(d,GROUND-90,10,d,GROUND-90,135);
  if(u){gl.addColorStop(0,prog.cleared[i]?'rgba(255,214,102,.15)':'rgba(255,205,115,.1)');gl.addColorStop(1,'rgba(255,205,115,0)')}else{gl.addColorStop(0,'rgba(150,170,255,.06)');gl.addColorStop(1,'rgba(150,170,255,0)')}
  g.fillStyle=gl;g.fillRect(d-140,GROUND-240,280,250);g.restore();
  if(!u){window.DLK=window.DLK||{};let dc=DLK[i];if(!dc||dc.w!==im.naturalWidth){dc=document.createElement('canvas');dc.width=im.naturalWidth;dc.height=im.naturalHeight;const x=dc.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(18,8,36,.42)';x.fillRect(0,0,dc.width,dc.height);dc.w=im.naturalWidth;DLK[i]=dc}
   g.drawImage(dc,0,0,dc.width,dc.height-cut,d-dw/2,GROUND-DH+2,dw,hh);return}
  g.drawImage(im,0,0,im.naturalWidth,im.naturalHeight-cut,d-dw/2,GROUND-DH+2,dw,hh);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.03;g.drawImage(im,0,0,im.naturalWidth,im.naturalHeight-cut,d-dw/2,GROUND-DH+2,dw,hh);g.restore()});

 // sign pointing to the Artifact Hall + seam pillar
 if(!NOS){const np=LI.plaque,pw=84,sx=NOP?818:849,sy=GROUND-175;if(np.complete&&np.naturalWidth)g.drawImage(np,sx-pw/2,sy,pw,34);
  g.fillStyle='#3b2a14';g.font='bold 9px Georgia,serif';g.textAlign='center';g.fillText('Artifact Hall ▶',sx,sy+21,64);g.textAlign='left';if(!NOP)seamCol(882,18)}
 // floor
 if(!FLP&&LI.floor.naturalWidth){const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').drawImage(LI.floor,0,0,64,64);FLP=g.createPattern(c,'repeat')}
 if(FLP){g.fillStyle=FLP;g.fillRect(0,GROUND,W,FH-GROUND)}else{g.fillStyle='#4b3a73';g.fillRect(0,GROUND,W,FH-GROUND)}
 const fs=g.createLinearGradient(0,GROUND,0,H);fs.addColorStop(0,'rgba(20,8,40,.35)');fs.addColorStop(.5,'rgba(20,8,40,0)');fs.addColorStop(1,'rgba(20,8,40,.3)');g.fillStyle=fs;g.fillRect(0,GROUND,W,FH-GROUND);
 g.fillStyle='#c9a24a';g.fillRect(0,GROUND,W,4);g.fillStyle='#8a6a2a';g.fillRect(0,GROUND+4,W,2);
 const hz=g.createLinearGradient(0,GROUND-90,0,GROUND);hz.addColorStop(0,'rgba(150,110,210,0)');hz.addColorStop(1,'rgba(150,110,210,.14)');g.fillStyle=hz;g.fillRect(0,GROUND-90,W,90);
  (NOD&&NOS?[['desk',215,200,12],['tea',640,104]]:[]).forEach(([k,cx,w,dy])=>{const im=LI[k];if(!(im&&im.naturalWidth))return;const h=w*im.naturalHeight/im.naturalWidth,by=GROUND+14+(dy||0);g.fillStyle='rgba(12,5,28,.38)';g.beginPath();g.ellipse(cx,by-3,w*.46,5,0,0,7);g.fill();g.drawImage(im,cx-w/2,by-h,w,h)});
}
let LN=-1,LC=null,LK='',POOL=null,GLB=null,GLK=-1;
function gameLobbyBG(){const ready=Object.values(PHOTO).every(p=>p.complete)&&LI.wall.naturalWidth>0&&LI.floor.naturalWidth>0,key=ready?1:0;
 if(!GLB||GLK!==key){GLK=key;const cc=document.createElement('canvas');cc.width=W;cc.height=H;const o=g,fo=NOB,dn=NOD,sn=NOS;g=cc.getContext('2d');NOB=1;NOD=1;NOS=1;try{drawLobbyStatic()}finally{g=o;NOB=fo;NOD=dn;NOS=sn}GLB=cc}
 g.drawImage(GLB,0,0);g.save();g.translate(450,222);g.scale(1.5,1.5);const TA=Math.PI*2;if(!CLKF(g)){g.fillStyle='#f6efe0';g.strokeStyle='#c9a24a';g.lineWidth=4;g.beginPath();g.arc(0,0,22,0,TA);g.fill();g.stroke()}
 const hh=(9/12*TA)-Math.PI/2,mm=-Math.PI/2;g.strokeStyle='#2b2433';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(hh)*11,Math.sin(hh)*11);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(mm)*17,Math.sin(mm)*17);g.stroke();g.restore()}
function missionArrow(){if(mode!=='lobby'||prog.cleared[0]||uiOpen||UNL||!prog.seenIntro)return;
 const nk=!prog.hasKey,dx=nk?KX:DX[0],sx=dx-cam,bob=Math.sin(t*.12)*7,pu=.6+.4*Math.sin(t*.12);
 g.save();g.shadowColor='rgba(255,205,110,'+pu+')';g.shadowBlur=16;g.fillStyle='#ffd98a';g.strokeStyle='#3b2a14';g.lineWidth=3;g.lineJoin='round';
 if(sx>50&&sx<W-50){const y=GROUND-(nk?70:262)+bob;g.beginPath();g.moveTo(dx-15,y);g.lineTo(dx+15,y);g.lineTo(dx+15,y+18);g.lineTo(dx+27,y+18);g.lineTo(dx,y+46);g.lineTo(dx-27,y+18);g.lineTo(dx-15,y+18);g.closePath();g.stroke();g.fill();
  g.shadowBlur=0;g.font='bold 12px Georgia,serif';g.textAlign='center';g.fillStyle='#ffd98a';g.fillText(nk?'Find the key':(prog.dk&&prog.dk[0]?'Next mission':'Unlock the door'),dx,y-6)}
 else{const ex=cam+(sx<=50?62:W-62)+(sx<=50?1:-1)*bob*.8,ey=GROUND-110,d=sx<=50?1:-1;g.beginPath();g.moveTo(ex+d*28,ey-15);g.lineTo(ex+d*28,ey+15);g.lineTo(ex+d*8,ey+15);g.lineTo(ex+d*8,ey+27);g.lineTo(ex-d*20,ey);g.lineTo(ex+d*8,ey-27);g.lineTo(ex+d*8,ey-15);g.closePath();g.stroke();g.fill();
  g.shadowBlur=0;g.font='bold 11px Georgia,serif';g.textAlign='center';g.fillStyle='#ffd98a';g.fillText(nk?'Dropped':'Timeline',ex,ey+44);g.fillText(nk?'key':'door',ex,ey+57)}
 g.restore()}
function drawLobbyKey(){const kx=KX,ky=GROUND+10;let show=!prog.hasKey&&!prog.cleared[0],k=1,up=0;
 if(!show&&KEYFX>0){KEYFX--;show=true;k=KEYFX/60;up=(1-k)*70}
 if(!show)return;const pu=.6+.4*Math.sin(t*.12),y=ky-up;
 g.save();const gl=g.createRadialGradient(kx,ky,2,kx,ky,40);gl.addColorStop(0,'rgba(255,214,102,'+(.6*pu*k)+')');gl.addColorStop(1,'rgba(255,214,102,0)');g.fillStyle=gl;g.fillRect(kx-42,ky-42,84,84);
 g.globalAlpha=k;g.translate(kx,y+Math.sin(t*.1)*(up?0:1.5));g.rotate(-.35+up*.03);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=4;g.strokeStyle='#f2c14e';g.lineWidth=4;g.beginPath();g.arc(-15,0,7,0,Math.PI*2);g.stroke();
 g.fillStyle='#f2c14e';g.fillRect(-8,-2,26,4);g.fillRect(10,2,4,8);g.fillRect(16,2,4,6);g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.55)';g.fillRect(-7,-2,24,1.2);g.restore();
 if(!up){g.save();g.fillStyle='rgba(255,240,180,'+(.5+.5*Math.sin(t*.2))+')';for(let i=0;i<3;i++){const a=t*.05+i*2.1;g.fillRect(kx+Math.cos(a)*18-1,ky-6+Math.sin(a*1.3)*10-1,2,2)}g.restore()}}
function drawLobby(){const k=prog.cleared.join()+prog.stars.join()+prog.stamps.join()+prog.artifacts.join()+'k'+(prog.hasKey?1:0)+(prog.dk||[]).join();
 if(!LC||k!==LK){LK=k;LC=document.createElement('canvas');LC.width=W;LC.height=H;const old=g;g=LC.getContext('2d');NOS=1;try{drawLobbyStatic()}finally{NOS=0}g=old}
 if(cam<20){g.save();g.translate(-LL,0);gameLobbyBG();g.restore();seamCol(-18,36);
  }
 g.drawImage(LC,0,0);seamCol(-18,36);seamSign(52,'\u25c0 Lobby');hallDraw();seamCol(882,36);seamSign(848,'Artifact Hall \u25b6');
 DX.forEach((d,i)=>{const hintOn=hintDoor===i&&toastT>0,tg=(!uiOpen&&LN===i&&!DOPEN&&!UNL)||hintOn?1:0;DHL[i]=(DHL[i]||0)+(tg-(DHL[i]||0))*.18;const hk=DHL[i]<.02?0:DHL[i];if(!hk)return;
  const u=unlocked(i),im=LI['d_'+DK[i]+(u?'_o':'_l')];if(!im||!im.naturalWidth)return;
  const nw=im.naturalWidth,nh=im.naturalHeight,DH=178,cut=5,dw=DH*nw/nh,hh=DH-cut*DH/nh,dy=GROUND-DH+2,by=dy+hh,sc=1+(u?.025:.015)*hk,key=i+(u?'o':'l');
  if(!OUTL[key]){const oc=document.createElement('canvas');oc.width=nw;oc.height=nh;const x=oc.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=u?'#ffd98a':'#a9b8ff';x.fillRect(0,0,nw,nh);
   const dc=document.createElement('canvas');dc.width=nw;dc.height=nh;const y=dc.getContext('2d');y.drawImage(im,0,0);y.globalCompositeOperation='source-atop';if(u){y.globalCompositeOperation='lighter';y.globalAlpha=.06;y.drawImage(im,0,0);}else{y.fillStyle='rgba(22,10,42,.26)';y.fillRect(0,0,nw,nh);}OUTL[key]=[oc,dc]}
  const [oc,dc]=OUTL[key],r=u?2.4:1.3;g.save();g.translate(d,by);g.scale(sc,sc);g.translate(-d,-by);
  g.globalAlpha=(u?(hintOn&&LN!==i?.55+.25*Math.sin(t*.2):.22):.9)*hk;[[-r,0],[r,0],[0,-r],[0,r],[-r,-r],[r,-r],[-r,r],[r,r]].forEach(o=>g.drawImage(oc,0,0,nw,nh-cut,d-dw/2+o[0],dy+o[1],dw,hh));
  g.globalAlpha=1;g.drawImage(dc,0,0,nw,nh-cut,d-dw/2,dy,dw,hh);g.restore()});
 drawLobbyKey();drawUnl();drawDoorOpening();missionArrow();g.fillStyle='rgba(255,225,160,.55)';for(let i=0;i<14;i++){const x=(i*173+t*.15*(1+i%3))%W,y=60+((i*97)%300)+Math.sin(t*.02+i)*8;g.fillRect(x,y,2,2)}
 if(!POOL){POOL=document.createElement('canvas');POOL.width=100;POOL.height=24;const c=POOL.getContext('2d'),gl=c.createRadialGradient(50,12,1,50,12,50);gl.addColorStop(0,'rgba(255,230,150,.6)');gl.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=gl;c.save();c.scale(1,.24);c.fillRect(0,0,100,100);c.restore()}
 g.drawImage(POOL,P.x-50,GROUND-6);if(LN>=0&&!uiOpen&&!UNL)bubble(DX[LN],GROUND-130);else if(HN>=0&&!uiOpen&&!HFX)bubble(HP[HN],HN<4?GROUND-132:GROUND-120)}

// ---------- Artifact Hall (the right half of the lobby) ----------
const ARTS=[
 {n:'Ancient Scroll',l:['Ancient','Scroll'],r:'Timeline',d:'A scroll of art through time, from a cave bison to Egypt, Greece, Rome, Gothic, Renaissance and the modern wave. It stands for the Timeline: how art changes across eras, and why when and where a work was made matters.'},
 {n:'Artist Palette',l:['Artist','Palette'],r:'Movements',d:'One palette, swirling with color and sharp shards of shape. It stands for art movements: shared approaches to light, color, form and idea, guides to help us see, not rigid boxes.'},
 {n:'Glass Cube',l:['Glass','Cube'],r:'Installation',d:'A whole room sealed in glass: a pedestal, a spotlight, a door and the footprints of visitors. It stands for installation art: site, arrangement, and how the viewer moves through the space.'},
 {n:'Golden Tuning Fork',l:['Golden','Tuning Fork'],r:'Music',d:'One struck note ringing out in glowing waves. It stands for listening closely: pitch, rhythm, dynamics, timbre, harmony and form.'}];
const HO=900,HX=[205,325,575,695,450],HP=HX.map(x=>x+HO);
let HN=-1,HC=null,HK='',HFX=null;
function seamSign(sx,txt,col,sy0){const im=LI.h_sign;if(!im||!im.naturalWidth)return;const sw=92,sh=sw*im.naturalHeight/im.naturalWidth,sy=sy0==null?GROUND-184:sy0;g.drawImage(im,sx-sw/2,sy,sw,sh);g.fillStyle=col||'#3b2a14';g.font='bold 9px Georgia,serif';g.textAlign='center';g.fillText(txt,sx,sy+sh*.555+3,66);g.textAlign='left'}
function seamCol(x,w){const pi=LI.pillar;if(pi&&pi.naturalWidth){const cxp=w===18?x:x+w/2,pw=58,y0=50,ph=GROUND-y0+4;g.drawImage(pi,cxp-pw/2,y0,pw,ph);return}const cg=g.createLinearGradient(x,0,x+w,0);cg.addColorStop(0,'#a99cc4');cg.addColorStop(.5,'#efe8fa');cg.addColorStop(1,'#a99cc4');g.fillStyle=cg;g.fillRect(x,56,w,GROUND-56);g.fillStyle='#c9a24a';g.fillRect(x-3,52,w+6,8);g.fillRect(x-3,GROUND-10,w+6,10)}
const WFX=[54,289,512,740],WFY=130,WFW=108,WFH=140;
function wallDraw(wl){const TW=450,sc=TW/wl.naturalWidth,TH=wl.naturalHeight*sc,sn=LI.sconce;
 for(let k=0;k<2;k++){const ox=k*TW;g.drawImage(wl,ox-k,52,TW+1,TH);g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  WFX.forEach((fx,j)=>{const x=ox+fx*sc,y=52+WFY*sc,w=WFW*sc,h=WFH*sc,key=FA[(k*4+j)%6];art(key,x,y,w,h);const sh=g.createLinearGradient(0,y,0,y+h);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(.25,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=sh;g.fillRect(x,y,w,h)});
  if(sn&&sn.naturalWidth){const sh2=64,sw2=sh2*sn.naturalWidth/sn.naturalHeight,cx=ox+(WFX[1]+WFW+WFX[2])/2*sc,cy=52+TH*.5;const gl=g.createRadialGradient(cx,cy,2,cx,cy,50);gl.addColorStop(0,'rgba(255,200,120,.28)');gl.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gl;g.fillRect(cx-50,cy-50,100,100);g.drawImage(sn,cx-sw2/2,cy-sh2/2,sw2,sh2)}
  g.restore()}}
function CLKF(x){const im=LI.clock;if(!(im&&im.naturalWidth))return false;const w=66,h=w*im.naturalHeight/im.naturalWidth;x.drawImage(im,-w/2,-h/2,w,h);return true}
function drawArtifactOld(i,cx,cy,sz,ghost,al){const col=c=>ghost?'#5a4a80':c;g.save();g.globalAlpha=al==null?1:al;g.translate(cx,cy);const k=sz/60;g.scale(k,k);g.lineJoin='round';g.lineCap='round';
 if(i===0){g.fillStyle=col('#b5602f');g.beginPath();g.ellipse(0,8,22,19,0,0,7);g.fill();g.fillStyle=col('#9a4d24');g.fillRect(-12,-18,24,12);
  g.fillStyle=col('#5a2c14');g.beginPath();g.ellipse(0,-18,14,5,0,0,7);g.fill();g.fillStyle=col('#e8b04a');g.beginPath();g.ellipse(-4,-18,5,2.4,0,0,7);g.fill();g.fillStyle=col('#c9482f');g.beginPath();g.ellipse(4,-18,5,2.4,0,0,7);g.fill();
  g.fillStyle=col('#e8b04a');g.beginPath();g.arc(-9,6,3.5,0,7);g.fill();g.fillStyle=col('#c9482f');g.beginPath();g.arc(0,12,3.5,0,7);g.fill();g.fillStyle=col('#5aa86a');g.beginPath();g.arc(9,5,3.5,0,7);g.fill();
  g.strokeStyle=ghost?'#5a4a80':'rgba(255,230,190,.55)';g.lineWidth=2.5;g.beginPath();g.arc(0,8,16,2.4,3.5);g.stroke()}
 else if(i===1){g.rotate(-.55);g.strokeStyle=col('#ffd166');g.lineWidth=2;for(let j=0;j<12;j++){const a=j*.5236;g.beginPath();g.moveTo(Math.cos(a)*16,-28+Math.sin(a)*16);g.lineTo(Math.cos(a)*24,-28+Math.sin(a)*24);g.stroke()}
  g.fillStyle=col('#8a5a2b');g.beginPath();g.roundRect(-3.5,-4,7,36,3);g.fill();g.fillStyle=col('#e8e0c8');g.fillRect(-5,-14,10,11);
  g.fillStyle=col('#ffcf4a');g.beginPath();g.moveTo(-5,-14);g.quadraticCurveTo(-8,-26,0,-36);g.quadraticCurveTo(8,-26,5,-14);g.closePath();g.fill()}
 else if(i===2){const Q=[[0,-30],[28,0],[0,30],[-28,0]],tri=(a,b,f)=>{g.fillStyle=col(f);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(0,0);g.closePath();g.fill()};
  tri(Q[0],Q[1],'#7fd3ff');tri(Q[1],Q[2],'#c78bff');tri(Q[2],Q[3],'#ff9ec7');tri(Q[3],Q[0],'#ffe08a');
  g.strokeStyle=col('#e2b560');g.lineWidth=5;g.beginPath();Q.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
  g.strokeStyle=ghost?'#5a4a80':'rgba(255,255,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-30);g.lineTo(0,30);g.moveTo(-28,0);g.lineTo(28,0);g.stroke()}
 else{g.strokeStyle=col('#e2b560');g.lineWidth=5;g.beginPath();g.arc(0,-16,11,0,7);g.stroke();g.fillStyle=col('#c9a6ff');g.beginPath();g.arc(0,-16,6,0,7);g.fill();g.fillStyle=col('#3a2362');g.beginPath();g.arc(2.6,-17.6,5,0,7);g.fill();
  g.fillStyle=col('#e2b560');g.fillRect(-2.5,-5,5,36);g.fillRect(2.5,16,9,4.5);g.fillRect(2.5,25,6,4.5);
  g.fillStyle=col('#fff7d6');g.beginPath();g.moveTo(15,-30);g.lineTo(17,-25);g.lineTo(22,-23);g.lineTo(17,-21);g.lineTo(15,-16);g.lineTo(13,-21);g.lineTo(8,-23);g.lineTo(13,-25);g.closePath();g.fill()}
 g.restore()}
const ART_IMG=[_AV[148], _AV[149], _AV[150], _AV[151]].map(u=>{const m=new Image();m.src=u;return m}),ART_SIL={};
function drawArtifact(i,cx,cy,sz,ghost,al){const im=ART_IMG[i];if(!(im&&im.complete&&im.naturalWidth))return drawArtifactOld(i,cx,cy,sz,ghost,al);
 const bx=sz*.95*[.95,1,1,1.05][i],sc=bx/Math.max(im.naturalWidth,im.naturalHeight),w=im.naturalWidth*sc,h=im.naturalHeight*sc;let src=im;
 if(ghost){if(!ART_SIL[i]){const c2=document.createElement('canvas');c2.width=im.naturalWidth;c2.height=im.naturalHeight;const x=c2.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#5a4a80';x.fillRect(0,0,c2.width,c2.height);ART_SIL[i]=c2}src=ART_SIL[i]}
 g.save();g.globalAlpha=al==null?1:al;
 if(false){const gl=g.createRadialGradient(cx,cy,2,cx,cy,bx*.7);gl.addColorStop(0,'rgba(255,200,150,.35)');gl.addColorStop(1,'rgba(255,200,150,0)');g.fillStyle=gl;g.fillRect(cx-bx,cy-bx,bx*2,bx*2)}
 g.drawImage(src,cx-w/2,cy-h/2,w,h);g.restore()}
function artIcon(i,px){try{const c=document.createElement('canvas');c.width=c.height=px*2;const old=g;g=c.getContext('2d');drawArtifact(i,px,px,px*1.5,false,1);g=old;return c.toDataURL()}catch(e){return''}}
function hallAct(n){
 if(n<4){const a=ARTS[n],got=placed(n);
  if(got)show(`<h2>🏺 ${a.n}</h2><img src="${artIcon(n,48)}" style="width:92px;height:92px"><p class="hint">Earned in the ${a.r} room</p><p>${a.d}</p><button class="p" onclick="hide()">Close</button>`);
  else show(`<h2>❔ Empty pedestal</h2><p>This pedestal is waiting for the <b>${a.n}</b>.</p><p class="hint">${n===0?'Win Zaldy\'s game at the end of the Timeline room to earn it.':n===1?'Win Aubrey\'s game at the end of the Movements room to earn it.':n===2?'Win Lhoel\'s game at the end of the Installation room to earn it.':'Win Corinne\'s game at the end of the Music room to earn it.'}</p><button class="p" onclick="hide()">Close</button>`);
  return}
 const c=placedN();
 if(c<4)show(`<h2>🔒 Curator Trial</h2><p>Place all 4 artifacts on their pedestals to open the trial.</p><p class="ok">${c}/4 placed</p><button class="p" onclick="hide()">OK</button>`);
 else if(prog.curator)show(`<h2>🎓 Curator Trial</h2><p class="ok">You are a certified Curator!</p><button class="p" onclick="outro()">Watch the ending ▶</button><button onclick="startExam()">Take the trial again</button><button onclick="hide()">Close</button>`);
 else examIntro()}
const MASTERS=[['🎩','Zaldy','Bellissimo! You looked closely and proportioned your evidence.'],['🌫','Aubrey','You read the light and the color with care.'],['🔷','Lhoel','Every angle considered, and quickly!'],['🌙','Corinne','Not even I could flip your logic.']];
// Curator Trial: the 5 quiz questions from each of the 4 doors (20), pass with 15
const PASS=15;let EXL=[],EXS=0,EXC=0,EXO=[],EXR=[0,0,0,0];
function examIntro(){show(`<h2>🎓 Curator Trial</h2><p><b>20 questions</b> on everything you learned: 5 from each door.</p><p>Answer at least <b>${PASS}</b> correctly to become the Curator and finish the game.</p><button class="p" onclick="startExam()">Begin the trial ▶</button><button onclick="hide()">Not yet</button>`)}
function startExam(){EXS=0;EXC=0;EXR=[0,0,0,0];EXL=[];ROOMS.forEach((r,d)=>shuf(r.qz.slice()).slice(0,5).forEach(q=>EXL.push({d,q})));examStep()}
function examStep(){if(EXS>=EXL.length)return examEnd();const {d,q}=EXL[EXS],R=ROOMS[d];EXO=shuf(q.o.map((x,i)=>({x,ok:i===q.a})));musStop();
 show(`<h2>${R.ve} ${DN[d]}</h2>${pips(EXS,EXL.length)}<p class="hint">Correct: ${EXC} · need ${PASS}</p><p class="q">${q.q}</p>${q.snd?`<button class="p" onclick="musPlay('${q.snd}')">🔊 Play again</button>`:''}${q.img?`<img src="${artURL(q.img,160,110)}" alt="" style="height:min(110px,18dvh);border-radius:8px">`:''}${EXO.map((o,i)=>optBtn('examPick',i,o.x)).join('')}<button onclick="hide()" style="font-size:.75em;opacity:.7">Leave trial</button>`);
 if(q.snd)setTimeout(()=>{if(uiOpen&&EXL[EXS]&&EXL[EXS].q===q)musPlay(q.snd)},250)}
function examPick(i){musStop();const {d,q}=EXL[EXS],o=EXO[i];if(o.ok){EXC++;EXR[d]++}
 show(`<h2 class="${o.ok?'ok':'no'}">${o.ok?'✔ Correct':'✘ Not quite'}</h2>${o.ok?'':`<p>Answer: <b>${q.o[q.a]}</b></p>`}<p>${q.e}</p><button class="p" onclick="EXS++;examStep()">${EXS<EXL.length-1?'Next ▶':'See result ▶'}</button>`)}
function examEnd(){const pass=EXC>=PASS,rows=`<div class="rw">${EXR.map((n,d)=>`<figure>${ROOMS[d].ve}<figcaption>${DN[d]}<br><b>${n}/5</b></figcaption></figure>`).join('')}</div>`;
 if(pass){prog.curator=Math.max(prog.curator||0,EXC===20?2:1);prog.best=Math.max(prog.best||0,EXC);save();HC=null}
 show(`<h2>${pass?'🏆 You passed!':'📚 Almost, Restorer'}</h2><p class="${pass?'ok':'no'}">${EXC}/20 correct · ${PASS} needed</p>${rows}${pass?'<button class="p" onclick="outro()">Become the Curator ▶</button>':'<div class="fb"><button class="p" onclick="startExam()">🔁 Try again</button><button class="n" onclick="window.__f={retry:startExam,allRooms:1,retryLabel:\'Retry the trial\',back:hide,backLabel:\'Back to game\'};reviewNotes()">📜 Review notes</button><button class="g" onclick="hide()">🎮 Back to game</button></div>'}`)}
function hallBadge(x,txt){if(NOB)return;g.font='12px system-ui';g.textAlign='center';const tw=g.measureText(txt).width+16;g.fillStyle='rgba(20,10,35,.55)';g.beginPath();g.roundRect(x-tw/2,GROUND+14,tw,20,10);g.fill();g.fillStyle='#fff';g.fillText(txt,x,GROUND+28);g.textAlign='left'}
function lobbyOverlay(){const a=prog.cleared.reduce((x,y)=>x+y,0),b=prog.artifacts.reduce((x,y)=>x+y,0),txt='🖼 '+a+'/4 cards · 🏺 '+b+'/4 artifacts';
 const vg=g.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,W*.62);vg.addColorStop(0,'rgba(8,3,18,0)');vg.addColorStop(1,'rgba(8,3,18,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
function drawHallStatic(){
 const wl=LI.wall,ws=150/228,HB=[];
// back wall
 const bg=g.createLinearGradient(0,0,0,GROUND);bg.addColorStop(0,'#3d2760');bg.addColorStop(1,'#33204f');g.fillStyle=bg;g.fillRect(0,0,W,GROUND);
 // gallery strip (tiled) with little paintings in the frames
 if(wl.complete&&wl.naturalWidth){wallDraw(wl)}
 // lower wall + wainscot
 g.fillStyle='#2b1a44';g.fillRect(0,GROUND-52,W,52);g.fillStyle='#c9a24a';g.fillRect(0,GROUND-54,W,3);g.fillStyle='rgba(201,162,74,.35)';g.fillRect(0,GROUND-50,W,1);
 // dim the hall wall to match the lobby / main hall mood
 {const hd=g.createLinearGradient(0,0,0,GROUND);hd.addColorStop(0,'rgba(22,10,42,.42)');hd.addColorStop(1,'rgba(22,10,42,.28)');g.fillStyle=hd;g.fillRect(0,0,W,GROUND)}
 // title plaque
 const pl=LI.h_title;if(!NOB&&pl.complete&&pl.naturalWidth){const pw=400,ph=pw*pl.naturalHeight/pl.naturalWidth;g.drawImage(pl,W/2-pw/2,-4,pw,ph);
  g.fillStyle='#3b2a14';g.font='bold 17px Georgia,serif';g.textAlign='center';g.fillText('Artifact Hall',W/2,-4+ph*.5+6);g.textAlign='left'}

 if(!NOP)seamCol(0,18);
 // pedestals
 for(let i=0;i<4;i++){const x=HX[i],got=placed(i),a=ARTS[i];
  const sp=g.createLinearGradient(0,GROUND-240,0,GROUND);sp.addColorStop(0,'rgba(255,225,160,0)');sp.addColorStop(1,got?'rgba(255,225,160,.24)':'rgba(255,225,160,.07)');
  g.fillStyle=sp;g.beginPath();g.moveTo(x-12,GROUND-240);g.lineTo(x+12,GROUND-240);g.lineTo(x+72,GROUND);g.lineTo(x-72,GROUND);g.closePath();g.fill();
  const pim=LI[got?'h_pedlit':'h_ped'];
  if(pim&&pim.naturalWidth){const ph2=82,pw2=ph2*pim.naturalWidth/pim.naturalHeight*.88,top=GROUND+2-ph2;g.drawImage(pim,x-pw2/2,top,pw2,ph2);
   g.fillStyle=got?'#ffe9a8':'#4a3a5a';g.font='bold 5px Georgia,serif';g.textAlign='center';const ln=a.l;g.fillText(ln[0],x,top+ph2*.474-.5,25);g.fillText(ln[1],x,top+ph2*.474+5,25)}
  if(!got){drawArtifact(i,x,GROUND-108,58,true,.4);g.fillStyle='rgba(190,170,235,.9)';g.font='bold 18px Georgia,serif';g.textAlign='center';g.fillText('?',x,GROUND-103)}
  g.textAlign='left';HB.push([x,got?'✔ '+a.n:a.r])}
 // exam door
 {const ex=HX[4],c=placedN(),open=c>=4;
  if(open){const gl=g.createRadialGradient(ex,GROUND-80,8,ex,GROUND-80,130);gl.addColorStop(0,'rgba(255,214,102,.5)');gl.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=gl;g.fillRect(ex-140,GROUND-230,280,240)}
  const DH=200;seamSign(ex,'Curator Trial',open?'#3b2a14':'#5a4a3a',GROUND-DH-34);
  const dim=LI[open?'h_door':'h_lock'];
  if(dim&&dim.naturalWidth){const dw=DH*dim.naturalWidth/dim.naturalHeight;g.drawImage(dim,ex-dw/2,GROUND-DH+2,dw,DH);
   if(open){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.16;g.drawImage(dim,ex-dw/2,GROUND-DH+2,dw,DH);g.restore()}}
  g.textAlign='left';
  HB.push([ex,prog.curator?'🏆 Curator':open?'✨ Ready':'🔒 '+c+'/4'])}
 // floor
 if(!FLP&&LI.floor.naturalWidth){const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').drawImage(LI.floor,0,0,64,64);FLP=g.createPattern(c,'repeat')}
 if(FLP){g.fillStyle=FLP;g.fillRect(0,GROUND,W,FH-GROUND)}else{g.fillStyle='#4b3a73';g.fillRect(0,GROUND,W,FH-GROUND)}
 const fs=g.createLinearGradient(0,GROUND,0,H);fs.addColorStop(0,'rgba(20,8,40,.35)');fs.addColorStop(.5,'rgba(20,8,40,0)');fs.addColorStop(1,'rgba(20,8,40,.3)');g.fillStyle=fs;g.fillRect(0,GROUND,W,FH-GROUND);g.fillStyle='rgba(22,10,42,.16)';g.fillRect(0,GROUND,W,FH-GROUND);
 g.fillStyle='#c9a24a';g.fillRect(0,GROUND,W,4);g.fillStyle='#8a6a2a';g.fillRect(0,GROUND+4,W,2);
 const hz=g.createLinearGradient(0,GROUND-90,0,GROUND);hz.addColorStop(0,'rgba(150,110,210,0)');hz.addColorStop(1,'rgba(150,110,210,.14)');g.fillStyle=hz;g.fillRect(0,GROUND-90,W,90);

 HB.forEach(b=>hallBadge(b[0],b[1]))}
function drawOpenPanel(x,DH,hh,im,pn,col,o){const nw=im.naturalWidth,nh=im.naturalHeight,f=DH/nh,dw=nw*f,dy=GROUND-DH+2,X0=x-dw/2+pn[0]*f,Y0=dy+pn[1]*f,PW=pn[2]*f,PH=pn[3]*f,w2=PW/2*(1-o),rd=pn[4]*f;
 g.save();g.beginPath();g.roundRect(X0,Y0,PW,PH,[rd,rd,0,0]);g.clip();
 const lg=g.createLinearGradient(0,Y0,0,Y0+PH);lg.addColorStop(0,'#fff3c4');lg.addColorStop(1,'#ffcf6e');g.fillStyle=lg;g.fillRect(X0,Y0,PW,PH);g.fillStyle=col+'44';g.fillRect(X0,Y0,PW,PH);
 if(w2>.5){g.drawImage(im,pn[0],pn[1],pn[2]/2,pn[3],X0,Y0,w2,PH);g.drawImage(im,pn[0]+pn[2]/2,pn[1],pn[2]/2,pn[3],X0+PW-w2,Y0,w2,PH)}
 g.restore();
 const sg=g.createRadialGradient(x,GROUND+2,4,x,GROUND+8,110);sg.addColorStop(0,'rgba(255,226,140,'+(.55*o)+')');sg.addColorStop(1,'rgba(255,226,140,0)');g.fillStyle=sg;g.fillRect(x-110,GROUND-70,220,130)}
function drawDoorOpening(){if(!DOPEN)return;const o=Math.min(1,DOPEN.t/42),e=o*o*(3-2*o);
 if(DOPEN.k==='l'){const im=LI['d_ren_o'];if(im&&im.naturalWidth)drawOpenPanel(DX[0],178,0,im,DPAN_REN,'#ffd166',e)}
 else{const im=LI.h_door;if(im&&im.naturalWidth)drawOpenPanel(HP[4],200,0,im,DPAN_HALL,'#ffd166',e)}}
const DPAN_HALL=[52,82,144,262,72],DPAN_REN=[41,85,166,324,80];
function hallDraw(){const k=prog.artifacts.join()+prog.artNew.join()+'|'+prog.cleared.join()+'|'+prog.curator;
 if(!HC||k!==HK){HK=k;HC=document.createElement('canvas');HC.width=W;HC.height=H;const old=g;g=HC.getContext('2d');drawHallStatic();g=old}
 g.drawImage(HC,HO,0);if(!CINE)staffHall(t);
 {const xd=HP[4],op=placedN()>=4,tg=(HN===4&&!uiOpen&&!DOPEN)?1:0;DHL[10]=(DHL[10]||0)+(tg-(DHL[10]||0))*.18;const hk=DHL[10]<.02?0:DHL[10];
  const im=LI[op?'h_door':'h_lock'];if(hk&&im&&im.naturalWidth){const nw=im.naturalWidth,nh=im.naturalHeight,DH=200,dw=DH*nw/nh,dy=GROUND-DH+2,by=dy+DH,sc=1+(op?.025:.015)*hk,key='ex'+(op?'o':'l');
   if(!OUTL[key]){const oc=document.createElement('canvas');oc.width=nw;oc.height=nh;const x=oc.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=op?'#ffd98a':'#a9b8ff';x.fillRect(0,0,nw,nh);OUTL[key]=oc}
   const oc=OUTL[key],r=op?2.4:1.3;g.save();g.translate(xd,by);g.scale(sc,sc);g.translate(-xd,-by);
   g.globalAlpha=(op?.4:.9)*hk;[[-r,0],[r,0],[0,-r],[0,r],[-r,-r],[r,-r],[-r,r],[r,r]].forEach(o=>g.drawImage(oc,xd-dw/2+o[0],dy+o[1],dw,DH));
   g.globalAlpha=1;g.drawImage(im,xd-dw/2,dy,dw,DH);if(op){g.globalCompositeOperation='lighter';g.globalAlpha=.16;g.drawImage(im,xd-dw/2,dy,dw,DH)}g.restore()}}
 for(let i=0;i<4;i++){const fx=HFX&&HFX.i===i;if(!prog.artifacts[i]||(prog.artNew[i]&&!fx))continue;const x=HP[i];let y=GROUND-108+Math.sin(t*.05+i)*2,al=1;
  if(fx){const p=Math.min(1,HFX.t/70),e=1-Math.pow(1-p,3);y=GROUND-108-(1-e)*190;al=Math.min(1,p*2.2)}
  const gl=g.createRadialGradient(x,y,2,x,y,46);gl.addColorStop(0,'rgba(255,225,150,'+(.45*al)+')');gl.addColorStop(1,'rgba(255,225,150,0)');g.fillStyle=gl;g.fillRect(x-48,y-48,96,96);
  drawArtifact(i,x,y,58,false,al);
  if(fx&&HFX.t>70){const r=(HFX.t-70)*1.8;g.fillStyle='rgba(255,230,160,'+Math.max(0,1-(HFX.t-70)/50)+')';for(let j=0;j<12;j++){const a=j/12*6.283;g.fillRect(x+Math.cos(a)*r-2,y+Math.sin(a)*r-2,4,4)}}}
 g.fillStyle='rgba(255,225,160,.55)';for(let i=0;i<14;i++){const x=HO+(i*173+t*.15*(1+i%3))%W,y=60+((i*97)%300)+Math.sin(t*.02+i)*8;g.fillRect(x,y,2,2)}}

// ---------- depth: Hollow-Knight-style layered atmosphere for Room 1 ----------
const DEP={};
function rnd(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function mk(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
function depInit(){if(DEP.ok)return;DEP.ok=1;
 DEP.dot=mk(32,32,(c)=>{const r=c.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,236,190,1)');r.addColorStop(.35,'rgba(255,220,160,.45)');r.addColorStop(1,'rgba(255,210,150,0)');c.fillStyle=r;c.fillRect(0,0,32,32)});
 DEP.ray=mk(150,450,(c,w,h)=>{const g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(255,225,170,.55)');g2.addColorStop(.6,'rgba(255,215,160,.16)');g2.addColorStop(1,'rgba(255,215,160,0)');c.fillStyle=g2;c.beginPath();c.moveTo(40,0);c.lineTo(100,0);c.lineTo(150,h);c.lineTo(60,h);c.closePath();c.fill();
  c.globalCompositeOperation='destination-in';const e=c.createLinearGradient(0,0,w,0);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(.3,'#000');e.addColorStop(.7,'#000');e.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=e;c.fillRect(0,0,w,h)});
 DEP.mist=mk(512,100,(c,w,h)=>{for(let i=0;i<14;i++){const x=rnd(i)*w,y=h*.5+(rnd(i+40)-.5)*14,r=26+rnd(i+80)*22;for(const dx of[-w,0,w]){const gr=c.createRadialGradient(x+dx,y,0,x+dx,y,r);gr.addColorStop(0,'rgba(255,190,170,.30)');gr.addColorStop(1,'rgba(255,190,170,0)');c.fillStyle=gr;c.fillRect(x+dx-r,y-r,r*2,r*2)}}});
 DEP.vig=mk(W,H,(c)=>{const v=c.createRadialGradient(W/2,H*.55,H*.30,W/2,H*.55,W*.60);v.addColorStop(0,'rgba(10,2,4,0)');v.addColorStop(.65,'rgba(10,2,4,.28)');v.addColorStop(1,'rgba(6,1,3,.82)');c.fillStyle=v;c.fillRect(0,0,W,H);
  const tp=c.createLinearGradient(0,0,0,110);tp.addColorStop(0,'rgba(8,2,4,.55)');tp.addColorStop(1,'rgba(8,2,4,0)');c.fillStyle=tp;c.fillRect(0,0,W,110);
  const bt=c.createLinearGradient(0,H-70,0,H);bt.addColorStop(0,'rgba(8,2,4,0)');bt.addColorStop(1,'rgba(8,2,4,.5)');c.fillStyle=bt;c.fillRect(0,H-70,W,70)});
 DEP.col=mk(520,H,(c,w,h)=>{for(let i=0;i<2;i++){const x=i*260+130,top=70+rnd(i+5)*30;c.fillStyle='#4a1d20';c.beginPath();c.moveTo(x-46,GROUND);c.lineTo(x-46,top+70);c.arc(x,top+70,46,Math.PI,0);c.lineTo(x+46,GROUND);c.lineTo(x+30,GROUND);c.lineTo(x+30,top+78);c.arc(x,top+78,30,0,Math.PI,true);c.lineTo(x-30,GROUND);c.closePath();c.fill()}});
 DEP.motes=[];for(let i=0;i<90;i++){const d=.25+rnd(i)*1.6;DEP.motes.push({x:rnd(i+9)*W*2,y:30+rnd(i+19)*(GROUND-60),d,s:(2+d*3.2)*(.6+rnd(i+29)*.8),a:.12+rnd(i+39)*.4,ph:rnd(i+49)*7,sp:.1+rnd(i+59)*.25})}}
function depBack(){depInit();const c=cam;
 g.save();g.globalCompositeOperation='screen';for(let i=0;i<6;i++){const x=((((i*330+rnd(i)*70-c*.35)%1980)+1980)%1980)-150;if(x>W)continue;g.globalAlpha=.30+.14*Math.sin(t*.012+i*1.7);g.drawImage(DEP.ray,x,0,150*(1+rnd(i+3)*.5),H)}g.restore();
 depMotes(0,1)}
function depMotes(lo,hi){g.save();g.globalCompositeOperation='lighter';for(const m of DEP.motes){if(m.d<lo||m.d>=hi)continue;
  const span=W+160,x=(((m.x-cam*m.d+t*m.sp*m.d)%span)+span)%span-80,yy=(((m.y+Math.sin(t*.015*m.sp*4+m.ph)*10*m.d-t*.05*m.d)%GROUND)+GROUND)%GROUND;
  g.globalAlpha=m.a*(.7+.3*Math.sin(t*.03+m.ph));g.drawImage(DEP.dot,x-m.s,yy-m.s,m.s*2,m.s*2)}g.restore()}
function depFront(){const c=cam,px=P.x-c;
 g.save();g.globalAlpha=.55;const mo=((c*1.25+t*.25)%512+512)%512;for(let x=-mo;x<W;x+=512)g.drawImage(DEP.mist,Math.round(x),GROUND-72);g.restore();
 const PL=1.3,sp=620;for(let k=Math.floor(c*PL/sp)-1;k<=Math.floor((c*PL+W)/sp)+1;k++){const sx=k*sp+120+rnd(k)*300-c*PL,len=50+rnd(k+7)*70,sw=Math.sin(t*.02+k)*3;if(sx<-70||sx>W+70)continue;
  const fade=Math.min(1,Math.max(.25,(Math.abs(sx-px)-40)/120));g.save();g.globalAlpha=.92*fade;g.strokeStyle='#120506';g.lineWidth=2;g.beginPath();g.moveTo(sx,0);g.lineTo(sx+sw,len);g.stroke();
  const gl=g.createRadialGradient(sx+sw,len+18,2,sx+sw,len+18,64);gl.addColorStop(0,'rgba(255,190,100,.45)');gl.addColorStop(1,'rgba(255,170,80,0)');g.globalCompositeOperation='lighter';g.fillStyle=gl;g.fillRect(sx+sw-64,len-46,128,128);g.globalCompositeOperation='source-over';
  g.fillStyle='#120506';g.beginPath();g.moveTo(sx+sw-3,len);g.lineTo(sx+sw+3,len);g.lineTo(sx+sw+9,len+10);g.lineTo(sx+sw+7,len+30);g.lineTo(sx+sw-7,len+30);g.lineTo(sx+sw-9,len+10);g.closePath();g.fill();g.fillStyle='rgba(255,200,120,.9)';g.fillRect(sx+sw-3,len+13,6,10);g.restore()}
 const PP=1.7,ps=1250;for(let k=Math.floor(c*PP/ps)-1;k<=Math.floor((c*PP+W)/ps)+1;k++){const w=34+rnd(k+3)*26,sx=k*ps+500+rnd(k+11)*350-c*PP;if(sx>W+20||sx+w<-20)continue;
  const d=Math.abs(sx+w/2-px),fade=Math.min(1,Math.max(0,(d-w/2-30)/160))*Math.min(1,Math.max(0,(Math.abs(sx+w/2-W/2)-200)/120));if(fade<.02)continue;g.save();g.globalAlpha=.96*fade;
  const gr=g.createLinearGradient(sx,0,sx+w,0);gr.addColorStop(0,'#0b0304');gr.addColorStop(.7,'#190708');gr.addColorStop(1,'#2a0e0c');g.fillStyle=gr;g.fillRect(sx,0,w,H);
  g.fillStyle='#0b0304';g.fillRect(sx-10,0,w+20,34);g.fillRect(sx-6,34,w+12,10);g.fillRect(sx-8,H-60,w+16,60);
  g.fillStyle='rgba(255,170,100,.16)';g.fillRect(sx+w-5,44,3,H-110);g.restore()}
 depMotes(1,3);
 g.drawImage(DEP.vig,0,0);
 g.save();g.globalCompositeOperation='lighter';const hg=g.createRadialGradient(px,P.y-40,6,px,P.y-40,150);hg.addColorStop(0,'rgba(255,200,130,.16)');hg.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=hg;g.fillRect(px-150,P.y-190,300,300);g.restore()}
function drawToast(){
 const a=Math.min(1,toastT/18);if(a<=0)return;
 const locked=toast.startsWith('🔒'),txt=toast.replace(/^(🔒|🚧)\s*/,'');
 g.save();g.globalAlpha=a;g.font='bold 16px Georgia,serif';
 const tw=g.measureText(txt).width,w=Math.round(tw+56),h=40,r=11,bx=Math.round(W/2-w/2),by=62,cy=by+h/2,ix=bx+24;
 const fg=g.createLinearGradient(0,by,0,by+h);fg.addColorStop(0,'#3d2763');fg.addColorStop(1,'#23133c');
 g.shadowColor='rgba(255,205,110,.4)';g.shadowBlur=14;g.fillStyle=fg;g.beginPath();g.roundRect(bx,by,w,h,r);g.fill();g.shadowBlur=0;g.shadowColor='transparent';
 g.lineWidth=2;g.strokeStyle='#d4aa52';g.stroke();
 g.lineWidth=1;g.strokeStyle='rgba(201,162,74,.4)';g.beginPath();g.roundRect(bx+4,by+4,w-8,h-8,r-3);g.stroke();
 if(locked&&ICON_LOCK.complete&&ICON_LOCK.naturalWidth){const lh=26,lw=lh*ICON_LOCK.naturalWidth/ICON_LOCK.naturalHeight;g.drawImage(ICON_LOCK,ix-lw/2,cy-lh/2,lw,lh)}
 else if(locked){g.strokeStyle='#ffd98a';g.lineWidth=2.2;g.beginPath();g.arc(ix,cy-2,4.6,Math.PI,0);g.stroke();
  g.fillStyle='#ffd98a';g.beginPath();g.roundRect(ix-7,cy-2,14,11,2.5);g.fill();g.fillStyle='#3b2a14';g.beginPath();g.arc(ix,cy+3,1.7,0,7);g.fill();g.fillRect(ix-.8,cy+3,1.6,3.5)}
 else{g.fillStyle='#ffd98a';g.beginPath();g.moveTo(ix,cy-7);g.lineTo(ix+6,cy);g.lineTo(ix,cy+7);g.lineTo(ix-6,cy);g.closePath();g.fill()}
 g.textAlign='left';g.shadowColor='rgba(0,0,0,.55)';g.shadowOffsetY=1;g.fillStyle='#f6e6bd';g.fillText(txt,bx+40,cy+5.5);
 g.restore()}

// ---------- new HUD: left status plaque + right quest list ----------
const HUD_I=new Image();HUD_I.src=_AV[152];
const HUD_A=new Image();HUD_A.src=_AV[153];
const IC={key:0,door:1,frame:2,palette:3,heart:4,heartE:5,star:6,check:7};
function hudIcon(n,x,y,sz,al){const im=HUD_A;if(!(im.complete&&im.naturalWidth))return;g.save();if(al!=null)g.globalAlpha*=al;g.drawImage(im,IC[n]*96,0,96,96,x-sz/2,y-sz/2,sz,sz);g.restore()}
function drawHUD(){g.save();g.textAlign='left';g.shadowBlur=0;g.globalAlpha=1;
 const K=270/574,ox=12,oy=12;
 if(HUD_I.complete&&HUD_I.naturalWidth){g.drawImage(HUD_I,ox,oy,574*K,168*K);
  g.fillStyle='#fff3c4';g.textAlign='center';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=3;let fs=17,tx=String(score);g.font='bold '+fs+'px system-ui';while(g.measureText(tx).width>50&&fs>10){fs--;g.font='bold '+fs+'px system-ui'}g.fillText(tx,ox+159*K,oy+66*K+1);g.shadowBlur=0;
  [277,336,394,453,511].forEach((cx,k)=>hudIcon(k<hp?'heart':'heartE',ox+cx*K,oy+60*K,27));
  g.fillStyle='#f6e6bd';g.font='bold 13px Georgia,serif';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=2;g.fillText('Lobby',ox+322*K,oy+134*K);g.shadowBlur=0}
 drawQuestPanel([{i:'frame',t:'Visit '+seenN()+'/'+EX.length+' exhibits',c:'',d:EX.length>0&&seenN()>=EX.length},{i:'palette',t:'Talk to the '+titleOf(RI),c:'',d:!!(TK||QD)},{i:'star',t:'Pass the minigame',c:'',d:!!QD},{i:'door',t:'Go to the exit portal',c:'',d:false}],34,true);
 g.restore()}
function drawQuestPanel(Q,rh,bar){g.save();g.textAlign='left';g.shadowBlur=0;g.globalAlpha=1;
 const c0=Q.findIndex(q=>!q.d);if(c0<0){g.restore();return}Q=[Q[c0]];const cur=0,pw=270,ph=40+Q.length*rh+(bar?18:8),px=W-12-pw,py=12;
 
 g.globalAlpha=1;
 g.textAlign='center';g.fillStyle='#ffd98a';g.font='bold 14px Georgia,serif';g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=4;g.fillText('QUESTS',px+pw/2,py+27);g.shadowBlur=0;
 hudIcon('palette',px+30,py+22,22);hudIcon('palette',px+pw-30,py+22,22);
 g.strokeStyle='rgba(224,184,110,.5)';g.lineWidth=1;g.beginPath();g.moveTo(px+16,py+36);g.lineTo(px+pw-16,py+36);g.stroke();
 Q.forEach((q,k)=>{const ry=py+38+k*rh,cy=ry+rh/2;
  
  hudIcon(q.i,px+28,cy,q.d?20:24,q.d?.5:1);if(q.d)hudIcon('check',px+28,cy,22);
  g.textAlign='left';g.font='bold 13px system-ui';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=4;g.fillStyle=q.d?'#b9acd6':k===cur?'#fff3c4':'#efe4fb';const tx=px+48,mw=pw-64-(q.c?30:0);g.fillText(q.t,tx,cy+4.5,mw);
  if(q.d){const w=Math.min(mw,g.measureText(q.t).width);g.shadowBlur=0;g.strokeStyle='#b9acd6';g.lineWidth=1.4;g.beginPath();g.moveTo(tx,cy+1);g.lineTo(tx+w,cy+1);g.stroke()}
  if(q.c&&!q.d){g.textAlign='right';g.fillStyle='#ffd166';g.fillText(q.c,px+pw-16,cy+4.5)}g.shadowBlur=0});
 if(bar){const by=py+ph-14;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(px+16,by,pw-32,6,3);g.fill();const pr=Math.min(1,Math.max(0,P.x/3150));if(pr>0){g.fillStyle='#ffd166';g.beginPath();g.roundRect(px+16,by,(pw-32)*pr,6,3);g.fill()}}
 g.restore()}
function lobbyQuests(){const DNm=['Timeline','Movements','Installation','Music'],AN=['Scroll','Palette','Cube','Tuning Fork'],q=[{i:'key',t:'Pick up the key',c:'',d:!!(prog.hasKey||prog.dk[0])},{i:'door',t:'Unlock the Timeline door',c:'',d:!!prog.dk[0]}];
 for(let k=0;k<4;k++){q.push({i:'door',t:'Clear '+DNm[k]+' door',c:'',d:!!prog.cleared[k]});q.push({i:'frame',t:'Place '+AN[k]+' on pedestal',c:'',d:placed(k)})}
 q.push({i:'check',t:'Pass the Curator Trial',c:'',d:!!prog.curator});return q}

function draw(){
 if(mode==='lobby'){g.save();lobbyZoom();g.translate(-cam,0);drawLobby()}else{
 const R2=RI>=1,RQ=RI===3?'r4':RI===2?'r3':'r2',ok=k=>R2&&LI[RQ+k]&&LI[RQ+k].naturalWidth,B1=ok('bg1')?LI[RQ+'bg1']:LI.rbg1,B2=LI.rbg2,GI=ok('ground')?LI[RQ+'ground']:LI.rground,PI=ok('plat')?LI[RQ+'plat']:LI.rplat,SP=ok('spike')?LI[RQ+'spike']:LI.rspike;g.fillStyle=R2?(RI===3?'#1b1840':RI===2?'#dcd2ee':'#f3d9d0'):'#e9cfae';g.fillRect(0,0,W,H);const bw=B1.naturalWidth?(R2&&B1===LI[RQ+'bg1']?800:806):806;
 if(B1.naturalWidth){const o=cam*.08;for(let i=0;i<3;i++){const x=i*bw-o;if(x>W||x+bw<0)continue;g.save();if(i%2){g.translate(x+bw,0);g.scale(-1,1);g.drawImage(B1,0,0)}else g.drawImage(B1,x,0);g.restore()}}
 if(mode==='run'){depInit();g.fillStyle=ROOMS[RI].tint;g.fillRect(0,0,W,H);if(!R2){g.save();g.globalAlpha=.5;const co=(cam*.22)%520;for(let x=-co;x<W;x+=520)g.drawImage(DEP.col,Math.round(x),0);g.restore()}}
 if(ok('bg2')){const bw2=870,bh2=Math.round(870*LI[RQ+'bg2'].naturalHeight/LI[RQ+'bg2'].naturalWidth),by=GROUND-bh2+5,o=(cam*.4)%(bw2*2);g.save();g.globalAlpha=.92;for(let i=0;i<4;i++){const x=Math.round(i*bw2-o);if(x>W||x+bw2<0)continue;if(i&1){g.save();g.translate(x+bw2,by);g.scale(-1,1);g.drawImage(LI[RQ+'bg2'],0,0,bw2,bh2);g.restore()}else g.drawImage(LI[RQ+'bg2'],x,by,bw2,bh2)}g.restore()}else if(B2.naturalWidth){const o=(cam*.45)%592;for(let i=0;i<3;i++)g.drawImage(B2,Math.round(i*592-o),0,593,390)}
 g.fillStyle=R2?'rgba(255,235,225,.04)':'rgba(30,12,12,.10)';g.fillRect(0,0,W,H);depBack();
 g.save();g.translate(-cam,0);
 for(let k=0;k<GR.length-1;k++){const px=GR[k][1],pw=GR[k+1][0]-px;if(px+pw<cam-10||px>cam+W+10)continue;const top=GROUND-14,wy=GROUND+20;
  g.save();g.beginPath();g.rect(px,top,pw,H);g.clip();
  const wg=g.createLinearGradient(0,top,0,wy);wg.addColorStop(0,R2?(RI===3?'#2c2656':'#6f5a8f'):'#1b1226');wg.addColorStop(1,R2?(RI===3?'#1f1a44':'#4a3b70'):'#3a2438');g.fillStyle=wg;g.fillRect(px,top,pw,wy-top+2);
  g.fillStyle='rgba(255,255,255,.05)';for(let y=top+8;y<wy;y+=14)g.fillRect(px,y,pw,1);
  const gd=g.createLinearGradient(0,wy,0,H);gd.addColorStop(0,R2?(RI===3?'#9d86e0':'#c4a4e8'):'#2f6fd0');gd.addColorStop(.35,R2?(RI===3?'#5a469a':'#7b62b0'):'#1d3a7a');gd.addColorStop(1,R2?(RI===3?'#241d52':'#3e3270'):'#0e1a3c');
  g.fillStyle=gd;g.beginPath();g.moveTo(px,H);g.lineTo(px,wy);for(let x=0;x<=pw;x+=6)g.lineTo(px+x,wy+Math.sin(t*.07+(px+x)*.09)*2.2);g.lineTo(px+pw,H);g.closePath();g.fill();
  g.strokeStyle=R2?'rgba(255,240,255,.8)':'rgba(190,225,255,.7)';g.lineWidth=2;g.beginPath();for(let x=0;x<=pw;x+=6){const y=wy+Math.sin(t*.07+(px+x)*.09)*2.2;x?g.lineTo(px+x,y):g.moveTo(px+x,y)}g.stroke();
  const sh=g.createLinearGradient(px,0,px+pw,0);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(.12,'rgba(0,0,0,0)');sh.addColorStop(.88,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=sh;g.fillRect(px,top,pw,H);
  g.restore();
 }
 S.forEach(s=>{if(s.x+s.w<cam-10||s.x>cam+W+10)return;
  if(s.k==='g'&&GI.naturalWidth){const r2g=GI===LI[RQ+'ground'],r3g=r2g&&RI>=2,GW=r2g?300:307,GH=r2g?Math.round(300*GI.naturalHeight/GI.naturalWidth):79,gy=GROUND-(r3g?6:r2g?16:14);g.save();g.beginPath();g.rect(s.x,gy-(r2g&&!r3g?14:0),s.w,H);g.clip();for(let x=s.x;x<s.x+s.w;x+=GW)g.drawImage(GI,x,gy,GW+1,GH);g.fillStyle=r3g?(RI===3?'#241f45':'#afa3ad'):r2g?'#7a5a3a':'#8a7a3e';g.fillRect(s.x,gy+GH-1,s.w,H);g.restore()}
  else if(s.k==='b'&&RI===3&&LI.r4block&&LI.r4block.naturalWidth){const kw=s.w+24,kh=kw*LI.r4block.naturalHeight/LI.r4block.naturalWidth;g.drawImage(LI.r4block,s.x+s.w/2-kw/2,s.y-.15*kh,kw,kh)}
  else if(s.k==='b'&&RI===2&&LI.r3block&&LI.r3block.naturalWidth){const kw=s.w+24,kh=kw*LI.r3block.naturalHeight/LI.r3block.naturalWidth;g.drawImage(LI.r3block,s.x+s.w/2-kw/2,s.y-.611*kh+1,kw,kh)}
  else if(s.k==='b'&&R2&&GI===LI[RQ+'ground']){g.drawImage(GI,200,6,150,100,s.x-4,s.y-10,s.w+8,s.h+14)}
  else if(s.k==='b'&&LI.rblock.naturalWidth){g.drawImage(LI.rblock,s.x-4,s.y-6,s.w+8,s.h+10)}
  else{g.fillStyle=s.k==='g'?'#6a4a3a':'#9a6b4f';g.fillRect(s.x,s.y,s.w,s.h);g.fillStyle='#58b368';g.fillRect(s.x,s.y,s.w,8)}});
 EX.forEach(e=>{const fh=134,fw=fh*FAR,fx=e.x-fw/2,fy=e.y-fh+4;e.sc=(e.sc||1)+((NEAR===e?1.1:1)-(e.sc||1))*.18;const gl=(e.sc-1)/.1,up=fh*(e.sc-1);g.save();g.translate(e.x,e.y);g.scale(e.sc,e.sc);g.translate(-e.x,-e.y);if(gl>.02){g.shadowColor='rgba(255,209,102,'+(.9*gl)+')';g.shadowBlur=22*gl}art(e.k,fx+FIN[0]*fw,fy+FIN[1]*fh,FIN[2]*fw,FIN[3]*fh);
  if(LI.rframe.naturalWidth)g.drawImage(LI.rframe,fx,fy,fw,fh);else{g.strokeStyle='#ffd166';g.lineWidth=4;g.strokeRect(fx,fy,fw,fh)}
  if(e.seen){g.fillStyle='#58b368';g.beginPath();g.arc(fx+fw-4,fy+8,10,0,7);g.fill();g.fillStyle='#fff';g.font='bold 13px system-ui';g.textAlign='center';g.fillText('✔',fx+fw-4,fy+13);g.textAlign='left'}
  g.restore();g.fillStyle='#fff';g.font='bold 12px system-ui';g.textAlign='center';g.fillText(e.t,e.x,e.y-142-up);if(NEAR===e)bubble(e.x,e.y-178-up);g.textAlign='left'});
 if(mode==='run'){drawQM();drawPortal()}
 splats.forEach(s=>{g.fillStyle=s.c;g.beginPath();g.ellipse(s.x,s.y+3,s.r*1.5,5,0,0,7);g.fill()});
 O.forEach(p=>{if(PI===LI[RQ+'plat']&&PI.naturalWidth){const pw2=p.w+12,ph2=pw2*PI.naturalHeight/PI.naturalWidth;g.drawImage(PI,p.x-6,p.y-ph2*(RI===2?.1:RI===3?.22:.17),pw2,ph2)}else if(LI.rplat.naturalWidth){g.fillStyle='rgba(30,12,12,.25)';g.fillRect(p.x+4,p.y+22,p.w-8,4);g.drawImage(LI.rplat,p.x-3,p.y-4,p.w+6,26)}else{g.fillStyle='#b98a5e';g.fillRect(p.x,p.y,p.w,12);g.fillStyle='#58b368';g.fillRect(p.x,p.y,p.w,5)}});
 SPK.forEach(s=>{const cx=s[0]+s[1]/2,pu=.5+.5*Math.sin(t*.12);
  g.save();g.globalAlpha=.25+.2*pu;g.fillStyle='#ff2d3d';g.beginPath();g.ellipse(cx,GROUND-6,s[1]*.75,26,0,0,7);g.fill();g.restore();
  if(SP.naturalWidth){const w=s[1]+24,isr=SP===LI[RQ+'spike'],h=w*SP.naturalHeight/SP.naturalWidth*(isr?(RI===2?1:RI===3?1.2:1.3):1.1);g.drawImage(SP,s[0]-12,GROUND-h+(isr?8:2),w,h)}
  else{g.fillStyle='#e8e8f2';g.strokeStyle='#8a1020';g.lineWidth=2;const n=Math.round(s[1]/20),sw=s[1]/n;for(let i=0;i<n;i++){const x=s[0]+i*sw;g.beginPath();g.moveTo(x,GROUND);g.lineTo(x+sw/2,GROUND-46);g.lineTo(x+sw,GROUND);g.closePath();g.fill();g.stroke()}}
  g.save();g.textAlign='center';g.font='bold 22px system-ui';g.globalAlpha=.6+.4*pu;g.fillText('⚠️',cx,GROUND-62-pu*4);g.restore()});
  blobs.forEach(b=>{if(b.got)return;const bob=Math.sin(t*.08+b.x)*3;if(LI.rdrop.naturalWidth){g.drawImage(dropTint(b.c),b.x-8,b.y+bob-12,16,24)}else{g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y+bob,8,0,7);g.fill()}});
 enemies.forEach(e=>{if(e.dead)return;const sq=1+Math.sin(t*.15+e.ph)*.08,im=SLIMES[RI]&&SLIMES[RI].naturalWidth?SLIMES[RI]:LI.rblob0;g.save();g.translate(e.x,e.y+3);g.scale(1/sq,sq);if(im.naturalWidth){if(im===LI.rblob0){g.scale(e.vx>0?-1:1,1);g.drawImage(im,-24,-54,48,57)}else{const h=60,w=h*im.naturalWidth/im.naturalHeight;g.drawImage(im,-w/2,3-h,w,h)}}g.restore()});
 }
 if(mode==='lobby'){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(P.x,GROUND+4,22,5,0,0,7);g.fill()}
 let a=state==='dead'?'death':P.anim,i=Math.floor(P.ft)%ANIMS[a].length;
 if(a==='jump')i=P.vy<-8?0:P.vy<-2?1:P.vy<2?2:P.vy<8?3:4;
 if(a==='death'||a==='attack')i=Math.min(4,Math.floor(P.ft));
 drawSprite(a,i,P.x,P.y,P.face,P.inv>0&&state==='play'&&Math.floor(t/4)%2===0?.4:1);
 parts.forEach(p=>{g.globalAlpha=Math.min(1,p.l/20);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,4,0,7);g.fill()});g.globalAlpha=1;if(mode==='run'||mode==='lobby')g.restore();if(mode==='lobby'){lobbyOverlay();drawObjective();if(!CINE&&!UNL&&!DOPEN&&!(INTRO&&INTRO.on))drawQuestPanel(lobbyQuests(),30,false)}
 if(mode==='run'&&RI===0)depFront();
 if(mode==='run')drawHUD();
 drawUnlFX();drawBagBtn();drawNotesBtn();drawPick();if(toastT>0)drawToast();
}
// ---------- minigame: Three-Step Brush (arcade sorting, not a quiz) ----------
let mg=null;const ADMIN=false;if(!ADMIN)document.getElementById('skip').remove();
function mgSkip(){if(!mg||!ADMIN)return;const l=Math.max(1,mg.lives);mgEnd(0,1);finish(l)}
const CLUES=[
 {q:'“Two hands almost touch.”',a:0,e:'It states what is visible: Description.'},
 {q:'“The figure\'s pose and proportion are carefully balanced.”',a:1,e:'How the work is organized: Formal analysis.'},
 {q:'“It was painted for a church ceiling, shaped by patronage.”',a:2,e:'Purpose and patronage explain why: Interpretation.'},
 {q:'“Tomb scenes show religious, funerary themes.”',a:2,e:'Belief and function are context: Interpretation.'},
 {q:'“Perspective lines lead the eye to the center.”',a:1,e:'Perspective is part of Formal analysis.'},
 {q:'“Red and black animals cover a cave wall.”',a:0,e:'Just naming what you can see: Description.'},
 {q:'“Important figures are drawn larger than servants.”',a:1,e:'Scale and arrangement are Formal analysis.'},
 {q:'“Greek sculptors idealized the body to express harmony and ideals.”',a:2,e:'The reason behind the style: Interpretation.'},
 {q:'“Warm colors on the left balance cool blues on the right.”',a:1,e:'Color balance is Formal analysis.'},
 {q:'“Saints with halos stand on a gold background.”',a:0,e:'It lists what is visible: Description.'},
 {q:'“The pharaoh\'s image shows power and belief in the afterlife.”',a:2,e:'Meaning and beliefs: Interpretation.'},
 {q:'“A marble bust of a stern man with deep wrinkles.”',a:0,e:'A plain observation: Description.'}];
const POT=[{n:'Describe',h:'what is visible',c:'#3b8cff'},{n:'Analyze',h:'how it is arranged',c:'#2dbf7a'},{n:'Interpret',h:'why it was made',c:'#ff7a45'}],PX=[480,620,760],MX=50,MY=78,MW=348,MH=252;
function mini(){show(`<h2>🖌 Three-Step Brush</h2>${say('proud','A warm-up for your brush! Paint the mural by sorting my clues.')}<ul><li>Read each clue — <b>no timer</b>, take your time</li><li>Tap the right paint pot (or press <b>1 · 2 · 3</b> / <b>← ↓ →</b>)</li><li>Right = a piece of the mural appears. Wrong = lose a brush (3 total), and the clue comes back later</li><li>Round 1 has hints. After that — no hints!</li></ul><button class="p" onclick="mgStart()">Start painting ▶</button>`)}
function mgStart(){hide();document.body.classList.add('mg');mg={tut:performance.now(),y:128,q:shuf(CLUES.slice()),cur:null,y:0,ph:'play',ft:0,fbt:'',ok:0,lives:3,n:0,rev:[],fly:[],shake:0,flash:[0,0,0]};mgNext();mg.y=128}
function mgNext(){if(mg.rev.length>=12){return mgEnd(1)}mg.cur=mg.q.shift();mg.y=64;mg.ph='play';mg.n++}
function mgAnswer(k){if(!mg||mg.k||mg.ph!=='play')return;mg.flash[k]=12;const c=mg.cur,ok=c.a===k;
 if(ok){mg.fly.push({x:620,y:mg.y+24,i:mg.rev.length,c:POT[k].c,t:0});mg.rev.push(0);mg.fbt=pickR(['Nice!','Bellissimo!','Perfetto!','Yes!']);mg.ft=34;mg.ok=1;mood('happy',60)}
 else{mgHurt('Not quite. '+c.e)}mg.ph='fb'}
function mgHurt(txt){mg.lives--;mg.q.push(mg.cur);mg.fbt=txt;mg.ft=125;mg.ok=0;mg.shake=14;mood('sad',90)}
function mgStep(){if(!mg)return;if(mg.tut){t++;return}if(mg.k)return doorStep();t++;if(mg.shake>0)mg.shake--;mg.flash=mg.flash.map(v=>Math.max(0,v-1));
 mg.rev=mg.rev.map(v=>Math.min(1,v+.05));mg.fly.forEach(f=>f.t++);mg.fly=mg.fly.filter(f=>f.t<26);
 if(mg.ph==='play'){mg.y=Math.min(150,mg.y+6)}
 else if(mg.ph==='fb'&&--mg.ft<=0){if(mg.lives<=0)mgEnd(0);else mgNext()}}
function mgEnd(win,silent){const m=mg;mg=null;document.body.classList.remove('mg');if(silent)return;
 if(win){finish(Math.max(1,m.lives));return}
 if(0)show(`<h2 class="ok">🖌 Mural complete!</h2>${say('proud','Splendid brushwork! The whole mural is revealed — '+(m.lives===3?'without a single smudge!':'with '+m.lives+' brush'+(m.lives>1?'es':'')+' to spare!'))}<p>Now my quiz — it only asks what you learned here. You need <b>4 of 5</b>.</p><button class="p" onclick="quizStart()">Start the quiz ▶</button>`);
 else if(m.k)failCard({icon:'🖌️',title:'Brushes ran dry!',score:'💔 0 brushes left',say:say('think',DG[m.k].lose),retry:()=>doorStart(m.k),back:goLobby});
 else failCard({icon:'🖌️',title:'Brushes ran dry!',score:'💔 0 brushes left',say:say('think','Steady your hand — Describe what you see, Analyze how it is arranged, Interpret why it was made.'),retry:mgStart,back:goLobby})}
function wrapT(s,w){const out=[];let l='';for(const wd of s.split(' ')){const tt=l?l+' '+wd:wd;if(g.measureText(tt).width>w&&l){out.push(l);l=wd}else l=tt}out.push(l);return out}
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function mgDraw(){const m=mg;if(!m)return;depInit();if(m.k)doorDraw();else brushDraw(m);if(m.tut)tutDraw()}
function brushDraw(m){const sx=m.shake?Math.sin(m.shake*2)*4:0;
 g.save();g.translate(sx,0);
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#3a1a22');bg.addColorStop(1,'#1d0c12');g.fillStyle=bg;g.fillRect(-10,0,W+20,H);
 if(LI.rbg2&&LI.rbg2.naturalWidth){g.globalAlpha=.22;g.drawImage(LI.rbg2,0,0,593,390);g.drawImage(LI.rbg2,592,0,593,390);g.globalAlpha=1}
 g.fillStyle='#2b1519';g.fillRect(-10,H-62,W+20,62);g.fillStyle='#c9a24a';g.fillRect(-10,H-62,W+20,3);
 // header
 g.fillStyle='#fff';g.font='bold 20px system-ui';g.textAlign='left';g.fillText('🖌 Three-Step Brush',18,34);
 const hint=m.n<=4;g.font='bold 14px system-ui';g.textAlign='center';g.fillStyle=hint?'#ffd166':'#ff7a8a';g.fillText(hint?'ROUND 1 · hints ON':'ROUND 2 · NO HINTS',W/2+60,32);
 g.textAlign='right';g.font='20px system-ui';g.fillStyle='#fff';g.fillText('🖌'.repeat(Math.max(0,m.lives))+'  '+m.rev.length+'/12',W-18,34);g.textAlign='left';
 // mural on easel
 picMid(GA[14],MX+MW/2,44,378);g.fillStyle='#5b3b24';g.fillRect(MX-14,MY-14,MW+28,MH+28);g.fillStyle='#c9a24a';g.fillRect(MX-10,MY-10,MW+20,MH+20);g.fillStyle='#d9cfbc';g.fillRect(MX,MY,MW,MH);
 const tw=MW/4,th=MH/3;
 for(let i=0;i<12;i++){const x=MX+(i%4)*tw,y=MY+(i/4|0)*th;g.strokeStyle='rgba(90,70,50,.25)';g.lineWidth=1;g.strokeRect(x,y,tw,th);
  if(i>=m.rev.length){g.fillStyle='rgba(90,70,50,.35)';g.font='bold 22px system-ui';g.textAlign='center';g.fillText('?',x+tw/2,y+th/2+8);g.textAlign='left'}}
 for(let i=0;i<m.rev.length;i++){const x=MX+(i%4)*tw,y=MY+(i/4|0)*th,p=m.rev[i];g.save();g.beginPath();g.rect(x,y,tw,th);g.clip();art('ren',MX,MY,MW,MH);if(p<1){g.globalAlpha=1-p;g.fillStyle=m.fly.find(f=>f.i===i)?.c||'#fff';g.fillRect(x,y,tw,th)}g.restore()}
 g.fillStyle='#fff';g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle='rgba(20,12,30,.85)';rr(MX+MW/2-105,352,210,24,12);g.fill();g.fillStyle='#f4e6c6';g.fillText('Reveal the Timeline mural',MX+MW/2,MY+MH+34);g.textAlign='left';
 // flying paint blobs
 m.fly.forEach(f=>{const u=Math.min(1,f.t/22),tx=MX+(f.i%4+.5)*tw,ty=MY+((f.i/4|0)+.5)*th,x=f.x+(tx-f.x)*u,y=f.y+(ty-f.y)*u-Math.sin(u*Math.PI)*60;g.fillStyle=f.c;g.beginPath();g.arc(x,y,10-4*u,0,7);g.fill()});
 // deadline
 
 // clue card / feedback
 const cx=620,cw=340;g.font='bold 16px system-ui';
 if(m.ph==='play'){const lines=wrapT(m.cur.q,cw-40),h=34+lines.length*22,y=m.y;banner(cx-cw/2-20,y-4,cw+40,h+8);g.fillStyle='#3b2a14';g.textAlign='center';lines.forEach((l,i)=>g.fillText(l,cx,y+32+i*22));g.textAlign='left'}
 else{g.font='bold 20px system-ui';g.textAlign='center';g.fillStyle=m.ok?'#8dffb0':'#ff9aa5';g.fillText(m.ok?'✔ '+m.fbt:'✖',cx,120);if(!m.ok){g.font='15px system-ui';g.fillStyle='#fff';wrapT(m.fbt,cw).forEach((l,i)=>g.fillText(l,cx,150+i*21))}g.textAlign='left'}
 // pots
 POT.forEach((p,k)=>{const x=PX[k],dy=m.flash[k]?4:0;g.save();if(m.flash[k]){g.shadowColor=p.c;g.shadowBlur=30}picMid(GA[4+k],x,304+dy,68);g.restore();
  frame(['blue','teal','orange'][k],x-69,371,138,hint?48:34,40,14);g.textAlign='center';g.fillStyle='#fff';g.font='bold 15px system-ui';g.fillText((k+1)+' · '+p.n,x,393);
  if(hint){g.font='12px system-ui';g.fillStyle='#ffd166';g.fillText(p.h,x,409)}g.textAlign='left'});
 // Lumi cheering
 {const mo=QM.m&&t<QM.u?QM.m:null,b=mo==='happy'?-Math.abs(Math.sin(t*.22))*8:0,y=H-50+b;g.save();g.translate(850,0);g.scale(-1,1);vilDraw(g,'n0',0,y,t,1,0,'idle',{eye:'#ffd98a'});g.restore();if(mo){g.font='24px system-ui';g.textAlign='center';g.fillText(MOOD[mo][0],860,y-106);g.textAlign='left'}}
 g.restore();g.drawImage(DEP.vig,0,0)}
addEventListener('keydown',e=>{if(!mg||uiOpen)return;const k={'1':0,'2':1,'3':2,ArrowLeft:0,ArrowDown:1,ArrowRight:2,a:0,s:1,d:2}[e.key.length>1?e.key:e.key.toLowerCase()];if(k!==undefined){mgAnswer(k);e.preventDefault()}});
cv.addEventListener('pointerdown',e=>{if(!mg||uiOpen)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(y>=300)PX.forEach((p,k)=>{if(Math.abs(x-p)<66)mgAnswer(k)})});
// minigame art: 0-2 drops, 3 tray, 4-6 pots, 7 lamp, 8 plinth, 9 banner, 10-13 music keys, 14 easel, 15 panel
const GA=[_AV[154], _AV[155], _AV[156], _AV[157], _AV[158], _AV[159], _AV[160], _AV[161], _AV[162], _AV[163], _AV[164], _AV[165], _AV[166], _AV[167], _AV[168], _AV[169]].map(u=>{const m=new Image();m.src=u;return m});

// ================= door minigames: Movements, Installation, Music (no quizzes) =================
const DG={
 catch:{t:'🎨 Paint Catch',room:'r2bg1',vil:'n1',
  how:['Read the clue at the top','Move your palette with <b>← →</b> / <b>A D</b>, or drag on the screen','Catch the paint drop with the matching movement','A wrong catch or a miss costs a brush (3 total)'],
  lose:'Watch the clue, then slide under the matching colour.'},
 spot:{t:'💡 Spotlight Stop',room:'r3bg1',vil:'n2',
  how:['Read what the visitor says','The spotlight keeps moving. Press <b>Space</b> or tap to stop it','Stop it on the matching installation feature','A wrong stop costs a brush (3 total)'],
  lose:'Wait for the light to reach the right pedestal, then stop it.'},
 echo:{t:'🎧 Echo the Melody',room:'r4bg1',vil:'3',
  how:['Watch and listen while the keys play a melody','Play it back: tap the keys, or press <b>1 · 2 · 3 · 4</b> (or <b>A S D F</b>)','The melody gets longer each round','A wrong key costs a brush (3 total)'],
  lose:'Listen to the whole melody first, then play it back.'}};
const EK=[{m:60,c:'#ff6b81'},{m:64,c:'#ffd166'},{m:67,c:'#4ecdc4'},{m:72,c:'#9b7bff'}],ELEN=[3,4,5,6];
function doorIntro(k){const d=DG[k];show(`<h2>${d.t}</h2><ul>${d.how.map(h=>'<li>'+h+'</li>').join('')}</ul><button class="p" onclick="doorStart('${k}')">Start ▶</button>`)}
function doorStart(k){hide();keys.left=keys.right=false;document.body.classList.add('mg');mg={k,tut:performance.now(),lives:3,ph:'play',ft:0,fbt:'',ok:0,shake:0,done:0,x:450,tx:null};
 if(k==='echo'){mg.total=ELEN.length;echoRound()}else{mg.q=shuf(CL.slice());mg.total=mg.q.length;doorNext()}}
function doorNext(){const m=mg;if(m.done>=m.total)return mgEnd(1);if(m.k==='echo')return echoRound();
 m.cur=m.q.shift();m.ph='play';m.opt=shuf(m.cur.o.map((s,i)=>({s,ok:i===m.cur.a})));m.T=0;m.sec=0;m.last=0;m.y=150}
function echoRound(){const m=mg;if(!m.seq||m.advance){m.seq=Array.from({length:ELEN[m.done]},()=>Math.random()*4|0);m.advance=0}m.ph='listen';m.T=0;m.pos=0;m.lit=-1;m.litT=0}
function doorRight(msg){const m=mg;m.done++;m.ok=1;m.fbt=msg;m.ph='fb';m.ft=80;m.advance=1;mood('happy',60);sfx('click')}
function doorWrong(msg){const m=mg;m.lives--;m.ok=0;m.fbt=msg;m.ph='fb';m.ft=130;m.shake=14;mood('sad',90);if(m.q)m.q.push(m.cur)}
function tone(i){const a=au();if(!a)return;const now=a.currentTime,o=a.createOscillator(),v=a.createGain();o.type='triangle';o.frequency.value=mf(EK[i].m);v.gain.setValueAtTime(.0001,now);v.gain.exponentialRampToValueAtTime(.35,now+.02);v.gain.exponentialRampToValueAtTime(.0001,now+.45);o.connect(v);v.connect(a.destination);o.start(now);o.stop(now+.5)}
function echoPress(i){const m=mg;if(!m||m.k!=='echo'||m.ph!=='play')return;tone(i);m.lit=i;m.litT=14;
 if(i!==m.seq[m.pos])return doorWrong('Wrong note. Listen once more.');
 if(++m.pos>=m.seq.length)doorRight(pickR(['Sweetly played!','Beautiful echo!','Encore!']))}
const spotX=m=>450+Math.sin(m.T*(.022+m.done*.003)-1.57)*330,LANE=[180,450,720];
function spotStop(){const m=mg;if(!m||m.k!=='spot'||m.ph!=='play'||m.T<20)return;const x=spotX(m),i=LANE.findIndex(p=>Math.abs(p-x)<95);if(i<0)return;m.lock=x;
 m.opt[i].ok?doorRight(m.cur.e):doorWrong('Not that one. '+m.cur.e)}
function doorStep(){const m=mg;t++;if(m.shake>0)m.shake--;if(m.litT>0&&!--m.litT)m.lit=-1;
 if(m.ph==='fb'){if(--m.ft<=0){if(m.lives<=0)mgEnd(0);else doorNext()}return}
 m.T++;
 if(m.k==='catch'){const v=8;if(keys.left){m.x-=v;m.tx=null}if(keys.right){m.x+=v;m.tx=null}if(m.tx!==null)m.x+=Math.max(-v,Math.min(v,m.tx-m.x));m.x=Math.max(70,Math.min(W-70,m.x));
  /* timed in real seconds so fast screens do not speed it up: 8s to read, then a 10s fall */
  const now=performance.now();m.sec+=Math.min(.05,(now-(m.last||now))/1000);m.last=now;
  m.y=150+Math.max(0,m.sec-8)*17.2;
  if(m.y>=322){const i=LANE.findIndex(p=>Math.abs(p-m.x)<110);if(i>=0&&m.opt[i].ok)doorRight(m.cur.e);else doorWrong((i<0?'You missed it. ':'Wrong drop. ')+m.cur.e)}}
 else if(m.k==='echo'&&m.ph==='listen'){const gap=36,n=(m.T-45)/gap;if(n>=0&&n%1===0){if(n<m.seq.length){m.lit=m.seq[n];m.litT=22;tone(m.lit)}else{m.ph='play';m.lit=-1}}}}
function doorText(s,x,y,w,lh){wrapT(s,w).forEach((l,i)=>g.fillText(l,x,y+i*lh))}
function doorBox(x,y,w,h,fill,line){g.fillStyle=fill;rr(x,y,w,h,14);g.fill();g.strokeStyle=line;g.lineWidth=3;g.stroke()}
const FR={};for(const[k,v]of Object.entries({blue:_AV[170],teal:_AV[171],orange:_AV[172],gold:_AV[173],mint:_AV[174],red:_AV[175],line:_AV[176]})){FR[k]=new Image();FR[k].src=v}
/* 9-slice frame: c = corner size in the art, d = corner size on screen */
function frame(k,x,y,w,h,c,d){const i=FR[k];if(!i.complete||!i.naturalWidth)return doorBox(x,y,w,h,k==='line'?'transparent':'#452839','#c9a24a');const W0=i.naturalWidth,H0=i.naturalHeight,S=[0,c,W0-c],SW=[c,W0-2*c,c],T=[0,c,H0-c],SH=[c,H0-2*c,c],X=[x,x+d,x+w-d],DW=[d,w-2*d,d],Y=[y,y+d,y+h-d],DH=[d,h-2*d,d];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){if(k==='line'&&a===1&&b===1)continue;g.drawImage(i,S[a],T[b],SW[a],SH[b],X[a],Y[b],DW[a]+(a<2?.5:0),DH[b]+(b<2?.5:0))}}
const ok=i=>i.complete&&i.naturalWidth;
function pic(i,x,y,w,h){if(ok(i))g.drawImage(i,x,y,w||h*i.naturalWidth/i.naturalHeight,h||w*i.naturalHeight/i.naturalWidth)}
function picMid(i,cx,y,h){if(ok(i)){const w=h*i.naturalWidth/i.naturalHeight;g.drawImage(i,cx-w/2,y,w,h)}}
function banner(x,y,w,h){const i=GA[9];if(!ok(i))return doorBox(x,y,w,h,'#fff8e6','#c9a24a');const s=34,d=s*h/i.naturalHeight,iw=i.naturalWidth,ih=i.naturalHeight;
 g.drawImage(i,0,0,s,ih,x,y,d,h);g.drawImage(i,s,0,iw-2*s,ih,x+d-.5,y,w-2*d+1,h);g.drawImage(i,iw-s,0,s,ih,x+w-d,y,d,h)}
function panel(x,y,w,h){const i=GA[15];if(!ok(i))return doorBox(x,y,w,h,'#2a1c44','#c9a24a');const s=34,d=22,iw=i.naturalWidth,ih=i.naturalHeight,
 S=[0,s,iw-s],SW=[s,iw-2*s,s],T=[0,s,ih-s],SH=[s,ih-2*s,s],X=[x,x+d,x+w-d],DW=[d,w-2*d,d],Y=[y,y+d,y+h-d],DH=[d,h-2*d,d];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)g.drawImage(i,S[a],T[b],SW[a],SH[b],X[a],Y[b],DW[a]+.6,DH[b]+.6)}
function doorDraw(){const m=mg,d=DG[m.k],sx=m.shake?Math.sin(m.shake*2)*4:0,tu=m.tut?(performance.now()-m.tut)/1000:0;g.save();g.translate(sx,0);
 g.fillStyle='#1d1430';g.fillRect(-10,0,W+20,H);const bg=LI[d.room];if(bg&&bg.naturalWidth){g.globalAlpha=.55;g.drawImage(bg,0,0,W,H);g.globalAlpha=1}
 g.fillStyle='rgba(18,10,32,.55)';g.fillRect(-10,0,W+20,H);
 g.fillStyle='#fff';g.font='bold 20px system-ui';g.textAlign='left';g.fillText(d.t,18,34);
 g.textAlign='right';g.fillText('🖌'.repeat(Math.max(0,m.lives))+'  '+m.done+'/'+m.total,W-18,34);g.textAlign='center';
 if(m.k!=='echo'){banner(160,44,580,78);g.fillStyle='#3b2a14';g.font='bold 17px Georgia,serif';const L=wrapT(m.cur.q,500);L.forEach((l,i)=>g.fillText(l,450,89-(L.length-1)*11+i*22))}
 if(m.k==='catch'){const y=m.y,px=m.tut?450+Math.sin(tu*1.8)*220:m.x;
  m.opt.forEach((o,i)=>{const x=LANE[i];picMid(GA[i],x,y-36,52);frame(['blue','teal','orange'][i],x-107,y+13,214,38,40,15);g.fillStyle='#fff';g.font='bold 14px system-ui';g.fillText(o.s,x,y+37,196)});
  if(m.ph==='play'&&!m.tut&&m.sec<8){g.fillStyle='#ffd98a';g.font='bold 20px system-ui';g.fillText('Read the clue… drops fall in '+Math.ceil(8-m.sec),450,270)}
  picMid(GA[3],px,366,70)}
 if(m.k==='spot'){const x=m.tut?450:m.ph==='fb'?m.lock:spotX(m);const gr=g.createLinearGradient(0,170,0,390);gr.addColorStop(0,'rgba(255,230,150,.65)');gr.addColorStop(1,'rgba(255,230,150,.1)');g.fillStyle=gr;g.beginPath();g.moveTo(x-16,176);g.lineTo(x+16,176);g.lineTo(x+105,400);g.lineTo(x-105,400);g.fill();
  picMid(GA[7],x,118,72);
  m.opt.forEach((o,i)=>{const px=LANE[i],on=Math.abs(px-x)<95,show=m.ph==='fb'&&o.ok;picMid(GA[8],px,338,72);g.save();if(on||show){g.shadowColor=show?'#8dffb0':'#ffd98a';g.shadowBlur=26}panel(px-108,262,216,84);g.restore();
   g.fillStyle=show?'#8dffb0':on?'#ffd98a':'#fff';g.font='bold 16px system-ui';const L=wrapT(o.s,170);L.forEach((l,j)=>g.fillText(l,px,310-(L.length-1)*10+j*20))})}
 if(m.k==='echo'){const lit=m.tut?Math.floor(tu/.9)%4:m.lit;g.font='bold 22px Georgia,serif';g.fillStyle='#ffd98a';if(!m.tut)g.fillText(m.ph==='listen'?'Listen…':m.ph==='play'?'Your turn!':'',450,110);
  if(m.seq&&!m.tut)m.seq.forEach((_,i)=>{g.fillStyle=i<m.pos?'#ffd98a':'rgba(255,255,255,.25)';g.beginPath();g.arc(450+(i-(m.seq.length-1)/2)*26,140,8,0,7);g.fill()});
  EK.forEach((k,i)=>{const x=210+i*160,on=lit===i,z=on?160:142;g.save();if(on){g.shadowColor=k.c;g.shadowBlur=34}else g.globalAlpha=.8;pic(GA[10+i],x-z/2,311-z/2,z,z);g.restore();g.fillStyle='#fff';g.font='bold 18px system-ui';g.fillText(String(i+1),x,412)})}
 if(m.ph==='fb'){frame(m.ok?'mint':'red',160,156,580,136,48,36);g.fillStyle=m.ok?'#8dffb0':'#ff9aa5';g.font='bold 22px system-ui';g.fillText(m.ok?'✔ Nice!':'✖ Oops',450,204);g.fillStyle='#fff';g.font='15px system-ui';doorText(m.fbt,450,234,520,21)}
 if(m.k!=='catch')vilDraw(g,d.vil,852,436,t,1,0,'idle',{});
 g.textAlign='left';g.restore()}
addEventListener('keydown',e=>{if(!mg||!mg.k||uiOpen||e.repeat)return;const k=e.key.toLowerCase();
 if(mg.k==='spot'&&(k===' '||k==='enter'||k==='e'||k==='j')){e.preventDefault();spotStop()}
 if(mg.k==='echo'){const i={'1':0,'2':1,'3':2,'4':3,a:0,s:1,d:2,f:3}[k];if(i!==undefined){e.preventDefault();echoPress(i)}}});
const doorXY=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.addEventListener('pointerdown',e=>{if(!mg||!mg.k||uiOpen)return;e.preventDefault();const[x,y]=doorXY(e);
 if(mg.k==='catch')mg.tx=x;else if(mg.k==='spot')spotStop();else if(y>=230&&y<=420)EK.forEach((_,i)=>{if(Math.abs(x-210-i*160)<78)echoPress(i)})});
cv.addEventListener('pointermove',e=>{if(mg&&mg.k==='catch'&&e.buttons)mg.tx=doorXY(e)[0]});



// ================= first-time hand tutorial for every door minigame =================
const TUT={brush:['Tap the paint pot that matches the clue','Describe · Analyze · Interpret'],
 catch:['Slide the palette to catch the right drop','Drag with your finger, or use ← → / A D'],
 spot:['Tap to stop the light on the right answer','Or press Space'],
 echo:['Listen first, then tap the keys in the same order','Or press 1 · 2 · 3 · 4']};
/* drawn on top of the real game: everything is dimmed except the parts the hand is pointing at */
function tutDraw(){const m=mg,k=m.k||'brush',s=(performance.now()-m.tut)/1000,tap=(s%.9)<.3;g.save();g.textBaseline='alphabetic';g.textAlign='center';
 let holes,hx,hy,by,bx=450,bw=560;
 if(k==='catch'){const x=450+Math.sin(s*1.8)*220;holes=[[60,42,780,m.y+12],[x-90,362,180,80]];hx=x;hy=404;by=232}
 else if(k==='spot'){holes=[[152,40,596,84],[334,254,232,160]];hx=450;hy=322;by=160}
 else if(k==='echo'){const i=Math.floor(s/.9)%4;holes=[[124,224,652,198]];hx=210+i*160;hy=322;by=100}
 else{const i=Math.floor(s/.9)%3;holes=[[430,m.y-12,380,104],[408,300,424,122]];hx=PX[i];hy=346;by=222;bx=640;bw=430}
 g.fillStyle='rgba(10,6,20,.78)';g.beginPath();g.rect(0,0,W,H);holes.forEach(h=>g.roundRect(...h,16));g.fill('evenodd');
 holes.forEach(h=>frame('line',...h,36,22));g.strokeStyle='#ffd98a';
 if(k==='catch'){g.fillStyle='#ffd98a';g.font='bold 40px system-ui';g.fillText('←',hx-130,414);g.fillText('→',hx+130,414)}
 else if(tap){g.lineWidth=4;g.beginPath();g.arc(hx,hy,12+(s%.9)*90,0,7);g.stroke()}
 if(ICON_HAND.complete&&ICON_HAND.naturalWidth){const h=92,w=h*ICON_HAND.naturalWidth/ICON_HAND.naturalHeight;g.drawImage(ICON_HAND,hx-w*.3,hy-h*.12+(k==='catch'||tap?0:10),w,h)}
 frame('gold',bx-bw/2-12,by-7,bw+24,84,62,34);g.fillStyle='#fff';g.font='bold 20px system-ui';g.fillText(TUT[k][0],bx,by+31,bw-24);g.font='14px system-ui';g.fillStyle='#d8ccf0';g.fillText(TUT[k][1],bx,by+55,bw-24);
 g.globalAlpha=.65+.35*Math.sin(s*5);g.fillStyle='#fff';g.font='bold 17px system-ui';g.fillText('Tap anywhere to start',k==='brush'?290:450,k==='echo'?208:k==='catch'?340:443);g.restore()}
/* first tap or key only closes the tutorial, so it never counts as an answer */
function tutClose(e){if(!mg||!mg.tut||uiOpen)return;if(e.type==='keydown'){if(['Escape','l','L','Tab'].includes(e.key))return}else if(e.target!==cv)return;
 e.preventDefault();e.stopImmediatePropagation();if(performance.now()-mg.tut>500)mg.tut=0}
addEventListener('keydown',tutClose,true);addEventListener('pointerdown',tutClose,true);

// ================= LUMI SPRITES (intro villain) =================
const LUMI_I={"idle": {"w": 195, "h": 250, "ay": 248}, "walk": {"w": 195, "h": 248, "ay": 246}, "jump": {"w": 187, "h": 266, "ay": 264}},LUMI_D={"idle": [_AV[177], _AV[178], _AV[179], _AV[180]], "walk": [_AV[181], _AV[182], _AV[183], _AV[184], _AV[185], _AV[186]], "jump": [_AV[187], _AV[188], _AV[189], _AV[190], _AV[191]]},LUMI={};
Object.keys(LUMI_D).forEach(k=>{LUMI[k]=LUMI_D[k].map(d=>{const i=new Image();i.src='data:image/webp;base64,'+d;return i})});
function lumiDraw(cx,x,y,t,a,rot,ph,m){const wk=ph==='in'||ph==='out',k=wk?'walk':'idle',L=LUMI[k];if(!L)return false;
 const im=L[Math.floor(wk?t/5:t/9)%L.length],M=LUMI_I[k];if(!(im&&im.complete&&im.naturalWidth))return false;
 const face=ph==='out'?-m.dir:(m.dir||1),s=SC/2;
 cx.save();cx.globalAlpha=a;cx.translate(x,y);if(rot)cx.rotate(rot);
 cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(0,1,24,5,0,0,6.283);cx.fill();
 cx.scale(face*s,s);cx.shadowColor='rgba(255,209,102,.6)';cx.shadowBlur=10;cx.drawImage(im,-M.w/2,-M.ay);cx.restore();return true}
// ================= VILLAIN SILHOUETTE SPRITES (intro) =================
const VIL_I={"0": {"w": 145, "h": 250, "ay": 248}, "1": {"w": 198, "h": 250, "ay": 248}, "2": {"w": 158, "h": 250, "ay": 248}, "3": {"w": 236, "h": 266, "ay": 264}},VIL_D={"0": [_AV[192], _AV[193], _AV[194], _AV[195]], "1": [_AV[196], _AV[197], _AV[198], _AV[199]], "2": [_AV[200], _AV[201], _AV[202], _AV[203]], "3": [_AV[204],_AV[205],_AV[206],_AV[207]]},VIL={};
Object.assign(VIL_I,{"c1":{"w":196,"h":250,"ay":248}});Object.assign(VIL_D,{"c1":[_AV[208], _AV[209], _AV[210], _AV[211]]});
const FXI={};Object.entries({"rays": _AV[212], "rune": _AV[213], "spark": _AV[214], "smoke": _AV[215]}).forEach(([k,u])=>{const m=new Image();m.src=u;FXI[k]=m});const FXT={};
function fxMix(h,k){const n=parseInt(h.slice(1,7),16),r=n>>16,g2=n>>8&255,b=n&255,f=v=>Math.round(v+(255-v)*k);return 'rgb('+f(r)+','+f(g2)+','+f(b)+')'}
function fxc(n,col){const im=FXI[n];if(!(im&&im.complete&&im.naturalWidth))return null;if(!col)return im;const k=n+col;let o=FXT[k];if(!o){o=document.createElement('canvas');o.width=im.naturalWidth;o.height=im.naturalHeight;const x=o.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='multiply';x.fillStyle=fxMix(col,.3);x.fillRect(0,0,o.width,o.height);FXT[k]=o}return o}
function fxCell(cx,n,col,k,cs,x,y,sz){const im=fxc(n,col);if(!im)return false;cx.drawImage(im,(k%4)*cs,((k/4)|0)*cs,cs,cs,x-sz/2,y-sz/2,sz,sz);return true}
Object.entries({"slam": _AV[216], "fade": _AV[217], "lsp": _AV[218], "seal": _AV[219]}).forEach(([k,u])=>{const m=new Image();m.src=u;FXI[k]=m});
Object.keys(VIL_D).forEach(k=>{VIL[k]=VIL_D[k].map(d=>{const i=new Image();i.src='data:image/webp;base64,'+d;return i})});

// New villain art (Lumi n0, Brume n1, Prism n2): in-room quiz masters + unmasked reveal
const VNEW={"n0": [_AV[220], _AV[221], _AV[222], _AV[223]], "n1": [_AV[224], _AV[225], _AV[226], _AV[227]], "n2": [_AV[228], _AV[229], _AV[230], _AV[231]]},VNI={"n0": {"w": 139, "h": 250, "ay": 249}, "n1": {"w": 173, "h": 250, "ay": 249}, "n2": {"w": 162, "h": 250, "ay": 249}},VFACE_D={"0": _AV[232], "1": _AV[233], "2": _AV[234]},VFACE={};
Object.keys(VNEW).forEach(k=>{VIL[k]=VNEW[k].map(d=>{const i=new Image();i.src='data:image/webp;base64,'+d;return i});VIL_I[k]=VNI[k]});
// Corinne shadow version for the intro
VIL_I['3s']={w:235,h:266,ay:264};VIL['3s']=[_AV[235],_AV[236],_AV[237],_AV[238]].map(d=>{const i=new Image();i.src='data:image/webp;base64,'+d;return i});
Object.keys(VFACE_D).forEach(k=>{VFACE[k]='data:image/webp;base64,'+VFACE_D[k]});
function vilDraw(cx,i,x,y,t,a,rot,ph,m){const L=VIL[i],M=VIL_I[i];if(!L)return false;const wk=ph==='in'||ph==='out',fr=[0,1,2,3,2,1],n=Math.floor(t/(wk?5:9));
 const im=L[fr[n%fr.length]];if(!(im&&im.complete&&im.naturalWidth))return false;const s=.4,bob=wk?Math.abs(Math.sin(t*.35))*3:0;
 cx.save();cx.globalAlpha=a;cx.translate(x,y-bob);if(rot)cx.rotate(rot);
 cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(0,bob+1,24,5,0,0,6.283);cx.fill();
 cx.scale(s,s);cx.shadowColor=m.eye;cx.shadowBlur=14;cx.drawImage(im,-M.w/2,-M.ay);cx.restore();return true}
// ================= BAG INVENTORY =================
const BAGN=10,KEYIDS=['key','key_imp','key_cub','key_sur'],ITEMS={key:{n:'Golden Key',c:'#f2c14e',d:'A golden key dropped near the Timeline door. Use it on the chained door in the lobby.'},key_imp:{n:'Azure Key',c:'#7fd3ff',d:'Unlocks the Movements door.'},key_cub:{n:'Violet Key',c:'#c78bff',d:'Unlocks the Installation door.'},key_sur:{n:'Rose Key',c:'#ff9ec7',d:'Unlocks the Music door.'}};
let PICK=null,PICKQ=[],BAGSEL=0,BAGPULSE=0;const ICONC={};
function keyShape(c,x,y,s,col){col=col||'#f2c14e';c.save();c.translate(x+s,y);c.scale(s,s);c.rotate(-.35);c.lineJoin='round';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=4;c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.arc(-15,0,7,0,Math.PI*2);c.stroke();c.fillStyle=col;c.fillRect(-8,-2,26,4);c.fillRect(10,2,4,8);c.fillRect(16,2,4,6);c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-7,-2,24,1.2);c.restore()}
function drawItemTo(id,c,x,y,s){if(ITEMS[id]&&ITEMS[id].art!=null){const o=g;g=c;try{drawArtifact(ITEMS[id].art,x,y,s*42,false,1)}finally{g=o}return}if(ITEMS[id]&&ITEMS[id].c)keyShape(c,x,y,s,ITEMS[id].c)}
let UNL=null;const hasKeyFor=i=>(prog.bag||[]).indexOf(KEYIDS[i])>=0;
const UCL=114,UEND=214,usm=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const uZ=t=>usm(t/36)-usm((t-140)/46),uB=t=>usm(t/24)-usm((t-170)/30);
// ---- tiny procedural foley (quiet; starts from the E press so browsers allow it) ----
let AU=null;
function au(){try{if(!AU)AU=new(window.AudioContext||window.webkitAudioContext)();if(window.SOFF)AU.suspend();else if(AU.state==='suspended')AU.resume();return AU}catch(e){return null}}
function nz(a,d,f,q,v,ty,t0){const n=a.sampleRate*d|0,bf=a.createBuffer(1,n,a.sampleRate),o=bf.getChannelData(0);for(let i=0;i<n;i++)o[i]=(Math.random()*2-1)*(1-i/n);
 const sr=a.createBufferSource();sr.buffer=bf;const fl=a.createBiquadFilter();fl.type=ty;fl.frequency.value=f;fl.Q.value=q;const gn=a.createGain();gn.gain.value=v;sr.connect(fl);fl.connect(gn);gn.connect(a.destination);sr.start(t0)}
function tn(a,f0,f1,d,v,t0){const o=a.createOscillator(),gn=a.createGain();o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f1,t0+d);gn.gain.setValueAtTime(v,t0);gn.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(gn);gn.connect(a.destination);o.start(t0);o.stop(t0+d+.02)}
function sfx(k){const a=au();if(!a)return;const t=a.currentTime;
 if(k==='scrape')nz(a,.24,1500,.8,.09,'bandpass',t);
 else if(k==='tick')nz(a,.025,3200,4,.1,'bandpass',t);
 else if(k==='click'){nz(a,.04,2600,2,.2,'highpass',t);tn(a,230,90,.09,.16,t)}
 else if(k==='chain'){for(let i=0;i<9;i++)nz(a,.05,2200+Math.random()*1800,3,.08*(1-i/12),'bandpass',t+i*.055+Math.random()*.02)}
 else if(k==='thud'){tn(a,95,38,.28,.34,t);nz(a,.12,300,.7,.1,'lowpass',t)}}
// ---- door unlock sequence ----
function unlGeo(i){const f=178/400,x=DX[i],dy=GROUND-176;return{f,x,dy,P:(p,q)=>[x+(p-123.5)*f,dy+q*f]}}
function unlBurst(u){const G=unlGeo(u.i),lx=G.x,ly=GROUND-64;u.K={x:lx,y:ly,vx:.5,vy:-1.6,r:0,vr:.045,b:0,done:0,w:0,al:1};u.L=[];u.D=[];
 [[8,212,238,304],[8,308,238,182]].forEach(c=>{const A=G.P(c[0],c[1]),B=G.P(c[2],c[3]),len=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(len/7),ang=Math.atan2(B[1]-A[1],B[0]-A[0]);
  for(let k=0;k<=n;k++){const p=k/n,x=A[0]+(B[0]-A[0])*p,y=A[1]+(B[1]-A[1])*p;u.L.push({x,y,vx:0,vy:0,r:ang,vr:0,d:Math.round(Math.hypot(x-lx,y-ly)*.16+Math.random()*4),fl:GROUND+3+Math.random()*9,b:0,s:0,al:1,ph:k%2,ox:x<lx?-1:1,w:0})}})}
function unlSim(u){const p=u.t-UCL,K=u.K;
 if(!K.done){K.vy+=.5;K.x+=K.vx;K.y+=K.vy;K.r+=K.vr;const fl=GROUND+8;
  if(K.y>=fl){K.y=fl;if(K.b===0){sfx('thud');for(let j=0;j<7;j++)u.D.push({x:K.x+(Math.random()-.5)*18,y:GROUND+6,vx:(Math.random()-.5)*1.4,vy:-.2-Math.random()*.4,r:3,a:.3})}
   K.b++;K.vy=-K.vy*.3;K.vx*=.5;K.vr*=.4;if(K.b>=3||Math.abs(K.vy)<.7){K.vy=0;K.vx=0;K.vr=0;K.done=1}}}
 else{K.w++;if(K.w>26)K.al=Math.max(0,K.al-.04)}
 u.L.forEach(L=>{if(p<L.d)return;if(!L.s){L.s=1;L.vx=L.ox*(.2+Math.random()*.5);L.vr=(Math.random()-.5)*.12}
  if(L.s===1){L.vy+=.48;L.x+=L.vx;L.y+=L.vy;L.r+=L.vr;if(L.y>=L.fl){L.y=L.fl;if(L.b===0){L.vy=-L.vy*.25;L.vx*=.4;L.vr*=.4;L.b=1}else{L.s=2;L.vy=0;L.vx=0;L.vr=0}}}
  else if(++L.w>10)L.al=Math.max(0,L.al-.04)});
 u.D.forEach(d=>{d.x+=d.vx;d.y+=d.vy;d.r+=.35;d.a=Math.max(0,d.a-.007)})}
function unlStep(){const u=UNL;if(u.hs>0){u.hs--;return}
 const hold=!!keys.act;if(hold&&!u.h&&u.t>20&&u.t<UCL-2)u.t=UCL-2;u.h=hold;
 u.t++;const t=u.t,i=u.i;
 if(t===52)sfx('scrape');if(t===72||t===100)sfx('tick');
 if(t===UCL){prog.dk[i]=1;save();u.hs=4;sfx('click');unlBurst(u)}
 if(t===UCL+2)sfx('chain');
 if(t>UCL)unlSim(u);
 if(t>=UEND){UNL=null;note('🔓 '+DN[i]+' door unlocked!'+(i===0?' Press E to enter.':''))}}
function lobbyZoom(){if(!UNL)return;const t=UNL.t,e=Math.max(0,uZ(t)),z=1+1.2*e,fx=DX[UNL.i]-cam,fy=GROUND-64;let sx=0,sy=0;
 if(t>UCL){const A=3.4*Math.exp(-(t-UCL)/9);sx=Math.sin(t*2.9)*A;sy=Math.cos(t*3.3)*A*.7}
 g.translate(fx+(W/2-fx)*e+sx,fy+(205-fy)*e+sy);g.scale(z,z);g.translate(-fx,-fy)}
function padlock(x,y,s,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.strokeStyle='#b8943f';g.lineWidth=3;g.beginPath();g.arc(0,-6,6,Math.PI,0);g.stroke();g.fillStyle='#a98547';g.beginPath();g.roundRect(-9,-6,18,15,3);g.fill();g.strokeStyle='#5c4420';g.lineWidth=1.5;g.stroke();g.fillStyle='#2a1c0c';g.beginPath();g.arc(0,0,2.4,0,7);g.fill();g.fillRect(-1,0,2,5);g.restore()}
function keyTip(x,y,s,rot,col){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.translate(-20,0);g.lineJoin='round';g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=3;g.strokeStyle=col;g.lineWidth=4;g.beginPath();g.arc(-15,0,7,0,Math.PI*2);g.stroke();g.fillStyle=col;g.fillRect(-8,-2,26,4);g.fillRect(10,2,4,8);g.fillRect(16,2,4,6);g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.45)';g.fillRect(-7,-2,24,1.2);g.restore()}
function drawUnl(){const u=UNL;if(!u)return;const t=u.t,G=unlGeo(u.i),lx=G.x,ly=GROUND-64,col=ITEMS[KEYIDS[u.i]].c,s=.85;g.save();
 if(t<=UCL){if(t>=36){const a=usm((t-36)/24),b=usm((t-60)/14);let rot=0;if(t>84){const q=usm((t-84)/30);rot=1.4*q+Math.sin(q*14)*.025*(1-q)}
   keyTip(lx-46+40*a+6*b,ly+2-(1-a)*3,s,rot,col)}}
 else{const p=t-UCL,la=usm(p/26)*(1-.45*usm((p-60)/60)),top=G.dy+50*G.f,bot=GROUND+2;
  g.globalCompositeOperation='lighter';
  const gr=g.createLinearGradient(lx-14,0,lx+14,0);gr.addColorStop(0,'rgba(255,214,140,0)');gr.addColorStop(.5,'rgba(255,226,170,'+.5*la+')');gr.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=gr;g.fillRect(lx-14,top,28,bot-top);
  g.fillStyle='rgba(255,240,200,'+.55*la+')';g.fillRect(lx-.8,top,1.6,bot-top);
  g.save();g.translate(lx,GROUND+6);g.scale(1,.28);const fg=g.createRadialGradient(0,0,2,0,0,70);fg.addColorStop(0,'rgba(255,214,140,'+.38*la+')');fg.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=fg;g.fillRect(-72,-72,144,144);g.restore();
  g.globalCompositeOperation='source-over';
  u.D.forEach(d=>{if(d.a<=0)return;g.globalAlpha=d.a;g.fillStyle='#b9a98f';g.beginPath();g.arc(d.x,d.y,d.r,0,7);g.fill()});g.globalAlpha=1;
  u.L.forEach(L=>{if(L.al<=0)return;g.save();g.globalAlpha=L.al;g.translate(L.x,L.y);g.rotate(L.r);
   if(L.ph){g.fillStyle='#4a4756';g.fillRect(-1.6,-2.4,3.2,4.8)}else{g.strokeStyle='#6a6676';g.lineWidth=2;g.beginPath();g.roundRect(-4.2,-2.4,8.4,4.8,2.4);g.stroke();g.strokeStyle='rgba(190,186,205,.5)';g.lineWidth=.8;g.beginPath();g.moveTo(-2.5,-1.6);g.lineTo(2.5,-1.6);g.stroke()}g.restore()});
  const K=u.K;if(K.al>0){g.save();g.globalAlpha=K.al;padlock(K.x,K.y,1.15,K.r);g.translate(K.x,K.y);g.rotate(K.r);keyTip(0,2,s*.95,1.4,col);g.restore()}}
 g.restore()}
function drawUnlFX(){const u=UNL;if(!u)return;const t=u.t,b=uB(t),z=uZ(t);if(b<=0&&z<=0)return;g.save();
 const v=g.createRadialGradient(W/2,205,H*.18,W/2,215,W*.62);v.addColorStop(0,'rgba(6,2,14,0)');v.addColorStop(1,'rgba(6,2,14,'+(.62*Math.max(0,z))+')');g.fillStyle=v;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(10,5,22,'+(.16*Math.max(0,z))+')';g.fillRect(0,0,W,H);
 const bh=44*Math.max(0,b);g.fillStyle='#050208';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);g.restore()}
function itemIcon(id,px){const k=id+px;if(ICONC[k])return ICONC[k];try{const q=document.createElement('canvas');q.width=q.height=px*2;drawItemTo(id,q.getContext('2d'),px,px,px*2/56);return ICONC[k]=q.toDataURL()}catch(e){return''}}
function pickup(id,cb){if(!prog.bag)prog.bag=[];if(prog.bag.indexOf(id)<0)prog.bag.push(id);save();
 const o={id,t:0,o:-1,cb,h:!!(keys.act||keys.jump||keys.atk)};if(PICK)PICKQ.push(o);else PICK=o}
function pickStep(){const p=PICK;p.t++;const hold=!!(keys.act||keys.jump||keys.atk);
 if(p.o<0){if(p.t>30&&((hold&&!p.h)||p.t>170))p.o=0;p.h=hold}else if(++p.o>=30){BAGPULSE=26;actPrev=true;PICK=PICKQ.shift()||null;if(p.cb)p.cb()}}
function drawPick(){const p=PICK;if(!p)return;const it=ITEMS[p.id],T=p.t,out=p.o>=0,q=out?Math.min(1,p.o/30):0,e=q*q*q,fade=out?1-Math.min(1,q*1.6):Math.min(1,T/10);
 const cx0=W/2,cy0=H/2,bx=COARSE?W-155:W-30,by=COARSE?H-190:74,cx=cx0+(bx-cx0)*e,cy=cy0+(by-cy0)*e+(out?0:Math.sin(T*.08)*5);
 const pop=Math.min(1,T/20),sc=Math.max(.001,(1+2.70158*Math.pow(pop-1,3)+1.70158*Math.pow(pop-1,2))*(1-e*.85));
 g.save();g.globalAlpha=.62*fade;g.fillStyle='#07030f';g.fillRect(0,0,W,H);
 if(T<16){g.globalAlpha=(1-T/16)*.9;g.fillStyle='#fff6d6';g.fillRect(0,0,W,H)}
 g.save();g.globalCompositeOperation='lighter';g.translate(cx,cy);g.rotate(T*.012);g.globalAlpha=.3*fade*pop;
 for(let i=0;i<14;i++){g.rotate(Math.PI*2/14);g.fillStyle=i%2?'rgba(255,214,102,.55)':'rgba(255,240,190,.3)';g.beginPath();g.moveTo(0,0);g.lineTo(-16*sc,-190*sc);g.lineTo(16*sc,-190*sc);g.closePath();g.fill()}g.restore();
 const gr=g.createRadialGradient(cx,cy,2,cx,cy,130*sc);gr.addColorStop(0,'rgba(255,225,150,.75)');gr.addColorStop(1,'rgba(255,225,150,0)');g.globalAlpha=fade;g.fillStyle=gr;g.fillRect(cx-140*sc,cy-140*sc,280*sc,280*sc);
 g.globalAlpha=1;drawItemTo(p.id,g,cx,cy,3.6*sc);
 if(!out){g.fillStyle='#fff3c4';for(let i=0;i<10;i++){const a=T*.03+i*.63,r=70+(T*1.4+i*19)%70,al=1-(r-70)/70;g.globalAlpha=al*fade;g.fillRect(cx+Math.cos(a)*r-2,cy+Math.sin(a)*r*.7-2,4,4)}}
 const a=fade*Math.min(1,Math.max(0,(T-10)/12));
 if(a>0){g.globalAlpha=a;g.textAlign='center';g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=8;
  g.fillStyle='#ffd98a';g.font='bold 13px Georgia,serif';g.fillText('✨ ITEM FOUND ✨',W/2,H-98);
  g.fillStyle='#fff2cf';g.font='bold 27px Georgia,serif';g.fillText(it.n,W/2,H-66);g.fillStyle='#cdb8e8';g.font='italic 13px Georgia,serif';g.fillText('Added to your bag 🎒',W/2,H-44);
  if(T>40&&!out&&Math.floor(T/24)%2){g.globalAlpha=.9;g.fillStyle='#f6e6bd';g.font='bold 14px Georgia,serif';g.fillText(COARSE?'Tap to continue':'Press E to continue',W/2,H-20)}g.shadowBlur=0;g.textAlign='left'}
 g.restore()}
function drawBagBtn(){if(mg||UNL||(mode!=='lobby'&&mode!=='run'))return;
 const n=Math.max(0,(prog.bag||[]).length-(PICK?1+PICKQ.length:0)),x=W-48,y=56,w=36,h=36;let s=1;
 if(BAGPULSE>0){s=1+.28*Math.sin(BAGPULSE/26*Math.PI);BAGPULSE--}
 if(COARSE)return;
 g.save();g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-w/2,-h/2);
 const fg=g.createLinearGradient(0,0,0,h);fg.addColorStop(0,'#3d2763');fg.addColorStop(1,'#23133c');
 g.shadowColor='rgba(255,205,110,'+(BAGPULSE>0?.9:.35)+')';g.shadowBlur=BAGPULSE>0?18:8;g.fillStyle=fg;g.beginPath();g.roundRect(0,0,w,h,9);g.fill();g.shadowBlur=0;
 g.lineWidth=2;g.strokeStyle='#d4aa52';g.stroke();g.font='20px system-ui';g.textAlign='center';g.fillStyle='#fff';g.fillText('🎒',w/2,h/2+7);
 if(n>0){g.fillStyle='#e8453c';g.beginPath();g.arc(w-3,4,8,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();g.fillStyle='#fff';g.font='bold 12px system-ui';g.fillText(n,w-3,8.5)}
 g.restore();
 if(!COARSE){g.save();g.textAlign='center';g.font='bold 11px Georgia,serif';g.fillStyle='rgba(255,217,138,.85)';g.fillText('B · Bag',x+w/2,y+h+13);g.restore()}
 g.textAlign='left'}
// ================= NOTES: one tab per room, and new notes fly into the Notes button =================
const NROOM=[['Timeline','🏛'],['Movements','🎨'],['Installation','💡'],['Music','🎧']];
let NOTEQ=[],NTAB=0;
const nkey=(i,e)=>i+':'+e.k;
/* older saves only stored titles, so a matching title or a cleared room also counts as read */
const nread=(i,e)=>!!((prog.read&&prog.read[nkey(i,e)])||prog.cleared[i]||(i!==3&&prog.notes&&prog.notes[e.t]!==undefined));
function noteLearn(e){try{const first=!nread(RI,e);(prog.read=prog.read||{})[nkey(RI,e)]=1;(prog.notes=prog.notes||{})[e.t]=e.b[0];
 if(first){prog.unread=(prog.unread||0)+1;NOTEQ.push({t:0})}save()}catch(_){}}
function noteCard(e){const rows=[];e.b.forEach(b=>b.indexOf('<b>Describe</b>')===0?rows.push(...b.split('<br>')):rows.push(b));
 return '<div class="nc"><h3>'+e.t+'</h3>'+li(rows)+'</div>'}
function notesBody(i){const L=ROOMS[i].exd,got=L.filter(e=>nread(i,e));
 return '<p class="hint">'+NROOM[i][0]+' room · '+got.length+' of '+L.length+' exhibits learned</p>'+
  (got.length?got.map(noteCard).join(''):'<p class="hint">Nothing here yet. Visit an exhibit in this room and its notes will appear.</p>')+
  (got.length&&got.length<L.length?'<p class="hint">🔒 '+(L.length-got.length)+' more to discover</p>':'')}
function notesTab(i){NTAB=i;ui.querySelectorAll('.ntabs button').forEach((b,j)=>b.classList.toggle('on',j===i));const n=document.getElementById('nbody');n.innerHTML=notesBody(i);n.scrollTop=0}
const notesTabs=(i,one)=>one?'<div class="nl" id="nbody">'+notesBody(i)+'</div>':'<div class="ntabs">'+NROOM.map((r,j)=>'<button class="'+(j===i?'on':'')+'" onclick="notesTab('+j+')">'+r[1]+' '+r[0]+'</button>').join('')+'</div><div class="nl" id="nbody">'+notesBody(i)+'</div>';
function openNotes(){if(uiOpen||mg||PICK)return;const one=mode==='run';if(one)NTAB=RI;prog.unread=0;save();
 show('<h2>📜 '+(one?NROOM[RI][0]+' Notes':'All My Notes')+'</h2>'+notesTabs(NTAB,one)+'<button class="p" onclick="hide()">Close</button>')}
{const c=document.createElement('style');c.textContent='.card .ntabs{display:flex;flex-wrap:wrap;justify-content:center;gap:.3em;margin-bottom:.4em}.card .ntabs button{margin:0;padding:.3em .8em;font-size:.8em;opacity:.65}.card .ntabs button.on{opacity:1;background:linear-gradient(#ffe29a,#d9a441);color:#3b2410}.card .nl{max-height:44cqh;overflow:auto;text-align:left;min-width:min(62cqw,560px)}.card .nc{margin:.5em 0;padding:.5em .9em;border-radius:12px;border:1px solid rgba(226,181,96,.45);background:rgba(0,0,0,.22);font-size:.85em}.card .nc h3{margin:0;font-size:1.1em;color:#ffd98a}.card .nc ul{margin:.3em 0}@keyframes nglow{0%,100%{transform:scale(1);filter:none}20%,60%{transform:scale(1.25);filter:brightness(1.5) drop-shadow(0 0 8px #ffe08a) drop-shadow(0 0 18px #ffbe46)}40%,80%{transform:scale(1.08);filter:brightness(1.2) drop-shadow(0 0 8px #ffd25a)}}[data-k="notes"].nglow{animation:nglow 1.3s ease-out}';document.head.appendChild(c)}
const NBTN={x:W-48,y:112,w:36,h:36};
/* a new note is just a small scroll that flies into the Notes button; play is not interrupted */
function noteTarget(){const b=COARSE&&document.querySelector('[data-k="notes"]');if(b){const r=b.getBoundingClientRect(),c=cv.getBoundingClientRect();if(r.width&&c.width)return[(r.left+r.width/2-c.left)*W/c.width,(r.top+r.height/2-c.top)*H/c.height]}return[NBTN.x+18,NBTN.y+18]}
let BGLOW=0;
function halo(x,y,r,al){const gr=g.createRadialGradient(x,y,2,x,y,r);gr.addColorStop(0,'rgba(255,244,200,'+al+')');gr.addColorStop(.45,'rgba(255,205,90,'+al*.6+')');gr.addColorStop(1,'rgba(255,190,70,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function drawScrollFly(){if(uiOpen||PICK)return;const[bx,by]=noteTarget();
 /* the Notes button flashes gold after the scroll lands */
 if(BGLOW>0){const k=BGLOW/50;g.save();halo(bx,by,58,k);g.strokeStyle='rgba(255,230,150,'+k+')';g.lineWidth=3;g.beginPath();g.arc(bx,by,22+(1-k)*34,0,7);g.stroke();g.restore();BGLOW--}
 const f=NOTEQ[0];if(!f)return;const q=Math.min(1,++f.t/65),e=q*q*(3-2*q),sx=Math.max(40,Math.min(W-40,P.x-cam)),sy=P.y-100,
 at=v=>[sx+(bx-sx)*v,sy+(by-sy)*v-Math.sin(v*Math.PI)*60],[x,y]=at(e);
 g.save();for(let i=1;i<=7;i++){const[px,py]=at(Math.max(0,e-i*.035));halo(px,py,18-i*1.8,.6-i*.07)}
 halo(x,y,44-12*e,.9+.1*Math.sin(f.t*.3));
 g.fillStyle='#fff6d0';for(let i=0;i<5;i++){const a=f.t*.12+i*1.26,r=24+4*Math.sin(f.t*.2+i);g.fillRect(x+Math.cos(a)*r-2,y+Math.sin(a)*r-2,4,4)}
 g.font=Math.round(44-14*e)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='#ffd86a';g.shadowBlur=22;g.fillText('📜',x,y);g.restore();
 if(q>=1){NOTEQ.shift();BGLOW=50;const nb=document.querySelector('[data-k="notes"]');if(nb){nb.classList.remove('nglow');void nb.offsetWidth;nb.classList.add('nglow');setTimeout(()=>nb.classList.remove('nglow'),1300)}}}
function drawNotesBtn(){if(mg||UNL||(mode!=='lobby'&&mode!=='run'))return;
 drawScrollFly();
 let s=1;
 if(COARSE)return;
 const{x,y,w,h}=NBTN,n=Math.max(0,(prog.unread||0)-NOTEQ.length);
 g.save();g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-w/2,-h/2);g.shadowColor='rgba(255,205,110,.35)';g.shadowBlur=8;g.fillStyle='#2f1c52';g.beginPath();g.roundRect(0,0,w,h,9);g.fill();g.shadowBlur=0;g.lineWidth=2;g.strokeStyle='#d4aa52';g.stroke();
 g.font='21px system-ui';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#fff';g.fillText('📜',w/2,h/2+7);
 if(n>0){g.fillStyle='#e8453c';g.beginPath();g.arc(w-3,4,8,0,7);g.fill();g.fillStyle='#fff';g.font='bold 12px system-ui';g.fillText(n,w-3,8.5)}
 g.restore();g.save();g.textAlign='center';g.font='bold 11px Georgia,serif';g.fillStyle='rgba(255,217,138,.9)';g.shadowColor='#000';g.shadowBlur=4;g.fillText('N · Notes',x+w/2-4,y+h+13);g.restore()}
cv.addEventListener('pointerdown',e=>{if(COARSE||mg||uiOpen||PICK||(mode!=='lobby'&&mode!=='run'))return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 if(x>=NBTN.x&&x<=NBTN.x+NBTN.w&&y>=NBTN.y&&y<=NBTN.y+NBTN.h){e.preventDefault();openNotes()}});

const bagOpen=()=>uiOpen&&!!ui.querySelector('.bag');
function bagDetail(){const id=(prog.bag||[])[BAGSEL];return id?'<p><b>'+ITEMS[id].n+'</b></p><p class="hint">'+ITEMS[id].d+'</p>':'<p class="hint">'+((prog.bag||[]).length?'Tap an item to see what it does.':'Your bag is empty. Explore the museum to find items!')+'</p>'}
function openBag(){if(uiOpen||mg||PICK||state!=='play'||(mode!=='lobby'&&mode!=='run'))return;const b=prog.bag||[];BAGSEL=b.length?Math.min(BAGSEL,b.length-1):-1;if(b.length&&BAGSEL<0)BAGSEL=0;
 let h='<h2>🎒 Bag · '+b.length+'/'+BAGN+'</h2><div class="bag">';
 for(let i=0;i<BAGN;i++)h+=b[i]?'<div class="slot f'+(i===BAGSEL?' sel':'')+'" onclick="bagSel('+i+')"><i>'+(i+1)+'</i><img src="'+itemIcon(b[i],44)+'"></div>':'<div class="slot"><i>'+(i+1)+'</i></div>';
 show(h+'</div><div id="bagd">'+bagDetail()+'</div><button class="p" onclick="closeBag()">Close</button>')}
function bagSel(i){BAGSEL=i;ui.querySelectorAll('.slot').forEach((s,j)=>s.classList.toggle('sel',j===i));document.getElementById('bagd').innerHTML=bagDetail()}
function closeBag(){hide()}
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k==='b'){bagOpen()?closeBag():openBag()}else if(k==='escape'&&bagOpen())closeBag()});
cv.addEventListener('pointerdown',e=>{if(mg)return;if(PICK){if(PICK.o<0&&PICK.t>30)PICK.o=0;e.preventDefault();return}
 if(uiOpen||(mode!=='lobby'&&mode!=='run'))return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 if(x>=W-72&&y>=50&&y<=116){e.preventDefault();openBag()}});
function resetGame(){try{localStorage.removeItem('phmq')}catch(e){}
 prog={cleared:[0,0,0,0],stars:[0,0,0,0],stamps:[0,0,0,0],notes:{},artifacts:[0,0,0,0],artNew:[0,0,0,0],curator:0,hasKey:0,bag:[],dk:[0,0,0,0]};
 PICK=null;PICKQ=[];UNL=null;DOPEN=null;mg=null;KEYFX=0;BAGSEL=0;BAGPULSE=0;QF=null;window.__read=0;PORTAL=null;if(CINE)cineEnd();document.body.classList.remove('mg');hide();mode='lobby';save();loadLobby();INTRO.restart()}
(function(){if(!ADMIN)return;const L='⟲ Clear progress (admin)',b=document.createElement('button');b.textContent=L;b.style.cssText='position:fixed;left:8px;bottom:calc(44px + env(safe-area-inset-bottom,0px));z-index:50;padding:.35em .8em;border-radius:999px;border:1.5px solid rgba(255,138,148,.7);background:rgba(20,12,30,.75);color:#ff8a94;font:600 12px system-ui;cursor:pointer;opacity:.8';let tm=0;
 b.onclick=e=>{e.stopPropagation();b.blur();if(!tm){b.textContent='Tap again to confirm';tm=setTimeout(()=>{tm=0;b.textContent=L},3000);return}clearTimeout(tm);tm=0;b.textContent=L;resetGame()};document.body.appendChild(b)})();
function loop(){if(TITLE){titleDraw();requestAnimationFrame(loop);return}if(CINE){cineDraw();requestAnimationFrame(loop);return}if(mg){if(!uiOpen)mgStep();mgDraw()}else{if(PICK)pickStep();if(!uiOpen&&!PICK&&!LOADING.busy){update();storyStep()}draw()}requestAnimationFrame(loop)}
// ===== shared lobby background (new doorless lobby, 900 wide); the main game puts it to the LEFT of the Timeline Hall =====
const LL=900,LBGIMG=new Image();LBGIMG.src=_AV[239];
function lobbyBG(ctx,floorY,min){const im=LBGIMG;if(!(im.complete&&im.naturalWidth))return false;
 const nw=im.naturalWidth,nh=im.naturalHeight,k=900/nw,sy=nh/506,dy=floorY-322*k*sy;
 ctx.drawImage(im,0,0,nw,6,0,0,900,dy+2);ctx.drawImage(im,0,dy,900,nh*k);
 const cx=687*k,cy=142*k*sy+dy,TA=Math.PI*2;ctx.save();ctx.fillStyle='rgb(68,51,77)';ctx.beginPath();ctx.arc(cx,cy,50*k+2,0,TA);ctx.fill();
 ctx.translate(cx,cy);ctx.scale(1.7,1.7);ctx.fillStyle='#f6efe0';ctx.strokeStyle='#c9a24a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,22,0,TA);ctx.fill();ctx.stroke();
 const hh=((8+min/60)/12*TA)-Math.PI/2,mm=min/60*TA-Math.PI/2;ctx.strokeStyle='#2b2433';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(hh)*11,Math.sin(hh)*11);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(mm)*17,Math.sin(mm)*17);ctx.stroke();ctx.restore();return true}
// ===== PROLOGUE CUTSCENE: "A Quiet Night" (8 scenes, scripted cutscene director) =====
const INTRO=(function(){
const wrap=document.getElementById('wrap');
const ic=document.createElement('canvas');ic.width=900;ic.height=450;
ic.style.cssText='position:absolute;inset:0;z-index:20;display:none;border-radius:10px;cursor:pointer;touch-action:none';
wrap.appendChild(ic);
const bst='position:absolute;top:1.6cqw;z-index:21;display:none;padding:.4em .9em;border-radius:999px;border:2px solid rgba(255,255,255,.6);background:rgba(20,12,30,.6);color:#fff;font:600 clamp(10px,1.8cqw,14px) system-ui;cursor:pointer';
let PT=0;const sk=document.createElement('button');sk.textContent='Skip intro ▶▶';sk.style.cssText=bst+';right:1.6cqw';wrap.appendChild(sk);
const adm=document.createElement('button');adm.textContent='\u27f3 Restart intro (admin)';
adm.style.cssText='position:fixed;left:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:50;padding:.35em .8em;border-radius:999px;border:1.5px solid rgba(255,255,255,.5);background:rgba(20,12,30,.75);color:#ffd98a;font:600 12px system-ui;cursor:pointer;opacity:.8';

const c=ic.getContext('2d');
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,v)=>{const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)};
const FL=318,GR0=390,PX=[205,325,575,695],DR=450,GX=96,GY=FL+22,LO=0,MO=900,AO=1800,EY=395,TX=560;
const DX=[170,360,550,740],DKEYS=['ren','imp','cub','sur'],ERAS=['TIMELINE','MOVEMENTS','INSTALLATION','MUSIC'];
const LBL={1:'Scene 1 · Outside the museum',2:'Scene 2 · The Lobby',3:'Scene 3 · The Timeline Hall',4:'Scene 4 · The Artifact Hall',5:'Scene 5 · Tea in the Lobby',6:'Scenes 6–7 · Meanwhile…',8:'Scene 8 · The alarm'};
const NEXT={1:2,2:3,3:4,4:5,5:6,6:8,8:99};
const WHO={cur:{n:'Eric',s:'Curator',e:'🧓',c:'#ffd98a'},gus:{n:'Gus, Night Guard',e:'💤',c:'#8fc2ff'}};
const MAS=[
 {n:'Zaldy',eye:'#ffd166',say:'For art!',ex:-50,dir:1},
 {n:'Aubrey',eye:'#9ad0ff',say:'Mine now...',ex:960,dir:-1},
 {n:'Lhoel',eye:'#c78bff',say:'Which is real?',ex:-50,dir:1},
 {n:'Corinne',eye:'#ff9ec7',say:'Sweet dreams!',ex:960,dir:-1}];
const PAINT=[[130,62,70,56,'#e0763a','#3b8cff'],[255,62,84,56,'#f2c14e','#5aa86a'],[645,62,84,56,'#c78bff','#ff9ec7'],[775,62,70,56,'#7fd3ff','#e2b560']];
const gray=(hex,k)=>{const n=parseInt(hex.slice(1),16),r=n>>16,gg=n>>8&255,bb=n&255,a=(r+gg+bb)/3*.7+40;return`rgb(${lerp(r,a,k)|0},${lerp(gg,a,k)|0},${lerp(bb,a,k)|0})`};
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
function withG(fn){const o=g;g=c;try{fn()}finally{g=o}}
// ---------- hall (real game assets) ----------
// ---------- real game rooms, cached (Timeline Hall + Artifact Hall) ----------
const CA={key:-1};
const fakeProg=a=>({cleared:[0,0,0,0],stars:[0,0,0,0],stamps:[0,0,0,0],artifacts:[a,a,a,a],artNew:[0,0,0,0],curator:0,hasKey:1,dk:[1,0,0,0],bag:[],notes:{}});
function bake(fn,after){const cc=document.createElement('canvas');cc.width=900;cc.height=450+110;const o=g;g=cc.getContext('2d');try{fn();if(after)after(g)}finally{g=o}return cc}
function caches(){const ready=Object.values(PHOTO).every(p=>p.complete)&&LI.wall.naturalWidth>0&&LI.floor.naturalWidth>0,key=ready?1:0;if(CA.key===key)return;CA.key=key;
 const sp=prog,sh=FH;NOB=1;NOP=1;FH=450+110;
 try{prog=fakeProg(0);NOD=1;CA.mid0=bake(drawLobbyStatic);NOS=1;CA.lobby=bake(drawLobbyStatic);NOS=0;NOD=0;CA.mid=bake(drawLobbyStatic);
  prog=fakeProg(1);CA.hallA=bake(drawHallStatic);
  prog=fakeProg(0);CA.hallC=bake(drawHallStatic);CA.hallB=bake(drawHallStatic,x=>{x.save();x.globalCompositeOperation='saturation';x.globalAlpha=.6;x.fillStyle='#808080';x.fillRect(0,0,900,560);x.restore();x.fillStyle='rgba(8,4,20,.18)';x.fillRect(0,0,900,560)})}
 finally{prog=sp;NOB=0;NOP=0;NOD=0;NOS=0;FH=sh}}
function floatArt(i,x,y,sz,al){const gl=c.createRadialGradient(x,y,2,x,y,46);gl.addColorStop(0,'rgba(255,225,150,'+(.45*al)+')');gl.addColorStop(1,'rgba(255,225,150,0)');c.fillStyle=gl;c.fillRect(x-48,y-48,96,96);withG(()=>drawArtifact(i,x,y,sz,false,al))}
function drawHall(drain,sealed,t){caches();c.save();c.translate(0,FL-GR0);c.drawImage(CA.hallA,0,0);
 {const dm=.3*(1-S.lit);if(dm>0){c.fillStyle='rgba(6,3,16,'+dm+')';c.fillRect(0,0,900,560)}}
 if(sealed){const k=ss(0,.6,drain);if(k>0){c.globalAlpha=k;c.drawImage(CA.hallB,0,0);c.globalAlpha=1}}
 if(S.lit>0){c.globalAlpha=S.lit;c.drawImage(CA.hallC,0,0);c.globalAlpha=1}
 c.restore()}
function drawClockHall(m){c.save();c.fillStyle='#2c1b48';c.fillRect(0,0,0,0);c.restore();drawClock(450,52,m,.8)}
// ---------- characters ----------
function drawCurator(x,y,t,talk){const A=CURI;if(!A||!A.naturalWidth)return;
 let k,IL=0;if(cu.w)k='walk'+(Math.floor((cu.ph||0)/30)%4);
 else if(cu.jit)k='shock';
 else if(S.cap&&T<S.capU&&/pocket watch/.test(S.cap))k='watch';
 else if(talk&&Math.floor(t/6)%2)k='talk';
 else{k='idle'+(Math.floor(t/14)%6);IL=1}
 const f=CURA[k];if(!f)return;const G=.55,bob=0;
 c.save();c.translate(x,y+bob);c.scale((cu.w?(cu.f<0?-1:1):1)*G,G);c.drawImage(A,f.x,f.y,f.w,f.h,-f.ax,-f.h,f.w,f.h);c.restore()}
function drawGus(x,y,t,mode,talk){// 0 asleep, 1 awake, 2 drowsy, 3 standing
 if(gusSprite(c,x,y,t,mode))return;drawGusOld(x,y,t,mode,talk)}
function drawGusOld(x,y,t,mode,talk){// 0 asleep, 1 awake, 2 drowsy
 c.save();c.translate(x,y);
 c.fillStyle='#4a2f1c';c.fillRect(-4,-92,36,70);c.fillRect(-30,-30,62,10);c.fillRect(-26,-20,6,20);c.fillRect(24,-20,6,20);
 c.fillStyle='#6b4528';c.fillRect(-30,-34,56,6);
 const br=Math.sin(t*.06)*1.4;
 c.fillStyle='#2f5fa8';rr(-18,-72+br,38,44,6);c.fill();c.fillStyle='#e2b560';c.beginPath();c.arc(-4,-56+br,4,0,TAU);c.fill();c.fillRect(-18,-40+br,38,4);
 c.fillStyle='#244a86';c.fillRect(-40,-34,30,12);c.fillRect(-46,-22,10,22);c.fillStyle='#1d1b26';c.fillRect(-52,-4,18,6);
 c.fillStyle='#2f5fa8';c.fillRect(-18,-60+br,28,8);
 const tilt=mode===0?.28+Math.sin(t*.06)*.03:mode===2?.12:0;
 c.save();c.translate(0,-74+br);c.rotate(tilt);
 c.fillStyle='#e8b98c';c.beginPath();c.arc(0,-12,16,0,TAU);c.fill();
 c.fillStyle='#1f3b6e';c.beginPath();c.arc(0,-17,16,Math.PI,0);c.fill();c.fillRect(-22,-19,44,5);c.fillStyle='#e2b560';c.beginPath();c.arc(0,-26,4,0,TAU);c.fill();
 c.strokeStyle='#2b2433';c.fillStyle='#2b2433';c.lineWidth=2;
 if(mode===0){c.beginPath();c.arc(-6,-11,3.5,.2,Math.PI-.2);c.stroke();c.beginPath();c.arc(6,-11,3.5,.2,Math.PI-.2);c.stroke();
   c.fillStyle='#8a3a3a';c.beginPath();c.ellipse(0,-2,3,2+Math.sin(t*.06)*1.2,0,0,TAU);c.fill();
   const r=3+2.5*(1+Math.sin(t*.06));c.strokeStyle='rgba(190,230,255,.9)';c.lineWidth=1.5;c.beginPath();c.arc(8+r,-6,r,0,TAU);c.stroke()}
 else if(mode===1){c.fillStyle='#fff';c.beginPath();c.arc(-6,-12,5,0,TAU);c.arc(6,-12,5,0,TAU);c.fill();c.fillStyle='#2b2433';c.beginPath();c.arc(-6,-12,2,0,TAU);c.arc(6,-12,2,0,TAU);c.fill();
   c.fillStyle='#8a3a3a';c.beginPath();c.ellipse(0,-1,4,talk&&Math.floor(t/6)%2?4:2.4,0,0,TAU);c.fill()}
 else{c.fillStyle='#fff';c.beginPath();c.arc(-6,-12,4.5,0,TAU);c.arc(6,-12,4.5,0,TAU);c.fill();c.fillStyle='#2b2433';c.beginPath();c.arc(-6,-11,2,0,TAU);c.arc(6,-11,2,0,TAU);c.fill();
   c.fillStyle='#e8b98c';c.fillRect(-12,-18,24,6);c.strokeStyle='#2b2433';c.beginPath();c.moveTo(-11,-12);c.lineTo(-1,-12);c.moveTo(1,-12);c.lineTo(11,-12);c.stroke();
   c.fillStyle='#8a3a3a';c.beginPath();c.ellipse(0,-1,4,4.5,0,0,TAU);c.fill()}
 c.restore();
 if(mode===0){c.fillStyle='#cdb8e8';c.font='bold 18px Georgia,serif';for(let i=0;i<3;i++){const p=((t*.02+i*.33)%1);c.globalAlpha=1-p;c.font=`bold ${14+i*4}px Georgia,serif`;c.fillText('Z',16+i*10+p*8,-100-i*8-p*26)}c.globalAlpha=1}
 if(mode===1){c.fillStyle='#ff5a5a';c.font='bold 30px Georgia,serif';c.textAlign='center';c.fillText('!',4+Math.sin(t*.6)*2,-116);c.textAlign='left'}
 c.restore();
 // desk + mug
 c.fillStyle='#6b4528';c.fillRect(x-100,y-40,52,6);c.fillRect(x-96,y-34,6,34);c.fillRect(x-58,y-34,6,34);
 c.fillStyle='#f2efe8';c.fillRect(x-84,y-56,14,16);c.strokeStyle='#f2efe8';c.lineWidth=3;c.beginPath();c.arc(x-68,y-48,5,-1.5,1.5);c.stroke();
 if(mode===0){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(x-80,y-60);c.quadraticCurveTo(x-76,y-68,x-80,y-76);c.stroke()}}
function drawMaster(i,x,y,t,a,rot,ph){const m=MAS[i];if(vilDraw(c,i===3?'3s':i,x,y,t,a,rot,ph,m))return c;c.save();c.globalAlpha=a;c.translate(x,y);if(rot)c.rotate(rot);const dk='#0d0818';
 c.shadowColor=m.eye;c.shadowBlur=12;c.fillStyle=dk;
 if(i===1){c.fillStyle='rgba(150,175,215,.55)';for(let k=0;k<6;k++){c.beginPath();c.arc(-24+k*10,-6+Math.sin(t*.1+k)*3,13,0,TAU);c.fill()}c.fillStyle=dk}
 c.beginPath();c.moveTo(-24,i===1?-12:0);c.lineTo(24,i===1?-12:0);c.lineTo(15,-62);c.lineTo(-15,-62);c.closePath();c.fill();
 c.shadowBlur=0;
 if(i===2){c.save();c.translate(0,-80);c.rotate(Math.PI/4);c.shadowColor=m.eye;c.shadowBlur=12;c.fillStyle=dk;c.fillRect(-14,-14,28,28);c.shadowBlur=0;c.strokeStyle=m.eye;c.lineWidth=1.5;c.strokeRect(-14,-14,28,28);c.beginPath();c.moveTo(-14,-14);c.lineTo(14,14);c.stroke();c.restore()}
 else{c.shadowColor=m.eye;c.shadowBlur=10;c.fillStyle=dk;c.beginPath();c.arc(0,-78,15,0,TAU);c.fill();c.shadowBlur=0}
 if(i===0){c.fillStyle=dk;c.fillRect(-14,-120,28,26);c.fillRect(-24,-96,48,5);c.fillStyle=m.eye;c.fillRect(-14,-100,28,4);
   c.strokeStyle='#f1e8d0';c.lineWidth=2.5;c.beginPath();c.moveTo(-3,-70);c.quadraticCurveTo(-14,-66,-17,-74);c.moveTo(3,-70);c.quadraticCurveTo(14,-66,17,-74);c.stroke()}
 if(i===1){c.fillStyle=dk;c.beginPath();c.ellipse(0,-92,30,6,0,0,TAU);c.fill();c.beginPath();c.arc(0,-94,14,Math.PI,0);c.fill();c.strokeStyle=m.eye;c.lineWidth=2;c.beginPath();c.moveTo(-14,-96);c.lineTo(14,-96);c.stroke()}
 if(i===3){c.fillStyle=m.eye;c.shadowColor=m.eye;c.shadowBlur=10;c.beginPath();c.arc(0,-100,14,0.9,TAU-.9);c.arc(6,-100,11,TAU-1.1,1.1,true);c.fill();c.shadowBlur=0;
   c.fillStyle='#fff7d6';for(let k=0;k<3;k++){const q=t*.08+k*2.1;c.fillRect(-26+k*26+Math.cos(q)*4,-124+Math.sin(q)*5,3,3)}}
 c.fillStyle=m.eye;c.shadowColor=m.eye;c.shadowBlur=8;c.beginPath();if(i===2){c.arc(-4,-80,2.2,0,TAU);c.arc(4,-80,2.2,0,TAU)}else{c.arc(-5,-79,2.4,0,TAU);c.arc(5,-79,2.4,0,TAU)}c.fill();c.shadowBlur=0;
 c.restore();return c}
function vbubble(txt,x,y,col,sh){c.save();c.font='italic bold 13px Georgia,serif';const w=c.measureText(txt).width+28,hh=27,rn=k=>{const s=Math.sin(k*12.9898+w)*43758.5453;return s-Math.floor(s)};x=clamp(x,w/2+10,890-w/2);x+=Math.sin(T*.8+w)*sh;y+=Math.cos(T*.9+w)*sh*.6;
 const X0=x-w/2,X1=x+w/2,Y0=y-hh,Y1=y,sp=10;let n=0;c.beginPath();c.moveTo(X0,Y0);
 for(let px=X0;px<X1-1;px+=sp){c.lineTo(Math.min(px+sp/2,X1),Y0-4-rn(n++)*8);c.lineTo(Math.min(px+sp,X1),Y0)}
 for(let py=Y0;py<Y1-1;py+=sp){c.lineTo(X1+3+rn(n++)*6,Math.min(py+sp/2,Y1));c.lineTo(X1,Math.min(py+sp,Y1))}
 for(let px=X1;px>X0+1;px-=sp){c.lineTo(Math.max(px-sp/2,X0),Y1+5+rn(n++)*13);c.lineTo(Math.max(px-sp,X0),Y1)}
 for(let py=Y1;py>Y0+1;py-=sp){c.lineTo(X0-3-rn(n++)*6,Math.max(py-sp/2,Y0));c.lineTo(X0,Math.max(py-sp,Y0))}
 c.closePath();const gr=c.createLinearGradient(0,Y0,0,Y1);gr.addColorStop(0,'#1c0a14');gr.addColorStop(1,'#050206');c.fillStyle=gr;c.fill();
 c.lineWidth=2;c.globalAlpha*=.8;c.strokeStyle=col;c.stroke();c.globalAlpha/=.8;
 c.beginPath();c.moveTo(x-11,Y1-1);c.lineTo(x-4,Y1+11);c.lineTo(x-9,Y1+13);c.lineTo(x+2,Y1+25);c.lineTo(x+3,Y1+12);c.lineTo(x+8,Y1+10);c.lineTo(x+11,Y1-1);c.closePath();c.fillStyle='#060207';c.fill();c.lineWidth=2;c.globalAlpha*=.8;c.strokeStyle=col;c.stroke();c.globalAlpha/=.8;
 c.textAlign='center';c.fillStyle='#000';c.fillText(txt,x+1,Y0+19.5);c.fillStyle='#e9dccb';c.fillText(txt,x,Y0+18.5);c.restore()}
function bubble(txt,x,y,col){c.save();c.font='bold 15px Georgia,serif';const w=c.measureText(txt).width+22;x=clamp(x,w/2+6,894-w/2);c.fillStyle='#fff8e6';c.strokeStyle=col;c.lineWidth=2.5;rr(x-w/2,y-26,w,30,10);c.fill();c.stroke();
 c.beginPath();c.moveTo(x-6,y+3);c.lineTo(x,y+12);c.lineTo(x+6,y+3);c.fillStyle='#fff8e6';c.fill();c.fillStyle='#2b2433';c.textAlign='center';c.fillText(txt,x,y-6);c.restore()}
function brush(x,y,t,k){c.save();c.translate(x,y+Math.sin(t*.08)*3);c.rotate(-.6);c.globalAlpha=k;
 const rg=c.createRadialGradient(0,0,2,0,0,40);rg.addColorStop(0,'rgba(255,230,150,.7)');rg.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=rg;c.fillRect(-45,-45,90,90);
 c.rotate(.6);if(BRI.complete&&BRI.naturalWidth){const bs=.5,bw=BRI.naturalWidth*bs,bh=BRI.naturalHeight*bs;c.imageSmoothingEnabled=true;c.drawImage(BRI,-bw/2,-bh/2,bw,bh)}c.restore()}
function inkBlob(x,y,s,t,k){c.save();c.translate(x,y);c.globalAlpha=k;c.fillStyle='#34304a';const w=Math.sin(t*.1+x)*2;c.beginPath();c.ellipse(0,-10*s,16*s+w,11*s-w*.5,0,0,TAU);c.fill();c.fillRect(-16*s,-6*s,32*s,6*s);
 c.fillStyle='#fff';c.beginPath();c.arc(-5*s,-12*s,3.4*s,0,TAU);c.arc(5*s,-12*s,3.4*s,0,TAU);c.fill();c.fillStyle='#111';c.beginPath();c.arc(-4*s,-12*s,1.6*s,0,TAU);c.arc(6*s,-12*s,1.6*s,0,TAU);c.fill();
 c.strokeStyle='#111';c.lineWidth=1.5;c.beginPath();c.moveTo(-9*s,-18*s);c.lineTo(-2*s,-15*s);c.moveTo(9*s,-18*s);c.lineTo(2*s,-15*s);c.stroke();c.restore()}
// ---------- steal choreography ----------
function masterState(i,bt){const s=i*68,st=MAS[i],stand=PX[i]+(i<2?-6:6)*0,y=FL+14;
 const T1=44,T2=62,T3=T2+72;let x,yy=y,a=1,rot=0,phase;
 const fromX=st.ex,fromY=(i===3?y-170:y);
 if(bt<s)return null;const l=bt-s;
 if(l<T1){phase='in';const k=ss(0,1,l/T1);x=lerp(fromX,stand,k);yy=lerp(fromY,y,k)}
 else if(l<T2){phase='grab';x=stand;yy=y}
 else if(l<T3){phase='out';const p=(l-T2)/(T3-T2);x=stand;
   if(i===0){x=stand+st.dir*-90*p;a=1-ss(.6,1,p)}
   else if(i===1){a=1-ss(.2,1,p)}
   else if(i===2){a=1-ss(.65,1,p)}
   else{yy=y-170*ss(0,1,p);rot=Math.PI*ss(0,.8,p);a=1-ss(.7,1,p)}}
 else return {i,gone:true,x:stand,y};
 return{i,x,y:yy,a,rot,phase,l,p:phase==='out'?(l-T2)/(T3-T2):0,s}}
function drawSteal(bt,t,dark){
 const ST=MAS.map((_,i)=>masterState(i,bt));
 // artifacts still on pedestals
 PX.forEach((px,i)=>{const m=ST[i];const taken=m&&(m.gone||m.l>=44);if(taken)return;floatArt(i,px,FL-108+Math.sin(t*.06+i)*3,58,1)});
 ST.forEach((m,i)=>{if(!m||m.gone)return;const st=MAS[i];
  c.save();
  if(i===2&&m.phase==='out'){const sp=m.p*62;[[-sp,.7],[sp,.7],[0,1]].forEach(([dx,al],q)=>{c.save();c.translate(dx,0);drawMaster(i,m.x,m.y,t,m.a*al,0);if(q===2&&m.l>=44)withG(()=>drawArtifact(i,m.x+24,m.y-66,38,false,m.a));c.restore()})}
  else{drawMaster(i,m.x,m.y,t,m.a,m.rot,m.phase);
   if(m.l>=44){c.save();c.translate(m.x,m.y);if(m.rot)c.rotate(m.rot);withG(()=>drawArtifact(i,24,-66,38,false,m.a));c.restore()}}
  if(m.phase==='out'&&(i===0||i===1)&&m.p>.5){const q=(m.p-.5)*2;c.fillStyle=i===0?'rgba(200,200,220,.55)':'rgba(170,195,235,.5)';for(let k=0;k<7;k++){c.beginPath();c.arc(m.x-30+k*10,m.y-30-q*20+Math.sin(k)*6,8+q*14,0,TAU);c.fill()}}
  c.restore();
  if(m.l>=36&&m.l<100)bubble(st.say,m.x,m.y-(i===0?104:128),st.eye);
  if(m.l>=44&&m.l<52)flash=Math.max(flash,.6)})
 return ST}
// ---------- director state ----------
const BK={v:0};let on=false,T=0,flash=0,raf=0,sx=0,sy=0,box=null,adv=false,ff=false,skipN=0,gen=null,fd=1,fdT=0,keys={},ptr=null,S={};
const jobs=[],cs={x:450,y:225,z:1},ct={x:450,y:225,z:1,s:.07};
const p={x:0,y:GY,f:1,w:0,sit:0,vis:1},cu={x:0,f:-1,w:0,vis:0,jit:0};
const base=()=>({lit:0,ext:0,dopen:0,title:0,dark:.05,doors:0,dro:0,da:null,dd:null,dcT:null,lock:0,dim:0,key:0,tn:[0,0,0,0],alm:0,dr:0,sealed:0,stolen:0,st:-1,ink:0,clk:55,tbl:0,cook:0,cup:0,cy:0,cv:0,cupx:0,hum:0,pour:0,glow:-1,gus:0,fol:0,ctl:0,obj:'',shOn:0,ck:0,shk:0,cap:'',capU:0,lbl:'',lblU:0,br:{x:0,y:0,a:0},brF:0,sh:DX.map(x=>({x:MO+x,a:0,f:1,w:0}))});
const cam=(x,z=1,y=225,snap=0,s=.07)=>{if(x>=AO)x=Math.min(x,AO+900-450/z);Object.assign(ct,{x,z,y,s});if(snap)Object.assign(cs,{x,y,z})};
const cap=(t,n)=>{S.cap=t;S.capU=T+n};
function go(o,x,s){if(o===cu)s*=.8;jobs.push({o,k:'x',to:x,s:s*1.9,mv:1})}
function tw(o,k,to,n){jobs.push({o,k,to,s:Math.abs(to-o[k])/n+1e-9})}
function runJobs(snap){for(let i=jobs.length-1;i>=0;i--){const j=jobs[i],d=j.to-j.o[j.k];if(snap||Math.abs(d)<=(j.mv?.8:j.s)){j.o[j.k]=j.to;if(j.mv)j.o.w=0;jobs.splice(i,1)}else{let st=j.s;if(j.mv){j.v=Math.min(j.s,(j.v||0)+.3);st=Math.min(j.v,Math.max(.8,Math.abs(d)*.12));j.o.ph=(j.o.ph||0)+st}j.o[j.k]+=Math.sign(d)*st;if(j.mv){j.o.w=1;j.o.f=Math.sign(d)}}}}
function* wait(n){for(let i=0;i<n&&!ff;i++)yield 1}
function* until(f){while(!ff&&!f())yield 1}
function* idle(){while(!ff&&jobs.some(j=>j.mv))yield 1;if(ff)runJobs(1)}
function* say(who,text){if(ff)return;const len=text.length/1.7,after=Math.min(90,25+text.length*.45);box={who,text,t:0};window.playSfx&&playSfx('page');adv=false;yield* until(()=>box.t>=len&&(adv||box.t>=len+after));box=null;yield* wait(8)}
function* scene(n,init){S.n=n;BK.v=n>=8?.3:0;if(ff&&n<skipN)return;if(ff){ff=false;fd=1}else{fdT=1;yield* until(()=>fd>.97)}
 jobs.length=0;box=null;init();S.lbl='';if(n<6)window.TENSE=0;S.lblU=T+150;fdT=0}
function cut(x,dark){cam(x,1,225,1);fd=.5;S.dark=dark}
const talk=w=>box&&box.who===w&&box.t*1.7<box.text.length;
// ---------- the script ----------
function* script(){
 yield* scene(1,()=>{Object.assign(S,base(),{ext:1});Object.assign(p,{x:-90,y:EY+4,f:1,w:0,sit:0,vis:1});cu.vis=0});
 yield* wait(40);go(p,450,1.5);yield* idle();yield* wait(20);tw(S,'dopen',1,50);yield* wait(70);
 tw(S,'title',1,30);yield* wait(120);tw(S,'title',0,25);yield* wait(30);
 yield* scene(2,()=>{Object.assign(S,base(),{clk:55});Object.assign(p,{x:-90,y:GY,f:1,w:0,sit:0,vis:1});Object.assign(cu,{x:1000,f:-1,vis:1,w:0,jit:0});cam(450,1,225,1)});
 yield* wait(30);go(p,170,1.8);go(cu,400,1.7);yield* idle();
 yield* say('cur','Ah, our new Restorer! Welcome to the museum. Come, let me show you around.');
 go(cu,880,1.8);go(p,790,1.8);yield* wait(110);
 yield* scene(3,()=>{Object.assign(S,base(),{clk:56,fol:0});Object.assign(p,{x:MO-230,y:GY,f:1,w:0,sit:0,vis:1});Object.assign(cu,{x:MO-140,f:1,vis:1,w:0,jit:0});cam(MO+450,1,225,1)});
 go(cu,MO+520,1.8);go(p,MO+400,1.8);yield* idle();cu.f=-1;
 yield* say('cur','This is the Timeline Hall. The whole story of art is kept here, from cave walls to dreams.');
 yield* wait(20);
 yield* scene(4,()=>{Object.assign(S,base(),{clk:58});Object.assign(p,{x:AO-230,y:GY,f:1,w:0,sit:0,vis:1});Object.assign(cu,{x:AO-140,f:1,vis:1,w:0,jit:0});cam(AO+450,1,225,1)});
 go(cu,AO+800,2.3);go(p,AO+450,2.1);yield* idle();cu.f=-1;p.f=1;
 yield* say('cur',"Shh. Don't wake Gus. He is... very dedicated.");
 const TR=['The Ancient Scroll: the story of art across the ages.','The Artist Palette: color, light and ideas of the Movements.','The Glass Cube: a whole space as art. Installation.','The Golden Tuning Fork: pitch, rhythm and sound. Music.'];
 for(let i=0;i<4;i++){S.glow=i;if(i===0)cam(AO+340,1.35,FL-80,0,.05);if(i===2)cam(AO+560,1.35,FL-80,0,.05);yield* wait(i%2?20:40);yield* say('cur',TR[i])}
 S.glow=-1;cam(AO+DR,1.25,FL-80,0,.05);yield* wait(60);
 yield* say('cur','When all four treasures are in their places, this door opens, just as you see it now, and the Curator\u2019s Exam begins.');
 cam(AO+450,1,225);yield* wait(30);
 yield* say('cur','Not tonight. First, a little snack.');
 cap('Curator Eric checks his pocket watch: 8:58',140);yield* wait(60);
 yield* say('cur','Oh! Nearly nine. Come.');
 yield* scene(5,()=>{Object.assign(S,base(),{clk:59,fol:0,tbl:0});Object.assign(p,{x:1000,y:GY,f:-1,w:0,sit:0,vis:1});Object.assign(cu,{x:1090,f:-1,vis:1,w:0,jit:0});cam(450,1,225,1)});
 go(cu,690,4.6);go(p,585,4.4);yield* idle();
 cam(450,1,225,0,.1);S.fol=0;p.f=1;cu.f=-1;tw(S,'tbl',1,30);yield* wait(40);
 yield* say('cur','Sit, sit. Tea and cookies, I insist!');
 p.sit=1;p.y=GY-2;S.pour=1;S.hum=1;yield* wait(50);
 yield* say('cur',"After the snack, we'll go back to the Curator Trial Hall. There's something important I want to show you there.");
 cap('Curator Eric glances at the clock again\u2026 perfectly in view.',150);yield* wait(110);
 yield* scene(6,()=>{Object.assign(S,base(),{tbl:1,pour:1,hum:1,clk:59});Object.assign(p,{x:585,y:GY-2,f:1,w:0,sit:1,vis:1});Object.assign(cu,{x:690,f:-1,vis:1,w:0,jit:0});cam(450,1,225,1)});
 yield* wait(50);S.clk=60;cam(450,1.35,165,0,.05);window.TENSE=1;cap('\ud83d\udd14 The clock strikes nine\u2026',130);yield* wait(45);BK.v=.3;try{sfx('click')}catch(e){}yield* wait(65);
 if(ff&&skipN===7){yield* scene(7,()=>{Object.assign(S,base(),{tbl:1,pour:1,hum:1,clk:60});Object.assign(p,{x:585,y:GY-2,f:1,w:0,sit:1,vis:1});Object.assign(cu,{x:690,f:-1,vis:1,w:0,jit:0});cam(450,1,225,1)});BK.v=.3}
  PT=1;sk.textContent='Skip all ▶▶';
  cut(MO+450,.5);cap('Meanwhile, in the Timeline Hall\u2026',110);yield* wait(30);
 S.da=[0,0,0,0];S.dd=[0,0,0,0];tw(S,'doors',1,70);yield* wait(30);for(let i=0;i<4;i++){tw(S.da,i,1,64);yield* wait(26)}yield* wait(50);for(let i=0;i<4;i++){tw(S.dd,i,1,56);yield* wait(20)}yield* wait(70);S.shOn=1;
 for(let i=0;i<4;i++){tw(S.sh[i],'a',1,20);yield* wait(26)}
 yield* wait(110);
 for(let i=0;i<4;i++)tw(S.sh[i],'a',0,30);
 yield* wait(40);
 S.cook=1;S.pour=0;
 cut(AO+450,.55);cap('The Artifact Hall\u2026',90);yield* wait(30);S.st=0;
 yield* until(()=>S.st>=330);
 S.stolen=1;S.sealed=1;S.ck=16;S.shk=55;S.alm=210;S.almk=1;tw(S,'dr',1,110);yield* wait(220);
 cut(450,.05);S.hum=0;S.cup=4;S.alm=190;S.almk=.5;cap('A distant bell, a CLUNK\u2026 the teacup rattles.',150);yield* wait(150);
 yield* scene(8,()=>{Object.assign(S,base(),{tbl:1,cook:1,doors:1,dro:1,dd:[1,1,1,1],dc:[0,0,0,0],lk:[0,0,0,0],dr:1,sealed:1,stolen:1,st:999,ink:300,clk:60,cup:4,shOn:0});Object.assign(p,{x:585,y:GY-2,f:1,w:0,sit:1,vis:1});Object.assign(cu,{x:690,f:-1,vis:1,w:0,jit:0});cam(450,1,225,1)});
 yield* wait(30);S.alm=170;S.almk=.5;S.cupx=cu.x-34;S.cy=FL-56;S.cv=0;S.cup=2;
 yield* until(()=>S.cup===3);yield* wait(20);
 yield* say('cur','That sound... the Artifact Hall!');
 p.sit=0;p.y=GY;p.f=1;cu.f=1;tw(S,'dark',.1,90);yield* wait(12);S.fol=1;ct.s=.08;go(cu,AO+800,1.9);go(p,AO+450,1.5);S.closeNear=1;for(let i=0;i<4;i++){yield* until(()=>S.dd[i]<.35);tw(S.tn,i,1,14);if(i===0)tw(S,'key',1,34)}yield* wait(24);tw(S,'dim',1,35);yield* wait(35);yield* until(()=>S.lk.every(v=>v>.99));yield* wait(120);for(let i=0;i<4;i++)tw(S.tn,i,0,25);yield* idle();cu.f=-1;p.f=-1;
 S.fol=0;cam(AO+450,1,225);S.gus=1;yield* wait(40);cam(AO+230,1.3,FL-40,0,.06);yield* wait(30);
 yield* say('gus','Huh?! Did I miss something?');
 yield* say('gus','...Oh no.');
 S.gus=2;yield* say('gus','*yawn*  Five more minutes...');S.gus=0;
 cam(AO+450,1,225,0,.06);yield* wait(20);cu.jit=1;yield* say('cur','The treasures... gone!');cu.jit=0;
 cam(AO+DR,1.25,FL-80,0,.05);yield* wait(50);
 yield* say('cur','The door is sealed. It will open only when all four treasures are back in their places, and then the Curator\u2019s Exam begins.');
 cam(AO+450,1,225);yield* wait(30);
 p.f=1;S.br.x=cu.x-30;S.br.y=FL-70;tw(S.br,'a',1,20);
 yield* say('cur','Only someone brave can bring them back. Take this brush, hero!');
 go(S.br,p.x+28,1.8);yield* idle();S.brF=1;yield* wait(30);
 yield* wait(30);cap('\ud83d\udca1 *Click* Curator Eric switches the lights back on.',130);flash=.55;tw(S,'lit',1,45);tw(S,'dark',0,45);tw(BK,'v',0,45);yield* wait(130);fdT=1;yield* until(()=>fd>.95);
}
// ---------- drawing: rooms ----------
function shell(a,b){let gr=c.createLinearGradient(0,0,0,FL);gr.addColorStop(0,a);gr.addColorStop(1,b);c.fillStyle=gr;c.fillRect(-20,-20,940,FL+20);
 c.fillStyle='rgba(255,255,255,.04)';for(let x=-20;x<920;x+=90)c.fillRect(x,40,3,FL-40);
 c.fillStyle='#c9a24a';c.fillRect(-20,38,940,7);c.fillRect(-20,FL-10,940,10);c.fillStyle='#8a6a28';c.fillRect(-20,45,940,3);
 gr=c.createLinearGradient(0,FL,0,450);gr.addColorStop(0,'#5a3b24');gr.addColorStop(1,'#2d1b10');c.fillStyle=gr;c.fillRect(-20,FL,940,140)}
function drawClock(x,y,m,sc=1){c.save();c.translate(x,y);c.scale(sc,sc);if(!CLKF(c)){c.fillStyle='#f6efe0';c.strokeStyle='#c9a24a';c.lineWidth=4;c.beginPath();c.arc(0,0,22,0,TAU);c.fill();c.stroke()}
 const hh=((8+m/60)/12*TAU)-Math.PI/2,mm=m/60*TAU-Math.PI/2;c.strokeStyle='#2b2433';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(hh)*11,Math.sin(hh)*11);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(mm)*17,Math.sin(mm)*17);c.stroke();c.restore()}
function drawLobbyRoom(){caches();c.save();c.translate(LO,0);c.save();c.translate(0,FL-GR0);c.drawImage(CA.lobby,0,0);c.restore();drawClock(450,150,S.clk,1.5);
 if(S.tbl>0){c.globalAlpha=S.tbl;drawTable()}
 c.restore()}
function cupAt(x,y,r){c.fillStyle='#f2efe8';c.fillRect(x-6+r,y-8,12,9);c.strokeStyle='#f2efe8';c.lineWidth=2;c.beginPath();c.arc(x+7+r,y-4,3.5,-1.5,1.5);c.stroke()}
function drawTable(){}
// inner door panels [x,y,w,h,topRadius] in each door image's own pixels
const DPAN=[[41,85,166,324,80],[44,75,178,334,88],[38,78,170,330,80],[42,80,166,325,80]];
// wall sconces (same sprite as the gallery wall) where the doors will appear; the doors cover them
function midLamps(){const k=1-Math.min(1,S.doors||0),sn=LI.sconce;if(!(k>0)||!(sn&&sn.naturalWidth))return;
 const sh=64,sw=sh*sn.naturalWidth/sn.naturalHeight;
 for(let i=0;i<4;i++){const x=DX[i],y=GR0-97,fl=.85+.15*Math.sin(T*.08+i*2);c.save();c.globalAlpha=k*.8;
  const gl=c.createRadialGradient(x,y,2,x,y,44);gl.addColorStop(0,'rgba(255,200,120,'+(.2*fl)+')');gl.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=gl;c.fillRect(x-44,y-44,88,88);
  c.drawImage(sn,x-sw/2,y-sh/2,sw,sh);c.restore()}}
function drawMidRoom(){caches();c.save();c.translate(MO,FL-GR0);c.drawImage(CA.mid0,0,0);midLamps();if(S.doors>0){c.globalAlpha=Math.min(1,S.doors*1.5);c.drawImage(CA.mid,0,0);c.globalAlpha=1}
 withG(()=>{seamCol(-18,36);const np=LI.plaque,pw=84,sx=52,sy=GR0-175;if(np.complete&&np.naturalWidth)g.drawImage(np,sx-pw/2,sy,pw,34);g.fillStyle='#3b2a14';g.font='bold 9px Georgia,serif';g.textAlign='center';g.fillText('\u25c0 Lobby',sx,sy+21,64);g.textAlign='left'});
 if(S.doors>0)for(let i=0;i<4;i++){const x=DX[i],col=MAS[i].eye,a=S.da?S.da[i]:S.doors,im=LI['d_'+DKEYS[i]+'_o'];if(!(a>0))continue;c.save();
  const e=1-Math.pow(1-Math.min(1,a),3),bump=Math.sin(Math.PI*Math.max(0,Math.min(1,(a-.7)/.3)));
  if(a<1&&fxc('rune',col)){const q=Math.max(0,Math.min(1,a*1.2)),rs=190*(1.5-q*.5);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.sin(Math.PI*q)*.85;c.translate(x,GR0-88);c.rotate(T*.012*(i%2?-1:1));c.drawImage(fxc('rune',col),-rs/2,-rs/2,rs,rs);c.restore();
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.sin(Math.PI*q)*.9;c.translate(x,GR0+3);c.scale(1,.28);c.rotate(-T*.015*(i%2?-1:1));c.drawImage(fxc('rune',col),-78,-78,156,156);c.restore()}
  if(a<1&&!fxc('rune',col)){c.strokeStyle=col;c.lineWidth=2;for(let k=0;k<3;k++){const q=Math.max(0,Math.min(1,a*1.25-k*.12)),rr=1+(1-q)*.9;c.globalAlpha=Math.sin(Math.PI*q)*.7;c.beginPath();c.ellipse(x,GR0-88,(46+k*12)*rr,(82+k*9)*rr,0,0,TAU);c.stroke()}
   c.globalCompositeOperation='lighter';const bg=c.createLinearGradient(0,GR0-190,0,GR0+4);bg.addColorStop(0,col+'00');bg.addColorStop(1,col+'aa');c.globalAlpha=(1-e)*.55+bump*.3;c.fillStyle=bg;c.fillRect(x-48,GR0-190,96,194);
   for(let k=0;k<16;k++){const ph=(k*.137+T*.011*(1+k%3*.4))%1,px=x+Math.sin(k*2.3+T*.05)*(34+k%4*6),py=GR0-4-ph*190*(.4+e*.6);c.globalAlpha=Math.sin(Math.PI*ph)*.9*(1-Math.max(0,a-.85)*6.6);if(!fxCell(c,'spark',k%3?col:null,k%8,96,px,py,7+k%4*4+Math.sin(T*.2+k)*2)){c.fillStyle=k%3?col:'#fff';c.beginPath();c.arc(px,py,1.2+k%3*.7,0,TAU);c.fill()}}
   c.globalCompositeOperation='source-over'}
  c.globalAlpha=Math.min(1,a*3);
  if(im&&im.naturalWidth){const DH=178,cut=5,nw=im.naturalWidth,nh=im.naturalHeight,dw=DH*nw/nh,hh=DH-cut*DH/nh,vis=hh*e;
   if(a<1){c.save();c.beginPath();c.rect(x-dw,GR0+2-vis,dw*2,vis+4);c.clip()}
   c.drawImage(im,0,0,nw,nh-cut,x-dw/2,GR0-DH+2,dw,hh);c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,a*3)*(.22+bump*.6)*(1-(S.dim||0));c.drawImage(im,0,0,nw,nh-cut,x-dw/2,GR0-DH+2,dw,hh);
   c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*3);
   if(a<1){c.restore();c.globalCompositeOperation='lighter';const ly=GR0+2-vis,lg2=c.createLinearGradient(x-dw/2,0,x+dw/2,0);lg2.addColorStop(0,col+'00');lg2.addColorStop(.5,'#ffffff');lg2.addColorStop(1,col+'00');c.globalAlpha=Math.sin(Math.PI*Math.min(1,a))*.95;c.fillStyle=lg2;c.fillRect(x-dw/2-6,ly-1.5,dw+12,3);c.globalCompositeOperation='source-over';c.globalAlpha=1}
   const dv=S.dd?S.dd[i]:S.dro;if(dv>0){const o=ss(0,1,dv),f=DH/nh,dy=GR0-DH+2,pn=DPAN[i],X0=x-dw/2+pn[0]*f,Y0=dy+pn[1]*f,PW=pn[2]*f,PH=pn[3]*f,w2=PW/2*(1-o),rd=pn[4]*f;
    c.save();c.beginPath();c.roundRect(X0,Y0,PW,PH,[rd,rd,0,0]);c.clip();
    const lg=c.createLinearGradient(0,Y0,0,Y0+PH);lg.addColorStop(0,'#fff3c4');lg.addColorStop(1,'#ffcf6e');c.fillStyle=lg;c.fillRect(X0,Y0,PW,PH);c.fillStyle=col+'44';c.fillRect(X0,Y0,PW,PH);
    if(w2>.5){c.drawImage(im,pn[0],pn[1],pn[2]/2,pn[3],X0,Y0,w2,PH);c.drawImage(im,pn[0]+pn[2]/2,pn[1],pn[2]/2,pn[3],X0+PW-w2,Y0,w2,PH)}
    c.restore();
    }}
  if(a>0&&a<1.0&&fxc('smoke')){c.globalCompositeOperation='lighter';for(let k=0;k<7;k++){const ph=(k*.143+T*.006)%1,sz=44+ph*88,px=x+Math.sin(k*2.1+ph*3)*34,py=GR0-2-ph*26;c.globalAlpha=Math.sin(Math.PI*ph)*.5*Math.min(1,(1-a)*5+bump);fxCell(c,'smoke',null,(k*3+i)%8,128,px,py,sz)}}
  c.restore()}
 for(let i=0;i<4;i++){const lv=S.lk?S.lk[i]:S.lock;if(!(lv>0))continue;const x=DX[i],k=ss(0,1,lv),im=LI['d_'+DKEYS[i]+'_l'],DH=178,cut=5;
  if(im&&im.naturalWidth){const nw=im.naturalWidth,nh=im.naturalHeight,dw=DH*nw/nh,hh=DH-cut*DH/nh;c.save();c.globalAlpha=k;c.drawImage(im,0,0,nw,nh-cut,x-dw/2,GR0-DH+2,dw,hh);
   const np=LI.plaque;if(np.complete&&np.naturalWidth){c.globalAlpha=k*.8;c.drawImage(np,x-67,GR0-DH-36,134,34)}
   c.globalAlpha=k;c.fillStyle='#6b5a45';c.font='bold 11px Georgia,serif';c.textAlign='center';c.fillText(DN[i],x,GR0-DH-16);c.restore()}}
 for(let i=0;i<4;i++){const x=DX[i],col=MAS[i].eye,dd=S.dd?S.dd[i]:1,st=S.dc?S.dc[i]:0;if(!st)continue;c.save();c.globalCompositeOperation='lighter';
  const fd=fxc('fade');if(fd&&st>=1){const u=1-Math.max(0,Math.min(1,dd)),t1=S.dcT&&S.dcT[i]!=null?(T-S.dcT[i])/16:0,fr=st===1?Math.min(5,Math.floor(u*5.5)):Math.min(7,5+Math.floor(t1*3));if(st===1||t1<1){c.globalAlpha=.95;c.drawImage(fd,(fr%4)*160,((fr/4)|0)*160,160,160,x-66,GR0-196,132,196)}}
  const t0=S.dcT&&S.dcT[i]!=null?T-S.dcT[i]:-1;
  if(t0>=0){
   const sl=fxc('slam',col);if(sl&&t0<30){const fr=Math.min(7,Math.floor(t0/3.6));c.globalAlpha=1;c.drawImage(sl,(fr%4)*160,((fr/4)|0)*160,160,160,x-60,GR0-62-60,120,120)}
   const sp=fxc('lsp',col);if(sp&&t0<18){const fr=[0,1,5,4][Math.min(3,Math.floor(t0/4.5))],sz=50+t0*2.5;c.globalAlpha=1-t0/18;c.drawImage(sp,(fr%4)*128,((fr/4)|0)*128,128,128,x-sz/2,GR0-60-sz/2,sz,sz)}
   const se=fxc('seal',col);if(se&&t0<90){const u=t0/90,al=(u<.1?u/.1:1-(u-.1)/.9)*.9,sz=85*(1.35-.35*Math.min(1,t0/14));c.globalAlpha=al;c.translate(x,GR0-62);c.rotate(Math.sin(t0*.04)*.25);c.drawImage(se,-sz/2,-sz/2,sz,sz)}
  }
  c.restore()}
 if(S.key>0){const k=S.key,x=70,fy=GR0+30,y=lerp(GR0-70,fy,k*k),pu=.6+.4*Math.sin(T*.12),gk=ss(.8,1,k);
  if(gk>0){const gl=c.createRadialGradient(x,fy,2,x,fy,38);gl.addColorStop(0,'rgba(255,214,102,'+(.6*gk*pu)+')');gl.addColorStop(1,'rgba(255,214,102,0)');c.fillStyle=gl;c.fillRect(x-40,fy-40,80,80)}
  c.save();c.translate(x,y);c.rotate(-.35+(1-k)*7);c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=4;c.strokeStyle='#f2c14e';c.lineWidth=4;c.beginPath();c.arc(-15,0,7,0,TAU);c.stroke();
  c.fillStyle='#f2c14e';c.fillRect(-8,-2,26,4);c.fillRect(10,2,4,8);c.fillRect(16,2,4,6);c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-7,-2,24,1.2);c.restore()}
 c.restore()}
// ---------- drawing: exterior (parallax layers: sky > village > hedge > cobble > museum) ----------
const QS=.72,QMX=190.8,QMY=42.2,QX=307,QX2=415,QT=192,QSP=246,QB=388;
const QTH=[224,192,163,134,109],QFY=[399,383.5,371,357,342.5,330.5];
const extY=x=>{const d=Math.abs(x-450);let l=0;for(const t of QTH)if(d<t)l++;return QFY[l]};
const QFF=Array.from({length:12},(_,i)=>({x:(i*173+40)%900,y:205+((i*59)%120),ph:i*1.7}));
function dl(n,x,y,w,h,flip){const im=EXI[n];if(!im||!im.naturalWidth)return;if(flip){c.save();c.translate(x+w,y);c.scale(-1,1);c.drawImage(im,0,0,w,h);c.restore()}else c.drawImage(im,x,y,w,h)}
function drawExt(){const px=clamp(p.x-450,-450,450);
 dl('sky',-50-px*.05,-10,1000,546);                      // far layer
 dl('village',-50-px*.015,55,1060,146);                   // far-mid layer
 const hs=0;dl('hedge',450-614+hs,170.4,614,185.4);dl('hedge',450+hs,170.4,614,185.4,true); // medium layer
 QFF.forEach(f=>{const a=.35+.65*Math.max(0,Math.sin(T*.04+f.ph));c.globalAlpha=a;c.fillStyle='#ffe9a0';c.shadowColor='#ffd98a';c.shadowBlur=8;const fx=f.x+Math.sin(T*.012+f.ph)*10+hs,fy=f.y+Math.cos(T*.015+f.ph)*6;c.fillRect(fx,fy,2,2)});c.shadowBlur=0;c.globalAlpha=1;
 dl('fg',0,144,900,306);                                // ground + lamps
 c.save();c.globalCompositeOperation='lighter';[88,806].forEach((x,i)=>{const fl=.8+.2*Math.sin(T*.08+i*2),rg=c.createRadialGradient(x,212,2,x,212,75);rg.addColorStop(0,`rgba(255,215,130,${.45*fl})`);rg.addColorStop(1,'rgba(255,215,130,0)');c.fillStyle=rg;c.fillRect(x-75,137,150,150)});c.restore();
 dl('museum',QMX,QMY,518.4,352.8);
 c.save();c.fillStyle='#4a2f12';c.font='bold 21px Georgia,serif';c.textAlign='center';c.fillText('MUSEUM',448.6,111.5);c.restore();c.textAlign='left';
 const o=S.dopen;
 if(o>0){const X=u=>QMX+u*QS,Y=v=>QMY+v*QS,hw=(QX2-QX)/2,w=hw*(1-o),im=EXI.museum;
  c.save();c.beginPath();c.moveTo(X(QX),Y(QB));c.lineTo(X(QX),Y(QSP));c.arc(X(QX+hw),Y(QSP),hw*QS,Math.PI,0);c.lineTo(X(QX2),Y(QB));c.closePath();c.clip();
  const g=c.createLinearGradient(0,Y(QT),0,Y(QB));g.addColorStop(0,'#fff3c4');g.addColorStop(1,'#ffcf6e');c.fillStyle=g;c.fillRect(X(QX),Y(QT),hw*2*QS,(QB-QT)*QS);
  if(im&&im.naturalWidth&&w>.5){c.drawImage(im,QX,QT,hw,QB-QT,X(QX),Y(QT),w*QS,(QB-QT)*QS);c.drawImage(im,QX+hw,QT,hw,QB-QT,X(QX2)-w*QS,Y(QT),w*QS,(QB-QT)*QS)}
  c.restore();
  const rg=c.createRadialGradient(450,Y(QB),5,450,Y(QB)+10,150);rg.addColorStop(0,`rgba(255,226,140,${.6*o})`);rg.addColorStop(1,'rgba(255,226,140,0)');c.fillStyle=rg;c.fillRect(300,Y(QB)-110,300,170)}
 withG(()=>{const a=(p.w?'walk':'idle')+(S.brF?'':'_nb');drawSprite(a,Math.floor(p.w?(p.ph||0)/13:T/9)%ANIMS[a].length,p.x,p.y,p.f,1)})}
// ---------- drawing: actors and world ----------
function drawActors(){
 if(cu.vis){const j=cu.jit?Math.sin(T*.7)*2:0,hop=cu.w?-Math.abs(Math.sin((cu.ph||0)*.105))*1.2:0;drawCurator(cu.x+j,FL+12+hop,T,talk('cur'));
  if(S.hum){c.fillStyle='#ffd98a';c.font='bold 18px Georgia,serif';const q=(T*.02)%1;c.globalAlpha=1-q;c.fillText('\u266a',cu.x+20+q*14,FL-110-q*26);c.globalAlpha=1}
}
 if(p.vis){const a=(p.w?'walk':'idle')+(S.brF?'':'_nb');withG(()=>drawSprite(a,Math.floor(p.w?(p.ph||0)/13:T/9)%ANIMS[a].length,p.x,p.y,p.f,1))}
 if(S.br.a>0&&!S.brF)brush(S.br.x,S.br.y,T,S.br.a)}
// door glow (halo + floor light) drawn ABOVE the dim; the doors themselves stay under it
function drawMidGlow(){if(!(S.doors>0))return;c.save();c.translate(MO,FL-GR0);c.globalCompositeOperation='lighter';
 for(let i=0;i<4;i++){const x=DX[i],col=MAS[i].eye,a=S.doors,dv=S.dd?S.dd[i]:S.dro,lkv=S.lk?S.lk[i]:S.lock,gf=Math.max(0,Math.min(1,dv))*(1-Math.max(0,Math.min(1,lkv||0)));if(!(gf>.001))continue;
  c.globalAlpha=a*gf*(1-(S.dim||0));const rg=c.createRadialGradient(x,GR0-90,10,x,GR0-90,130);rg.addColorStop(0,col+'88');rg.addColorStop(1,col+'00');c.fillStyle=rg;c.fillRect(x-130,GR0-230,260,240);
  if(dv>0){const o=ss(0,1,dv)*gf;c.globalAlpha=a;c.save();{const im=LI['d_'+DKEYS[i]+'_o'];if(im&&im.naturalWidth){const DH=178,dw=DH*im.naturalWidth/im.naturalHeight,hh=DH-5*DH/im.naturalHeight;c.beginPath();c.rect(x-300,GR0-260,600,420);c.roundRect(x-dw/2,GR0-DH+2,dw,hh,[dw/2,dw/2,0,0]);c.clip('evenodd')}}c.translate(x,GR0+6);c.scale(1,.45);const sg=c.createRadialGradient(0,0,4,0,0,100);sg.addColorStop(0,'rgba(255,226,140,'+(.4*o)+')');sg.addColorStop(1,'rgba(255,226,140,0)');c.fillStyle=sg;c.fillRect(-100,-100,200,200);c.restore()}}
 c.restore()}
function draw(){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowBlur=0;c.save();c.clearRect(0,0,900,450);
 if(S.ext)drawExt();else{
  c.translate(450+sx,225+sy+16);c.scale(cs.z,cs.z);c.translate(-cs.x,-cs.y);
  drawLobbyRoom();drawMidRoom();
  c.save();c.translate(AO,0);drawHall(S.dr,S.sealed,T);c.save();c.translate(GX,FL+12);c.scale(.72,.72);drawGus(0,0,T,S.gus,talk('gus'));c.restore();c.restore();
  c.save();c.translate(AO,FL-GR0);withG(()=>seamCol(0,18));c.restore();
  c.fillStyle='#06030f';c.fillRect(AO+900,-400,1400,1300);
  c.save();c.translate(AO,0);
  if(S.st<0&&!S.stolen)PX.forEach((px,i)=>{S.gd=S.gd||[0,0,0,0];S.gd[i]+=((S.glow>=0&&S.glow!==i?1:0)-S.gd[i])*.12;const d=S.gd[i];if(S.glow===i){const rg=c.createRadialGradient(px,FL-108,4,px,FL-108,80);rg.addColorStop(0,'rgba(255,230,150,.85)');rg.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=rg;c.fillRect(px-80,FL-188,160,160)}
   floatArt(i,px,FL-108+Math.sin(T*.06+i)*3,S.glow===i?66:58,1-.25*d);
   if(d>.01){c.save();c.translate(px,FL-70);c.scale(1,1.7);const dg=c.createRadialGradient(0,0,6,0,0,72);dg.addColorStop(0,'rgba(6,3,16,'+(.62*d)+')');dg.addColorStop(1,'rgba(6,3,16,0)');c.fillStyle=dg;c.fillRect(-75,-75,150,150);c.restore()}});
  c.restore();
  drawActors();
  c.fillStyle=`rgba(6,3,16,${S.dark})`;c.fillRect(cs.x-1300,-400,2600,1300);
  if(BK.v>.001){c.fillStyle=`rgba(6,3,16,${BK.v})`;c.fillRect(cs.x-1300,-400,2600,1300)}
  drawMidGlow();
  if(S.tn){const TT=['Oh no!! I dropped the key!!','Your Artist Palette? Lost in my mist...','The Glass Cube is mine. Find the real one!','The Golden Tuning Fork hums in my dreams now...'];c.save();c.translate(MO,FL-GR0);S.tn.forEach((a,i)=>{if(a>0){c.save();c.globalAlpha=a;vbubble(TT[i],DX[i],GR0-120-(i%2)*38-14*ss(0,1,a),MAS[i].eye,i?1:2);c.restore()}});c.restore()}
  if(S.shOn)S.sh.forEach((m,i)=>{if(m.a>0)drawMaster(i,m.x,FL+14,T,m.a,0)});
  c.save();c.translate(AO,0);

  if(S.st>=0&&!S.stolen){drawSteal(S.st,T);if(S.st>=150&&S.st<250)bubble('Zzz... not my shift...',GX+10,FL-120,'#8fc2ff')}
  if(S.stolen){const k=ss(0,.5,S.dr);
   [.85,.7,.95,.75].forEach((s,i)=>{const age=S.ink-30-i*20;if(age<=0)return;inkBlob(lerp(i%2?930:-30,[300,640,150,720][i],ss(0,260,age)),FL+30+i*8,s,T+i*9,clamp(age/10,0,1))})}
  if(S.ck>0){c.fillStyle='#fff';c.font='bold 22px Georgia,serif';c.textAlign='center';c.globalAlpha=S.ck/16;c.fillText('CLUNK!',DR,FL-250);c.textAlign='left';c.globalAlpha=1}
  c.restore()}
 c.restore();
 if(flash>0){c.fillStyle=`rgba(255,246,214,${flash})`;c.fillRect(0,0,900,450);flash=Math.max(0,flash-.04)}
 if(fd>0){c.fillStyle=`rgba(6,3,14,${fd})`;c.fillRect(0,0,900,450)}
 {const bh=48*ss(0,45,T);if(bh>0){c.fillStyle='#000';c.fillRect(0,0,900,bh);c.fillRect(0,450-bh,900,bh)}}
 if(S.title>0){c.globalAlpha=S.title;c.fillStyle='rgba(8,4,16,.55)';c.fillRect(0,0,900,450);c.textAlign='center';c.fillStyle='#ffd98a';c.font='bold 46px Georgia,serif';c.fillText('ARTVENTURE',450,205);c.fillStyle='#cdb8e8';c.font='italic 22px Georgia,serif';c.fillText('Journey Through the World of Art',450,238);c.fillStyle='#f6e6bd';c.font='16px Georgia,serif';c.fillText('Prologue  ·  A Quiet Night',450,282);c.textAlign='left';c.globalAlpha=1}
 if(T<S.lblU&&S.lbl){c.globalAlpha=Math.min(1,(S.lblU-T)/30);c.font='bold 13px Georgia,serif';const w=c.measureText(S.lbl).width+22;c.fillStyle='rgba(20,12,30,.65)';rr(12,12,w,26,13);c.fill();c.fillStyle='#ffd98a';c.fillText(S.lbl,23,30);c.globalAlpha=1}
 if(T<S.capU&&S.cap&&!box){c.globalAlpha=Math.min(1,(S.capU-T)/20);c.font='italic 17px Georgia,serif';c.textAlign='center';const w=c.measureText(S.cap).width+28;c.fillStyle='rgba(20,12,30,.7)';rr(450-w/2,372,w,32,16);c.fill();c.fillStyle='#f6e6bd';c.fillText(S.cap,450,393);c.textAlign='left';c.globalAlpha=1}
 if(S.obj){c.font='bold 16px Georgia,serif';c.textAlign='center';const w=c.measureText(S.obj).width+30;c.fillStyle='rgba(20,12,30,.75)';rr(450-w/2,12,w,30,15);c.fill();c.strokeStyle='#ffd98a';c.lineWidth=2;c.stroke();c.fillStyle='#ffd98a';c.fillText(S.obj,450,33);c.textAlign='left';
  if(S.ctl&&Math.floor(T/30)%2){c.fillStyle='#ffd98a';c.font='bold 22px Georgia,serif';c.fillText('\u25c0',20,225)}}
 if(box)drawBox();
}
function wrapText(txt,w){const words=txt.split(' '),lines=[];let cur='';words.forEach(wd=>{const tst=cur?cur+' '+wd:wd;if(c.measureText(tst).width>w&&cur){lines.push(cur);cur=wd}else cur=tst});lines.push(cur);return lines}
function drawBox(){const W=WHO[box.who],n=Math.floor(box.t*1.7),x=36,y=336,w=828,h=104,full=n>=box.text.length;
 c.save();c.globalAlpha=ss(0,8,box.t);
 let gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#4d3280');gr.addColorStop(1,'#1d1132');c.fillStyle=gr;rr(x,y,w,h,16);c.fill();c.strokeStyle='#e2b560';c.lineWidth=3;c.stroke();
 c.strokeStyle='rgba(226,181,96,.45)';c.lineWidth=1.5;rr(x+5,y+5,w-10,h-10,12);c.stroke();
 c.fillStyle='#2c1b48';rr(x+18,y-(W.s?30:17),200,W.s?41:28,10);c.fill();c.strokeStyle='#e2b560';c.lineWidth=2;c.stroke();c.fillStyle=W.c;c.font='bold 15px Georgia,serif';c.fillText(W.n,x+30,y+(W.s?-11:3));if(W.s){c.font='italic 12px Georgia,serif';c.fillStyle='#f6e6bd';c.fillText(W.s,x+30,y+5)}
 c.font='38px serif';c.fillText(W.e,x+22,y+62);
 c.fillStyle='#f6e6bd';c.font='20px Georgia,serif';let used=0;wrapText(box.text,690).forEach((ln,i)=>{c.fillText(box.text.slice(used,Math.min(used+ln.length,n)),x+84,y+38+i*26);used+=ln.length+1});
 {const hint=full?(COARSE?'Tap for next \u25b6':'Tap or press E for next \u25b6'):'Tap to show all';c.font='bold 17px Georgia,serif';const hw=c.measureText(hint).width+28,hx=x+w-hw-18;c.globalAlpha*=full?.8+.2*Math.sin(T*.12):.7;c.fillStyle=full?'#ffd98a':'#2c1b48';rr(hx,y-17,hw,30,15);c.fill();c.strokeStyle='#e2b560';c.lineWidth=2;c.stroke();c.fillStyle=full?'#3b2410':'#f6e6bd';c.fillText(hint,hx+14,y+4)}
 c.restore()}
// ---------- flow ----------
let SKX=0,SKY=0,ACC=0;const SLOW=.75; // intro speed (1 = original, lower = slower)
function tick(){if(!on)return;if(!ff){ACC+=SLOW;if(ACC<1){draw();raf=requestAnimationFrame(tick);return}ACC-=1}T++;runJobs();if(S.closeNear&&S.dc)for(let i=0;i<4;i++){if(!S.dc[i]&&Math.abs(p.x-(MO+DX[i]))<125){S.dc[i]=1;tw(S.dd,i,0,30)}if(S.dc[i]===1&&S.dd[i]<=.02){S.dc[i]=2;(S.dcT=S.dcT||[])[i]=T;S.shk=Math.max(S.shk||0,8);tw(S.lk,i,1,12)}}
 let r;if(ff){for(let i=0;i<8000;i++){r=gen.next();if(r.done||!ff)break}}else r=gen.next();
 if(r&&r.done){finish();return}
 if(box)box.t++;
 if(S.ext){const ty=extY(p.x);p.y+=(ty-p.y)*.3;if(Math.abs(ty-p.y)<.3)p.y=ty}
 if(S.st>=0&&S.st<400)S.st++;if(S.stolen)S.ink++;if(S.ck>0)S.ck--;
 {let ax=0,ay=0;
  if(S.shk>0){const k=Math.min(1,S.shk/20);S.shk--;ax+=5.5*k;ay+=4.5*k}
  if(S.alm>0){S.alm--;if(S.alm%24<12){const ak=S.almk||1;ax+=3.8*ak;ay+=2.6*ak}}
  if(ax||ay){if(T%6===0){SKX=(Math.random()-.5)*2*ax;SKY=(Math.random()-.5)*2*ay}sx+=(SKX-sx)*.3;sy+=(SKY-sy)*.3}
  else{SKX=SKY=0;sx*=.6;sy*=.6;if(Math.abs(sx)<.05)sx=0;if(Math.abs(sy)<.05)sy=0}} // gentle shake: new target ~10x/sec, eased
 if(S.cup===2){S.cy+=S.cv;S.cv+=.5;if(S.cy>=FL+4){S.cup=3}}
 if(S.ctl){let d=(keys.arrowleft||keys.a?-1:0)+(keys.arrowright||keys.d?1:0);if(ptr!=null){const wx=cs.x+(ptr-450)/cs.z;d=Math.abs(wx-p.x)>10?Math.sign(wx-p.x):0}
  p.w=d?1:0;if(d){p.f=d;p.x=clamp(p.x+d*2.6,AO+5,AO+880)}}
 if(S.fol){ct.x=clamp(cu.vis&&!S.ctl?(p.x+cu.x)/2:p.x,450,2250);ct.z=1;ct.y=225}
 fd=clamp(fd+Math.sign(fdT-fd)*.05,0,1);if(Math.abs(fdT-fd)<.05)fd=fdT;
 for(const k of['x','y','z'])cs[k]+=(ct[k]-cs[k])*ct.s;
 draw();raf=requestAnimationFrame(tick)}
function advance(){if(tooSoon())return;if(!on||!box)return;if(box.t*1.7<box.text.length)box.t=Math.ceil(box.text.length/1.7);else adv=true}
function finish(){if(!on)return;on=false;BK.v=0;cancelAnimationFrame(raf);ic.style.display='none';sk.style.display='none';ic.style.opacity='1';
 try{prog.seenIntro=1;save()}catch(e){}
 try{SNAP=45;loadLobby();P.x=HO+Math.max(20,Math.min(880,p.x-AO));P.face=1;cam=Math.max(0,Math.min(LEVEL-W,P.x-W*.5));note('\ud83d\udd11 All doors are locked! Find the key near the Timeline door.')}catch(e){}}
function play(){if(on)return;on=true;BK.v=0;ACC=0;T=0;fd=1;fdT=0;flash=0;box=null;ff=false;jobs.length=0;keys={};ptr=null;S=Object.assign(base(),{n:0});
 Object.assign(p,{x:0,y:GY,f:1,w:0,sit:0,vis:1});Object.assign(cu,{vis:0,w:0,f:-1,jit:0});gen=script();
 ic.style.opacity='1';ic.style.display='block';sk.style.display='block';PT=0;sk.textContent='Skip intro ▶▶';cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
const px2=e=>{const r=ic.getBoundingClientRect();return(e.clientX-r.left)*900/r.width};
ic.addEventListener('pointerdown',e=>{e.preventDefault();if(S.ctl)ptr=px2(e);else advance()});
ic.addEventListener('pointermove',e=>{if(ptr!=null)ptr=px2(e)});
['pointerup','pointercancel','pointerleave'].forEach(n=>ic.addEventListener(n,()=>{ptr=null}));
sk.addEventListener('click',e=>{e.stopPropagation();if(!PT){skipN=7;ff=true;box=null}else finish()});

addEventListener('keydown',e=>{if(!on)return;const k=e.key.toLowerCase();e.stopImmediatePropagation();e.preventDefault();keys[k]=true;
 if(k===' '||k==='enter'||k==='e'||(box&&(k==='arrowright'||k==='arrowdown')))advance();else if(k==='escape')finish()},true);
addEventListener('keyup',e=>{if(on){keys[e.key.toLowerCase()]=false;e.stopImmediatePropagation()}},true);
addEventListener('keydown',e=>{if(!on&&e.key.toLowerCase()==='i'&&!e.repeat&&typeof mode!=='undefined'&&mode==='lobby'&&!uiOpen)play()});
function restart(){if(on){on=false;cancelAnimationFrame(raf)}try{if(typeof mode!=='undefined'&&mode!=='lobby')toLobby()}catch(e){}play()}
adm.addEventListener('click',e=>{e.stopPropagation();adm.blur();restart()});
function exterior(x,walking,tt){const oS=S,oT=T,oP=Object.assign({},p);S={ext:1,dopen:1,brF:0};T=tt;Object.assign(p,{x,y:extY(x),f:-1,w:walking?1:0,ph:tt*2.6,vis:1});c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,900,450);drawExt();S=oS;T=oT;Object.assign(p,oP);return ic}
return{exterior,play,restart,finish,get on(){return on},get scene(){return S.n}}})();

(function(){if(!ADMIN)return;[[2,80],[3,116],[4,152]].forEach(([n,off])=>{const b=document.createElement('button');b.textContent='⏩ Skip to Room '+n+' (admin)';b.style.cssText='position:fixed;left:8px;bottom:calc('+off+'px + env(safe-area-inset-bottom,0px));z-index:50;padding:.35em .8em;border-radius:999px;border:1.5px solid rgba(143,194,255,.7);background:rgba(20,12,30,.75);color:#8fc2ff;font:600 12px system-ui;cursor:pointer;opacity:.8';b.onclick=e=>{e.stopPropagation();b.blur();n===2?skipToRoom2():skipToRoom(n)};document.body.appendChild(b)})})();
// ================= STORY, REWARDS, PORTAL, CINEMATICS, MOBILE POPUPS =================
ITEMS.key_cur={n:'Curator Key',c:'#7be3a0',d:'Proof that you finished all four trials. The Curator Trial waits in the Artifact Hall.'};
ARTS.forEach((a,i)=>ITEMS['art'+i]={n:a.n,c:'#ffd98a',art:i,d:'Take it to its pedestal in the Artifact Hall and press E to place it.'});
// old saves: anything earned but not yet placed goes back in the bag
prog.artifacts.forEach((v,i)=>{if(v&&prog.artNew[i]&&prog.bag.indexOf('art'+i)<0)prog.bag.push('art'+i)});
const placed=i=>!!(prog.artifacts[i]&&!prog.artNew[i]),placedN=()=>[0,1,2,3].filter(placed).length;

// ---------- exit portal ----------
let PORTAL=null;
{const i=new Image();i.src=_AV[240];LI.r1exit=i}
function openPortal(){PORTAL={x:QMX-150,t:0};sfx('click');note('🌀 The exit portal has appeared! Walk into it ▶')}
function drawPortal(){if(!PORTAL)return;const x=PORTAL.x,y=GROUND-68,k=Math.min(1,PORTAL.t/35),pim=LI['r'+(RI+1)+'exit'];
 if(pim&&pim.complete&&pim.naturalWidth){const h=160,w=h*pim.naturalWidth/pim.naturalHeight;g.save();g.translate(x,GROUND+8);g.scale(k,k);
  const gw=g.createRadialGradient(0,-h/2,8,0,-h/2,h*.75);gw.addColorStop(0,'rgba(255,230,170,'+(.45+.15*Math.sin(t*.08))+')');gw.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gw;g.fillRect(-h,-h*1.3,h*2,h*1.6);
  g.drawImage(pim,-w/2,-h,w,h);g.restore();g.save();g.font='bold 13px Georgia,serif';g.textAlign='center';g.fillStyle='#fff2cf';g.shadowColor='#000';g.shadowBlur=6;g.fillText('Exit portal',x,GROUND-h-2);g.restore();return}
 g.save();g.translate(x,y);g.scale(k,k);
 const gl=g.createRadialGradient(0,0,8,0,0,100);gl.addColorStop(0,'rgba(190,150,255,.85)');gl.addColorStop(1,'rgba(190,150,255,0)');g.fillStyle=gl;g.fillRect(-100,-100,200,200);
 const core=g.createRadialGradient(0,0,2,0,0,58);core.addColorStop(0,'#fff6d6');core.addColorStop(.45,'#8f62e8');core.addColorStop(1,'#1d1132');g.fillStyle=core;g.beginPath();g.ellipse(0,0,38,62,0,0,7);g.fill();
 g.lineWidth=5;g.strokeStyle='#e2b560';g.stroke();g.lineWidth=2.5;g.strokeStyle='rgba(255,240,200,.8)';
 for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,0,8+i*8,14+i*13,0,t*.09+i*1.6,t*.09+i*1.6+3.4);g.stroke()}
 g.restore();g.save();g.font='bold 13px Georgia,serif';g.textAlign='center';g.fillStyle='#fff2cf';g.shadowColor='#000';g.shadowBlur=6;g.fillText('Exit portal',x,y-76);g.restore()}

// ---------- lobby objective (place the artifact) ----------
function drawObjective(){if(mode!=='lobby'||uiOpen||PICK)return;const i=[0,1,2,3].find(k=>prog.artifacts[k]&&prog.artNew[k]);if(i===undefined||(HFX&&HFX.i===i))return;
 const txt='🏺 Place the '+ARTS[i].n+' on its pedestal ▶';g.save();g.font='bold 14px Georgia,serif';const w=g.measureText(txt).width+28;g.fillStyle='rgba(20,12,30,.85)';g.beginPath();g.roundRect(W/2-w/2,12,w,28,14);g.fill();g.strokeStyle='#e2b560';g.lineWidth=2;g.stroke();g.fillStyle='#ffd98a';g.textAlign='center';g.fillText(txt,W/2,31);
 const x=HP[i]-cam,y=GROUND-168+Math.sin(t*.12)*5;if(x>20&&x<W-20&&HN!==i){g.beginPath();g.moveTo(x-12,y);g.lineTo(x+12,y);g.lineTo(x,y+15);g.closePath();g.fill()}g.restore()}

// ---------- cinematic player (same look as the intro) ----------
let CINE=null;
const VF=[0,1,2].map(i=>{const im=new Image();im.src=VFACE[i];return im});
const cineEl=document.createElement('div');cineEl.id='cine';
cineEl.innerHTML='<canvas width="900" height="450"></canvas><div id="cbox"><div id="cname"></div><div id="cface"></div><div id="ctext"></div><div id="cnext"></div></div>';
document.body.appendChild(cineEl);
const cc=cineEl.querySelector('canvas').getContext('2d');
const PEOPLE={gus:['Gus, Night Guard','💤','#8fc2ff'],cur:['Eric','🧓','#ffd98a','Curator'],hero:['You','🎨','#7be3a0'],v0:['Zaldy','🎩','#ffd166','Era Devourer'],v1:['Aubrey','🌫','#9ad0ff','Canvas Trickster'],v2:['Lhoel','🔷','#c78bff','Space Warper'],v3:['Corinne','🌙','#ff9ec7','Phantom Composer']};
const HEAD={gus:88,cur:92,hero:62,v0:78,v1:74,v2:76,v3:72};
function cineStart(steps,actors,done){keys.act=keys.jump=keys.atk=keys.left=keys.right=false;document.querySelectorAll('.b.on').forEach(b=>b.classList.remove('on'));
 NOB=1;HK='';CINE={steps,actors,done,i:-1,t:0,n:0,cam:{x:450,y:225,z:1},rev:[]};cineEl.style.display='flex';cineNext()}
function cineNext(){const C=CINE;C.i++;const s=C.steps[C.i];if(!s)return cineEnd();C.n=0;
 if(s.reveal!=null){C.rev[s.reveal]=C.t;sfx('click')}
 if(s.enter)C.actors[s.enter].on=C.t;
 const p=PEOPLE[s.who],q=id=>cineEl.querySelector(id);q('#cname').textContent=p[0];if(p[3]){const sm=document.createElement('small');sm.textContent=s.who[0]==='v'&&(C.rev[+s.who[1]]!=null||prog.finale)?GN[+s.who[1]]:p[3];q('#cname').appendChild(sm)}q('#cname').style.color=p[2];q('#cface').textContent=p[1];q('#ctext').textContent=''}
function cineAdvance(){if(tooSoon())return;const C=CINE;if(!C)return;const s=C.steps[C.i];if(C.n<s.text.length)C.n=s.text.length;else cineNext()}
function cineEnd(){if(!CINE)return;const d=CINE.done;CINE=null;NOB=0;HK='';cineEl.style.display='none';actPrev=true;keys.act=false;if(d)d()}
function cineActor(id,a,C){const y=342,s=C.steps[C.i],talk=s.who===id&&C.n<s.text.length,hop=talk?Math.abs(Math.sin(C.t*.22))*3:0;
 let al=a.on==null?1:Math.min(1,(C.t-a.on)/30);if(a.hidden&&a.on==null)return;
 g.save();g.globalAlpha=al;
 if(id==='gus'){g.translate(a.x+24,y-hop);g.scale(.72,.72);gusSprite(g,0,0,C.t,s.mode!=null?s.mode:2)}
 else if(id==='cur'){const f=CURA[talk&&Math.floor(C.t/6)%2?'talk':'idle'+(Math.floor(C.t/14)%6)];g.translate(a.x,y);g.scale(.55,.55);g.drawImage(CURI,f.x,f.y,f.w,f.h,-f.ax,-f.h,f.w,f.h)}
 else if(id==='hero'){const an='idle',fr=Math.floor(C.t/9)%ANIMS[an].length;drawSprite(an,fr,a.x,y-hop,a.face||1,al)}
 else{const i=+id[1],at=C.rev[i],k=at==null?0:1,mask=m=>{g.save();g.globalAlpha=m;g.translate(a.x,0);if(i===0)g.scale(-1,1);vilDraw(g,i<3?'n'+i:'3',0,y-hop,C.t,m,0,'idle',{eye:PEOPLE[id][2]});g.restore()};
  if(k<1)mask(1-k);
  if(k>0){g.globalAlpha=k;const im=VF[i];
   if(i<3&&im.complete&&im.naturalWidth){const h=100,w=h*im.naturalWidth/im.naturalHeight;g.drawImage(im,a.x-w/2,y-h-hop,w,h)}
   else if(i===3)dreamFace(a.x,y-hop,C.t)}
  if(at!=null&&C.t-at<60){const u=(C.t-at)/60,fy=y-66-u*75,fx=a.x+u*38;g.globalCompositeOperation='lighter';g.globalAlpha=1-u;const gl=g.createRadialGradient(a.x,y-60,2,a.x,y-60,85);gl.addColorStop(0,'#fff0b8');gl.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=gl;g.fillRect(a.x-85,y-145,170,170);g.globalCompositeOperation='source-over';
   }}
 g.restore()}
// Corinne unmasked artwork
const DRM_U=new Image();DRM_U.src=_AV[241];
function dreamFace(x,y,tt){const im=DRM_U;if(!(im.complete&&im.naturalWidth))return;g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,1,24,5,0,0,6.283);g.fill();g.scale(.4,.4);g.drawImage(im,-im.naturalWidth/2,-(im.naturalHeight-2));g.restore()}
function cineDraw(){const C=CINE,s=C.steps[C.i];C.t++;C.n+=.8;
 const port=innerHeight>innerWidth,a=s.who&&!s.wide?C.actors[s.who]:null,z=a?1.9:1,tx=a?a.x:450,ty=a?342-HEAD[s.who]*.5:252;
 C.cam.x+=(tx-C.cam.x)*.08;C.cam.y+=(ty-C.cam.y)*.08;C.cam.z+=(z-C.cam.z)*.08;
 const old=g;g=cc;try{
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#1d1132';g.fillRect(0,0,900,450);
  if(s.ext){if(C.ext==null)C.ext=C.t;const u=C.t-C.ext,x=Math.max(330,450-u*.8);g.drawImage(INTRO.exterior(x,x>330,u),0,0);if(u<30){g.fillStyle='rgba(6,3,14,'+(1-u/30)+')';g.fillRect(0,0,900,450)}}else{
  g.save();g.translate(450,225);g.scale(C.cam.z,C.cam.z);g.translate(-C.cam.x,-C.cam.y);
  g.save();g.translate(-HO,-60);const hn=HN,hf=HFX;HN=-1;HFX=null;hallDraw();HN=hn;HFX=hf;g.restore();
  Object.entries(C.actors).forEach(([id,v])=>cineActor(id,v,C));
  g.restore();}
  g.fillStyle='#000';g.fillRect(0,0,900,port?16:40);g.fillRect(0,port?434:410,900,40);
  if(C.t<20){g.fillStyle='rgba(6,3,14,'+(1-C.t/20)+')';g.fillRect(0,0,900,450)}
 }finally{g=old}
 const n=Math.floor(C.n);cineEl.querySelector('#ctext').textContent=s.text.slice(0,n);const full=n>=s.text.length,h=cineEl.querySelector('#cnext'),txt=full?(COARSE?'Tap for next ▶':'Tap or press E for next ▶'):'Tap to show all';if(h.textContent!==txt)h.textContent=txt;h.classList.toggle('go',full)}
cineEl.addEventListener('pointerdown',e=>{e.preventDefault();if(e.target.id!=='cskip')cineAdvance()});

addEventListener('keydown',e=>{if(!CINE)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const k=e.key.toLowerCase();if([' ','enter','e','arrowright'].includes(k))cineAdvance();else if(k==='escape')cineEnd()},true);

// ---------- Gus: one suspicious scene after every cleared door ----------
const L=(who,text,o)=>Object.assign({who,text},o||{});
const GUSTALK=[
 [L('gus','*Yawn*... Huh? You got past the man in the white mask?',{mode:1}),L('gus','He said you would never... I mean, I DREAMT you would never make it.'),L('hero','Wait. You talked to him?'),L('gus','Me? Talk to villains? Ha! Put that scroll on its pedestal. Zzz...',{mode:0})],
 [L('gus','Yes, Madame, the kid has the palette. No, they suspect nothing...'),L('gus','OH! You! I was just... ordering soup.',{mode:1}),L('hero','You called the soup "Madame"?'),L('gus','It is a very fancy soup. Off you go.')],
 [L('gus','Careful with that drawer!',{mode:1}),L('hero','Why is there a purple crystal mask in your desk?'),L('gus','Paperweight! Definitely not a spare for a Professor friend of mine.'),L('hero','Gus... whose side are you on?'),L('gus','The side with the most naps.')],
 [L('gus','So you have all four. They will want to meet you now.',{mode:3}),L('hero','"They"? The villains? You ARE helping them!',{mode:3}),L('gus','I have been helping them since before you arrived, kid.',{mode:3}),L('gus','Place the last artifact. Then decide if you are still angry with me.',{mode:3})]];
function gusScene(n){prog.gus=n;save();P.vx=0;P.face=-1;P.anim='idle';cineStart(GUSTALK[n-1],{gus:{x:300},hero:{x:420,face:-1}})}

// ---------- finale: masks off ----------
function finale(){const actors={hero:{x:200},v0:{x:290},v1:{x:375},v2:{x:462},v3:{x:550},gus:{x:632},cur:{x:718,hidden:1}};
 cineStart([
  L('hero','The masks again! Stay away from the artifacts!',{wide:1}),
  L('gus','Easy, kid. Nobody is stealing anything. Friends... show them.',{mode:3}),
  L('v0','I am Zaldy, guardian of the Ancient Scroll. You learned to look before judging.',{reveal:0}),
  L('v1','And I am Aubrey, guardian of the Artist Palette. You saw past my mist.',{reveal:1}),
  L('v2','Lhoel, guardian of the Glass Cube. You studied every angle.',{reveal:2}),
  L('v3','Corinne... guardian of the Golden Tuning Fork. You listened when it mattered.',{reveal:3}),
  L('hero','So you are not villains? What about the theft?',{wide:1}),
  L('cur','A trial. All of it was my plan.',{enter:'cur'}),
  L('cur','These treasures need more than a lock. They need someone brave enough to chase them.'),
  L('cur','And wise enough to understand them. I hoped a hero like that would walk through our door.'),
  L('gus','I only pretended to sleep. Well... mostly.',{mode:3}),
  L('cur','You are that hero. One last door remains: the Curator Trial.',{wide:1})
 ],actors,()=>{prog.finale=1;save();note('✨ The Curator Trial is open!')})}

// ---------- ending ----------
function outro(){hide();if(mode!=='lobby')toLobby();
 cineStart([
  L('cur','Twenty questions, and you understood what you saw. I am proud of you.'),
  L('cur','From tonight, you are a Curator of this museum.'),
  L('v0','The Scroll is safe with someone who looks before judging.'),
  L('v1','My colors have a friend who can read them.'),
  L('v2','Every room has a new angle with you in it.'),
  L('v3','And the music has someone who truly listens.'),
  L('gus','So I can finally sleep on the job. For real this time.',{mode:0}),
  L('hero','I came in to look at art. I think I will stay to look after it.',{wide:1}),
  L('cur','Go and rest, Curator. The doors will know you when you return.',{ext:1}),
  L('hero','Good. There is always something more to see.',{ext:1})
 ],{hero:{x:200},v0:{x:290},v1:{x:375},v2:{x:462},v3:{x:550},gus:{x:632},cur:{x:718}},memberCredits);
 CINE.rev=[-999,-999,-999,-999]}
function memberCredits(){const el=document.createElement('div');el.id='cred';
 const M=[['John Eric Pestaño','Eric, Curator'],['Zaldy Lim Maomay','Zaldy, '+GN[0]],['Aubrey Morales','Aubrey, '+GN[1]],['John Lhoel Morillo','Lhoel, '+GN[2]],['Corinne Miles','Corinne, '+GN[3]]];
 el.innerHTML='<img alt="ARTVENTURE" src="'+TSLOGO+'"><h2>Members</h2>'+M.map((m,i)=>'<p style="animation-delay:'+(.6+i*.7)+'s"><b>'+m[0]+'</b><span>'+m[1]+'</span></p>').join('')+'<p style="animation-delay:4.2s">Thank you for playing!</p><button style="animation-delay:4.6s">Continue ▶</button>';
 document.body.appendChild(el);uiOpen=true;const t0=Date.now();
 const done=()=>{removeEventListener('keydown',key,true);el.remove();uiOpen=false;endCard()};
 const key=e=>{e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&Date.now()-t0>1000&&(e.key==='Enter'||e.key==='Escape'||e.key===' '))done()};
 addEventListener('keydown',key,true);el.querySelector('button').onclick=()=>{if(Date.now()-t0>1000)done()}}
function endCard(){prog.finished=1;save();const st=prog.stars.reduce((a,b)=>a+b,0);
 show(`<h2>🏆 The End</h2><p>You are the museum’s new <b>Curator</b>.</p><p class="ok">${prog.best?'Curator Trial '+prog.best+'/20 · ':''}⭐ ${st}/12</p><p class="hint">ARTVENTURE: Journey Through the World of Art<br>Thank you for playing!</p><button class="p" onclick="hide()">Stay in the museum</button><button onclick="outro()">Watch ending again</button><button onclick="if(this.dataset.sure)resetGame();else{this.dataset.sure=1;this.textContent='Tap again to erase progress'}">New game</button>`)}

// ---------- story triggers, portal and placing (runs after each update) ----------
function storyStep(){
 if(mode==='run'){if(PORTAL&&state==='play'){PORTAL.t++;if(PORTAL.t>40&&Math.abs(P.x-PORTAL.x)<30&&P.ground){PORTAL=null;goLobby()}}return}
 if(mode!=='lobby'||uiOpen||PICK||HFX||DOPEN||UNL||!P.ground)return;
 const n=prog.cleared.reduce((a,b)=>a+b,0);
 if(n>(prog.gus||0)&&Math.abs(P.x-(HO+96))<50){gusScene(n);return}
 if(!prog.finale&&placedN()===4&&P.x>HO)finale()}

// ---------- popups: fixed to the screen, sized to fit, never scrolling ----------
document.body.appendChild(ui);
let fitQ=0;function fitSoon(){cancelAnimationFrame(fitQ);fitQ=requestAnimationFrame(fitCard)}
function fitCard(){const card=ui.firstElementChild;if(!uiOpen||!card)return;
 card.style.fontSize='';card.style.scale='';
 const pager=card.querySelector('.pg');if(pager)pager.remove();const lis=[...card.querySelectorAll('ul>li')];lis.forEach(e=>e.style.display='');
 const pages=[...card.querySelectorAll('.xg')];let fs=parseFloat(getComputedStyle(card).fontSize);
 const over=()=>pages.length?pages.some(p=>p.scrollHeight>p.clientHeight+1):card.scrollHeight>card.clientHeight+1;
 while(over()&&fs>(pages.length?9:12)){fs-=.5;card.style.fontSize=fs+'px'}
 if(pages.length)return;
 if(over()&&lis.length>2){const ul=lis[0].parentNode,bar=document.createElement('div');bar.className='pg';bar.innerHTML='<button>◀</button><span></span><button>▶</button>';ul.after(bar);
  let per=lis.length;const paint=p=>lis.forEach((e,i)=>e.style.display=i>=p*per&&i<(p+1)*per?'':'none');
  while(per>1&&over()){per--;paint(0)}
  let pg=0;const total=Math.ceil(lis.length/per),go=d=>{pg=Math.max(0,Math.min(total-1,pg+d));paint(pg);bar.children[1].textContent=(pg+1)+' / '+total};
  bar.children[0].onclick=()=>go(-1);bar.children[2].onclick=()=>go(1);go(0)}
 if(over()){card.style.maxHeight='none';const h=card.offsetHeight;card.style.scale=Math.min(1,(ui.clientHeight-16)/h)}}
new MutationObserver(fitSoon).observe(ui,{childList:true,subtree:false});
ui.addEventListener('load',fitSoon,true);addEventListener('resize',fitSoon);
function adminRooms(){prog.seenIntro=1;prog.hasKey=1;prog.cleared=[1,1,1,1];prog.artifacts=[1,1,1,1];prog.dk=[1,1,1,1];prog.stars=prog.stars.map(v=>v||1);KEYIDS.concat('key_cur').forEach(k=>{if(prog.bag.indexOf(k)<0)prog.bag.push(k)});prog.bag=prog.bag.filter(k=>!k.startsWith('art'))}
function adminLeave(){if(INTRO.on)INTRO.finish();cineEnd();PICK=null;PICKQ=[];UNL=null;DOPEN=null;PORTAL=null;mg=null;document.body.classList.remove('mg')}
// passes room 4 but leaves its artifact unplaced, so Gus, placing and the unmasking can all be tested
function adminClearRoom4(){adminLeave();adminRooms();prog.artNew=[0,0,0,1];prog.bag.push('art3');prog.gus=3;prog.finale=0;prog.curator=0;save();toLobby();note('Room 4 cleared. Place the '+ARTS[3].n+'.')}
function adminClearTrial(){adminLeave();adminRooms();prog.artNew=[0,0,0,0];prog.gus=4;prog.finale=1;prog.curator=2;save();toLobby();P.x=HP[4];cam=HO;HC=null;EXC=20;EXR=[5,5,5,5];examEnd()}
if(ADMIN){const box=document.createElement('div');box.id='adm';const tab=document.createElement('button');tab.className='t';tab.textContent='⚙ Admin';box.appendChild(tab);
 const add=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.style.cssText='padding:.35em .8em;border-radius:999px;border:1.5px solid rgba(123,227,160,.7);background:rgba(20,12,30,.9);color:#7be3a0;font:600 12px system-ui;cursor:pointer';b.onclick=e=>{e.stopPropagation();b.blur();box.querySelectorAll('button:not(.t)').forEach(x=>x.hidden=true);fn()};document.body.appendChild(b)};
 add('✔ Clear Room 4 (admin)',adminClearRoom4);add('✔ Clear Curator Trial (admin)',adminClearTrial);
 const list=[...document.body.children].filter(e=>e.tagName==='BUTTON'&&e.textContent.includes('(admin)'));list.forEach(b=>{box.appendChild(b);b.hidden=true});
 tab.onclick=e=>{e.stopPropagation();tab.blur();list.forEach(b=>b.hidden=!b.hidden)};document.body.appendChild(box)}

// ================= TITLE SCREEN =================
let TITLE=true,TT=0;
const tsEl=document.createElement('div');tsEl.id='ts';
const tsCss=document.createElement('style');tsCss.textContent=`
#ts{position:absolute;inset:0;z-index:60;border-radius:10px;overflow:hidden;font-family:Georgia,serif;color:#f6e6bd;container-type:size}
#ts canvas{position:absolute;inset:0;width:100%;height:100%}
#ts svg{position:absolute;left:10%;top:2%;width:80%;height:46%;overflow:visible}
#tsm{position:absolute;left:0;right:0;top:53%;display:flex;flex-direction:column;align-items:center;gap:1.4cqh}
#ts button{font:700 clamp(12px,4.2cqh,20px) Georgia,serif;width:clamp(140px,26cqw,250px);padding:.45em;border-radius:999px;border:2px solid #e2b560;background:#2c1b48ee;color:#f6e6bd;cursor:pointer}
#ts button.go{background:linear-gradient(#ffe29a,#d9a441);color:#3b2410;font-size:clamp(15px,6cqh,28px)}
#ts button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#tsc{position:absolute;inset:6% 18%;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.8cqh;background:#1d1132f5;border:3px solid #e2b560;border-radius:18px;font-size:clamp(12px,5cqh,23px)}
#tsc h2{margin:0;color:#ffd98a;font-size:1.3em}
body:has(#ts) #adm{display:none}
#tslogo{position:absolute;left:17%;width:66%;top:3%;max-height:45%;object-fit:contain;filter:drop-shadow(0 3px 2px #1d1132) drop-shadow(0 0 8px #1d1132aa)}
#tsm{top:50%}#ts [hidden]{display:none}
#tsl{text-align:center;font-size:clamp(12px,4cqh,18px);text-shadow:0 1px 4px #000}
#tsl i{display:block;width:40cqw;height:2.6cqh;border:2px solid #e2b560;border-radius:99px;background:#1d1132;overflow:hidden;margin-top:1cqh}
#tsl b{display:block;height:100%;width:0;background:#ffd98a}
#tsn{position:absolute;left:18%;right:3%;top:69%;display:flex;flex-wrap:wrap;justify-content:center;gap:.4em .5em;font-size:clamp(9px,3.6cqh,17px)}
#tsn h2{width:100%;margin:0;text-align:center;font-size:1.15em;color:#ffd98a;text-shadow:0 1px 4px #000}
#tsn span{padding:.25em .7em;border-radius:99px;border:1px solid #e2b560;background:#1d1132e6}`;
tsCss.textContent+=`
#tslogo{left:22%!important;width:56%!important;top:2%!important;max-height:42%!important}
#ts::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 34% 40% at 50% 65%,#140a28aa,transparent)}
#tsm{top:46%!important;z-index:1}
#tsb{display:flex;flex-direction:column;align-items:center;gap:1.6cqh;width:34cqw}
#ts #tsb button{width:100%;height:10.5cqh;padding:0;font-size:clamp(12px,4.8cqh,24px);border-radius:14px;box-shadow:0 4px 0 #170b28}
#ts #tsb .alt{background:#2c1b48f2;color:#f6e6bd}
#tsb div{display:flex;gap:1.2cqw;width:100%}
#ts #tsb div button{height:9cqh;font-size:clamp(10px,3.8cqh,19px)}
#ts #tsb button:disabled{filter:grayscale(1) brightness(.6);cursor:default}
#tsn{left:0!important;right:0!important;top:auto!important;bottom:0;z-index:1;flex-direction:column;align-items:center;gap:.2em!important;padding:.5em 0 .6em;background:linear-gradient(transparent,#10081ef2 35%);font-size:clamp(9px,3.3cqh,16px)!important}
#tsn h2{font-size:1.05em!important}#tsn p{margin:0;display:flex;gap:2.4cqw;white-space:nowrap}
#ts #tsn span{border:0;background:none;padding:0}
#tsp2{position:absolute;inset:8% 22%;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqh;background:#1d1132fa;border:3px solid #e2b560;border-radius:18px;font-size:clamp(11px,4cqh,19px);line-height:1.6;text-align:center}
#tsp2 h2,#tsp2 p{margin:0}#tsp2 h2{color:#ffd98a}`;
tsCss.textContent+=`
#tsm{top:43.5%!important}#tsb{width:36cqw!important;gap:.8cqh!important}
#ts #tsb button{background:none;border-radius:0;box-shadow:none;height:14cqh;border-style:solid;border-color:transparent;border-width:0 10.07cqh;border-image:url(${_AV[248]}) 0 151 fill stretch;color:#2a1440;white-space:nowrap}
#ts #tsb .alt{background:none;border-style:solid;border-color:transparent;border-width:0 10.07cqh;border-image:url(${_AV[249]}) 0 151 fill stretch;color:#fff2cf}
#ts #tsb button:disabled{filter:none;border-style:solid;border-color:transparent;border-width:0 10.07cqh;border-image:url(${_AV[250]}) 0 151 fill stretch;color:#3d4550}
#ts #tsb div{gap:.6cqw}
#ts #tsb div button{height:12cqh;border-style:solid;border-color:transparent;border-width:0 8.56cqh;border-image:url(${_AV[251]}) 0 92 fill stretch;color:#fff2cf}
#ts #tsb button:focus-visible{outline:0;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 1px #fff)}
#ts #tsb button:active{transform:translateY(2px)}`;
document.head.appendChild(tsCss);
tsEl.innerHTML=`<canvas width="900" height="450"></canvas>
<img id="tslogo" alt="ARTVENTURE: Journey Through the World of Art" src="${_AV[36]}">
<div id="tsm"><div id="tsl" role="status">Loading…<i><b></b></i></div>
<div id="tsb" hidden><button class="go" id="tsc1">▶ Continue</button><button class="go" id="tsn1">✦ New Game</button><div><button id="tsh">How to Play</button><button id="tss">Sound: On</button></div></div></div>
<div id="tsn"><h2>Members</h2><p><span>Aubrey Morales</span><span>Corinne Miles</span><span>John Eric Pestaño</span><span>Zaldy Lim Maomay</span><span>John Lhoel Morillo</span></p></div>
<div id="tsp2" role="dialog" hidden><h2>How to Play</h2><p><b>Move:</b> arrow buttons, or A and D<br><b>Jump:</b> jump button, or Space<br><b>Attack:</b> paint button, or J<br><b>Interact:</b> hand button, or E<br><b>Notes and bag:</b> their buttons, or N and B</p><button id="tsx">Back</button></div>`;
document.getElementById('wrap').appendChild(tsEl);
const tsq=i=>tsEl.querySelector(i),tsx2=tsq('canvas').getContext('2d');
const TSL={};Object.entries({sky:_AV[242],town:_AV[243],fg:_AV[244]}).forEach(([k,v])=>{const im=new Image();im.src=v;TSL[k]=im});
let tsReady=false;
function tsTile(c,k,speed,y,w,h){const im=TSL[k];if(!(im.complete&&im.naturalWidth))return;const off=TT*speed,n=Math.floor(off/w);
 for(let i=n;i*w-off<900;i++){c.save();c.translate(i*w-off,y);if(i%2){c.translate(w,0);c.scale(-1,1)}c.drawImage(im,0,0,w+1,h);c.restore()}}
const TSG=[TSL.fg,...[_AV[245],_AV[246],_AV[247]].map(v=>{const im=new Image();im.src=v;return im})];
TSG.slice(1).forEach((im,i)=>TSL['fg'+i]=im); // loading bar waits for these too
const TSO=[0,1,2,3];for(let i=3;i>0;i--){const k=Math.floor(Math.random()*(i+1));[TSO[i],TSO[k]]=[TSO[k],TSO[i]]}
function tsGround(c){const off=TT*1.6;for(let i=Math.floor(off/900);i*900-off<900;i++){const im=TSG[TSO[i%4]];if(!(im.complete&&im.naturalWidth))continue;
 c.save();c.translate(i*900-off,143);if(i%2){c.translate(900,0);c.scale(-1,1)}c.drawImage(im,0,0,901,308);c.restore()}}
function titleDraw(){TT++;const c=tsx2,old=g;g=c;try{
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,900,450);
 if(TSL.sky.complete)c.drawImage(TSL.sky,-30+30*Math.sin(TT/600),-20,960,540); // far: drifts, never repeats the moon
 tsTile(c,'town',.45,127,760,278);              // mid
 tsGround(c);                // near
 const a=ANIMS.walk||ANIMS.run||ANIMS.idle,an=ANIMS.walk?'walk':ANIMS.run?'run':'idle';
 drawSprite(an,Math.floor(TT/6)%a.length,120,387,1,1);
}finally{g=old}
 if(!tsReady){const l=Object.values(TSL),pc=Math.min(l.filter(i=>i.complete).length/l.length,TT/20);tsq('#tsl b').style.width=pc*100+'%';
  if(pc>=1){tsReady=true;tsq('#tsl').hidden=true;tsMenu()}}}
function tsMenu(){const saved=!!prog.seenIntro,c=tsq('#tsc1'),n=tsq('#tsn1');tsq('#tsb').hidden=false;c.disabled=!saved;n.classList.toggle('alt',saved);(saved?c:n).focus()}
const TSLOGO=tsq('#tslogo').src;
function tsClose(){TITLE=false;tsEl.remove();removeEventListener('keydown',tsKey,true)}
function tsAsk(){const d=document.createElement('div');d.setAttribute('role','alertdialog');
 d.style.cssText='position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(10,6,20,.8)';
 const bs='margin:0 6px;padding:.6em 1.4em;border-radius:999px;border:2px solid #e2b560;font:700 15px Georgia,serif;cursor:pointer;';
 d.innerHTML='<div style="max-width:80%;padding:20px 24px;border-radius:18px;border:3px solid #e2b560;background:#2c1b48;color:#f6e6bd;font:15px Georgia,serif;text-align:center"><b style="font-size:19px">Start a new game?</b><p>Your saved progress will be erased.</p><button style="'+bs+'background:#3a2358;color:#f6e6bd">No, go back</button><button style="'+bs+'background:#e2b560;color:#2c1b48">Yes, start new</button></div>';
 const[no,yes]=d.querySelectorAll('button');no.onclick=()=>{d.remove();tsq('#tsn1').focus()};yes.onclick=()=>{d.remove();LOADING.go('museum',()=>{tsClose();resetGame()})};tsEl.appendChild(d);no.focus()}
function tsKey(e){e.stopImmediatePropagation();if(e.key==='Escape')tsq('#tsp2').hidden=true}
addEventListener('keydown',tsKey,true);
tsq('#tsc1').onclick=()=>LOADING.go('museum',tsClose);
tsq('#tsn1').onclick=e=>{const b=e.currentTarget;if(!prog.seenIntro)LOADING.go('museum',()=>{tsClose();INTRO.play()});else tsAsk()};
tsq('#tsh').onclick=()=>{tsq('#tsp2').hidden=false;tsq('#tsx').focus()};tsq('#tsx').onclick=()=>{tsq('#tsp2').hidden=true};
tsq('#tss').onclick=e=>{window.SOFF=!window.SOFF;e.currentTarget.textContent='Sound: '+(window.SOFF?'Off':'On');au()};
function start(){loadLobby();loop();if(/[?&]room2/.test(location.search))skipToRoom2();}
