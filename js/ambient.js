/* Margin studies · A single ink, sampled anew as the owl moves.
 * The study canvas contains a tonal field only. The visible canvas draws
 * small squares, broken type, and the same network that seeds the particles.
 * Load with defer, alongside the site's original main.js.
 */
(() => {
  'use strict';
  const canvas=document.querySelector('.hero-net');
  if(!canvas || document.querySelector('[data-ambient]'))return;
  const g=canvas.getContext('2d');
  if(!g)return;
  // Release the old selector before the site's DOMContentLoaded initializer.
  canvas.classList.remove('hero-net');
  canvas.dataset.ambient='ink';
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='position:fixed;inset:0;display:block;pointer-events:none!important;user-select:none;z-index:-1;contain:strict;';
  document.body.style.isolation='isolate';
  document.body.prepend(canvas);
  const paper=document.createElement('canvas'), W=320,H=232;
  paper.width=W;paper.height=H;
  const m=paper.getContext('2d',{willReadFrequently:true});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI,abs,hypot,min,max,floor,round}=Math, TAU=2*PI;
  const mix=(a,b,u)=>a+(b-a)*u;
  const clamp=v=>min(1,max(0,v));
  const ease=t=>(t=clamp(t),t*t*(3-2*t));
  const range=(a,b)=>mix(a,b,Math.random());
  const envelope=(t,a,b,c,d)=>ease((t-a)/(b-a))*ease((d-t)/(d-c));
  const shades=Array.from({length:256},(_,i)=>'rgb('+i+','+i+','+i+')');
  function paint(path,tone,stroke=0){
    if(typeof path==='string')path=new Path2D(path);
    if(stroke){m.strokeStyle=shades[round(tone)];m.lineWidth=stroke;m.stroke(path)}
    else{m.fillStyle=shades[round(tone)];m.fill(path)}
  }
  function dot(x,y,rx,ry,ink,angle=0){
    m.fillStyle=shades[round(ink)];
    m.beginPath();m.ellipse(x,y,rx,ry,angle,0,TAU);m.fill();
  }
  // A taper with a curved centreline. Used for the small engraved details.
  function quill(x,y,tx,ty,r,bend,ink){
    const dx=tx-x,dy=ty-y,len=hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
    const path=new Path2D();
    path.moveTo(x,y);
    path.bezierCurveTo(x+.3*dx+nx*(r+bend),y+.3*dy+ny*(r+bend),
      tx-dx*.14+nx*(r*.65+bend),ty-dy*.14+ny*(r*.65+bend),tx,ty);
    path.bezierCurveTo(tx-dx*.12+nx*(bend-r*.65),ty-dy*.12+ny*(bend-r*.65),
      x+dx*.4+nx*(bend-r),y+dy*.4+ny*(bend-r),x,y);
    paint(path,ink);
  }
  function hash(n){
    n=Math.imul(n^(n>>>16),0x7feb352d);
    n=Math.imul(n^(n>>>15),0x846ca68b);
    return ((n^(n>>>16))>>>0)/4294967296;
  }

  // Barn owl, seen obliquely. Two banks of independently articulated
  // remiges pivot from the wrist. The inner vanes follow the elbow.
  function wing(side,beat,lag,bank){
    m.save();m.translate(158,107);
    const far=side>0;
    m.scale(side*(far ? .94 : 1),1);
    const ybank=bank*side;
    const elbow=-23+beat*24+ybank*21, wrist=-45+beat*54+ybank*36;
    const tip=-63+(beat*.66+lag*.34)*92+ybank*52;
    const reach=1-.125*beat*beat;
    const shoulder=new Path2D();
    shoulder.moveTo(0,-10);
    shoulder.bezierCurveTo(34,-27,51,elbow-22,78,wrist-11);
    shoulder.quadraticCurveTo(109,wrist-12,124*reach,tip+2);
    shoulder.lineTo(102*reach,tip+38);
    shoulder.bezierCurveTo(75,wrist+48,32,elbow+56,4,27);
    paint(shoulder,far?161:186);
    // Rounded, slightly parted tips. Fine stripes cut across the leading vanes.
    const tips=[[139,0],[145,9],[147,20],[146,31],[142,42],[137,51],[130,58],[121,64],[112,70],[103,75]];
    for(let i=tips.length-1;i>=0;i--){
      const u=i/9;
      const tx=tips[i][0]*reach,ty=tip+tips[i][1]*(1-.33*abs(beat))-u*(tip-wrist)*.7;
      const x=71-i*1.8,y=wrist-10+u*26;
      const dx=tx-x,dy=ty-y;
      quill(x,y,tx,ty,11+u*3,4+lag*5,199-27*u+16*cos(i*3));
      quill(x+6,y+4,tx-3,ty,2.7,4+lag*5,111);
      for(let j=0;j<3;j++){
        const f=.49+j*.17;
        dot(x+dx*f,y+dy*f+2,2,4.7,136+24*sin(i),Math.atan2(dy,dx));
      }
    }
    for(let i=11;i>=0;i--){
      const u=i/11,x=12+61*u,y=mix(-4,wrist-7,u);
      const middle=sin(PI*u);
      const ty=mix(38,wrist+56,u)+11*middle-19*beat*middle;
      const tx=x+5+u*24-12*middle;
      quill(x,y,tx,ty,11,4,166+18*cos(i*3));
      quill(x+2,y+4,tx,ty-4,1.6,2,97);
      dot(mix(x,tx,.83),mix(y,ty,.83),3,2.4,99);
    }
    for(let row=0;row<3;row++){
      for(let j=11;j>=0;j--){
        const u=j/11;
        const x=13+u*76,y=mix(-14,wrist-14,u)-7*sin(PI*u);
        const yy=y+43-11*row+(wrist-elbow)*u*.15+3*sin(j*5);
        quill(x-5,y,x+4+u*10,yy,12,2,132-20*row+37*sin(j*1.8+row));
        dot(x+3+u*8,yy-6,2,2.7,210);
      }
    }
    m.restore();
  }

  function owlForm(t,pose){
    const {beat,lag,bank}=pose;
    m.save();m.translate(0,4-beat*6+max(0,-beat*75+abs(bank)*53-39));
    for(let j=-3;j<=3;j++){
      const x=152+j*9, y=182-j*j*1.6;
      quill(156+j*2,123,x,y,11,-2,167+(j%2)*21);
      dot(x, y-8,3,1.4,99);
    }
    wing(1,beat,lag,bank);
    wing(-1,beat,lag,bank);
    // Tucked feet and pale, stippled breast
    paint('M129 101 C134 80 180 75 190 102 Q189 145 161 157 Q145 159 138 140 Q129 123 129 101Z',112);
    paint('M131 94 Q129 141 150 150 L138 124 L150 132 L138 99Z',180);
    quill(176,107,153,152,18,4,71);
    for(let i=0;i<36;i++){
      const x=140+hash(i+87)*37,y=115+hash(102+i)*29;
      if(hypot(x-157,y-116)<28)quill(x,y,x+1,y+3.7,1.7,0,191);
    }
    m.translate(165+sin(t*.71)*3,101+cos(t*.8)*1.8);
    m.rotate(.085+bank*.12);
    paint('M-27 -3 C-25 -32 19 -33 25 -8 Q32 12 5 26 Q-24 20 -27 -3Z',183);
    paint('M1 -10 C15 -23 25 -13 22 2 Q18 14 6 21 Q-8 17 -18 6 C-30 -13 -10 -24 1 -10Z',69);
    paint('M-16 -3 Q-3 -13 4 -2 Q10 -12 21 -6 Q11 -4 6 6 L4 12 L1 4Z',144);
    dot(-7,-1,3.6,4,244);dot(13,-2,3.1,3.7,250);
    quill(3,2,6,15,4,-1,230);
    for(let i=0;i<15;i++)dot(-17+hash(i+4)*32,-20+hash(i+33)*6,1.1,1.7,101);
    m.restore();
  }

  // Dot screen. The lattice stays locked to the travelling subject, not the
  // viewport. A cell keeps its grain and its source node during each visit.
  const grain=Float32Array.from({length:65536},(_,i)=>hash(i+193));
  let ink='#4b2e6b',width=0,height=0,dpr=1,small=false,clock=0;
  let nodes=[],sources=[],visit,areas={},layoutDirty=true;
  const pointer={x:0,y:0,live:false};
  
  // Preserve crisp counters even on a 1x display.
  function mark(x,y,z,symbol,alpha){
    g.globalAlpha=min(.39,alpha);
    x=round(x*dpr)/dpr;y=round(y*dpr)/dpr;
    if(symbol<.79 || z<1.5){
      g.fillRect(x,y,z,z);
    }else if(symbol<.86){
      g.fillRect(x,y,z,.82);g.fillRect(x,y+z-.75,z,.75);
    }else if(symbol<.935){
      g.fillRect(x,y,1,1);g.fillRect(x,y+z-.7,1,.83);
    }else{
      g.fillRect(x,y+.45*z,z,.72);g.fillRect(x+.45*z,y,.74,z);
    }
  }
  function sample(pose,t,cx,cy,scale,progress,dir,seed){
    m.clearRect(0,0,W,H);
    owlForm(t,pose);
    const d=m.getImageData(0,0,W,H).data;
    const spacing=scale<.68?2:3;
    const step=spacing/scale, sx=158, sy=111;
    const breath=.98+.055*sin(t*1.38);
    const floorInk=.049;
    g.fillStyle=ink;
    for(let row=0,j=1;j<H;row++,j+=step){
      const iy=floor(j);
      for(let col=0,i=1;i<W;col++,i+=step){
        const ix=floor(i), at=4*(iy*W+ix);
        const volume=d[at+3]/255;
        if(!volume)continue;
        const k=(row*233+col+seed)&16383;
        const r=grain[k], q=grain[k+16384], h=grain[k+32768], rune=grain[k+49152];
        const light=d[at]/255;
        const edge=ix<4||ix>W-5||iy<4||iy>H-5||
          !d[at+3-4*4] || !d[at+3+4*4] || !d[at+3-4*W*4] || !d[at+3+4*W*4];
        if(r>min(.99,.76+light*.32)-(edge ? .06:0))continue;
        let x=cx+dir*(i-sx)*scale, y=cy+(j-sy)*scale;
        const pulse=sin(t*.97+ix*.05+iy*.071);
        let fade=1;
        const fleck=grain[((row>>1)*173+(col>>1)+seed)&16383];
        let a=(floorInk+light*.128+.163*light*light)*(.68+.38*q+.46*fleck)*volume*breath;
        if(light>.82 && q>.6)a*=1.18;
        let z=min(2.86,spacing*(.57+.33*light+.17*q));
        const release=(edge ? .32:.062);
        if(h<release){
          // Loosen only a fraction of the cells, so that the silhouette holds.
          const drift=ease((.53+.46*sin(t*1.19+q*41+row*.09)-h/release)*1.15);
          x+=drift*(dir*(r*81-58)+pulse*8);
          y+=drift*(q-.62)*86;
          fade*=1-drift*.61;z*=1-drift*.32;
        }
        if(progress<1){
          const order=.24*r+.19*q+.13*iy/H;
          const lock=ease((progress-order)/(1-order));
          if(lock<.018)continue;
          if(sources.length){
            const a0=sources[floor(h*sources.length)],loose=1-lock;
            x=mix(x,a0.px,loose*loose)+(r-.5)*122*loose+22*pulse*loose;
            y=mix(y,a0.py,loose*loose)+(q-.5)*108*loose+18*sin(t+h*22)*loose;
          }
          fade*=lock;z*=.6+.4*lock;
        }
        if(pointer.live){
          const dx=pointer.x-x,dy=pointer.y-y,near=max(0,1-hypot(dx,dy)/94);
          x+=near*dx*.10;y+=near*dy*.10;fade*=1+.26*near;
        }
        mark(x,y,z,rune,fade*a);
      }
    }
    g.globalAlpha=1;
  }


  // A small, feathered occupancy map lets the same violet fall away behind
  // lines of text. It is updated on scroll/resize, never by reading page pixels.
  const veil=document.createElement('canvas'),vg=veil.getContext('2d');
  const selectors=[
    ['.hero-bio:not(.lang-hidden), .pub-body, .news-item, .expandable-header, .expandable-content.open, .partners, #map, .stats-grid',.79],
    ['.sidebar-id, .sidebar-icons a span, .sidebar-email-text, .hero-keywords>span, .section-title, .pub-year, .motto p, .tagline, .hero-eyebrow',.69],
    ['.sidebar-avatar, .topbar, footer',.93]
  ];
  function measure(){
    layoutDirty=false;
    const w=document.documentElement.clientWidth,h=innerHeight;
    small=w<=820;
    const style=getComputedStyle(document.documentElement);
    ink=style.getPropertyValue('--primary').trim()||'#4b2e6b';
    if(width!==w||height!==h||min(2,devicePixelRatio)!==dpr){
      dpr=min(2,devicePixelRatio||1);
      width=w;height=h;
      canvas.width=round(w*dpr);canvas.height=round(h*dpr);
      canvas.style.width=w+'px';canvas.style.height=h+'px';
      g.setTransform(dpr,0,0,dpr,0,0);
      veil.width=Math.ceil(w/5);veil.height=Math.ceil(h/5);
      const count=min(88,max(18,round(w*h/(small?15400:18000))));
      nodes=Array.from({length:count},(_,i)=>({
        x:w*hash(i*9+71),y:h*hash(i*7+2),u:0,v:0,r:.9+2.45*hash(616+i),a:hash(i+45)*TAU
      }));
      sources=[];
      if(visit){visit.cx=visit.cy=null;}
    }
    vg.clearRect(0,0,veil.width,veil.height);
    vg.filter='blur(1.9px)';
    const range=document.createRange();
    for(const [selector,opacity] of selectors){
      vg.globalAlpha=small && opacity===.79 ? .57 : opacity;
      for(const el of document.querySelectorAll(selector)){
        let r=el.getBoundingClientRect();
        if(!r.height||r.bottom<0||r.top>h)continue;
        if(el.matches('.tagline, .hero-eyebrow, .motto p, .section-title')){
          range.selectNodeContents(el);r=range.getBoundingClientRect();
        }
        vg.fillRect((r.left-6)/5,(r.top-6)/5,(r.width+12)/5,(r.height+12)/5);
      }
    }
    const box=s=>document.querySelector(s)?.getBoundingClientRect();
    const intro=box('.hero-bio:not(.lang-hidden)'),shelf=box('.sidebar-icons'),quote=box('.motto');
    const edge=box('.sidebar');
    areas={intro,shelf,quote,edge};
  }

  function net(dt){
    const link=small?109:158;
    g.strokeStyle=g.fillStyle=ink;
    g.lineWidth=.8;
    for(let i=0;i<nodes.length;i++){
      const p=nodes[i];
      let ax=0,ay=0;
      if(pointer.live){
        const dx=pointer.x-p.x,dy=pointer.y-p.y,weight=max(0,1-hypot(dx,dy)/181);
        ax=dx*weight*.54;ay=dy*weight*.54;
      }
      // Gentle attraction with a damped return to a drifting home.
      const k=1-Math.exp(-2.7*dt);
      p.u+=k*(ax-p.u);p.v+=k*(ay-p.v);
      p.px=p.x+sin(clock*.17+p.a)*19+p.u;p.py=p.y+cos(clock*.14+p.a)*16+p.v;
      for(let j=0;j<i;j++){
        const q=nodes[j],dx=p.px-q.px,dy=p.py-q.py;
        if(abs(dx)>link||abs(dy)>link)continue;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d>=link)continue;
        g.globalAlpha=.176*(1-d/link);
        g.beginPath();g.moveTo(p.px,p.py);g.lineTo(q.px,q.py);g.stroke();
      }
      const proximity=pointer.live?max(0,1-hypot(p.px-pointer.x,p.py-pointer.y)/181):0;
      if(proximity){
        g.globalAlpha=.29*proximity;
        g.beginPath();g.moveTo(p.px,p.py);g.lineTo(pointer.x,pointer.y);g.stroke();
      }
      g.globalAlpha=.120+.049*sin(clock*.4+p.a)+.21*proximity;
      g.beginPath();g.arc(p.px,p.py,p.r+1.1*proximity,0,TAU);g.fill();
      for(let j=0;j<4;j++){
        const s=p.a*11+j*7.82+clock*.19,d=7+(j+1)*4.7+5*sin(clock*.38+i);
        g.globalAlpha=.046+j*.013;
        g.fillRect(p.px+d*cos(s),p.py+d*sin(s),1+j*.18,1+j*.18);
      }
    }
    g.globalAlpha=1;
  }

  // Local twilight shortens the quiet interval before the next flight.
  function dusk(){
    const now=new Date(), h=now.getHours()+now.getMinutes()/60;
    return 1-ease((h-5)/2.5)+ease((h-16.5)/3);
  }
  function nextVisit(first=false){
    const pause=first?0:mix(range(5,9),range(.6,2.4),dusk());
    const start=first?-(reduced.matches?3.45:1.72):clock+pause;
    visit={start,duration:range(11.8,14.8),seed:floor(range(0,16384)),
      dir:-1,beatAt:range(3.2,5.8),bank:range(.27,.6),wing:range(.8,1.1)};
    sources=[];
  }
  function visitor(){
    if(!visit)nextVisit(true);
    const v=visit;
    if(v.quietUntil!=null){
      if(clock>v.quietUntil)nextVisit();
      return;
    }
    const t=clock-v.start;
    if(t>v.duration){
      // Keep the original time between flights and sample dusk again at
      // its end, so the flight cadence also stays the same across twilight.
      const rest=range(1.2,3.8), duration=mix(range(16,19),range(12,15),dusk());
      visit={quietUntil:clock+rest+duration};
      sources=[];
      return;
    }
    if(t<0)return;
    const u=t/v.duration;
    const progress=envelope(t,0,2.7,v.duration-2.85,v.duration);
    if(progress<.01)return;
    const {intro,quote,shelf}=areas;
    const scale=small?min(.71,width/590):min(.97,max(.73,width/1510));
    const span=scale*276;
    // On narrow layouts use the open side of the name card or the motto.
    const card=small && shelf && shelf.top>147;
    const gap=width-(intro?.right||width);
    const footnote=quote&&quote.top>height*.31&&quote.top<height-60&&gap<span*.82;
    const sky=quote&&intro&&intro.bottom<0;
    const targetY=card?shelf.top-64:footnote?quote.top+48:height*(small ? .41 : .29);
    let tx=width-span*.56-(small?43:145)*(u-.21);
    let ty=min(height-86,max(small?110:159,targetY))+(small?29:94)*(u-.5)+12*sin(u*PI*1.6);
    if(!small && (sky || (width<1090 && !footnote))){
      tx=(areas.edge?.left||0)+189-99*u;
      ty=height*.72-56*u+12*sin(PI*u);
    }
    if(v.cx==null){v.cx=tx;v.cy=ty;}
    const follow=reduced.matches?1:1-Math.exp(-min(.1,max(0,clock-(v.last??clock)))*7);
    const cx=v.cx=mix(v.cx,tx,follow),cy=v.cy=mix(v.cy,ty,follow);
    v.last=clock;
    const q=(t-v.beatAt)/v.wing;
    const feather=s=>envelope(s,-.6,.04,1.35,2.07)*(.26-.63*cos(3.65*s));
    const pose={bank:v.bank*cos(u*3.25)+.11*sin(t*.92),beat:feather(q),lag:feather(q-.24)};
    if(!sources.length){
      const dist=p=>hypot(p.x-cx,p.y-cy);
      sources=nodes.slice().sort((a,b)=>dist(a)-dist(b)).slice(0,6);
    }
    sample(pose,t,cx,cy,scale,progress,v.dir,v.seed);
  }

  let raf=0,previous=0;
  function wake(){
    if(!document.hidden && !raf)raf=requestAnimationFrame(tick);
  }
  function tick(now){
    raf=0;
    if(document.hidden)return;
    const dt=previous?min(.09,(now-previous)/1000):0;
    if(previous && dt<.031 && !layoutDirty){wake();return}
    previous=now;
    if(layoutDirty)measure();
    if(!reduced.matches)clock+=dt;
    g.clearRect(0,0,width,height);
    net(reduced.matches?0:dt);
    visitor();
    g.globalCompositeOperation='destination-out';
    g.drawImage(veil,0,0,width,height);
    g.globalCompositeOperation='source-over';
    if(!reduced.matches)wake();
  }
  function invalidate(){layoutDirty=true;wake()}
  function suspend(){cancelAnimationFrame(raf);raf=previous=0;pointer.live=false}
  function resume(){suspend();if(reduced.matches)visit=null;invalidate()}
  function leave(){pointer.live=false}
  addEventListener('pointermove',e=>{
    if(!reduced.matches && e.pointerType!=='touch'){
      pointer.x=e.clientX;pointer.y=e.clientY;pointer.live=true;
    }
  },{passive:true});
  addEventListener('blur',leave);
  document.addEventListener('pointerleave',leave);
  document.addEventListener('visibilitychange',resume);
  addEventListener('pageshow',resume);
  addEventListener('pagehide',suspend);
  addEventListener('scroll',invalidate,{passive:true,capture:true});
  addEventListener('resize',invalidate);
  document.addEventListener('transitionend',invalidate);
  if(reduced.addEventListener)reduced.addEventListener('change',resume);
  else reduced.addListener(resume);
  document.fonts?.ready.then(invalidate);
  const mutation=new MutationObserver(invalidate);
  for(const el of [document.documentElement,document.body]){
    mutation.observe(el,{attributes:true,attributeFilter:['class','style','lang','data-theme']});
  }
  if(window.ResizeObserver){
    const ro=new ResizeObserver(invalidate);
    document.querySelectorAll('.hero,.content,.sidebar,.topbar,.accordion,.pubs-section').forEach(el=>ro.observe(el));
  }
  invalidate();
})();
