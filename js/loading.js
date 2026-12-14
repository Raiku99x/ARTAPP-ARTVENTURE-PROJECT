/* ===== game-style loading screen ===== */
const LOADING=(()=>{
 const IMG_DIR='assets/loading/';
 const PIC=n=>(window.LD_DATA&&window.LD_DATA[n])||IMG_DIR+n+'.webp';
 /* door = where the doorway sits in the picture; the camera zooms toward it */
 const PLACES={
  museum:{name:'The Museum',sub:'Entering…',door:[58,62],zoom:'zoomin',enter:true},
  lobby:{name:'The Lobby',sub:'Heading back…',door:[50,55],zoom:'zoomout'},
  timeline:{name:'Timeline Hall',sub:'Entering…',door:[36,52],zoom:'zoomin',enter:true},
  movements:{name:'Movements Gallery',sub:'Entering…',door:[17,47],zoom:'zoomin',enter:true},
  installation:{name:'Installation Gallery',sub:'Entering…',door:[17,50],zoom:'zoomin',enter:true},
  music:{name:'Music Hall',sub:'Entering…',door:[15,56],zoom:'zoomin',enter:true}};
 const $=id=>document.getElementById(id);
 const el=$('ld'),bg=$('ldbg'),fill=$('ldfill'),run=$('ldrun'),hint=$('ldhint');
 let busy=true,skip=null,tipTimer=0,bag={},place='museum';
 const keep=[];
 ['museum','lobby','timeline','movements','installation','music','hero-run','face-zaldy','face-aubrey','face-lhoel','face-corinne','face-eric','face-gus'].forEach(n=>{const i=new Image();i.src=PIC(n);keep.push(i)});
 run.style.backgroundImage=`url("${PIC('hero-run')}")`;

 /* tips: show the ones about this place first, never repeat until all were seen */
 function nextTip(){
  if(!bag[place]||!bag[place].length){
   const mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
   const here=mix(TIPS.filter(t=>t[2]===place)),other=mix(TIPS.filter(t=>t[2]!==place));
   bag[place]=here.concat(other.slice(0,6))}
  const [who,text]=bag[place].shift(),s=SPEAKERS[who];
  $('ldface').style.backgroundImage=`url("${PIC('face-'+who)}")`;
  $('ldwho').textContent=s[0];$('ldrole').textContent=s[1];$('ldtext').innerHTML=text;
  const b=$('ldbody');b.style.animation='none';void b.offsetWidth;b.style.animation='';
 }
 function progress(p){p=Math.max(0,Math.min(1,p));fill.style.transform=`scaleX(${p})`;run.style.left=p*100+'%'}
 function dress(kind){
  place=kind;const P=PLACES[kind],[x,y]=P.door;
  el.className='';bg.style.backgroundImage=`url("${PIC(kind)}")`;
  /* on tall screens "cover" crops the sides, so keep the doorway in view */
  bg.style.backgroundPosition=innerHeight>innerWidth?x+'% 50%':'center';
  bg.style.transformOrigin=x+'% '+y+'%';el.style.setProperty('--dx',x+'%');el.style.setProperty('--dy',y+'%');
  $('ldtitle').textContent=P.name;$('ldsub').textContent=P.sub;
 }
 function close(){
  clearInterval(tipTimer);el.classList.add('out');
  setTimeout(()=>{el.hidden=true;document.body.classList.remove('loading');busy=false},300);
 }

 /* go(place, action): cover the screen, show tips, then run the action and reveal it */
 function go(kind,action,time){
  if(busy)return;busy=true;
  if(document.activeElement)document.activeElement.blur();
  if(typeof keys!=='undefined')for(const k in keys)keys[k]=false;
  document.querySelectorAll('.b.on').forEach(b=>b.classList.remove('on'));
  const dur=time||2800;
  dress(kind);el.style.setProperty('--dur',dur+'ms');el.classList.add('out');el.hidden=false;document.body.classList.add('loading');
  void el.offsetWidth;el.classList.remove('out');el.classList.add(PLACES[kind].zoom);
  nextTip();progress(0);hint.textContent='Loading… tap to skip';
  const t0=performance.now();let ended=false,skipped=false,timer=0;
  const end=()=>{if(ended)return;ended=true;clearInterval(timer);skip=null;progress(1);hint.textContent='Ready!';
   const fin=()=>{try{action()}catch(e){console.error(e)}setTimeout(close,120)};
   if(PLACES[kind].enter){el.classList.add('enter');setTimeout(fin,skipped?200:450)}else fin()};
  /* a plain timer, so the bar never stalls if frames are slow */
  timer=setInterval(()=>{const p=(performance.now()-t0)/dur;progress(p);if(p>=1)end()},50);
  skip=()=>{if(performance.now()-t0>500){skipped=true;end()}};
 }

 /* first screen: real progress while the game files arrive, then the start screen */
 let done=0,total=1,shown=0;
 function boot(){
  dress('museum');el.classList.add('boot','zoomin');el.style.setProperty('--dur','14s');
  $('ldtitle').textContent='ARTVENTURE';$('ldsub').textContent='Journey Through the World of Art';document.body.classList.add('loading');
  nextTip();tipTimer=setInterval(nextTip,3800);
  const files=[...document.querySelectorAll('script[data-part]')];total=files.length||1;done=files.length?0:1;
  files.forEach(s=>{s.addEventListener('load',()=>done++);s.addEventListener('error',()=>{hint.textContent='Could not load '+s.getAttribute('src')+'. Check that all folders were uploaded.';clearInterval(t)})});
  const t0=performance.now();
  const t=setInterval(()=>{
   const gameUp=done>=total&&typeof tsReady!=='undefined'&&(tsReady||typeof TITLE==='undefined'||!TITLE);
   const goal=gameUp?1:(done/total)*.92;shown+=(goal-shown)*.25;if(goal-shown<.005)shown=goal;
   progress(shown);
   /* opens the start screen by itself; stays at least 3 seconds so the tip can be read */
   if(shown>=1&&performance.now()-t0>=3000){clearInterval(t);skip=null;hint.textContent='Ready!';close()}
   else hint.textContent='Loading… '+Math.round(shown*100)+'%';
  },60);
 }

 el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(skip)skip()});
 /* while loading, keys must not reach the game underneath */
 ['keydown','keyup'].forEach(n=>addEventListener(n,e=>{if(!busy||e.ctrlKey||e.metaKey||/^F\d/.test(e.key))return;e.preventDefault();e.stopImmediatePropagation();
  if(n==='keydown'&&!e.repeat&&skip&&(e.key==='Enter'||e.key===' '||e.key==='Escape'))skip()},true));

 boot();
 return{go,get busy(){return busy}};
})();
const ROOM_PLACE=['timeline','movements','installation','music'];
