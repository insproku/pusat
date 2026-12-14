(() => {
  const slides=[...document.querySelectorAll(".ip-hero-slide")];
  const dots=[...document.querySelectorAll(".ip-slider-dots button")];
  if(slides.length<2)return;
  let current=0, timer=null;
  const show=(index)=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((s,i)=>s.classList.toggle("is-active",i===current));
    dots.forEach((d,i)=>d.classList.toggle("is-active",i===current));
  };
  const next=()=>show(current+1);
  const prev=()=>show(current-1);
  const start=()=>{stop();timer=setInterval(next,5500)};
  const stop=()=>{if(timer)clearInterval(timer)};
  document.querySelector(".ip-slider-next")?.addEventListener("click",()=>{next();start()});
  document.querySelector(".ip-slider-prev")?.addEventListener("click",()=>{prev();start()});
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>{show(i);start()}));
  const hero=document.querySelector(".ip-hero-slider");
  hero?.addEventListener("mouseenter",stop);
  hero?.addEventListener("mouseleave",start);
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  start();
})();