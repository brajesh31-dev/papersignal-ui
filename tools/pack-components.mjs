// SPDX-License-Identifier: MIT
import {readFile,writeFile,mkdir,rm,cp,mkdtemp,access} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const cwd=dirname(dirname(fileURLToPath(import.meta.url)));
const dist=join(cwd,'component-dist');
await rm(dist,{recursive:true,force:true});await mkdir(dist);
const manifest=JSON.parse(await readFile(join(cwd,'component-index.json'),'utf8'));
const npm=process.platform==='win32'?'npm.cmd':'npm';
function run(program,args,cwd){return execFileSync(program,args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']});}
for(const {slug,tag} of manifest.components){
 assert.match(slug,/^[a-z][a-z0-9-]+$/);assert.match(tag,/^paper-[a-z0-9-]+$/);
 const temp=await mkdtemp(join(tmpdir(),'papersignal-component-'));
 try{
  const folder=join(cwd,slug),pkg=JSON.parse(await readFile(join(folder,'package.json'),'utf8'));
  assert.equal(pkg.name,'@brajesh31-dev/papersignal-ui-'+slug);
  const stage=join(temp,'stage'),consumer=join(temp,'consumer');
  await Promise.all([mkdir(join(stage,slug),{recursive:true}),mkdir(join(stage,'shared'),{recursive:true}),mkdir(consumer)]);
  await Promise.all(['index.js','style.css'].map(x=>cp(join(folder,x),join(stage,slug,x))));
  const material=await access(join(folder,'material.js')).then(()=>true,()=>false);
  if(material)await Promise.all([cp(join(folder,'material.js'),join(stage,slug,'material.js')),cp(join(cwd,'shared/press-art.js'),join(stage,'shared/press-art.js'))]);
  if(slug!=='pressure-stamp')await cp(join(cwd,'shared/base.js'),join(stage,'shared/base.js'));
  await cp(join(cwd,'shared/components.css'),join(stage,'shared/components.css'));
  await cp(join(folder,'README.md'),join(stage,'README.md'));await cp(join(cwd,'LICENSE'),join(stage,'LICENSE'));
  await writeFile(join(stage,'package.json'),JSON.stringify({...pkg,exports:Object.fromEntries(Object.entries(pkg.exports).map(([key,value])=>[key,'./'+slug+'/'+value.replace(/^\.\//,'')]))}));
  const pack=JSON.parse(run(npm,['pack','--ignore-scripts','--json','--pack-destination',dist],stage))[0];
  assert.ok(!pack.files.some(x=>x.path.endsWith('/index.html')||x.path==='papersignal-ui.js'));
  await writeFile(join(consumer,'package.json'),'{"private":true,"type":"module"}');
  run(npm,['install',join(dist,pack.filename),'--offline','--no-audit','--no-fund','--ignore-scripts'],consumer);
  const script=`const tags=[];globalThis.HTMLElement=class{};globalThis.customElements={get:()=>false,define:n=>tags.push(n)};await import(process.argv[1]);if(JSON.stringify(tags)!==JSON.stringify([process.argv[2]]))throw Error(JSON.stringify(tags));if(!import.meta.resolve(process.argv[1]+'/style.css').endsWith('/style.css'))throw Error('missing component CSS');`;
  run(process.execPath,['--input-type=module','-e',script,pkg.name,tag],consumer);
  console.log(pkg.name+' → '+pack.filename+' verified '+tag);
 }finally{await rm(temp,{recursive:true,force:true});}
}
