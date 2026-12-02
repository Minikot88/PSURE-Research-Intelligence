import assert from 'node:assert/strict';
import fs from 'node:fs';
process.env.PSURE_DEPLOYMENT = '1';
const {handler,engine} = await import('../server.mjs');
async function request(url,method='GET') {
 let status,body;
 await handler({url,method,headers:{host:'psure.example.com'}},{setHeader(){},writeHead(s){status=s;},end(value){body=value;}});
 return {status,body:JSON.parse(body)};
}
const meta=await request('/api/meta');
assert.equal(meta.status,200);assert.equal(meta.body.reviewWritable,false);assert.equal(meta.body.displayNamesAvailable,true);assert.ok(!meta.body.token);
const routes=['overview','strategic','network','match?q=food+safety','team?skills=food+safety','landscape?intelligence=2&area=FA10','explorer?intelligence=2&area=FA10','researchers?intelligence=2&area=FA10','geography?intelligence=2&area=FA10','topic-collaboration?intelligence=2&area=FA10','project?id='+engine.projects[0].PSU_PROJECT_ID];
for(const route of routes){const r=await request('/api/'+route);assert.equal(r.status,200,route);assert.ok(!r.body.error,route);}
const lookup=JSON.parse(fs.readFileSync('deployment/english-names.json','utf8'));
assert.ok(lookup.length>0);
const person=lookup[0];
const visible=await request('/api/profile?names=1&person='+person.PERSON_KEY);
assert.equal(visible.status,200);assert.equal(visible.body.displayName,person.DISPLAY_NAME_EN);
const hidden=await request('/api/profile?names=0&person='+person.PERSON_KEY);
assert.ok(!hidden.body.displayName);
const researchers=await request('/api/researchers?intelligence=2&area=FA10&names=1');
assert.ok(researchers.body.rows.length>0);
assert.ok(researchers.body.rows.some(r=>r.displayName));
const searchable=researchers.body.rows.find(r=>r.displayName);
const search=await request('/api/researchers?intelligence=2&area=FA10&names=1&researcherQuery='+encodeURIComponent(searchable.displayName));
assert.equal(search.status,200);assert.ok(search.body.rows.some(r=>r.person===searchable.person));
assert.equal((await request('/deployment/english-names.json')).status,404);
assert.equal((await request('/api/review','POST')).status,405);
assert.deepEqual((await request('/api/reviews')).body,[]);
for(const path of ['/private/a.csv','/data/projects.csv','/deployment/snapshot.json.gz','/output/reviews.jsonl'])assert.equal((await request(path)).status,404);
const report={status:'PASS',projects:engine.projects.length,routes:routes.length,readOnly:true,privatePathsDenied:true};
fs.mkdirSync('output',{recursive:true});fs.writeFileSync('output/vercel-deployment-check.json',JSON.stringify(report,null,2));console.log(report);
