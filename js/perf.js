/* ===== smoothness: loaded before the game ===== */
/* 1) Cap the game at 60 frames a second. Without this, 90/120 Hz phones run the game
      up to twice as fast and do twice the drawing (more heat, more stutter). */
(()=>{const raf=window.requestAnimationFrame.bind(window),STEP=1000/60;let q=new Map(),id=0,next=0,on=false;
 function frame(now){if(now<next-4){raf(frame);return}
  next=Math.max(next+STEP,now+STEP-4);on=false;const run=q;q=new Map();
  run.forEach(f=>{try{f(now)}catch(e){setTimeout(()=>{throw e})}})}
 window.requestAnimationFrame=f=>{q.set(++id,f);if(!on){on=true;raf(frame)}return id};
 window.cancelAnimationFrame=i=>{q.delete(i)};
})();
/* 2) On touch devices, soft glows use a smaller blur (blur is the slowest thing a phone canvas draws). */
(()=>{if(!matchMedia('(pointer:coarse)').matches)return;
 const P=CanvasRenderingContext2D.prototype,d=Object.getOwnPropertyDescriptor(P,'shadowBlur');if(!d||!d.set)return;
 Object.defineProperty(P,'shadowBlur',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,v>0?Math.min(v*.5,8):v)}});
})();
/* 3) No right-click / long-press menu, no dragging or blue selection. */
['contextmenu','dragstart','selectstart'].forEach(n=>addEventListener(n,e=>e.preventDefault()));
