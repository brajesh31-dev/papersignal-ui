import {clamp,gradient,shape,box,line,ellipse,label,stockSurface,rail,bolt,ink,steel,dark,pale,light,oak,amber,green} from '../shared/press-art.js';
export function punch(s,c){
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
