/* Telas e profundidade da mesa (index.html) */
(() => {
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,p=document.querySelector('.hero--mesa');
const imgs=[...document.querySelectorAll('#monitor img')];let i=0;
const sinal=window.diaszSinal;
if(!calmo){const t=setInterval(()=>{imgs[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on');document.getElementById('nome').textContent=imgs[i].dataset.n},3200);sinal?.addEventListener('abort',()=>clearInterval(t))}
const r=document.getElementById('rola'),ri=r.querySelector('img');
const fim=()=>r.style.setProperty('--fim',-Math.max(0,r.offsetHeight-r.parentElement.offsetHeight)+'px');
ri.complete?fim():ri.onload=fim;addEventListener('resize',fim,{signal:sinal});
const mover=(x,y)=>{p.style.setProperty('--x',x.toFixed(2));p.style.setProperty('--y',y.toFixed(2))};
if(!calmo){addEventListener('pointermove',e=>mover(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),{signal:sinal});
addEventListener('scroll',()=>mover(0,Math.min(1,scrollY/200)),{passive:true,signal:sinal})}
})();
