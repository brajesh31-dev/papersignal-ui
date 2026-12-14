// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
// Original procedural artwork. Native controls retain semantic authority.
const W=480,H=254;
export const ink='#25372a', steel='#526253', dark='#213027', pale='#f2e2b6', light='#fbf1d5', oak='#96683a', amber='#e0b86d', green='#3b7257';
export const springStep=(x,v,target,ms,k=175,d=17)=>{
  let time=Math.max(0,Math.min(64,Number(ms)||0))/1000;
  while(time>0){const dt=Math.min(.006,time);v+=(k*(target-x)-d*v)*dt;x+=v*dt;time-=dt;}
  return [x,v];
};
export const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
export const dragOutcome=(delta,velocity,threshold)=>delta>=threshold||(delta>=threshold*.56&&velocity>.65);
const theme={fold:['FOLDING JIG','STOCK / 90 GSM'],punch:['PUNCH PRESS','DIE / 05'],tear:['PERFORATED STOCK','TEAR FORCE'],flip:['LETTERPRESS SLUG','POSITION / 02'],receipt:['ROLLER FEED','LEAD / RECEIPT']};
const mounted=new WeakMap();
let raf=0,last=0;
const awake=new Set();
function activate(s){awake.add(s);if(!raf)raf=requestAnimationFrame(step)}
function step(now){
  raf=0;const dt=last?now-last:16.7;last=now;
  for(const s of awake){
    if(!s.host.isConnected||!s.visible){awake.delete(s);continue;}
    if(s.mq.matches){s.x=s.target;s.v=0;s.particles=[];s.draw();awake.delete(s);continue}
    const k={fold:155,punch:310,tear:240,flip:142,receipt:120}[s.kind];const damping={fold:17,punch:25,tear:18,flip:15,receipt:19}[s.kind];
    [s.x,s.v]=springStep(s.x,s.v,s.target,dt,k,damping);
    const pdt=Math.min(.037,dt/1e3);s.particles=s.particles.filter(p=>{p.life-=pdt;p.x+=p.vx*pdt;p.y+=p.vy*pdt;p.vy+=144*pdt;return p.life>0});
    const settled=Math.abs(s.x-s.target)<.002&&Math.abs(s.v)<.006&&!s.particles.length;
    if(settled){s.x=s.target;s.v=0;}
    s.draw();
    if(settled)awake.delete(s);
  }
  if(awake.size)raf=requestAnimationFrame(step);else last=0;
}
export function gradient(c,x1,y1,x2,y2,colors){const g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((p,i)=>g.addColorStop(i/(colors.length-1),p));return g;}
export function shape(c,coords,color,stroke,width=1){
 c.beginPath();c.moveTo(coords[0],coords[1]);for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);c.closePath();c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
