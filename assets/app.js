document.documentElement.classList.add('js');
(function(){
  var d=document, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var burger=d.getElementById('burger'), nav=d.getElementById('nav');
  if(burger&&nav){
    burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));nav.classList.toggle('open',!o);burger.setAttribute('aria-label',o?'Otvori meni':'Zatvori meni')});
    nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
  }
  var items=[].slice.call(d.querySelectorAll('.rv'));
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    items.forEach(function(el){io.observe(el)});
  }else{items.forEach(function(el){el.classList.add('in')})}

  var f=d.getElementById('bookform');
  if(f){
    var dt=f.querySelector('input[type=date]');
    if(dt){var n=new Date(),p=function(x){return x<10?'0'+x:''+x};dt.min=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var err=d.getElementById('bookerr');
      var req=[].slice.call(f.querySelectorAll('[required]'));
      var bad=req.filter(function(i){return !String(i.value).trim()});
      if(bad.length){err.hidden=false;bad[0].focus();return}
      err.hidden=true;
      var ok=d.getElementById('bookok');ok.classList.add('show');
      var s=f.querySelector('button[type=submit]');if(s){s.disabled=true;s.style.opacity='.55';s.style.cursor='default'}
    });
  }

})();
