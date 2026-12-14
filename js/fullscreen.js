(function(){const b=document.getElementById('fsb'),tip=document.getElementById('fst'),el=document.documentElement,msg=tip.querySelector('div');
 tip.querySelector('img').src=ICON_HAND.src;
 const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||matchMedia('(display-mode: fullscreen)').matches||!!navigator.standalone;
 function sync(){const f=isFull();b.hidden=f;if(f)tip.hidden=true}
 function fail(){tip.hidden=false;msg.lastChild.textContent=/iPhone|iPad|iPod/.test(navigator.userAgent)?'On iPhone: tap Share, then Add to Home Screen, and play from that icon. Tap to close.':'Full screen is blocked here. Open the game in your browser. Tap to close.'}
 b.addEventListener('click',()=>{b.blur();tip.hidden=true;const req=el.requestFullscreen||el.webkitRequestFullscreen;if(!req)return fail();
  try{const p=req.call(el);if(p)p.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}},fail)}catch(e){fail()}});
 tip.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tip.hidden=true});
 ['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,sync));addEventListener('resize',sync);sync()})();
