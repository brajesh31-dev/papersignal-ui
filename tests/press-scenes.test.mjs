import test from 'node:test';
import assert from 'node:assert/strict';
import {dragOutcome,springStep} from '../shared/press-scenes.js';
test('a short slow release cancels while a sustained pull or meaningful flick commits',()=>{
 assert.equal(dragOutcome(8,.2,30),false);assert.equal(dragOutcome(27,.3,30),false);
 assert.equal(dragOutcome(30,.2,30),true);assert.equal(dragOutcome(21,.8,30),true);
});
test('an overdamped settle converges at both desktop and high refresh frame rates',()=>{
 function run(step){let x=0,v=0;for(let t=0;t<1000;t+=step)[x,v]=springStep(x,v,1,step);return x;}
 assert(Math.abs(run(16.7)-1)<.005);assert(Math.abs(run(8.3)-run(16.7))<.003);
});
