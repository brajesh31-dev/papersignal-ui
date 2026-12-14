// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
// Original procedural artwork. Native controls retain semantic authority.
const W=480,H=254;
const ink='#25372a', steel='#526253', dark='#213027', pale='#f2e2b6', light='#fbf1d5', oak='#96683a', amber='#e0b86d', green='#3b7257';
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
function gradient(c,x1,y1,x2,y2,colors){const g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((p,i)=>g.addColorStop(i/(colors.length-1),p));return g;}
function shape(c,coords,color,stroke,width=1){
 c.beginPath();c.moveTo(coords[0],coords[1]);for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);c.closePath();c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function box(c,x,y,w,h,r,fill,edge){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke();}
}
function line(c,x,y,u,v,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke();}
function ellipse(c,x,y,rx,ry,color,edge){
 c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,2*Math.PI);c.fillStyle=color;c.fill();if(edge){c.lineWidth=1;c.strokeStyle=edge;c.stroke();}
}
function label(c,txt,x,y,size,color=ink){c.fillStyle=color;c.font='700 '+size+'px monospace';c.fillText(txt,x,y);}
function noise(seed){let v=seed>>>0;return()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/2**32;}}
function stockSurface(c,x,y,w,h,darkSide=false){
 box(c,x,y,w,h,2,gradient(c,x,y,x+w,y+h,darkSide?['#a27a4f','#d0a766','#916b46']:[light,'#f1dfb3','#d8bc80']),darkSide?'#896039':'#ba9a62');
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const r=noise(Math.floor(w+h));
 for(let i=0;i<94;i++){c.fillStyle=i%3?'#51391a20':'#fffde781';const a=x+r()*w,b=y+r()*h;c.fillRect(a,b,.3+r()*3,.35+r()*.7);}c.restore();
}
function rail(c,x,y,w,h=16){box(c,x,y,w,h,4,gradient(c,x,y,x,y+h,['#bdc0a0','#697568','#2d4338']),'#526253');line(c,x+3,y+3,x+w-3,y+3,'#d9d6abcc');}
function bolt(c,x,y,r=5){ellipse(c,x,y,r,r,'#26392e','#9fae90');line(c,x-2,y+1,x+2,y-1,'#b8c1a1');}
function workspace(c,k){
 const [title,serial]=theme[k];
 box(c,0,0,W,H,8,gradient(c,0,0,W,H,['#556b52','#2c4536','#1f3228']),'#89977a');
 const r=noise(k.charCodeAt(0)*51);for(let i=0;i<3300;i++){c.fillStyle=i%3?'#dfdcb215':'#0c191346';c.fillRect(1+r()*(W-2),1+r()*(H-2),.3+r()*2,.45);}
 for(let x=20;x<=W-13;x+=12)line(c,x,34,x,38+(x%3===0?3:0),'#b5c8a675');
 line(c,17,224,463,224,'#adb89775');label(c,title,20,23,12,'#e9edbf');label(c,serial,339,23,10,'#cfd6b3');
 bolt(c,17,239);bolt(c,463,239);label(c,'PAPERSIGNAL / PRESS DECK',34,242,9,'#e1ebbf');
}
function fold(s,c){
 const x=clamp(s.x,0,1.04),y=122,h=92;
 ellipse(c,240,187,155,24,'#0e211b80');rail(c,87,167,306,34);bolt(c,105,184);bolt(c,375,184);
 stockSurface(c,105,131,267,38);label(c,'COMPOSITOR’S NOTE',124,151,12);
 const lift=Math.sin(x*Math.PI*.77)*92,bend=x*23;
 c.save();c.translate(0,1);
 shape(c,[102,y+1,373,y+1,373-bend,y-7-lift,102+bend,y-10-lift],gradient(c,0,y-lift,0,y+5,[light,'#d1ad70','#a97c46']),'#d7bc83');
 for(let i=0;i<5;i++)line(c,127+bend*.25, y-lift*.84+i*2,347-bend*.55,y-lift*.83+i*2,i%3?'#96734240':'#f6ecbe80');
 line(c,105,y+2,370,y+2,amber,2);line(c,110,y+6,365,y+6,'#644727a8',2);
 c.restore();for(const bx of [97,376]){rail(c,bx,113,12,19);bolt(c,bx+6,123,4);}
 label(c,x>.55?'HINGE / OPEN':'HINGE / CLOSED',104,216,11,'#d9e7b8');
}
function punch(s,c){
 const n=clamp(s.value||0,0,5),x=clamp(s.x,0,1.08),a=clamp(s.target===0?1-x:x,0,1),hit=Math.sin(a*Math.PI)*22;
 ellipse(c,242,199,164,16,'#10251ea1');rail(c,71,173,338,30);stockSurface(c,87,141,306,36);c.save();c.setLineDash([2,4]);line(c,92,167,386,167,'#716144aa');c.restore();
 for(let i=0;i<5;i++){
  const bx=121+i*59;ellipse(c,bx,154,11,7,i<n?'#1b3029':'#b8955c',i<n?'#ceba82':'#e0c788');if(i<n)ellipse(c,bx+1,155,7,3,'#0c2019');
  const y=94+((i===Math.max(0,n-1))?hit:0);
  rail(c,bx-5,y,10,45);ellipse(c,bx,y+44,7,2,'#d2ceb1');bolt(c,bx,97,3);
 }
 rail(c,77,76,326,22);bolt(c,87,87);bolt(c,393,87);
 label(c,String(n).padStart(2,'0')+' / 05 PUNCHED',101,216,11,'#dee9c1');
}
function tear(s,c){
 const a=clamp(s.x,0,1.06),pin=95,top=116,u=240* a, rise=48*a;
 ellipse(c,240,187,167,25,'#101f1749');rail(c,82,180,317,15);
 stockSurface(c,pin,top,154,58);label(c,'PROOF / KEEP',107,139,12);label(c,'NO. 0181',107,158,10,'#805b32');
 c.save();c.globalAlpha=s.target===1?clamp(1-Math.max(0,a-.62)*2.5,.05,1):1;c.translate(245+u,top-rise);c.rotate(-a*.67);
 stockSurface(c,0,0,145,58);label(c,'TEAR ALONG',11,22,11);label(c,'THE GRAIN',11,39,10,'#805b32');
 c.beginPath();c.moveTo(0,0);for(let i=0;i<10;i++)c.lineTo(i%2?-3:2,i*6.2);c.strokeStyle='#fcf2d3';c.stroke();c.restore();
 c.save();c.setLineDash([2,3]);line(c,245,top,245,top+58,'#604732ad');c.restore();
 label(c,a>.77?'DETACHED':'PERFORATED EDGE',101,216,11,'#dce6bd');
}
function flip(s,c){
 const a=clamp(s.x,-.055,1.055),angle=a*Math.PI,face=Math.cos(angle),depth=Math.sin(angle);
 ellipse(c,241,191,149,21+Math.abs(depth)*3,'#14221cb0');rail(c,104,165,272,26);rail(c,83,75,24,106);rail(c,373,75,24,106);
 const cx=240,cy=128+depth*8,hh=Math.max(3,36*Math.abs(face)),dy=depth*14,cols=face<0?['#9db582','#49785b','#304a38']:[light,'#ebc988','#aa7741'];
 shape(c,[114,cy-hh+dy,366,cy-hh-dy,366,cy+hh-dy+7,114,cy+hh+dy+7],oak,'#473b24');
 shape(c,[114,cy-hh+dy,366,cy-hh-dy,366,cy+hh-dy,114,cy+hh+dy],gradient(c,110,cy-hh,375,cy+hh,cols),'#e7d49c');
 if(hh>13){label(c,face<0?'●  READY':'○  QUEUED',185,cy+6,18,face<0?'#e3e9cf':ink);line(c,126,cy-hh+dy+4,355,cy-hh-dy+4,'#eae6beaa');}
 bolt(c,97,cy);bolt(c,383,cy);label(c,'AXLE / '+String(Math.round(a*180)).padStart(3,'0')+'°',101,216,11,'#dae9be');
}
function receipt(s,c){
 const count=clamp(s.x,0,12);const length=Math.min(95,count*27),bottom=132+length;
 ellipse(c,240,194,157,24,'#13271d99');rail(c,92,88,296,46);rail(c,107,101,266,17);
 const roller=gradient(c,115,82,115,119,['#b4af88','#6a664d','#4d523d','#a7ae89']);
 box(c,115,83,250,24,10,roller,'#9ca482');for(let i=0;i<22;i++)line(c,126+i*11,88,127+i*11,102,'#c9bd8866');
 for(const bx of [105,375])bolt(c,bx,111);
 if(length>=1){const r=4+Math.sin(count)*2;shape(c,[142,118,338,118,331-r,bottom,149+r,bottom],gradient(c,0,118,0,bottom,['#c7ac76','#f8edc9','#e9ce92']),'#a98655');
 c.save();c.beginPath();c.moveTo(146,119);c.lineTo(333,119);c.lineTo(328,bottom);c.lineTo(151,bottom);c.closePath();c.clip();
 label(c,'PAPERSIGNAL DISPATCH',164,135,10);
 const lines=(s.host.getAttribute('lines')||'Order received|Paper stock prepared|Dispatch ready').split('|').map(v=>v.trim()).filter(Boolean).slice(-3);
 for(let i=0;i<Math.ceil(count)&&i<3;i++){let y=155+i*20;label(c,('0'+(i+1)).slice(-2),165,y,9,'#857149');label(c,(lines[i]||'Printed').slice(0,20),184,y,10);}
 c.restore();c.beginPath();c.moveTo(152,bottom);for(let i=0;i<20;i++)c.lineTo(152+i*9,bottom+(i%2?3:0));c.strokeStyle='#ffefcb';c.stroke();}
 rail(c,126,111,228,11);label(c,count>.15?'FEED / '+String(Math.round(s.value||0)).padStart(2,'0'):'FEED / READY',101,216,11,'#dae9be');
}
const painters={fold,punch,tear,flip,receipt};
function kick(s,power=1){
 if(s.mq.matches)return;
 const origin={fold:[240,128],punch:[121+Math.max(0,(s.value||1)-1)*59,153],tear:[245,144],flip:[240,139],receipt:[240,120]}[s.kind];
 const r=noise(++s.seed*243);
 s.particles=Array.from({length:Math.round(6+power*9)},()=>({x:origin[0]+(r()-.5)*56,y:origin[1]+(r()-.5)*13,vx:(r()-.5)*(85+power*55),vy:-r()*72,life:.1+r()*.37,size:1+r()*2}));
}
function render(s){
 const c=s.ctx;c.clearRect(0,0,W,H);c.drawImage(s.base,0,0,W,H);painters[s.kind](s,c);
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
function decorate(host,kind){
 if(mounted.has(host))return;
 const canvas=document.createElement('canvas');canvas.className='press-deck';canvas.width=W*2;canvas.height=H*2;canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return;ctx.scale(2,2);
 const base=document.createElement('canvas');base.width=W;base.height=H;const back=base.getContext('2d');if(!back)return;workspace(back,kind);
 const s={host,kind,ctx,base,target:0,x:0,v:0,value:0,seed:0,visible:true,particles:[],mq:matchMedia('(prefers-reduced-motion: reduce)')};s.draw=()=>render(s);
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
export function mountPressScenes(root=document){
 for(const kind of Object.keys(painters)){for(const node of root.querySelectorAll('paper-'+kind))decorate(node,kind);}
}
