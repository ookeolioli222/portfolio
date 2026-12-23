function draw(group,tag,attributes){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,val] of Object.entries(attributes))el.setAttribute(key,val);
 document.getElementById(group).append(el);
}
for(let row=0;row<53;row++){
 const z=row/52,pts=[];
 for(let i=0;i<=135;i++){
  const t=i/135, x=40+t*535+25*z;
  const peak=(center,width)=>Math.exp(-(((t-center)/width)**2));
  const h=184*peak(.41+.13*z,.145)+77*peak(.21,.105)+96*peak(.75-.08*z,.14);
  const y=275+108*z-(1-z**1.7)*h+Math.sin(22*t+z*9)*9+Math.cos(14*t-6*z)*12;
  pts.push(x.toFixed(1)+','+y.toFixed(1));
 }
 draw('terrain','path',{d:'M'+pts.join(' L')+' L'+(575+25*z)+' 425 L'+(40+25*z)+' 425 Z',fill:'#f7f7f4'});
 draw('terrain','polyline',{points:pts.join(' '),fill:'none',stroke:'#182e8c','stroke-width':1.3});
}
for(let i=0;i<27;i++)draw('loops','ellipse',{cx:103+i*5,cy:82,rx:41,ry:65,transform:'rotate('+(i*6-75)+' '+(103+i*5)+' 82)',fill:'none',stroke:'#a4ff99','stroke-width':1.15});
const items=document.querySelectorAll('[data-pl]');
items.forEach(el=>el.dataset.en=el.textContent);
function choose(lang){
 document.documentElement.lang=lang;
 items.forEach(el=>el.textContent=el.dataset[lang]);
 document.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el.lang===lang)));
 document.querySelectorAll('.mountain,#gran').forEach(el=>el.href='../gran-desktop/'+(lang==='pl'?'?lang=pl':''));
 history.replaceState(null,'',location.pathname+(lang==='pl'?'?lang=pl':'')+location.hash);
}
document.querySelectorAll('button').forEach(btn=>btn.onclick=()=>choose(btn.lang));
if(new URL(location.href).searchParams.get('lang')==='pl')choose('pl');
