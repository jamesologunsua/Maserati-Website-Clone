/* ---------------- NAVBAR SHOW/HIDE + SCROLL BLUR ---------------- */
(function(){
  const header = document.getElementById('siteHeader');
  let lastY = window.scrollY; let ticking=false;

  const onScroll = ()=>{
    const y = window.scrollY;
    // blur after hero passes 10% of viewport height
    if(y > window.innerHeight * 0.10) header.classList.add('scrolled'); else header.classList.remove('scrolled');

    // hide on scroll down, show on scroll up
    if(y > lastY && y > 80){ header.classList.add('hide'); header.classList.remove('show'); }
    else { header.classList.remove('hide'); header.classList.add('show'); }
    lastY = y;
  }
  window.addEventListener('scroll', ()=>{ if(!ticking){ window.requestAnimationFrame(()=>{ onScroll(); ticking=false}); ticking=true }});
})();

/* ---------------- MOBILE MENU ---------------- */
(function(){
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const close = document.getElementById('mobileClose');

  btn.addEventListener('click', ()=>{ menu.classList.add('open'); menu.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; });
  close.addEventListener('click', ()=>{ menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); document.body.style.overflow=''; });

  // close when clicking outside links (optional)
  menu.addEventListener('click', (e) =>{
    if (e.target===menu) {
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden','true');
      document.body.style.overflow='';
    }
  });
  
})();

/* ---------------- HERO VIDEO PLAY/PAUSE ---------------- */
(function(){
  const video = document.getElementById('heroVideo');
  const btn = document.getElementById('playPauseBtn');
  const icon = document.getElementById('playPauseIcon');

  // keep icon state in sync
  function updateIcon(){ if(video.paused){ icon.className='fa fa-play'; btn.setAttribute('aria-pressed','true'); } else { icon.className='fa fa-pause'; btn.setAttribute('aria-pressed','false'); }}

  btn.addEventListener('click', ()=>{
    if(video.paused){ video.play(); } else { video.pause(); }
    updateIcon();
  });

  // update if user interacts directly with video (tap etc)
  video.addEventListener('play', updateIcon);
  video.addEventListener('pause', updateIcon);
})();

/* ---------------- GALLERY (center + buttons + keyboard) ---------------- */
(function(){
  const gallery = document.getElementById('gallery');
  const items = Array.from(gallery.querySelectorAll('.gallery-item'));
  const prev = document.getElementById('gPrev');
  const next = document.getElementById('gNext');
  let index = 0;

  // compute center scrollLeft for item
  function centerFor(i){
    const el = items[i];
    const galleryRect = gallery.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const currentScroll = gallery.scrollLeft;

    return Math.round(currentScroll + (elRect.left - galleryRect.left) - ((galleryRect.width - elRect.width)/2));
  }

  // animate scroll with easing
  function animateTo(target, duration=600){
    const start = gallery.scrollLeft; const change = target - start; const startTime = performance.now();
    function step(now){
      const t = Math.min((now - startTime)/duration,1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      gallery.scrollLeft = start + change * eased;
      if(t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function setActive(i){ items.forEach(it => it.classList.remove('active')); items[i].classList.add('active'); }

  function go(i){ index = (i + items.length) % items.length; setActive(index); animateTo(centerFor(index)); }

  prev.addEventListener('click', ()=> go(index - 1));
  next.addEventListener('click', ()=> go(index + 1));

  // keyboard arrows
  window.addEventListener('keydown', (e)=>{ if(e.key==='ArrowLeft') go(index-1); if(e.key==='ArrowRight') go(index+1); });

  // on resize or load, ensure centered
  window.addEventListener('load', ()=>{ setTimeout(()=>{ go(0); },80); });
  window.addEventListener('resize', ()=>{ setTimeout(()=>{ go(index); },120); });

  // click on item to center it
  items.forEach((it,i)=> it.addEventListener('click', ()=> go(i)));

})();

/* ---------------- SLIDESHOW (autoplay + progress + manual controls) ---------------- */
(function(){
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');
  const bar = document.getElementById('progressBar');
  let idx = 0; let duration = 5500; let raf; let startTime=null; let playing=true;

  function show(i){ slides.forEach(s=>s.classList.remove('active')); slides[i].classList.add('active'); }

  function resetProgress(){ bar.style.width='0%'; startTime = performance.now(); }

  function tick(now){ if(!startTime) startTime = now; const elapsed = now - startTime; const p = Math.min(elapsed / duration, 1); bar.style.width = (p*100)+'%'; if(p>=1){ nextSlide(); } else { raf = requestAnimationFrame(tick); } }

  function nextSlide(){ idx = (idx+1) % slides.length; show(idx); resetProgress(); if(raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function prevSlide(){ idx = (idx-1+slides.length)%slides.length; show(idx); resetProgress(); if(raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }

  next.addEventListener('click', ()=>{ nextSlide(); });
  prev.addEventListener('click', ()=>{ prevSlide(); });

  // pause on hover
  const container = document.querySelector('.slideshow');
  container.addEventListener('mouseenter', ()=>{ playing=false; if(raf) cancelAnimationFrame(raf); });
  container.addEventListener('mouseleave', ()=>{ if(!playing){ playing=true; startTime=null; raf = requestAnimationFrame(tick); } });

  // start
  show(idx); resetProgress(); raf = requestAnimationFrame(tick);

})();
