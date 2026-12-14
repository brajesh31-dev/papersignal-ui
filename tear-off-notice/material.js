import {clamp,gradient,shape,box,line,ellipse,label,stockSurface,rail,bolt,ink,steel,dark,pale,light,oak,amber,green} from '../shared/press-art.js';
export function tear(s,c){
 const a=clamp(s.x,0,1.06),pin=95,top=116,u=240* a, rise=48*a;
 ellipse(c,240,187,167,25,'#101f1749');rail(c,82,180,317,15);
 stockSurface(c,pin,top,154,58);label(c,'PROOF / KEEP',107,139,12);label(c,'NO. 0181',107,158,10,'#805b32');
 c.save();c.globalAlpha=s.target===1?clamp(1-Math.max(0,a-.62)*2.5,.05,1):1;c.translate(245+u,top-rise);c.rotate(-a*.67);
 stockSurface(c,0,0,145,58);label(c,'TEAR ALONG',11,22,11);label(c,'THE GRAIN',11,39,10,'#805b32');
 c.beginPath();c.moveTo(0,0);for(let i=0;i<10;i++)c.lineTo(i%2?-3:2,i*6.2);c.strokeStyle='#fcf2d3';c.stroke();c.restore();
 c.save();c.setLineDash([2,3]);line(c,245,top,245,top+58,'#604732ad');c.restore();
 label(c,a>.77?'DETACHED':'PERFORATED EDGE',101,216,11,'#dce6bd');
}
