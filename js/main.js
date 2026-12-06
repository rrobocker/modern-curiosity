document.documentElement.classList.add('js');const menu=document.querySelector('.menu');const nav=document.querySelector('#navigation');if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}})}

// Return to the start of long case studies.
(() => {
 const link=document.querySelector('.back-to-top');
 if(!link)return;
 const top=document.getElementById('page-top');
 const demo=document.getElementById('demo');
 const compact=matchMedia('(max-width:900px)');
 const update=()=>{
  const bounds=demo?.getBoundingClientRect();
  const demoVisible=compact.matches&&bounds&&bounds.bottom>0&&bounds.top<window.innerHeight;
  const scrollTop=window.scrollY || document.scrollingElement?.scrollTop || 0;
  const maxScroll=Math.max(0,(document.scrollingElement?.scrollHeight || 0)-window.innerHeight);
  const threshold=Math.min(400,Math.max(80,maxScroll*0.5));
  link.hidden=scrollTop<threshold||Boolean(demoVisible);
 };
 window.addEventListener('resize',update,{passive:true});
 compact.addEventListener('change',update);
 if(demo&&'IntersectionObserver' in window)new IntersectionObserver(update).observe(demo);
 window.addEventListener('scroll',update,{passive:true});
 update();
 link.addEventListener('click',event=>{event.preventDefault();top?.focus({preventScroll:true});window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
})();

// Responsive navigation and case study disclosures.
(()=>{
 const menu=document.querySelector('.menu');
 if(menu){const sync=()=>{menu.textContent=menu.getAttribute('aria-expanded')==='true'?'Close ×':'Menu ☰'};new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});sync();}
 const panels=[...document.querySelectorAll('.case-disclosure')];
 const mq=matchMedia('(max-width:900px)');
 const syncPanels=()=>panels.forEach(p=>{p.open=!mq.matches;});
 if(panels.length){syncPanels();mq.addEventListener('change',syncPanels);}
})();

// Move keyboard focus to the main landmark when bypassing navigation.
document.querySelector('.skip')?.addEventListener('click',()=>{document.getElementById('main')?.focus({preventScroll:true});});
