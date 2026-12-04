import fs from 'node:fs';import path from 'node:path';import {ROOT,hash} from '../staging/v09/population.mjs';
const out=path.join(ROOT,'output/population_v09_review/baseline');fs.mkdirSync(out,{recursive:true});
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(p,x.name)):[path.join(p,x.name)]);
const files=['lib','public','config','data','tests','private'].flatMap(p=>walk(path.join(ROOT,p))).concat(['server.mjs','package.json','metrics.json','manifest.json','.gitignore'].map(p=>path.join(ROOT,p)));
const hashes=Object.fromEntries(files.map(p=>[path.relative(ROOT,p).replaceAll('\\','/'),hash(p)]));fs.writeFileSync(out+'/protected-hashes.json',JSON.stringify(hashes,null,2));
for(const p of files.filter(p=>!p.includes(path.sep+'private'+path.sep)&&!p.includes(path.sep+'data'+path.sep))){const rel=path.relative(ROOT,p),dest=path.join(out,'rollback',rel);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(p,dest);}
console.log('Protected baseline hashes recorded: '+files.length+' files; source backup stored locally.');
