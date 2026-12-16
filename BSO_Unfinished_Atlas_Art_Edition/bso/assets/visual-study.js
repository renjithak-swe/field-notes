(()=>{const r=document.getElementById('bso-art-range'),c=document.getElementById('bso-art-reveal'),l=document.getElementById('bso-art-boundary'),o=document.getElementById('bso-art-state'),b=document.getElementById('bso-art-reset');if(!r||!c||!l||!o||!b)return;
function render(){const x=Number(r.value)*3.2,t=`${r.value}% pixel representation`;c.setAttribute('width',x);l.setAttribute('x1',x);l.setAttribute('x2',x);r.setAttribute('aria-valuetext',t);o.textContent=t}
// The boundary drifts on its own until the reader takes hold of it or presses Reset.
let live=document.documentElement.classList.contains('m-live'),seen=false,held=false,frame=0,start=0;
function tick(now){start||=now;r.value=Math.round(35+40*Math.sin((now-start)/2400));render();frame=requestAnimationFrame(tick)}
function sync(){const run=live&&seen&&!held;if(run&&!frame)frame=requestAnimationFrame(tick);if(!run&&frame){cancelAnimationFrame(frame);frame=0;start=0}}
function hold(){held=true;sync()}
r.addEventListener('input',()=>{hold();render()});r.addEventListener('pointerdown',hold);r.addEventListener('keydown',hold);
b.hidden=false;b.addEventListener('click',()=>{hold();r.value=r.defaultValue;render()});
document.addEventListener('bso-motion',e=>{live=e.detail;sync()});
new IntersectionObserver(es=>{seen=es[0].isIntersecting;sync()}).observe(r.closest('figure'));
render()})();
