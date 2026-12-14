import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('standard public project files exist without checked-in src',()=>{
 for(const f of ['README.md','CHANGELOG.md','LICENSE','NOTICE.md','SUPPORT.md','SECURITY.md','CODE_OF_CONDUCT.md','CITATION.cff','AGENTS.md','llms.txt','llms-full.txt','llm.txt','registry.json','custom-elements.json','index.html','gallery.js'])assert(fs.existsSync(f),f);
 assert(!fs.existsSync('src'));assert(!/<script type="module">/.test(fs.readFileSync('index.html','utf8')));
});
test('every hosted registry item contains exact local bytes and its standalone license',async()=>{
 const d=await mkdtemp(join(tmpdir(),'paper-registry-test-'));
 try{const r=spawnSync(process.execPath,['tools/registry.mjs',d],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);
 const list=JSON.parse(await readFile('component-index.json','utf8')).components;
 for(const {slug} of list){const item=JSON.parse(await readFile(join(d,'r',slug+'.json'),'utf8'));
 assert(item.files.some(f=>f.path==='LICENSE'));
 for(const f of item.files)assert.equal(f.content,await readFile(f.path,'utf8'));
 }}finally{await rm(d,{recursive:true,force:true});}
});
