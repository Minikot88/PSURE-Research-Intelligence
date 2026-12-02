import fs from 'node:fs';import crypto from 'node:crypto';
const dir='output/committee_v082_review';if(fs.existsSync(dir+'/baseline/source-hashes.json'))throw Error('Baseline exists');
for(const p of ['baseline/rollback','evidence','screenshots/before','screenshots/after'])fs.mkdirSync(dir+'/'+p,{recursive:true});
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const files=['server.mjs','README.md','master.md','package.json','package-lock.json',...['lib','public','tests','config'].flatMap(d=>fs.readdirSync(d).filter(p=>fs.statSync(d+'/'+p).isFile()).map(p=>d+'/'+p))],source={};
for(const p of files){const target=dir+'/baseline/rollback/'+p;fs.mkdirSync(target.slice(0,target.lastIndexOf('/')),{recursive:true});fs.copyFileSync(p,target);source[p]=hash(p);}
fs.writeFileSync(dir+'/baseline/source-hashes.json',JSON.stringify(source,null,2));
fs.writeFileSync(dir+'/baseline/data-private-hashes.json',JSON.stringify(Object.fromEntries(['data','private'].flatMap(d=>fs.readdirSync(d).filter(p=>p.endsWith('.csv')).map(p=>[d+'/'+p,hash(d+'/'+p)]))),null,2));
for(const file of ['01_RESEARCH_OVERVIEW.png','02_STRATEGIC_PORTFOLIO.png','06_RESEARCH_GEOGRAPHY.png','08_RESEARCH_COLLABORATION_NETWORK.png'])fs.copyFileSync('output/committee_presentation_v081_review/screenshots/after/'+file,dir+'/screenshots/before/'+file);
const results=[];for(let i=1;i<=12;i++){const area='FA'+String(i).padStart(2,'0'),row={area};for(const route of ['executive','landscape','network-v06']){const r=await fetch('http://127.0.0.1:8765/api/'+route+'?'+new URLSearchParams({area,intelligence:2,names:0}));if(!r.ok)throw Error(route);const d=await r.json();row[route]=route==='executive'?{projects:d.projects,persons:d.persons,budgetReceived:d.budgetReceived}:route==='landscape'?{projects:d.projects,persons:d.persons,budgetReceived:d.budgetReceived}:{people:d.totalPeople,edges:d.totalEdges};}results.push(row);}
fs.writeFileSync(dir+'/baseline/cross-page-before.json',JSON.stringify({at:new Date().toISOString(),results,screenshotsProvenance:'Copied real v0.8.1 Committee captures; current before API measurements above'},null,2));
console.log('v0.8.1 backup/hashes and 12-area live before counts captured');
