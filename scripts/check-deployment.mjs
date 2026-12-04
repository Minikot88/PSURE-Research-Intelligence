import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const data = JSON.parse(gunzipSync(fs.readFileSync(new URL('../deployment/snapshot.json.gz', import.meta.url))));
assert.equal(Object.keys(data).length, 11);
assert.ok(data.projects.length > 0);
assert.deepEqual(Object.keys(data.persons[0]), ['PERSON_KEY','CAREER_STAGE_PROVISIONAL']);
console.log(`Deployment snapshot: ${data.projects.length} projects, ${data.persons.length} people, 11 tables`);
const names=JSON.parse(fs.readFileSync(new URL('../deployment/public-names.json',import.meta.url)));
assert.ok(names.length>0);
assert.equal(new Set(names.map(row=>row.PERSON_KEY)).size,names.length);
for(const row of names){
 assert.deepEqual(Object.keys(row),['PERSON_KEY','DISPLAY_NAME','DISPLAY_NAME_LANGUAGE','DISPLAY_NAME_STATUS']);
 assert.equal(typeof row.DISPLAY_NAME,'string');
}
console.log(`Public name lookup: ${names.length} public researcher name records`);
const people=new Set(data.persons.map(r=>r.PERSON_KEY));
assert.ok(names.every(r=>people.has(r.PERSON_KEY)));
assert.equal(names.length,people.size);
const demographics=JSON.parse(fs.readFileSync(new URL('../deployment/population-summary.json',import.meta.url)));
for(const group of demographics.groups){
 assert.deepEqual(Object.keys(group),['review','nationality','career','memberships']);
 assert.ok(['THAI','FOREIGN','UNKNOWN_REVIEW'].includes(group.nationality));
 for(const row of group.memberships)assert.deepEqual(Object.keys(row),['project','y','n','count']);
}
const forbidden=new Set(['USER_ID_CARD','STAFF_ID','USER_NATIONALITY','NATIONALITY_GROUP','EARLIEST_OBSERVED_PROFILE_DATE','SEARCH_ALIASES']);
function check(value){if(!value||typeof value!=='object')return;for(const [key,item]of Object.entries(value)){assert.ok(!forbidden.has(key),key);check(item);}}
check(data);check(names);check(demographics);
console.log('Publication field allowlists: PASS');
