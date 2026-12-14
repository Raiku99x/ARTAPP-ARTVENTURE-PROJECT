/* custom emoji icons: swaps the noticeable emoji in page text and canvas text */
(()=>{const SRC={"🔒": _AV[4], "🔑": _AV[5], "📜": _AV[6], "🎒": _AV[7], "🏆": _AV[8], "⭐": _AV[9], "🏅": _AV[10], "🖌": _AV[11], "💔": _AV[12], "🏺": _AV[13], "🖼": _AV[14], "🔊": _AV[15], "🎩": _AV[16], "🌫": _AV[17], "🔷": _AV[18], "🌙": _AV[19], "🔁": _AV[20], "🎮": _AV[21], "✔": _AV[22], "✖": _AV[23], "🔓": _AV[24], "👆": _AV[25], "🎓": _AV[26], "📚": _AV[27], "🎨": _AV[28], "🏛": _AV[29], "⚔": _AV[30], "🏃": _AV[31], "🚪": _AV[32], "🚧": _AV[33], "❔": _AV[34], "📱": _AV[35], "✓": _AV[22], "✘": _AV[23]};
const IMG={};for(const k in SRC){(IMG[k]=new Image()).src=SRC[k]}
const RE=new RegExp('('+Object.keys(SRC).join('|')+')\uFE0F?','u');
const split=s=>s.split(new RegExp(RE.source,'gu'));  /* odd parts are emoji */
const P=CanvasRenderingContext2D.prototype,fill=P.fillText,meas=P.measureText;
const px=c=>parseFloat((/([\d.]+)px/.exec(c.font)||[0,16])[1]);
const layout=(c,s)=>{const z=px(c)*1.15,parts=split(s).map((t,i)=>{const k=i%2&&IMG[t].complete&&IMG[t].naturalWidth;return{t,img:k?IMG[t]:null,w:k?z:meas.call(c,t).width}});return{z,parts,w:parts.reduce((n,p)=>n+p.w,0)}};
P.measureText=function(s){s=String(s);if(!RE.test(s))return meas.call(this,s);return{width:layout(this,s).w}};
P.fillText=function(s,x,y,max){s=String(s);if(!RE.test(s))return max===undefined?fill.call(this,s,x,y):fill.call(this,s,x,y,max);
 const L=layout(this,s),al=this.textAlign,bl=this.textBaseline,k=max!==undefined&&L.w>max?max/L.w:1;
 this.save();this.textAlign='left';this.translate(x-(al==='center'?L.w*k/2:al==='right'||al==='end'?L.w*k:0),y);this.scale(k,1);
 const top=bl==='middle'?-L.z/2:bl==='top'||bl==='hanging'?0:bl==='bottom'?-L.z:-L.z*.82;let cx=0;
 for(const p of L.parts){if(p.img)this.drawImage(p.img,cx,top,p.z||L.z,L.z);else if(p.t)fill.call(this,p.t,cx,0);cx+=p.w}this.restore()};
const swap=n=>{const q=n.parentNode;if(!q||!RE.test(n.nodeValue)||/^(SCRIPT|STYLE|TEXTAREA|TITLE|OPTION)$/.test(q.nodeName))return;
 const w=document.createElement('emo-t');split(n.nodeValue).forEach((t,i)=>{if(i%2){const m=new Image();m.className='emo';m.alt=t;m.draggable=false;m.src=SRC[t];w.appendChild(m)}else if(t)w.appendChild(document.createTextNode(t))});q.replaceChild(w,n)};
const walk=n=>{if(n.nodeType===3)return swap(n);if(n.nodeType!==1)return;const it=document.createTreeWalker(n,4),a=[];while(it.nextNode())a.push(it.currentNode);a.forEach(swap)};
new MutationObserver(l=>{for(const m of l){if(m.type==='characterData')swap(m.target);else m.addedNodes.forEach(walk)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
addEventListener('DOMContentLoaded',()=>walk(document.body));
})();
