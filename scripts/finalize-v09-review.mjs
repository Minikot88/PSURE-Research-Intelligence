import fs from 'node:fs';import path from 'node:path';import {ROOT,hash} from '../staging/v09/population.mjs';
const dir=ROOT+'/output/population_v09_review',lineage=JSON.parse(fs.readFileSync(dir+'/evidence/source-lineage.json')),runtime=JSON.parse(fs.readFileSync(dir+'/evidence/runtime-summary.json'));
const scripts=fs.readdirSync(ROOT+'/scripts').filter(n=>/v09/.test(n)),stage=fs.readdirSync(ROOT+'/staging/v09');const code=['master.md',...scripts.map(n=>'scripts/'+n),...stage.map(n=>'staging/v09/'+n)];
fs.writeFileSync(dir+'/09_CHANGED_FILES.md',`# Files created/changed and actual remaining work

Existing tracked file changed: master.md (progress/acceptance only). No existing application, data, original private, cloud config or tests were edited.

New source/review scripts:
${code.filter(n=>n!=='master.md').map(n=>'- '+n).join('\n')}

Local generated outputs: output/population_v09_staging/{dataset,derived,analytics}, private/source_extracted_v09/{Excel extraction,identity trace,owner row trace,nationality review}, private/population_built_v09/{display_names.csv,affiliations.csv}. All ignored, never included in archive/static serving. Original private/source/*.xlsx preserved. Source-derived lookups are new independent files; original3lookups unchanged.

Review outputs: 01_FINAL_REPORT.md through09_CHANGED_FILES.md, README.md,master.md,population_reconciliation.csv,focus_area_impact.csv,project_reconciliation.csv,excluded_project_trace.csv,evidence/,screenshots/before/,screenshots/after/,reproducibility/,MANIFEST.json. Final root archive PSURE_Population_v09_Review.zip contains scanned allowlisted review material only.

Additional source findings: ${lineage.identity.newResearchersNon13} of402 provisional New Researchers have non13 identifiers; this alone does not explain/re-certify the aggregate difference from393 because legacy raw-ID→PERSON_KEY mapping is not re-certified. Of9Y nationality review groups, ${lineage.nationality.ySingleUnrecognizedLabel} have a single unrecognized nonblank source label and ${lineage.nationality.yMultipleUnresolvedLabels} have multiple unresolved labels. No raw label/country/person details in this package.

Actual staged engine probe returned ${runtime.matchingCandidates} matching candidates and ${runtime.teamMembers} team member for the single broad food/AI requirement; it did not fabricate members to fill4slots. Person-level evidence stays in local ignored analytics/matching-team.json; committee4–5remain disabled. This is operation evidence, not independent benchmark or accuracy validation.

Remaining: SQL4 identifier difference, population membership definition, shared identifiers/staff link review, nationality vocabulary/conflicts, certified first-hire and external researcher definition, historical5hash governance, expert evaluation, stable approved migration crosswalk. These require owner/source evidence; not deferred implementation. No default promotion or production deployment.

Packaging checks initially rejected the filename derived-inventory.json because the prohibited-directory regex matched a filename prefix. The guard was corrected to match complete path segments, retaining the data-directory exclusion and content scans. No private data was included. Report generator/import syntax and formatting issues were corrected before handoff; generated reports inspected.
`);
fs.writeFileSync(dir+'/evidence/changed-source-hashes.json',JSON.stringify(Object.fromEntries(code.map(n=>[n,hash(ROOT+'/'+n)])),null,2));
console.log(JSON.stringify({newScripts:scripts.length,stagingFiles:stage.length,existingFileChanged:'master.md'}));