export function box(c,x,y,w,h,r,fill,edge){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke();}
}
export function line(c,x,y,u,v,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke();}
export function ellipse(c,x,y,rx,ry,color,edge){
 c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,2*Math.PI);c.fillStyle=color;c.fill();if(edge){c.lineWidth=1;c.strokeStyle=edge;c.stroke();}
}
export function label(c,txt,x,y,size,color=ink){c.fillStyle=color;c.font='700 '+size+'px monospace';c.fillText(txt,x,y);}
function noise(seed){let v=seed>>>0;return()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/2**32;}}
export function stockSurface(c,x,y,w,h,darkSide=false){
 box(c,x,y,w,h,2,gradient(c,x,y,x+w,y+h,darkSide?['#a27a4f','#d0a766','#916b46']:[light,'#f1dfb3','#d8bc80']),darkSide?'#896039':'#ba9a62');
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const r=noise(Math.floor(w+h));
 for(let i=0;i<94;i++){c.fillStyle=i%3?'#51391a20':'#fffde781';const a=x+r()*w,b=y+r()*h;c.fillRect(a,b,.3+r()*3,.35+r()*.7);}c.restore();
}
export function rail(c,x,y,w,h=16){box(c,x,y,w,h,4,gradient(c,x,y,x,y+h,['#bdc0a0','#697568','#2d4338']),'#526253');line(c,x+3,y+3,x+w-3,y+3,'#d9d6abcc');}
export function bolt(c,x,y,r=5){ellipse(c,x,y,r,r,'#26392e','#9fae90');line(c,x-2,y+1,x+2,y-1,'#b8c1a1');}
function workspace(c,k){
 const [title,serial]=theme[k];
 box(c,0,0,W,H,8,gradient(c,0,0,W,H,['#556b52','#2c4536','#1f3228']),'#89977a');
 const r=noise(k.charCodeAt(0)*51);for(let i=0;i<3300;i++){c.fillStyle=i%3?'#dfdcb215':'#0c191346';c.fillRect(1+r()*(W-2),1+r()*(H-2),.3+r()*2,.45);}
 for(let x=20;x<=W-13;x+=12)line(c,x,34,x,38+(x%3===0?3:0),'#b5c8a675');
 line(c,17,224,463,224,'#adb89775');label(c,title,20,23,12,'#e9edbf');label(c,serial,339,23,10,'#cfd6b3');
 bolt(c,17,239);bolt(c,463,239);label(c,'PAPERSIGNAL / PRESS DECK',34,242,9,'#e1ebbf');
}
function kick(s,power=1){
 if(s.mq.matches)return;
 const origin={fold:[240,128],punch:[121+Math.max(0,(s.value||1)-1)*59,153],tear:[245,144],flip:[240,139],receipt:[240,120]}[s.kind];
 const r=noise(++s.seed*243);
 s.particles=Array.from({length:Math.round(6+power*9)},()=>({x:origin[0]+(r()-.5)*56,y:origin[1]+(r()-.5)*13,vx:(r()-.5)*(85+power*55),vy:-r()*72,life:.1+r()*.37,size:1+r()*2}));
}
function render(s){
 const c=s.ctx;c.clearRect(0,0,W,H);c.drawImage(s.base,0,0,W,H);s.painter(s,c);
 for(const p of s.particles){c.globalAlpha=clamp(p.life*2.7,0,1);c.fillStyle='#f2dda0';c.fillRect(p.x,p.y,p.size,p.size*.75);}c.globalAlpha=1;
}
function sendTo(s,target,value,contact=true){
 s.target=target;s.value=value;if(contact)kick(s);if(!s.visible){s.x=target;s.v=0;s.draw();return}activate(s);
}
const EVENT_MAP={
 fold:['fold',d=>[Number(d.open),d.open]],
 punch:['punch',d=>[1,d.value]],
 tear:['tear',d=>[Number(d.removed),d.removed]],
 flip:['flip',d=>[Number(d.ready),d.ready]],
 receipt:['receipt',d=>[d.count,d.count]],
};
export function mountPressScene(host,kind,painter){
 if(mounted.has(host))return;
 const canvas=document.createElement('canvas');canvas.className='press-deck';canvas.width=W*2;canvas.height=H*2;canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return;ctx.scale(2,2);
 const base=document.createElement('canvas');base.width=W;base.height=H;const back=base.getContext('2d');if(!back)return;workspace(back,kind);
 const s={host,kind,painter,ctx,base,target:0,x:0,v:0,value:0,seed:0,visible:true,particles:[],mq:matchMedia('(prefers-reduced-motion: reduce)')};s.draw=()=>render(s);
 if(kind==='punch')s.value=Number(host.querySelector('input')?.value)||0;
 const [eventName,map]=EVENT_MAP[kind];
 let motionPhase=false;
 host.addEventListener('paper:'+eventName,({detail})=>{
   const [value,data]=map(detail);
   if(kind==='punch'){motionPhase=!motionPhase;s.v+=motionPhase?2.8:-3.0;sendTo(s,motionPhase?1:0,data);}
   else sendTo(s,value,data);
 });
 const eo=new MutationObserver(()=>{if(!host.isConnected){awake.delete(s);observer?.disconnect();eo.disconnect();}});
 eo.observe(host.parentNode,{childList:true});
 const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(([e])=>{s.visible=e.isIntersecting;if(s.visible){s.x=s.target;s.v=0;s.draw();}else awake.delete(s);}):null;observer?.observe(canvas);
 let drag=null;
 if(['fold','tear','flip'].includes(kind)){
  canvas.classList.add('press-deck-grab');
  const axis=kind==='fold'?'y':'x';
  const pos=e=>axis==='y'?-e.clientY:e.clientX;
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;const start=pos(e);drag={id:e.pointerId,start,last:start,time:performance.now(),v:0,value:s.target};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const q=pos(e),now=performance.now();drag.v=(q-drag.last)/Math.max(8,now-drag.time);drag.time=now;drag.last=q;
   const span=(axis==='y'?canvas.clientHeight:canvas.clientWidth)*.45;
   const c=clamp(Math.abs(q-drag.start)/Math.max(span,20),0,1);
   sendTo(s,drag.value===1?1-c:c,drag.value,false);
  });
  const end=(e,commit)=>{if(!drag||drag.id!==e.pointerId)return;const prev=drag;drag=null;const span=(axis==='y'?canvas.clientHeight:canvas.clientWidth)*.45;
   const accept=commit&&dragOutcome(Math.abs(pos(e)-prev.start),Math.abs(prev.v),Math.max(24,span*.43));
   if(accept)host.querySelector(kind==='fold'?'summary':'button')?.click();else sendTo(s,prev.value,prev.value,false);
  };
  canvas.addEventListener('pointerup',e=>end(e,true));canvas.addEventListener('pointercancel',e=>end(e,false));canvas.addEventListener('lostpointercapture',e=>end(e,false));
 }
 host.prepend(canvas);mounted.set(host,s);s.draw();
}