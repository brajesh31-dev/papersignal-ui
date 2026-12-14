// SPDX-License-Identifier: MIT
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const target=process.argv[2]??'site';
const registry=JSON.parse(await readFile('registry.json','utf8'));
const manifest=JSON.parse(await readFile('component-index.json','utf8'));
assert.deepEqual(registry.items.map(i=>i.name),manifest.components.map(c=>c.slug));
await mkdir(join(target,'r'),{recursive:true});
for(const item of registry.items){
 assert.match(item.name,/^[a-z0-9-]+$/);
 const files=await Promise.all(item.files.map(async entry=>{
   assert.match(entry.path,/^[a-z0-9.-]+(?:\/[a-z0-9.-]+)*$/i);
   assert.ok(!entry.path.split('/').includes('..'));
   return {...entry,content:await readFile(entry.path,'utf8')};
 }));
 await writeFile(join(target,'r',item.name+'.json'),JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry-item.json',...item,files},null,2)+'\n');
}
await writeFile(join(target,'registry.json'),JSON.stringify(registry,null,2)+'\n');
