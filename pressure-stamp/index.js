// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
const template = `<style>:host{display:block;min-width:0;background:#23362b;color:#f5ead0;border-radius:12px;padding:.8rem;box-sizing:border-box}*{box-sizing:border-box}#help{margin:0 0 .6rem;font:.9rem/1.4 system-ui;color:#f5ead0}.control{display:block;position:relative;padding:0;overflow:hidden;border:1px solid #819278;border-radius:11px;background:#2c4235;width:100%;touch-action:none;cursor:grab;text-align:initial}.control:active{cursor:grabbing}.control:focus-visible,.reset:focus-visible{outline:3px solid #e5f5ad;outline-offset:4px}canvas{display:block;width:100%;aspect-ratio:1.75;pointer-events:none}.tools{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin-top:1rem;flex-wrap:wrap}.reset{background:transparent;color:#f5ead0;border:1px solid #85927b;border-radius:4px;padding:.53rem .8rem;font:700 .95rem system-ui;cursor:pointer}output{font:700 .9rem system-ui;color:#e5f5ad}label{font:600 .87rem system-ui;display:flex;align-items:center;gap:.45rem}input{accent-color:#e5f5ad}</style><p id="help">Drag down and release, or press Enter to stamp.</p><button class="control" type="button" id="control" aria-describedby="help" aria-label="Apply stamp"><canvas width="1050" height="600" aria-hidden="true"></canvas></button><div class="tools"><output id="state" role="status">Ready to stamp</output><label><input id="motion" type="checkbox"> Reduce motion</label><button class="reset" type="button" id="reset">Reset</button></div>`;
export function registerPressureStamp(registry=globalThis.customElements, Base=globalThis.HTMLElement) {
  if(!registry || !Base || registry.get('paper-pressure-stamp')) return;
  class PressureStamp extends Base {
    connectedCallback() {
      if(this._dispose) return;
      const root=this.shadowRoot??this.attachShadow({mode:'open'});
      root.innerHTML=template;
      this._dispose=mount(root,this);
    }
    disconnectedCallback(){ this._dispose?.();this._dispose=null; }
  }
  registry.define('paper-pressure-stamp',PressureStamp);
}
function mount(root,host){
const abort=new AbortController();const signal=abort.signal;
const button=root.querySelector('#control'),cv=root.querySelector('canvas'),ctx=cv.getContext('2d');
const status=root.querySelector('#state'),toggle=root.querySelector('#motion'),reset=root.querySelector('#reset');
const pref=matchMedia('(prefers-reduced-motion: reduce)');toggle.checked=pref.matches;
if(!ctx){button.disabled=true;status.textContent='Canvas is unavailable';return ()=>abort.abort();}
const W=600,H=343;ctx.scale(cv.width/W,cv.height/H);
const initial={x:300,y:100,a:-.075};const target={...initial};let p={...initial,vx:0,vy:0,va:0};
let active=null,start=null,prev=null,speed=0,results=[],particles=[],squash=0,frame=0,last=0,hit=null,clickBlocked=0;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));const reduced=()=>toggle.checked||pref.matches;
function rng(seed){let x=seed|0;return()=>{x=(Math.imul(x,1664525)+1013904223)|0;return(x>>>0)/4294967296}}
function rounded(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function box(x,y,w,h,r,fill,stroke){rounded(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}}
const table=document.createElement('canvas');table.width=600;table.height=343;const t=table.getContext('2d');
const g=t.createLinearGradient(0,0,600,343);g.addColorStop(0,'#405743');g.addColorStop(1,'#21342a');t.fillStyle=g;t.fillRect(0,0,W,H);
const rnd=rng(19);
for(let i=0;i<7500;i++){t.fillStyle=i%2?'#f8edd00a':'#10190e17';t.fillRect(rnd()*W,rnd()*H,1+rnd()*2,1);}
for(let x=26;x<=W-26;x+=22){t.fillStyle='#c9dc9e47';t.fillRect(x,20,1,6);t.fillRect(x,H-26,1,6);}
const stock=document.createElement('canvas');stock.width=1050;stock.height=600;
const paperCtx=stock.getContext('2d');paperCtx.scale(stock.width/W,stock.height/H);
function paintStock(ctx){
 const box=(x,y,w,h,r,fill,stroke)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}};
 const rounded=(x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);};
 ctx.save();ctx.translate(300,230);ctx.rotate(-.045);
 ctx.shadowColor='#111b15ab';ctx.shadowBlur=18;ctx.shadowOffsetY=12;
 box(-188,-67,376,139,3,'#f1dfb0');ctx.shadowColor='transparent';box(-190,-72,380,140,3,'#f7ebcc','#e5ce98');
 ctx.save();rounded(-190,-72,380,140,3);ctx.clip();
 const rand=rng(29);for(let i=0;i<2200;i++){ctx.fillStyle=i%2?'#ffffff35':'#795d2520';ctx.fillRect((rand()-.5)*380,(rand()-.5)*140,rand()*2.4+.4,.85);}
 ctx.strokeStyle='#a29165';ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(-173,43);ctx.lineTo(173,43);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#5e6343';ctx.font='700 12px monospace';ctx.fillText('DISPATCH PROOF / 014',-170,-44);ctx.font='26px Georgia';ctx.fillText('Field notes',-171,-8);
 ctx.fillStyle='#978b68';for(let i=0;i<3;i++)ctx.fillRect(-171,8+i*8,110-i*14,1);
 ctx.font='10px monospace';ctx.fillText('PAPERSIGNAL PRESS',-170,58);ctx.restore();ctx.restore();
}
paintStock(paperCtx);
function imprint(mark){
 const {x,y,a,power,seed}=mark;ctx.save();ctx.translate(x,y);ctx.rotate(a);
 const r=rng(seed);ctx.globalAlpha=.72+power*.22;ctx.strokeStyle='#2a6545';ctx.lineWidth=3.1;rounded(-76,-24,152,48,5);ctx.stroke();ctx.lineWidth=1;rounded(-69,-17,138,34,3);ctx.stroke();
 ctx.font='900 26px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#21573d';ctx.fillText('SAVED',0,0);
 for(let i=0;i<180;i++){ctx.fillStyle=i%2?'#f5e9c575':'#24624440';ctx.fillRect((r()-.5)*146,(r()-.5)*46,1+r()*2,1);}
 ctx.restore();
}
function tool(){
 ctx.save();ctx.translate(p.x,p.y+squash*9);ctx.rotate(p.a);
 ctx.scale(1+squash*.12,1-squash*.13);ctx.shadowColor='#0e19119c';ctx.shadowBlur=14;ctx.shadowOffsetY=10;
 box(-84,25,168,20,4,'#282e25');ctx.shadowColor='transparent';box(-78,36,156,11,3,'#365e45');
 let wood=ctx.createLinearGradient(-75,0,75,0);wood.addColorStop(0,'#9d683b');wood.addColorStop(.45,'#e2af69');wood.addColorStop(1,'#af7843');box(-83,14,166,23,5,wood,'#693d29');
 ctx.strokeStyle='#7947296b';ctx.lineWidth=.7;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-73,19+i*3);ctx.bezierCurveTo(-19,17+i*3,32,22+i*2,74,18+i*3);ctx.stroke();}
 box(-19,-17,38,33,7,'#a66a42','#704324');box(-39,-41,78,32,15,wood,'#704324');
 ctx.fillStyle='#304630';ctx.textAlign='center';ctx.font='800 10px monospace';ctx.fillText('P S',0,-21);ctx.restore();
}
function draw(){ctx.drawImage(table,0,0);ctx.drawImage(stock,0,0,W,H);for(const mark of results)imprint(mark);
 for(const q of particles){ctx.globalAlpha=clamp(q.life*2,0,1);ctx.fillStyle=q.c;ctx.fillRect(q.x,q.y,q.s,q.s);}ctx.globalAlpha=1;tool();}
