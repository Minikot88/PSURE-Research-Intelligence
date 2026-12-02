import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const data = JSON.parse(gunzipSync(fs.readFileSync(new URL('../deployment/snapshot.json.gz', import.meta.url))));
assert.equal(Object.keys(data).length, 11);
assert.ok(data.projects.length > 0);
assert.deepEqual(Object.keys(data.persons[0]), ['PERSON_KEY']);
console.log(`Deployment snapshot: ${data.projects.length} projects, ${data.persons.length} people, 11 tables`);
const names=JSON.parse(fs.readFileSync(new URL('../deployment/english-names.json',import.meta.url)));
assert.ok(names.length>0);
assert.equal(new Set(names.map(row=>row.PERSON_KEY)).size,names.length);
for(const row of names){
 assert.deepEqual(Object.keys(row),['PERSON_KEY','DISPLAY_NAME_EN','DISPLAY_NAME_STATUS']);
 assert.equal(row.DISPLAY_NAME_STATUS,'SINGLE_OBSERVED_NAME');
 assert.ok(row.DISPLAY_NAME_EN.trim());
}
console.log(`Public name lookup: ${names.length} verified single English names`);
