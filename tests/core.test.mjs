import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {register,clamp,components} from '../papersignal-ui.js';

test('clamps bounded values',()=>{assert.equal(clamp(-1,0,5),0);assert.equal(clamp(10,0,5),5);assert.equal(clamp(3,0,5),3);});
test('registers six distinct elements idempotently',()=>{const m=new Map();let n=0;const r={get:k=>m.get(k),define:(k,v)=>{n++;m.set(k,v)}};register(r,class{});register(r,class{});assert.equal(n,6);assert.deepEqual([...m.keys()],components);});
test('gallery and API document every element; no remote src assets',()=>{const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');const docs=fs.readFileSync(new URL('../docs/README.md',import.meta.url),'utf8');for(const tag of components){assert.match(html,new RegExp('<'+tag+'[ >]'));assert.ok(docs.includes(tag));}assert.doesNotMatch(html,/src="https?:/);});
