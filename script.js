window.addEventListener('load', ()=>{
  document.body.classList.add('loaded');
  AOS.init({once:true,easing:'ease-in-out',duration:700,offset:100});
  
  gsap.utils.toArray('.shape').forEach((el,i)=>{
    const dir = (i%2===0)? 1:-1;
    gsap.to(el,{
      y: 20 * dir,
      rotation: 6 * dir,
      duration: 8 + i*2,
      repeat: -1,
      yoyo:true,
      ease: 'sine.inOut'
    });
  });
  
  const milestones = document.querySelectorAll('[data-tl]');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        gsap.fromTo(e.target,{opacity:0,scale:0.94,y:10},{opacity:1,scale:1,y:0,duration:.6,ease:'back.out(1.1)'});
        obs.unobserve(e.target);
      }
    })
  },{threshold:.4});
  milestones.forEach(m=>obs.observe(m));
});

const header = document.getElementById('pageHeader');
window.addEventListener('scroll', ()=>{
  if(window.scrollY>20) header.classList.add('scrolled'); 
  else header.classList.remove('scrolled');
});

document.querySelectorAll('.faq .item').forEach(item=>{
  const q = item.querySelector('[data-action="toggle"]');
  const a = item.querySelector('.a');
  const chev = item.querySelector('.chev i');
  
  q.addEventListener('click', ()=>{
    const open = a.classList.toggle('open');
    if(open){
      a.style.maxHeight = a.scrollHeight + 'px';
      gsap.to(chev,{rotate:180,duration:.28,ease:'power2.out'});
    } else {
      a.style.maxHeight = 0;
      gsap.to(chev,{rotate:0,duration:.28,ease:'power2.out'});
    }
  });
});

document.querySelectorAll('.cta').forEach(btn=>{
  btn.addEventListener('mouseenter', ()=> gsap.to(btn,{scale:1.03,duration:.18}))
  btn.addEventListener('mouseleave', ()=> gsap.to(btn,{scale:1,duration:.18}))
});

const timelineWrap = document.querySelector('.timeline-wrap');
timelineWrap.addEventListener('wheel', (e)=>{
  if(Math.abs(e.deltaX) < Math.abs(e.deltaY)){
    e.preventDefault();
    timelineWrap.scrollLeft += e.deltaY;
  }
},{passive:false});

document.querySelectorAll('.track').forEach((card,i)=>{
  card.addEventListener('mousemove', e=>{
    const rX = (e.offsetX - card.clientWidth/2)/30;
    const rY = (e.offsetY - card.clientHeight/2)/40;
    card.style.transform = `perspective(800px) rotateX(${ -rY }deg) rotateY(${ rX }deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', ()=>card.style.transform = 'translateY(0)');
});

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});

document.querySelectorAll('.faq .q').forEach(q=>{
  q.setAttribute('tabindex',0);
  q.addEventListener('keydown', e=>{ 
    if(e.key === 'Enter' || e.key === ' ') q.click(); 
  });
});


/*newly added */

const navToggle = document.querySelector("nav");
const navList = document.querySelector("nav ul");

navToggle.addEventListener("click", () => {
  navList.classList.toggle("open");
});