function mark(){
 if(!hit)return;const h=hit;hit=null;results=[h];squash=h.power;
 if(!reduced()){const r=rng(h.seed);particles=Array.from({length:Math.round(22+48*h.power)},()=>{const a=r()*Math.PI*2, v=(20+r()*105)*(h.power+.5);return{x:h.x+(r()-.5)*130,y:h.y+(r()-.5)*30,vx:Math.cos(a)*v,vy:Math.sin(a)*v-25,life:.15+r()*.43,s:1+r()*2.5,c:r()>.4?'#346547':'#f7e1a0'};});}
 Object.assign(target,initial);status.textContent=h.power>.73?'Saved · firm impression':h.power>.4?'Saved · even impression':'Saved · light impression';
 host.dispatchEvent(new CustomEvent('paper:pressure-stamp',{detail:{power:h.power,angle:h.a},bubbles:true,composed:true}));
}
function step(now){
 frame=0;const dt=last?clamp((now-last)/1000,.003,.028):.016;last=now;
 if(reduced()){if(hit)mark();Object.assign(p,target,{vx:0,vy:0,va:0});squash=0;particles=[];draw();return;}
 for(const [key,v,k,d] of [['x','vx',190,17],['y','vy',225,17],['a','va',170,14]]){p[v]+=(k*(target[key]-p[key])-d*p[v])*dt;p[key]+=p[v]*dt;}
 if(hit&&(p.y>=hit.y-50||now>hit.until)){mark();}
 squash*=Math.exp(-12*dt);
 particles=particles.filter(q=>q.life>0);for(const q of particles){q.life-=dt;q.vy+=105*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}
 draw();if(active!==null||hit||particles.length||squash>.003||Math.abs(p.x-target.x)+Math.abs(p.y-target.y)>0.06||Math.abs(p.vy)+Math.abs(p.vx)>.15){frame=requestAnimationFrame(step);}else last=0;
}
function invalidate(){if(!frame)frame=requestAnimationFrame(step);}
function fire(power=.61,angle=-.12,x=358){
 if(hit)mark();const y=233, seed=Math.round((power+x*.01)*173000);
 hit={power:clamp(power,.24,1),a:clamp(angle,-.32,.27),x:clamp(x,260,389),y,seed,until:performance.now()+270};Object.assign(target,{x:hit.x,y:y-35,a:hit.a});invalidate();
}
function local(e){let r=button.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height,t:performance.now()};}
button.addEventListener('pointerdown',e=>{if(e.button!==0||active!==null)return;active=e.pointerId;start=prev=local(e);speed=0;button.setPointerCapture(e.pointerId);invalidate();});
button.addEventListener('pointermove',e=>{if(e.pointerId!==active)return;const q=local(e),dy=q.y-start.y,dx=q.x-start.x;speed=.55*speed+.45*clamp((q.y-prev.y)/Math.max(8,q.t-prev.t),-4,4);prev=q;
 if(!reduced()){target.x=clamp(initial.x+dx,238,422);target.y=clamp(initial.y+dy,64,178);target.a=clamp(initial.a+dx*.0024,-.38,.33);invalidate();}});
button.addEventListener('pointerup',e=>{if(e.pointerId!==active)return;const q=local(e),d=q.y-start.y,dx=q.x-start.x;active=null;clickBlocked=performance.now()+350;if(d<-25){Object.assign(target,initial);invalidate();return;}
 fire(d>10?.24+d*.0045+Math.max(0,speed)*.13:.60,clamp(-.12+dx*.003,-.32,.27),358+dx*.65);});
function cancel(e){if(e.pointerId!==active)return;active=null;Object.assign(target,initial);invalidate();}
button.addEventListener('pointercancel',cancel);button.addEventListener('lostpointercapture',cancel);
button.addEventListener('click',e=>{if(e.detail===0||performance.now()>clickBlocked)fire();});
toggle.addEventListener('change',invalidate);pref.addEventListener('change',invalidate,{signal});
reset.addEventListener('click',()=>{hit=null;results=[];particles=[];squash=0;Object.assign(target,initial);status.textContent='Ready to stamp';invalidate();button.focus();});
draw();
return ()=>{abort.abort();if(frame)cancelAnimationFrame(frame);};
}
registerPressureStamp();
