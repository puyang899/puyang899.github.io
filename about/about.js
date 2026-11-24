/* About page redesign: shared behaviour (hero sky, panel slide-up, reveal, world map) */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement;

  /* ---- hero sky: twinkling stars + soft city bokeh + rare shooting star ---- */
  var hero=document.querySelector('.ab-hero'),cv=hero&&hero.querySelector('canvas');
  if(cv){
    var cx=cv.getContext('2d'),W=0,H=0,DPR=Math.min(2,devicePixelRatio||1),stars=[],bokeh=[],shoot=null,nextShoot=MONO?1500:4000,falls=[],vis=true;
    var MONO=hero.classList.contains('mono'),COL=MONO?['255,255,255','255,255,255','255,255,255','255,255,255']:['255,255,255','199,168,255','255,154,213','126,242,195'];
    function seed(){
      W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);
      var n=Math.round(W*H/5200);stars=[];
      for(var i=0;i<n;i++){var y=Math.pow(Math.random(),1.6)*H*.62;
        stars.push({x:Math.random()*W,y:y,r:Math.random()*1.1+.25,b:Math.random()*.55+.2,s:Math.random()*1.6+.4,p:Math.random()*6.28,c:Math.random()<.82?0:(1+(Math.random()*2|0))});}
      bokeh=[];var m=MONO?0:Math.round(W/70);
      for(var j=0;j<m;j++)bokeh.push({x:Math.random()*W,y:H*(.45+Math.random()*.4),r:Math.random()*16+6,a:Math.random()*.16+.05,s:Math.random()*.5+.15,p:Math.random()*6.28,c:Math.random()<.5?'255,190,120':(Math.random()<.5?'199,168,255':'255,154,213'),vx:(Math.random()-.5)*.06});
    }
    function frame(t){
      if(vis){
        cx.clearRect(0,0,W,H);
        for(var i=0;i<stars.length;i++){var s=stars[i],w=Math.sin(t/1000*s.s+s.p),a=MONO?Math.min(1,s.b*(.25+.75*(w*.5+.5))*1.35+(w>.94?(w-.94)*9:0)):s.b*(.55+.45*w);
          cx.fillStyle='rgba('+COL[s.c]+','+a.toFixed(3)+')';cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.283);cx.fill();
          if((MONO?s.r>.8:s.r>1.1)&&a>.55){cx.fillStyle='rgba('+COL[s.c]+','+(a*.18).toFixed(3)+')';cx.beginPath();cx.arc(s.x,s.y,s.r*3.2,0,6.283);cx.fill();}}
        cx.globalCompositeOperation='lighter';
        for(var j=0;j<bokeh.length;j++){var b=bokeh[j],al=b.a*(.5+.5*Math.sin(t/1000*b.s+b.p));if(!RM){b.x+=b.vx;if(b.x<-30)b.x=W+30;if(b.x>W+30)b.x=-30;}
          var g=cx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);g.addColorStop(0,'rgba('+b.c+','+al.toFixed(3)+')');g.addColorStop(1,'rgba('+b.c+',0)');
          cx.fillStyle=g;cx.beginPath();cx.arc(b.x,b.y,b.r,0,6.283);cx.fill();}
        if(!RM){
          if(!MONO){
          if(!shoot&&t>nextShoot){shoot={x:Math.random()*W*.7+W*.1,y:Math.random()*H*.25+20,t0:t};}
          if(shoot){var k=(t-shoot.t0)/900;if(k>1){shoot=null;nextShoot=t+7000+Math.random()*7000;}else{
            var x2=shoot.x+k*220,y2=shoot.y+k*80,gr=cx.createLinearGradient(x2-90,y2-33,x2,y2);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,'+(.8*Math.sin(k*3.14)).toFixed(3)+')');
            cx.strokeStyle=gr;cx.lineWidth=1.2;cx.beginPath();cx.moveTo(x2-90,y2-33);cx.lineTo(x2,y2);cx.stroke();}}
          }else{
            if(t>nextShoot&&falls.length<2){var an=(.35+Math.random()*.45)*(Math.random()<.5?1:-1),sp=160+Math.random()*200;
              falls.push({x:W*(.08+Math.random()*.84),y:H*(.03+Math.random()*.3),dx:Math.sin(an)*sp,dy:Math.cos(an)*sp*.55+sp*.45,len:90+Math.random()*90,d:800+Math.random()*700,a:.6+Math.random()*.3,t0:t});
              nextShoot=t+1800+Math.random()*3000;}
            for(var f=falls.length-1;f>=0;f--){var F=falls[f],q=(t-F.t0)/F.d;if(q>1){falls.splice(f,1);continue;}
              var e=q*(2-q),hx=F.x+F.dx*e,hy=F.y+F.dy*e,m=Math.hypot(F.dx,F.dy),ux=F.dx/m,uy=F.dy/m,L=F.len*Math.min(1,q*3),al2=F.a*Math.sin(q*3.1416);
              var g2=cx.createLinearGradient(hx-ux*L,hy-uy*L,hx,hy);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(1,'rgba(255,255,255,'+al2.toFixed(3)+')');
              cx.strokeStyle=g2;cx.lineWidth=1.4;cx.beginPath();cx.moveTo(hx-ux*L,hy-uy*L);cx.lineTo(hx,hy);cx.stroke();
              cx.fillStyle='rgba(255,255,255,'+(al2*.9).toFixed(3)+')';cx.beginPath();cx.arc(hx,hy,1.2,0,6.283);cx.fill();cx.fillStyle='rgba(255,255,255,'+(al2*.25).toFixed(3)+')';cx.beginPath();cx.arc(hx,hy,4,0,6.283);cx.fill();}
          }
        }
        cx.globalCompositeOperation='source-over';
      }
      if(!RM)requestAnimationFrame(frame);
    }
    seed();addEventListener('resize',function(){seed();if(RM)frame(0)});
    if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
    requestAnimationFrame(frame);
  }

  /* ---- scroll: hero dims, glass panel slides up, timeline fill ---- */
  var panel=document.querySelector('.ab-panel'),tl=document.querySelector('.ab-tl'),foot=document.querySelector('.ab-foot'),raf=0;
  function onScroll(){raf=0;
    var vh=innerHeight,y=scrollY;
    if(hero){var p=Math.min(1,Math.max(0,y/(hero.offsetHeight*.8)));hero.style.setProperty('--p',p.toFixed(3));}
    if(panel&&!RM){var r=panel.getBoundingClientRect(),q=Math.min(1,Math.max(0,(vh-r.top)/(vh*.55)));panel.style.setProperty('--q',q.toFixed(3));}
    if(foot&&!RM){var fr=foot.getBoundingClientRect(),fq=Math.min(1,Math.max(0,(vh-fr.top)/Math.min(fr.height,vh*.85)));foot.style.setProperty('--f',fq.toFixed(3));}
    if(tl){var b=tl.getBoundingClientRect(),f=Math.min(1,Math.max(0,(vh*.6-b.top)/b.height));tl.style.setProperty('--tl',f.toFixed(3));
      tl.querySelectorAll('.ab-co').forEach(function(c){c.classList.toggle('on',c.getBoundingClientRect().top<vh*.6)});}
  }
  addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(onScroll)},{passive:true});
  addEventListener('resize',onScroll);onScroll();
  if(RM&&panel)panel.style.setProperty('--q',1);

  /* ---- reveal on scroll ---- */
  var rv=[].slice.call(document.querySelectorAll('[data-rv]'));
  if(RM||!('IntersectionObserver'in window))rv.forEach(function(e){e.classList.add('in')});
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)});}

  /* ---- count-up stats ---- */
  document.querySelectorAll('[data-count]').forEach(function(el){
    var to=+el.getAttribute('data-count'),suf=el.getAttribute('data-suf')||'';
    if(RM||!('IntersectionObserver'in window)){el.textContent=to+suf;return;}
    el.textContent='0'+suf;
    var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();
      (function st(t){var k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e)+suf;if(k<1)requestAnimationFrame(st)})(t0);});
    o.observe(el);
  });

  /* ---- world map ---- */
  var VB={x:28,y:6,w:314,h:112};
  function P(lon,lat){return[lon+180,78-lat]}
  var C={
    yn:{n:'Yunnan',s:'Hometown',ll:P(102.71,25.04),lb:'bl',k:'edu'},
    nj:{n:'Nanjing',s:'Southeast University',ll:P(118.8,32.06),lb:'t',k:'edu'},
    hk:{n:'Hong Kong',s:'PolyU',ll:P(114.17,22.32),lb:'br',k:'edu'},
    pr:{n:'Princeton',s:'Siemens',ll:P(-74.66,40.35),lb:'bc'},
    sh:{n:'Shanghai',s:'IBM Cloud',ll:P(121.47,31.23),lb:'r'},
    au:{n:'Austin',s:'IBM Design',ll:P(-97.74,30.27),lb:'b'},
    sf:{n:'San Francisco',s:'Adobe',ll:P(-122.42,37.77),lb:'l'},
    ny:{n:'New York',s:'Adobe',ll:P(-74.0,40.71),lb:'tc',k:'now'}
  };
  var ROUTE=['nj','hk','pr','sf','ny'];
  function arc(a,b){var x1=a[0],y1=a[1],x2=b[0],y2=b[1],d=Math.hypot(x2-x1,y2-y1),mx=(x1+x2)/2,my=(y1+y2)/2-Math.min(44,d*.3);
    return 'M'+x1.toFixed(1)+' '+y1.toFixed(1)+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1);}
  document.querySelectorAll('[data-map]').forEach(function(box){
    box.classList.add('ab-map');
    var ns='http://www.w3.org/2000/svg',arcs='',runs='';
    for(var i=1;i<ROUTE.length;i++){var d=arc(C[ROUTE[i-1]].ll,C[ROUTE[i]].ll);
      arcs+='<path class="arc" pathLength="1" d="'+d+'" style="transition-delay:'+(.35+i*.42).toFixed(2)+'s"/>';
      runs+='<path class="arc-run" pathLength="1" d="'+d+'" style="animation-delay:'+(-i*.75).toFixed(2)+'s"/>';}
    box.innerHTML='<svg viewBox="'+VB.x+' '+VB.y+' '+VB.w+' '+VB.h+'" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><defs>'+
      '<linearGradient id="abArcGrad" x1="0" x2="1"><stop offset="0" stop-color="#ff9ad5"/><stop offset=".5" stop-color="#c7a8ff"/><stop offset="1" stop-color="#7ef2c3"/></linearGradient>'+
      '<radialGradient id="abDotGrad" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c7a8ff"/><stop offset="1" stop-color="#c7a8ff" stop-opacity="0"/></radialGradient>'+
      '<radialGradient id="abSpot" r=".5"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
      '<mask id="abHiMask"><rect x="0" y="0" width="360" height="140" fill="#000"/>'+
      '<circle cx="'+C.ny.ll[0]+'" cy="'+C.ny.ll[1]+'" r="34" fill="url(#abSpot)"/><circle cx="'+C.sh.ll[0]+'" cy="'+C.sh.ll[1]+'" r="26" fill="url(#abSpot)"/><circle cx="'+C.sf.ll[0]+'" cy="'+C.sf.ll[1]+'" r="22" fill="url(#abSpot)"/></mask></defs>'+
      '<path class="dots" d="'+(window.WORLD_DOTS||'')+'"/>'+
      '<path class="dots" style="stroke:#c7a8ff;opacity:.5" mask="url(#abHiMask)" d="'+(window.WORLD_DOTS||'')+'"/>'+
      arcs+runs+'</svg>';
    var legend='<ul class="ab-map-legend">';
    Object.keys(C).forEach(function(k,i){var c=C[k],el=document.createElement('div');
      el.className='ab-pin'+(c.k?' '+c.k:'');el.dataset.city=k;
      el.style.left=((c.ll[0]-VB.x)/VB.w*100)+'%';el.style.top=((c.ll[1]-VB.y)/VB.h*100)+'%';el.style.setProperty('--d',(i*.4)+'s');
      el.innerHTML='<i></i><span class="lb '+c.lb+'">'+c.n+'<small>'+c.s+'</small></span>';box.appendChild(el);
      legend+='<li class="'+(c.k||'')+'"><b>'+c.n+'</b> · '+c.s+'</li>';});
    box.insertAdjacentHTML('afterend',legend+'</ul>');
    var order=['yn','nj','hk','pr','sh','au','sf','ny'];
    function go(){box.classList.add('in');order.forEach(function(k,i){setTimeout(function(){var p=box.querySelector('.ab-pin[data-city="'+k+'"]');p&&p.classList.add('on')},RM?0:300+i*420)});
      setTimeout(function(){box.classList.add('done')},RM?0:4300);}
    if(RM||!('IntersectionObserver'in window))go();
    else{var mo=new IntersectionObserver(function(es){if(es[0].isIntersecting){mo.disconnect();go()}},{threshold:.35});mo.observe(box);}
  });
  /* hovering anything with data-city highlights matching pins */
  document.querySelectorAll('[data-city]:not(.ab-pin)').forEach(function(el){
    var ks=el.getAttribute('data-city').split(' ');
    function set(on){ks.forEach(function(k){document.querySelectorAll('.ab-pin[data-city="'+k+'"]').forEach(function(p){p.classList.toggle('hot',on)})})}
    el.addEventListener('mouseenter',function(){set(true)});el.addEventListener('mouseleave',function(){set(false)});
    el.addEventListener('focusin',function(){set(true)});el.addEventListener('focusout',function(){set(false)});
  });

  /* ---- rotating word (option C) ---- */
  var rot=document.querySelector('[data-rotate]');
  if(rot&&!RM){var words=rot.getAttribute('data-rotate').split('|'),wi=0;
    setInterval(function(){rot.classList.add('out');setTimeout(function(){wi=(wi+1)%words.length;rot.textContent=words[wi];rot.classList.remove('out')},380)},2600);}
})();

