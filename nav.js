/* Navigation is static, including the site map. These enhancements run locally. */
(function(){
'use strict';
const el=x=>document.getElementById(x), list=q=>[...document.querySelectorAll(q)];
document.body.classList.add('mmx-ready');
if(el('map') && el('expand')){
 const map=el('map'),pause=el('pause'),expand=el('expand');
 const big=()=>map.classList.contains('big');
 const toggle=()=>{
  const open=map.classList.toggle('big');
  expand.textContent=open?'Close':'Enlarge';expand.setAttribute('aria-expanded',String(open));
  document.body.classList.toggle('zoom',open);
  list('.mmx-head,.mmx-foot,.mmx-skip,.intro>div:first-child,.deck,.aside-links').forEach(n=>n.inert=open);
  if(open)map.scrollTop=0;
  expand.focus();
 };
 function restart(){
  map.classList.remove('paused');pause.textContent='Pause';
  if(map.getAnimations)for(const a of map.getAnimations({subtree:true})){a.currentTime=0;a.play()}
 }
 expand.addEventListener('click',toggle);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&big())toggle()});
 pause.onclick=()=>{pause.textContent=map.classList.toggle('paused')?'Resume':'Pause'};
 el('restart').onclick=restart;
 const lead=document.querySelector('a[href="#keepingmap"]');
 if(lead)lead.addEventListener('click',restart);
}
if(el('find')){
 const box=el('find'),links=list('#index .entry');
 const clean=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[-–/]/g,' ').trim();
 function filter(){
  const q=clean(box.value).split(/\s+/);let n=0;
  for(const a of links){const all=clean([a.innerText||a.textContent,a.dataset.key,a.getAttribute('href')].join(' '));a.hidden=!q.every(v=>all.includes(v));if(!a.hidden)n++}
  el('count').textContent=n?n+' '+(n===1?'entry':'entries')+' found':'No matching entries. Try another word.';
 }
 box.oninput=filter;el('all').onclick=()=>{box.value='';filter();box.focus()};filter();
 if(location.hash==='#find')box.focus();
}
if(el('from')&&el('events')){
 function dates(){let show=false;for(let e of list('#events [data-date]')){e.hidden=e.dataset.date<=el('from').value;if(!e.hidden)show=true}el('none').hidden=show}
 el('from').oninput=dates;el('dates').onclick=()=>{el('from').value='';dates()};dates();
}
for(const btn of list('button.copy[data-from]')){
 const label=btn.textContent;let timeout;
 btn.addEventListener('click',async()=>{
 const p=el(btn.dataset.from);
 try{await navigator.clipboard.writeText(p.innerText.trim());btn.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents(p);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);btn.textContent='Text selected. Use your device’s Copy command.'}
 clearTimeout(timeout);timeout=setTimeout(()=>btn.textContent=label,3000);
 });
}
for(const b of list('button.print'))b.onclick=()=>window.print();
})();