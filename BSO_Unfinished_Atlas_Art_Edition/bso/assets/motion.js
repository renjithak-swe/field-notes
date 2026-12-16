// Enhancement only: without this file every page is complete and static.
(()=>{
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)');
if(still.matches||!('IntersectionObserver' in window))return;
const all=s=>[...document.querySelectorAll(s)];
['.tech-row','.roadmap tbody tr','.comparison tbody tr'].forEach(s=>all(s).forEach((el,n)=>el.style.setProperty('--n',n)));

const button=document.createElement('button');button.type='button';button.className='motion-toggle';document.body.append(button);
const set=on=>{root.classList.toggle('m-live',on);button.textContent=on?'Pause motion':'Play motion';document.dispatchEvent(new CustomEvent('bso-motion',{detail:on}))};
let on=true;try{on=localStorage.getItem('bso-motion')!=='off'}catch{}
button.addEventListener('click',()=>{on=!on;try{localStorage.setItem('bso-motion',on?'on':'off')}catch{}set(on)});
set(on);

// Loops rest while off screen.
const rest=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('m-off',!e.isIntersecting)));
all('.atlas-frame,.path,.gap-map,.tech-flow,.tiers,.table-wrap,.art-subhero').forEach(el=>rest.observe(el));

// One-time arrival, only for diagrams below the fold so nothing on screen flashes.
const seqs=all('[data-reveal]').filter(el=>el.getBoundingClientRect().top>innerHeight);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('m-seq');e.target.classList.remove('m-wait')}}),{rootMargin:'0px 0px -12% 0px'});
seqs.forEach(el=>{el.querySelectorAll(el.dataset.reveal).forEach((item,i)=>{item.classList.add('m-item');item.style.setProperty('--i',i)});el.classList.add('m-wait');io.observe(el)});
})();
