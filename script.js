document.addEventListener('DOMContentLoaded',()=>{
  /* Header shadow */
  const hdr=document.getElementById('mhdr');
  window.addEventListener('scroll',()=>hdr?.classList.toggle('shadow',scrollY>30),{passive:true});

  /* Hamburger */
  const hbg=document.getElementById('hbg'),mn=document.getElementById('mn');
  hbg?.addEventListener('click',()=>{const o=mn.classList.toggle('open');hbg.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';});
  document.getElementById('mc')?.addEventListener('click',closeNav);
  mn?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));

  /* Reveal */
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');}}),{threshold:.08});
  document.querySelectorAll('.rv,.rvl,.rvr').forEach(el=>obs.observe(el));

  /* Counters */
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target,t=+el.dataset.t,s=el.dataset.s||'+';
    let n=0,step=t/65;
    (function u(){n=Math.min(n+step,t);el.textContent=Math.floor(n)+s;if(n<t)requestAnimationFrame(u);})();
    co.unobserve(el);
  }),{threshold:.5});
  document.querySelectorAll('[data-t]').forEach(el=>co.observe(el));

  /* Slider */
  initSlider();
});

function closeNav(){
  const mn=document.getElementById('mn'),hbg=document.getElementById('hbg');
  mn?.classList.remove('open');hbg?.classList.remove('open');document.body.style.overflow='';
}

function initSlider(){
  const sl=document.querySelectorAll('.slide'),dt=document.querySelectorAll('.sdot');
  if(!sl.length)return;
  let cur=0,tmr=setInterval(nx,6000);
  function go(n){sl[cur].classList.remove('active');dt[cur]?.classList.remove('active');cur=(n+sl.length)%sl.length;sl[cur].classList.add('active');dt[cur]?.classList.add('active');}
  function nx(){go(cur+1);}
  function rst(){clearInterval(tmr);tmr=setInterval(nx,6000);}
  document.getElementById('sn')?.addEventListener('click',()=>{go(cur+1);rst();});
  document.getElementById('sp')?.addEventListener('click',()=>{go(cur-1);rst();});
  dt.forEach(d=>d.addEventListener('click',()=>{go(+d.dataset.i);rst();}));
  let tx=0;
  const hw=document.querySelector('.hero-wrap');
  hw?.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
  hw?.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>45){go(dx<0?cur+1:cur-1);rst();}},{passive:true});
}

function submitForm(){
  const n=document.getElementById('fName')?.value.trim();
  const p=document.getElementById('fPhone')?.value.trim();
  const s=document.getElementById('fSubject')?.value;
  const m=document.getElementById('fMessage')?.value.trim();
  const msg=document.getElementById('fmsg');
  if(!n||!p||!s||!m){
    if(msg){msg.className='fmsg err';msg.style.display='block';msg.innerHTML='<i class="fas fa-exclamation-circle"></i> Please fill all required fields.';}
    return;
  }
  if(msg){msg.className='fmsg ok';msg.style.display='block';msg.innerHTML='<i class="fas fa-check-circle"></i> Thank you! We will contact you shortly within 24 hours.';}
  ['fName','fPhone','fEmail','fSubject','fMessage','fStudent','fDob','fGender','fVillage'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  setTimeout(()=>{if(msg)msg.style.display='none';},6000);
}
