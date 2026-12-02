import fs from 'node:fs';
let s=fs.readFileSync('scripts/ui-v083.txt','utf8');
s=s.replace("await shot('01_OVERVIEW_ALL_PROJECTS');", "assert.ok(await ev(\"[...document.querySelectorAll('.bar-fill')].some(b=>b.getBoundingClientRect().width>0&&getComputedStyle(b).backgroundColor!=='rgba(0, 0, 0, 0)')\"));await shot('01_OVERVIEW_ALL_PROJECTS');");
s=s.replace("await shot(file);}", "if(tab==='geography')await wait(\"document.querySelector('#geoPeopleNext')!==null\");if(tab==='projects')await wait(\"document.querySelector('#explorerRows table')!==null\");await sleep(180);await shot(file);}");
s=s.replace("await shot('12_PROVINCE_DRILLDOWN');", "await sleep(250);await shot('12_PROVINCE_DRILLDOWN');");
s=s.replace("await click('[data-info=\"network\"]');assert.equal", "const hoverBox=await ev(\"(()=>{const r=document.querySelector('[data-info=network]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()\");await call('Input.dispatchMouseEvent',{type:'mouseMoved',...hoverBox});await wait(\"!document.querySelector('#infoPopover').hidden\");await click('[data-info=\"network\"]');assert.equal");
s=s.replace("results.push({check:'Tooltip focus/click/Escape", "await click('[data-information=\"data\"]');await wait(\"document.querySelector('#baseProjectCount')?.innerText==='3,850'\");await click('#closeInformation');results.push({check:'Tooltip hover/focus/click/Escape");
fs.writeFileSync('scripts/ui-v083.txt',s);
let app=fs.readFileSync('public/app.js','utf8');app=app.replace("api('executive',{area:'',year:'',faculty:'',evidence:'context'}).then(d=>", "fetch('/api/executive?names=0&area=&year=&faculty=&evidence=context').then(r=>r.json()).then(d=>");fs.writeFileSync('public/app.js',app);
