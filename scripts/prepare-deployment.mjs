import fs from 'node:fs';
import { gzipSync } from 'node:zlib';
import { ROOT, csv, cancelled } from '../lib/data.mjs';
import { analysisText } from '../lib/text-preparation.mjs';
// Only columns explicitly approved for publication. No private files are copied.
const fields = {
 projects: ['PSU_PROJECT_ID','FUND_BUDGET_YEAR','FACULTY_OWNER_TH','PROJECT_NAME_TH','PROJECT_NAME_EN','PROJECT_KEYWORD','PROJECT_ABSTRACT_TH','PROJECT_ABSTRACT_EN','TOTAL_BUDGET_REQ','TOTAL_BUDGET_REC'],
 persons: ['PERSON_KEY'],
 person_project_relations: ['PSU_PROJECT_ID','PERSON_KEY','RESEARCH_ROLES'],
 focus_areas: ['FOCUS_AREA_ID','FOCUS_AREA_EN','FOCUS_AREA_TH_WORKING_LABEL','STRATEGIC_OBJECTIVES','SOURCE'],
 classification_framework: ['FOCUS_AREA_ID','FOCUS_AREA_EN','FOCUS_AREA_TH_WORKING_LABEL','STRATEGIC_OBJECTIVES','SOURCE','WORKING_SCOPE','BOUNDARY_EXAMPLES','CONCEPT_GROUPS'],
 project_area_candidates: ['PSU_PROJECT_ID','FOCUS_AREA_ID','FOCUS_AREA_EN','EVIDENCE_TIER','LATENT_SIMILARITY','RULE_STATUS','RULE_TERMS'],
 collaboration_edges: ['SOURCE_PERSON_KEY','TARGET_PERSON_KEY','SHARED_PROJECT_COUNT','SHARED_PROJECT_IDS','LATEST_SHARED_YEAR'],
 unresolved_project_relations: ['PSU_PROJECT_ID'],
 external_memberships: ['PSU_PROJECT_ID'],
 review_queue: ['PSU_PROJECT_ID','FOCUS_AREA_ID','FOCUS_AREA_EN','EVIDENCE_TIER','LATENT_SIMILARITY','RULE_STATUS','RULE_TERMS'],
 no_candidate_review: ['PSU_PROJECT_ID','PROJECT_YEAR','TOP_LATENT_AREA','TOP_LATENT_SIMILARITY','CANDIDATE_AREAS']
};
const snapshot = {};
for (const [name,keys] of Object.entries(fields)) {
 let rows = csv(fs.readFileSync(`${ROOT}/data/${name}.csv`, 'utf8'));
 if(name === 'projects') rows = rows.filter(row => !cancelled(row));
 snapshot[name] = rows.map(row => Object.fromEntries(keys.map(key => [key, analysisText(row[key] || '')])));
}
fs.mkdirSync(`${ROOT}/deployment`, {recursive:true});
const data = gzipSync(JSON.stringify(snapshot), {level:9});
fs.writeFileSync(`${ROOT}/deployment/snapshot.json.gz`, data);
console.log(JSON.stringify({tables:Object.keys(snapshot).length,projects:snapshot.projects.length,bytes:data.length}));
