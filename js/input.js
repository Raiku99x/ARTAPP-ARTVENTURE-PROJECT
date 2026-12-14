/* one press per 0.3 s: stops double taps from skipping cards */
let lastPress=0;const tooSoon=()=>{const n=performance.now();if(n-lastPress<300)return true;lastPress=n;return false};
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button')&&tooSoon()){e.preventDefault();e.stopImmediatePropagation()}},true);
