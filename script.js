const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el=>io.observe(el));
const nav=document.getElementById('nav'),bar=document.getElementById('bar'),para=document.getElementById('para');
addEventListener('scroll',()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
nav.classList.toggle('scrolled',y>20);bar.style.width=(y/h*100)+'%';
const r=para.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)para.style.transform=`scale(1.1) translateY(${(r.top-innerHeight/2)*-.06}px)`},{passive:true});
document.querySelectorAll('.count').forEach(c=>{const t=+c.dataset.to;const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();let n=0;const s=setInterval(()=>{n+=Math.ceil(t/30);if(n>=t){n=t;clearInterval(s)}c.textContent=n},40)});o.observe(c)});
document.querySelectorAll('.faq').forEach(f=>f.querySelector('button').addEventListener('click',()=>{
const a=f.querySelector('.ans'),open=f.classList.toggle('open');a.style.maxHeight=open?a.scrollHeight+'px':'0'}));
const sl=[...document.querySelectorAll('.slide')];let i=0;
setInterval(()=>{sl[i].classList.replace('opacity-100','opacity-0');sl[i].classList.add('translate-y-4');i=(i+1)%sl.length;sl[i].classList.replace('opacity-0','opacity-100');sl[i].classList.remove('translate-y-4')},5000);
const lb=document.getElementById('lb');
document.querySelectorAll('.gal').forEach(g=>g.addEventListener('click',()=>{lb.querySelector('img').src=g.querySelector('img').src;lb.classList.replace('hidden','flex')}));
lb.addEventListener('click',()=>lb.classList.replace('flex','hidden'));