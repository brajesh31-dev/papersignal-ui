import {clamp,gradient,shape,box,line,ellipse,label,stockSurface,rail,bolt,ink,steel,dark,pale,light,oak,amber,green} from '../shared/press-art.js';
export function fold(s,c){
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
