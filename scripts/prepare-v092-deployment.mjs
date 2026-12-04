import fs from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {ROOT,loadPopulation,stageTable,career,populationSummary,csv} from '../staging/v09/population.mjs';
import {PresentationNames} from '../staging/v092/names.mjs';
import {presentationAsset} from '../staging/v092/assets.mjs';
import {analysisText} from '../lib/text-preparation.mjs';
const dir=ROOT+'/deployment',s=loadPopulation();
const snapshot=JSON.parse(gunzipSync(fs.readFileSync(dir+'/snapshot.json.gz')));
// Institutional strategy text is classification evidence; redact it as other evidence.
const sourceProjects=new Map(stageTable('projects').map(p=>[p.PSU_PROJECT_ID,p]));
for(const p of snapshot.projects)for(const field of ['PSU_STRATEGIC_TH','PSU_STRATEGIC_EN'])p[field]=analysisText(sourceProjects.get(p.PSU_PROJECT_ID)?.[field]||'');
snapshot.persons=s.eligible.map(p=>({PERSON_KEY:p.PERSON_KEY,CAREER_STAGE_PROVISIONAL:career(p.EARLIEST_OBSERVED_PROFILE_DATE)}));
snapshot.person_project_relations=stageTable('person_project_relations');
snapshot.collaboration_edges=stageTable('collaboration_edges');
snapshot.unresolved_project_relations=stageTable('unresolved_project_relations').map(r=>({PSU_PROJECT_ID:r.PSU_PROJECT_ID}));
snapshot.external_memberships=[];
fs.writeFileSync(dir+'/snapshot.json.gz',gzipSync(JSON.stringify(snapshot),{level:9}));
const formatter=new PresentationNames({enabled:true});
const names=s.eligible.map(p=>{const name=formatter.selected(p.PERSON_KEY);return {PERSON_KEY:p.PERSON_KEY,DISPLAY_NAME:name.displayName||'',DISPLAY_NAME_LANGUAGE:name.displayNameLanguage||'',DISPLAY_NAME_STATUS:name.displayNameStatus};});
fs.writeFileSync(dir+'/public-names.json',JSON.stringify(names));
const affiliations=csv(fs.readFileSync(ROOT+'/private/population_built_v09/affiliations.csv','utf8')).filter(r=>s.eligibleKeys.has(r.PERSON_KEY)).map(r=>Object.fromEntries(['PERSON_KEY','FAC_ID','FAC_NAME_THAI','AFFILIATION_STATUS'].map(k=>[k,r[k]||''])));
fs.writeFileSync(dir+'/affiliations.json',JSON.stringify(affiliations));
// Demographic calculation inputs contain no person key, name, source ID or dates.
const grouped=new Map();for(const r of s.relations){if(!grouped.has(r.PERSON_KEY))grouped.set(r.PERSON_KEY,[]);grouped.get(r.PERSON_KEY).push({project:r.PSU_PROJECT_ID,y:r.HAS_PSU_Y==='1',n:r.HAS_PSU_N==='1',count:Number(r.SOURCE_MEMBERSHIP_ROWS)});}
const groups=[...grouped].map(([key,memberships])=>{const p=s.personMap.get(key);return {review:p.IDENTITY_STATUS!=='SOURCE_ID_GROUP_PROVISIONAL',nationality:['THAI','FOREIGN'].includes(p.NATIONALITY_GROUP)?p.NATIONALITY_GROUP:'UNKNOWN_REVIEW',career:career(p.EARLIEST_OBSERVED_PROFILE_DATE),memberships};});
const labels=populationSummary(snapshot.projects);
const metadata=Object.fromEntries(['version','status','confirmedExternalResearchers','confirmedExternalStatus','nationalityProvenance','identityProvenance','provisional'].map(k=>[k,labels[k]]));
fs.writeFileSync(dir+'/population-summary.json',JSON.stringify({labels:metadata,groups,missing:s.missing.map(r=>({project:r.PSU_PROJECT_ID,count:Number(r.MEMBERSHIP_ROWS)}))}));
fs.writeFileSync(dir+'/release.json',JSON.stringify({version:'v0.9.2',edition:'committee',sourcePort:8769,approvedPublication:'2026-12-04'}));
fs.mkdirSync(ROOT+'/release-public',{recursive:true});
for(const name of fs.readdirSync(ROOT+'/public')){if(!fs.statSync(ROOT+'/public/'+name).isFile())continue;const url=name==='index.html'?'/':'/'+name;let content=presentationAsset(url)??fs.readFileSync(ROOT+'/public/'+name,'utf8');if(name==='app.js')content=content.replace('โหมดนำเสนอภายใน · ชื่อและต้นสังกัด','แสดงชื่อนักวิจัยและต้นสังกัด');fs.writeFileSync(ROOT+'/release-public/'+name,content);}
for(const name of ['stage-population.js','demographics-base.js','focus-comparison.js','presentation-v092.css'])fs.writeFileSync(ROOT+'/release-public/'+name,presentationAsset('/'+name));
console.log(JSON.stringify({release:'v0.9.2',persons:snapshot.persons.length,names:names.filter(r=>r.DISPLAY_NAME).length,projects:snapshot.projects.length}));
