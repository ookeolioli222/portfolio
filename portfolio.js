const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const motion=$('#motion'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
const modal=$('dialog'), player=$('dialog video'), preview=$('.mountain video');
const panel=$('.mountain .art'), poster=$('.mountain img');
let pic='Desktop.jpg',seen=false;
for(let i=0;i<34;i++){
 const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
 for(const [k,v] of Object.entries({cx:200,cy:120,rx:173,ry:58+i,fill:'none',stroke:'#9affd1','stroke-opacity':0.48,'stroke-width':0.9,transform:'rotate('+(i-17)*2.1+' 200 120)'})) e.setAttribute(k,v);
 $('#loops').append(e);
}
for(let n=0;n<56;n++){
 const e=document.createElement('i');
 e.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*5+'s';
 $('.stars').append(e);
}
function sync(){
 const play=seen && !paused && !modal.open && !document.hidden && pic==='Desktop.jpg' && !navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType||'');
 if(play){
  if(!preview.hasAttribute('src'))preview.src='media/reel.mp4';
  preview.muted=true; preview.loop=true;
  preview.play().catch(()=>panel.classList.remove('playing'));
 }else{
  preview.pause();panel.classList.remove('playing');
 }
}
preview.onplaying=()=>panel.classList.add('playing');
new IntersectionObserver(([entry])=>{seen=entry.intersectionRatio>.15;sync()},{threshold:[0,.16]}).observe(panel);
function label(){
 const pl=document.documentElement.lang==='pl';
 motion.title=paused?(pl?'Włącz animacje':'Enable animations'):(pl?'Zatrzymaj animacje':'Pause animations');
 motion.setAttribute('aria-label',motion.title);
 motion.textContent=paused?'▶':'Ⅱ';
 $('.close').setAttribute('aria-label',pl?'Zamknij':'Close');
 panel.setAttribute('aria-label',pl?'Odtwórz nagranie Grań':'Play Grań recording');
}
function setMotion(value){
 paused=value;
 document.body.classList.toggle('paused',paused);
 label();sync();
}
setMotion(paused);
motion.onclick=()=>setMotion(!paused);
reduced.onchange=()=>setMotion(reduced.matches);
document.onvisibilitychange=()=>{document.body.classList.toggle('away',document.hidden);sync()};
const items=all('[data-pl]');
items.forEach(el=>el.dataset.en=el.textContent);
function choose(lang){
 document.documentElement.lang=lang;
 items.forEach(el=>el.textContent=el.dataset[lang]);
 all('.language button').forEach(el=>el.setAttribute('aria-pressed',String(el.lang===lang)));
 all('#gran,.caption a').forEach(el=>el.href='../gran-desktop/'+(lang==='pl'?'?lang=pl':''));
 history.replaceState(null,'',location.pathname+(lang==='pl'?'?lang=pl':'')+location.hash);
 label();
}
all('.language button').forEach(btn=>btn.onclick=()=>choose(btn.lang));
if(new URL(location.href).searchParams.get('lang')==='pl')choose('pl');
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting){
   entry.target.classList.remove('wait');entry.target.classList.add('in');
   observer.unobserve(entry.target);
  }
 }
},{rootMargin:'0px 0px 35px'});
all('article').forEach(el=>{el.classList.add('wait');observer.observe(el)});
all('[data-filter]').forEach(btn=>btn.onclick=()=>{
 const key=btn.dataset.filter;
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
 all('article').forEach(el=>{
  el.hidden=key!=='all' && el.dataset.type!==key;
  if(!el.hidden && !paused)el.animate([{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420});
 });
 progress();
});
all('[data-pic]').forEach(btn=>btn.onclick=()=>{
 pic=btn.dataset.pic;poster.src='media/'+pic;
 all('[data-pic]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 if(!paused)poster.animate([{opacity:.2},{opacity:1}],{duration:500});
 sync();
});
all('[data-film]').forEach(btn=>btn.onclick=()=>{
 modal.showModal();sync();
 player.src='../gran-desktop/Desktop.mp4';
 player.play().catch(()=>{});
});
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{player.pause();player.removeAttribute('src');player.load();sync()};
const art=$('.portrait');
$('.hero').onpointermove=e=>{
 if(paused || e.pointerType!=='mouse')return;
 art.style.setProperty('--x',(e.clientX/innerWidth-.5)*16+'px');
 art.style.setProperty('--y',(e.clientY/innerHeight-.5)*14+'px');
};
const bar=$('.progress');
function progress(){bar.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
progress();
const mark=$('#monogram');
if(mark) for(let n=0;n<63;n++){
 const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
 for(const [key,value] of Object.entries({cx:200+Math.cos(n*.1)*23,cy:200+Math.sin(n*.1)*21,rx:75+15*Math.cos(n*.1),ry:145+10*Math.sin(n*.1),fill:'none',stroke:'url(#tint)','stroke-width':1.32,opacity:.88,transform:'rotate('+(28+Math.sin(n*.1)*30)+' 200 200)'}))ring.setAttribute(key,value);
 mark.append(ring);
}
