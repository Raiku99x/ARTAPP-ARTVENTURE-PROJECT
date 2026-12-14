/* ===== background music (loaded last) ===== */
{
const DIR='assets/audio/',ROOM=['timeline','movements','installation','musichall'],MAX=.35;
const load=k=>{try{return localStorage.getItem(k)==='1'}catch(e){return false}};
const keep=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch(e){}};
let off=load('av_music_off'),cur=null,level=0,quiet=0,exam=false,gain=null,linked=false;
const el=new Audio(),pos={};el.loop=true;el.preload='auto';
window.SOFF=load('av_sound_off');

/* keep the listening questions clear */
const play0=musPlay;musPlay=k=>{quiet=Date.now()+8000;play0(k)};
const exam0=startExam;startExam=()=>{exam=true;exam0()};

function wanted(){
  if(TITLE)return 'lobby';
  /* suspense: the theft in the intro, and the masked villains until they unmask */
  if(INTRO.on&&window.TENSE)return 'trial';
  if(CINE&&CINE.i<CINE.steps.findIndex(s=>s.reveal!=null))return 'trial';
  if(!uiOpen)exam=false;
  if(exam){const q=EXL[EXS]&&EXL[EXS].q;return q&&q.snd?null:'trial'}
  if(Date.now()<quiet||(mg&&mg.k==='echo'))return null;
  if(mode==='run')return RI===3&&(uiOpen||mg)?null:ROOM[RI];
  return 'lobby';
}
/* Web Audio gain so fades work on iPhone; plain volume when opened as a file */
function link(){
  if(linked||location.protocol==='file:')return;
  const a=au();if(!a)return;
  gain=a.createGain();gain.gain.value=0;
  a.createMediaElementSource(el).connect(gain);el.volume=1;gain.gain.value=level;gain.connect(a.destination);linked=true;
}
const setLevel=v=>{level=v;if(gain)gain.gain.value=v;else el.volume=v};
function tick(){
  const w=off||window.SOFF||document.hidden?null:wanted();
  if(w&&w!==cur&&level<=0){
    if(cur)pos[cur]=el.currentTime;
    cur=w;el.src=DIR+w+'.mp3';el.currentTime=pos[w]||0;
  }
  const goal=w&&w===cur?MAX:0;
  setLevel(goal>level?Math.min(goal,level+.025):Math.max(goal,level-.05));
  if(goal&&el.paused)el.play().catch(()=>{});
  if(!goal&&level<=0&&!el.paused)el.pause();
}
setInterval(tick,50);tick(); // tries to play as soon as the app opens
function unlock(){
  if(off||window.SOFF)return;
  link();au();
  if(!cur){cur=wanted()||'lobby';el.src=DIR+cur+'.mp3'}
  if(el.paused)el.play().catch(()=>{});
}
['click','touchend','keydown'].forEach(e=>addEventListener(e,unlock,true));
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){el.pause();if(AU)AU.suspend()}else if(AU&&!window.SOFF)AU.resume();
});

/* settings panel */
const css='border-radius:999px;border:2px solid #e2b560;background:#2c1b48;color:#f6e6bd;font:700 15px Georgia,serif;cursor:pointer;';
const gear=document.createElement('button');gear.textContent='⚙';gear.setAttribute('aria-label','Settings');
gear.style.cssText=css+'position:fixed;top:calc(12px + env(safe-area-inset-top,0px));right:calc(160px + env(safe-area-inset-right,0px));z-index:1001;width:40px;height:40px;font-size:20px';
const box=document.createElement('div');box.setAttribute('role','dialog');box.setAttribute('aria-label','Settings');
box.style.cssText='position:fixed;inset:0;z-index:1002;display:none;align-items:center;justify-content:center;background:rgba(10,6,20,.75)';
box.innerHTML='<div style="display:flex;flex-direction:column;gap:12px;min-width:220px;padding:20px 24px;border-radius:18px;border:3px solid #e2b560;background:#2c1b48;color:#f6e6bd;text-align:center;font:700 20px Georgia,serif">Settings<button></button><button></button><button>Close</button></div>';
const[mb,sb,cb]=box.querySelectorAll('button');box.querySelectorAll('button').forEach(x=>x.style.cssText=css+'padding:.6em 1.2em');
const label=()=>{mb.textContent='Music: '+(off?'Off':'On');sb.textContent='All sound: '+(window.SOFF?'Off':'On')};
const show=v=>{label();box.style.display=v?'flex':'none'};
gear.onclick=()=>{gear.blur();show(true)};cb.onclick=()=>show(false);
mb.onclick=()=>{off=!off;keep('av_music_off',off);label();if(!off)unlock()};
sb.onclick=()=>{window.SOFF=!window.SOFF;keep('av_sound_off',window.SOFF);label();au();if(!window.SOFF)unlock()};
document.body.append(gear,box);
const s=document.querySelector('#tss');if(s){s.textContent='Settings';s.onclick=()=>show(true)}
setInterval(()=>{gear.hidden=TITLE},200);
}
