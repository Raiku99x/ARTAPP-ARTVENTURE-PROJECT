/* ===== recorded sound effects + door sound made in code ===== */
{
const VOL={attack:.5,jump:.15,win:.7,pickup:.6,click:.5,wrong:.5,correct:.6,page:.45},buf={},tag={};
for(const k in VOL){
  const url='assets/audio/sfx/'+k+'.mp3';
  if(location.protocol==='file:')tag[k]=new Audio(url);
  else fetch(url).then(r=>r.arrayBuffer()).then(d=>{const a=au();if(a)a.decodeAudioData(d,b=>buf[k]=b,()=>{})}).catch(()=>{});
}
const play=window.playSfx=(k,rate=1)=>{
  if(window.SOFF)return;
  if(tag[k]){const e=tag[k].cloneNode();e.volume=VOL[k];e.preservesPitch=false;e.playbackRate=rate;e.play().catch(()=>{});return}
  const a=au();if(!a||!buf[k])return;
  const s=a.createBufferSource(),g=a.createGain();s.buffer=buf[k];s.playbackRate.value=rate;g.gain.value=VOL[k];
  s.connect(g);g.connect(a.destination);s.start();
};
/* door: latch, wooden creak, then a small chime */
const door=()=>{const a=au();if(!a||window.SOFF)return;const t=a.currentTime;
  sfx('thud');
  for(let i=0;i<14;i++)nz(a,.06,420+i*45,9,.35,'bandpass',t+.12+i*.045);
  [523,659,784].forEach((f,i)=>tn(a,f,f,.5,.08,t+.75+i*.1));
};
const open0=openThen;openThen=(k,i,cb)=>{if(!DOPEN)door();open0(k,i,cb)};
const portal0=openPortal;openPortal=()=>{portal0();door()};

const pick0=pick;pick=j=>{play(window.__o[j][1]===QZ[QI].a?'correct':'wrong');pick0(j)};
const exam0=examPick;examPick=i=>{play(EXO[i].ok?'correct':'wrong');exam0(i)};
const ans0=mgAnswer;mgAnswer=k=>{if(mg&&!mg.k&&mg.ph==='play'&&mg.cur&&mg.cur.a===k)play('correct');ans0(k)};
const hurt0=mgHurt;mgHurt=x=>{play('wrong');hurt0(x)};
const right0=doorRight;doorRight=m=>{play('correct');right0(m)};
const bad0=doorWrong;doorWrong=m=>{play('wrong');bad0(m)};
const item0=pickup;pickup=(id,cb)=>{play('pickup');item0(id,cb)};
const fin0=finish;finish=s=>{play('win');fin0(s)};
const end0=mgEnd;mgEnd=(w,quiet)=>{if(w&&!quiet&&mg&&mg.k)play('win');end0(w,quiet)};
const xend0=examEnd;examEnd=()=>{if(EXC>=PASS)play('win');xend0()};
const cine0=cineNext;cineNext=()=>{cine0();if(CINE)play('page')};
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))play('click')},true);
}
