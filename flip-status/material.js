import {clamp,gradient,shape,box,line,ellipse,label,stockSurface,rail,bolt,ink,steel,dark,pale,light,oak,amber,green} from '../shared/press-art.js';
export function flip(s,c){
 const a=clamp(s.x,-.055,1.055),angle=a*Math.PI,face=Math.cos(angle),depth=Math.sin(angle);
 ellipse(c,241,191,149,21+Math.abs(depth)*3,'#14221cb0');rail(c,104,165,272,26);rail(c,83,75,24,106);rail(c,373,75,24,106);
 const cx=240,cy=128+depth*8,hh=Math.max(3,36*Math.abs(face)),dy=depth*14,cols=face<0?['#9db582','#49785b','#304a38']:[light,'#ebc988','#aa7741'];
 shape(c,[114,cy-hh+dy,366,cy-hh-dy,366,cy+hh-dy+7,114,cy+hh+dy+7],oak,'#473b24');
 shape(c,[114,cy-hh+dy,366,cy-hh-dy,366,cy+hh-dy,114,cy+hh+dy],gradient(c,110,cy-hh,375,cy+hh,cols),'#e7d49c');
 if(hh>13){label(c,face<0?'●  READY':'○  QUEUED',185,cy+6,18,face<0?'#e3e9cf':ink);line(c,126,cy-hh+dy+4,355,cy-hh-dy+4,'#eae6beaa');}
 bolt(c,97,cy);bolt(c,383,cy);label(c,'AXLE / '+String(Math.round(a*180)).padStart(3,'0')+'°',101,216,11,'#dae9be');
}
