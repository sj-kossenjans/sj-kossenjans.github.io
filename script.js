const bar=document.querySelector('.bar'),btn=bar.querySelector('.menu');
const close=()=>{bar.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='Menü'};
btn.onclick=()=>{if(bar.classList.contains('open'))return close();bar.classList.add('open');btn.setAttribute('aria-expanded','true');btn.textContent='Schließen'};
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
new IntersectionObserver(([e])=>bar.classList.toggle('scrolled',!e.isIntersecting),{rootMargin:'-60px 0px 0px 0px'}).observe(document.querySelector('h1'));
const active=document.querySelector('.sub [aria-current]');
if(active)active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft;
document.querySelectorAll('.gallery img').forEach(img=>img.onclick=()=>{
  const d=document.createElement('dialog');d.append(img.cloneNode());
  d.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();
});
