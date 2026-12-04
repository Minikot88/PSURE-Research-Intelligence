import assert from 'node:assert/strict';import fs from 'node:fs';
process.env.PSURE_DEPLOYMENT='1';
const {default:handler}=await import('../lib/cloud-v092.mjs');
async function request(url,method='GET'){let status,body;await handler({url,method,headers:{host:'release.example'}},{setHeader(){},writeHead(s){status=s;},end(s){body=JSON.parse(s);}});return {status,body};}
const meta=await request('/api/meta');assert.equal(meta.status,200);assert.equal(meta.body.uiVersion,'v0.9.2');assert.equal(meta.body.edition,'committee');assert.equal(meta.body.displayNamesAvailable,true);assert.ok(!meta.body.token);
const fields=['projects','persons','budgetRequested','budgetReceived','career','focus','network','population'];let checks=0;
for(const area of ['',...meta.body.areas.map(a=>a.FOCUS_AREA_ID)]){
 const url='/api/executive?'+new URLSearchParams({area,names:'0'}),local=await(await fetch('http://127.0.0.1:8769'+url)).json(),cloud=await request(url);assert.equal(cloud.status,200);
 for(const field of fields)assert.deepEqual(cloud.body[field],local[field],area+':'+field);checks++;
}
for(const params of [{year:'2569'},{year:'2568',area:'FA07',evidence:'anchor'},{area:'FA05',evidence:'partial'}]){
 const url='/api/executive?'+new URLSearchParams({...params,names:'0'}),local=await(await fetch('http://127.0.0.1:8769'+url)).json(),cloud=await request(url);for(const field of fields)assert.deepEqual(cloud.body[field],local[field],JSON.stringify(params)+':'+field);checks++;
}
for(const id of ['PERSON-V09-02815','PERSON-V09-01305']){const url='/api/profile?'+new URLSearchParams({person:id,presentation:'1',names:'1'}),local=await(await fetch('http://127.0.0.1:8769'+url)).json(),cloud=await request(url);assert.equal(cloud.status,200);for(const field of ['displayName','displayNameLanguage','affiliation','career'])assert.deepEqual(cloud.body[field],local[field],id+':'+field);assert.ok(!JSON.stringify((await request(url.replace('names=1','names=0'))).body).includes('displayName'));}
for(const route of ['/api/match?q=food','/api/team?skills=food'])assert.equal((await request(route)).status,403);
assert.equal((await request('/api/review','POST')).status,405);
for(const path of ['/deployment/public-names.json','/deployment/population-summary.json','/private/a.csv','/staging/v092/names.mjs'])assert.equal((await request(path)).status,404);
const report={status:'PASS',comparedScopes:checks,comparison:'v0.9.2 localhost:8769',names:true,privatePathsDenied:true,readOnly:true};fs.mkdirSync('output',{recursive:true});fs.writeFileSync('output/v092-cloud-verification.json',JSON.stringify(report,null,2));console.log(report);
