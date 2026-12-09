(function(){
  var nav=document.getElementById('nav'),burger=document.getElementById('burger'),links=document.getElementById('menuLinks');
  function onScroll(){nav.classList.toggle('solid',window.scrollY>60&&!links.classList.contains('open'))}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  function toggle(open){
    links.classList.toggle('open',open);burger.classList.toggle('open',open);
    nav.classList.toggle('menu-open',open);burger.setAttribute('aria-expanded',open);
    document.body.style.overflow=open?'hidden':'';onScroll();
  }
  burger.addEventListener('click',function(){toggle(!links.classList.contains('open'))});
  links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){toggle(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});

  // menu tabs
  var tabs=document.querySelectorAll('.tabs button'),panels=document.querySelectorAll('.panel');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(b){b.classList.toggle('on',b===t);b.setAttribute('aria-selected',b===t)});
    panels.forEach(function(p){p.classList.toggle('on',p.id===t.dataset.tab)});
  })});

  // scroll reveal
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
    })},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
  }else els.forEach(function(el){el.classList.add('in')});

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
