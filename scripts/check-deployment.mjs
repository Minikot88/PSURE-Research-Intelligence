import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const data = JSON.parse(gunzipSync(fs.readFileSync(new URL('../deployment/snapshot.json.gz', import.meta.url))));
assert.equal(Object.keys(data).length, 11);
assert.ok(data.projects.length > 0);
assert.deepEqual(Object.keys(data.persons[0]), ['PERSON_KEY']);
console.log(`Deployment snapshot: ${data.projects.length} projects, ${data.persons.length} people, 11 tables`);
