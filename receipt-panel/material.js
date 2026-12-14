import {clamp,gradient,shape,box,line,ellipse,label,stockSurface,rail,bolt,ink,steel,dark,pale,light,oak,amber,green} from '../shared/press-art.js';
export function receipt(s,c){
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
