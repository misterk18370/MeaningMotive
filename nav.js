/* Navigation is static, including the site map. These enhancements run locally. */
(function(){
'use strict';
const el=x=>document.getElementById(x), list=q=>[...document.querySelectorAll(q)];
document.body.classList.add('mmx-ready');
const menu=document.querySelector('.mm-menu');
if(menu){
 const mast=menu.closest('header');
 const reveal=show=>{mast.classList.toggle('open',show);menu.setAttribute('aria-expanded',String(show))};
 menu.addEventListener('click',()=>reveal(!mast.classList.contains('open')));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('open')){reveal(false);menu.focus()}});
}
const objectives=list('[data-aim]'),front=document.querySelector('.front');
if(front&&objectives.length===3){
 const story=list('.response');
 function select(i){
  front.dataset.selected=String(i);
  objectives.forEach((a,k)=>{const yes=k===i;a.setAttribute('aria-expanded',String(yes));story[k].hidden=!yes});
 }
 objectives.forEach((a,i)=>{
  a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();select(i);
   if(story[i].getBoundingClientRect().top>innerHeight*.78)document.querySelector('.objectives').scrollIntoView({block:'start'});
  });
  a.addEventListener('keydown',e=>{let k=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;
   if(e.key===' '){e.preventDefault();a.click()}
   if(k){e.preventDefault();const dest=objectives[(i+k+3)%3];dest.focus({preventScroll:true});dest.click()} });
  document.querySelector('.river .part'+i).addEventListener('click',()=>a.click());
 });
 const follow=()=>{let i=story.findIndex(s=>s.id===location.hash.slice(1));if(i>=0)select(i)};
 select(0);follow();window.addEventListener('hashchange',follow)
}
if(el('map') && el('expand')){
 const map=el('map'),pause=el('pause'),expand=el('expand');
 const big=()=>map.classList.contains('big');
 const toggle=()=>{
  const open=map.classList.toggle('big');
  expand.textContent=open?'Close':'Enlarge';expand.setAttribute('aria-expanded',String(open));
  document.body.classList.toggle('zoom',open);
  list('.mmx-head,.mmx-foot,.mmx-skip,.intro,.deck,.aside-links,.nextchap').forEach(n=>n.inert=open);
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