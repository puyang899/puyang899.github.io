(function(){
  var cards=[].slice.call(document.querySelectorAll(".thumb"));
  if(!cards.length)return;

  cards.forEach(function(c){
    var cta=document.createElement("span");cta.className="t-cta";cta.textContent="View case study \u2192";
    c.querySelector(".thumb-inner").appendChild(cta);
  });

  // Reveal when scrolled into view, and reset once the card drops back below the screen
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting)e.target.classList.add("in");
      else if(e.boundingClientRect.top>(e.rootBounds?e.rootBounds.height*.5:0))e.target.classList.remove("in");
    });
  },{threshold:.15,rootMargin:"0px 0px -8% 0px"});
  cards.forEach(function(c){io.observe(c)});
})();
