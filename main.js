(function(){
  var burger=document.getElementById('burger'), nav=document.getElementById('navlinks');
  if(burger&&nav){burger.addEventListener('click',function(){nav.classList.toggle('open');});}

  var items=document.querySelectorAll('.reveal');
  if(items.length){
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
      },{rootMargin:'0px 0px -8% 0px',threshold:0.05});
      items.forEach(function(el){io.observe(el);});
    } else { items.forEach(function(el){el.classList.add('in');}); }
  }

  var btns=document.querySelectorAll('.fbtn'), tiles=document.querySelectorAll('.gal-item');
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.remove('active');});
      b.classList.add('active');
      var f=b.getAttribute('data-f');
      tiles.forEach(function(t){
        t.classList.toggle('hidden', f!=='all' && t.getAttribute('data-sec')!==f);
      });
    });
  });
})();
