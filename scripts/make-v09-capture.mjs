import fs from 'node:fs';
let header=fs.readFileSync('scripts/capture-polish-v083.mjs','utf8').split('\n').slice(0,6).join('\n');
header=header.replace('output/executive_dashboard_v083_review','output/population_v09_review').replace('output/executive-v083-polish-browser-profile','output/population-v09-browser-profile');
header=header.replace('http://127.0.0.1:8765',"${process.env.PSURE_CAPTURE_URL||'http://127.0.0.1:8769'}");
header=header.replace('const chrome=spawn',"names.push(...csv(fs.readFileSync(ROOT+'/private/population_built_v09/display_names.csv','utf8')).map(x=>x.DISPLAY_NAME_EN).filter(x=>x.length>5));const chrome=spawn");
header=header.replace('const chrome=spawn',"{const raw=JSON.parse(fs.readFileSync(ROOT+'/private/source_extracted_v09/ข้อมูลทีมวิจัย.json','utf8').replace(/^\\uFEFF/,''));for(const row of raw.sheets[0].rows.slice(1))for(const cell of row.cells)if(/^[KL]\\d+$/.test(cell.ref)&&cell.value.length>5)names.push(cell.value.trim().replace(/\\s+/g,' '));}const chrome=spawn");
header=header.replace('/screenshots/after/${name}',"/screenshots/${process.env.PSURE_CAPTURE_VARIANT||'after'}/${name}");
for(const variant of ['before','after'])fs.mkdirSync('output/population_v09_review/screenshots/'+variant,{recursive:true});
fs.writeFileSync('scripts/capture-v09.mjs',header+'\n'+fs.readFileSync('staging/v09/capture-body.txt','utf8'));
