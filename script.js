const progress=document.querySelector('.progress');
const glow=document.querySelector('.cursor-glow');
const reveals=document.querySelectorAll('.reveal');

window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(window.scrollY/max*100)+'%';
},{passive:true});

if(window.matchMedia('(pointer:fine)').matches){
  window.addEventListener('pointermove',e=>{
    glow.style.left=e.clientX+'px';
    glow.style.top=e.clientY+'px';
  });
}else glow.style.display='none';

const observer=new IntersectionObserver(entries=>{
  entries.forEach((entry,i)=>{
    if(entry.isIntersecting){
      entry.target.style.transitionDelay=(entry.target.dataset.delay||'0ms');
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
reveals.forEach((el,i)=>{el.dataset.delay=(i%5)*70+'ms';observer.observe(el)});
