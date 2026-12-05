
(()=>{
const hdr=document.querySelector('header');
addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>20),{passive:true});
const menu=document.getElementById('menu'),burger=document.querySelector('.burger');
burger&&burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
document.querySelectorAll('.tab[data-t]').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab[data-t]').forEach(x=>x.setAttribute('aria-selected','false'));
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  t.setAttribute('aria-selected','true');document.getElementById(t.dataset.t).classList.add('active');
}));
document.querySelectorAll('.tab[data-f]').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab[data-f]').forEach(x=>x.setAttribute('aria-selected','false'));t.setAttribute('aria-selected','true');
  const f=t.dataset.f;document.querySelectorAll('#posts .post').forEach(p=>{p.hidden=!(f==='*'||p.dataset.cat===f)});
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('[data-count]').forEach(el=>{
  const end=+el.dataset.count,start=end>1000?end-29:0;let t0;
  const run=ts=>{t0??=ts;const p=Math.min((ts-t0)/1400,1);el.textContent=Math.round(start+(end-start)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(run)};
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){requestAnimationFrame(run);o.disconnect()}}).observe(el);
});
const lb=document.getElementById('lb');
document.querySelectorAll('.gallery figure').forEach(f=>f.addEventListener('click',()=>{lb.querySelector('img').src=f.querySelector('img').src;lb.classList.add('open')}));
lb&&lb.addEventListener('click',()=>lb.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb&&lb.classList.remove('open')});
const sl=[...document.querySelectorAll('.hero-slides img')];
if(sl.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let i=0;const next=()=>{sl[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on');setTimeout(next,+sl[i].dataset.hold||5000)};
  setTimeout(next,+sl[0].dataset.hold||5000);
}
const form=document.getElementById('form');
form&&form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').style.display='block'});
})();
