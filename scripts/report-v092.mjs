import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {ROOT,hash} from '../staging/v09/population.mjs';
const dir=ROOT+'/output/committee_v092_review',read=n=>JSON.parse(fs.readFileSync(dir+'/evidence/'+n,'utf8').replace(/^\uFEFF/,'')),write=(n,t)=>fs.writeFileSync(dir+'/'+n,t.trim()+'\n'),audit=read('name-formatting.json'),unit=read('format-tests.json'),api=read('api-tests.json'),focus=read('focus-comparison-tests.json'),ui=read('ui-after.json'),focusUI=read('focus-ui-tests.json'),runtime=read('runtime-summary.json'),fingerprints=read('analytics-preservation.json');
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(p,x.name)):[path.join(p,x.name)]),table=(h,rs)=>'| '+h.join(' | ')+' |\n| '+h.map(()=>'---').join(' | ')+' |\n'+rs.map(r=>'| '+r.join(' | ')+' |').join('\n'),before=JSON.parse(fs.readFileSync(dir+'/baseline/protected-hashes.json')),drift=Object.entries(before).filter(([p,h])=>hash(ROOT+'/'+p)!==h).map(([p])=>p),rollbackDrift=walk(dir+'/baseline/rollback').filter(p=>hash(p)!==hash(ROOT+'/'+path.relative(dir+'/baseline/rollback',p))).map(p=>path.relative(dir+'/baseline/rollback',p));
assert.equal(api.fail,0);assert.equal(unit.fail,0);assert.equal(ui.status,'PASS');assert.equal(focusUI.status,'PASS');assert.equal(focus.fail,0);assert.equal(drift.length,0);assert.equal(rollbackDrift.length,0);
const preservation={at:new Date().toISOString(),protectedFiles:Object.keys(before).length,protectedDrift:drift,rollbackSourceDrift:rollbackDrift,analyticsCompared:fingerprints.length,analyticsUnchanged:fingerprints.filter(r=>r.match).length,mainRuntime:{url:'http://127.0.0.1:8765',projects:runtime.baselineProjects,persons:runtime.baselinePersons,modified:false},staging:runtime,scope:'Names-off exact JSON API comparisons across13scopes/8routes. Names intentionally change case only; classification, memberships, network evidence, topics, geography, budgets, scope and career remain unchanged.'};write('evidence/preservation.json',JSON.stringify(preservation,null,2));
for(const n of ['historical-source-diff.json','lib-data.mjs.diff','public-identity.js.diff','regression-original-119-tests.txt','regression-test-runner.json'])fs.copyFileSync(ROOT+'/output/committee_v091_review/evidence/'+n,dir+'/evidence/'+n);
for(const n of ['regression-presentation-16-tests.txt','regression-consistency-tests.txt','regression-executive-tests.txt','regression-enabled-ui-log.txt'])fs.copyFileSync(ROOT+'/output/population_v09_final_reconciliation_review/evidence/'+n,dir+'/evidence/'+n);
const beforeDir=dir+'/screenshots/before_v091';fs.mkdirSync(beforeDir,{recursive:true});for(const n of fs.readdirSync(ROOT+'/output/committee_v091_review/screenshots/after').filter(n=>/^0[1-8]_/.test(n)))fs.copyFileSync(ROOT+'/output/committee_v091_review/screenshots/after/'+n,beforeDir+'/'+n);
const statuses=[['Committee Demo Readiness','READY_FOR_CONTROLLED_INTERNAL_DEMO','Local staging only; preliminary results and pending population approval remain visible'],['UI Acceptance','PASS','17Chrome checks,24responsive surfaces,2additional rendered comparison scopes; no browser exceptions'],['Data Validation','PARTIAL','Preservation PASS; SQL discrepancy,2nationality reviews,2names and HR/external definitions unresolved'],['Functional Acceptance','PARTIAL overall; v0.9.2 scope PASS','9unit +26API +16focus checks; original5historical hash failures remain'],['Production Readiness','NOT_READY','No production deployment, promotion or population approval'],['Classification / Analytics Preservation','PASS','104exact payload matches +112protected file hashes'],['Expert Accuracy Evaluation','NOT_RUN','Runtime/UI checks do not establish classification or AI accuracy']];
write('01_FINAL_REPORT.md',`# PSURE v0.9.2 Final Presentation Polish
จัดทำ ${new Intl.DateTimeFormat('th-TH',{dateStyle:'medium',timeStyle:'long',timeZone:'Asia/Bangkok'}).format(new Date())} (Asia/Bangkok). Actual runtime: http://127.0.0.1:8769/ — v0.9.2-staging, PENDING_OWNER_APPROVAL. Main v0.8.3 at8765 remains unchanged. Normal Mode; presentation changes only.

## งานที่ทำสำเร็จจริง
- Central English display formatting changes ${audit.changed} all-uppercase names using observed mixed-case variants of the exact same source spelling from the same resolved PERSON_KEY. Actual method OBSERVED_MIXED_CASE=${audit.methods.OBSERVED_MIXED_CASE}; no actual record needed automatic case-only fallback. English coverage remains${audit.english}/${audit.records};${audit.fallback}unresolved source-name cases retain their key/status. Casefold, accents and punctuation unchanged; original lookup/source not edited; no academic/personal titles added. Search accepts uppercase/lowercase via existing canonical search.
- Career distribution now shows scoped counts,1decimal percentages and horizontal bars beside nationality. Both panels use the same scoped PSU denominator and aligned heights/styles. Actual all-scope:402(18.9%)/1005(47.2%)/723(33.9%). Earliest observed history is still not confirmed first-hire date;402is provisional.
- Focus comparison retains all12areas, explicitly describes comparison scope, highlights the selected area and obeys year/faculty/evidence filters. The selected area does not narrow this comparison chart; other KPIs follow the selected scope as before.16API scope checks and2rendered Chrome filter scenarios passed without classification changes.
- Removed duplicate sidebar Interactive Prototype text, retained one header badge, preliminary result warning, PRPM snapshot1December2569 and Navy–Teal theme. Same3enabled menus/12selectors/6Landscape tabs; menus4–5remain disabled in UI/API.
- Actual Chrome tests cover names/search/pagination/profile/geography/network hover, filters, tooltips, privacy, all12areas/6tabs and24responsive surfaces. Saved screenshots use names-off and full-source/formatted-name guards; authorized names-on DOM checked without capture.

## ผลก่อนและหลัง
${table(['Metric','Before v0.9.1','After v0.9.2'],[['All-uppercase English names',audit.upperBefore,audit.upperAfter],['English names / unresolved',audit.english+' / '+audit.fallback,audit.english+' / '+audit.fallback],['Source-supported case changes','—',audit.changed],['Career panel','Counts only','Counts + scoped percentages + horizontal bars'],['Focus chart','All12, scope/selection not explicit','All12 + scope explanation + selected-row highlight'],['Interactive Prototype labels','Repeated sidebar/header','One header badge'],['Analytics payloads','104captured before','104exactly identical after'],['Protected original/v091/private/data files',112,'112unchanged']])}

## ผลทดสอบจริง
${unit.pass}unit PASS/${unit.fail}FAIL;${api.pass}API/integrity PASS/${api.fail}FAIL, including${api.namedRecordsChecked}named objects across routes;16focus-comparison scope checks PASS;17Chrome checks PASS, including24responsive surfaces at1280/1600/1920;2additional rendered focus comparisons PASS. No browser exceptions. All104names-off API payloads match baseline exact hashes; all112protected files and7rollback source copies unchanged. Original160regression evidence reused explicitly:155PASS/5historicalFAIL (119original=114/119, presentation16/16, consistency17/17, executive8/8). These were not rerun or relabeled as fresh PASS in this release; current protected source/test hashes support reuse. No historical expected hash changes.

## ข้อมูลจริงที่รักษาไว้
${runtime.projects}projects/${runtime.persons}PSU researchers; Thai${runtime.nationality.THAI}/International${runtime.nationality.FOREIGN}/Nationality Review${runtime.nationality.UNKNOWN_REVIEW}; career402provisional/1005over5years/723unknown; pairs${runtime.edges}/communities${runtime.communities}; requested${runtime.budgetRequested}THB, received${runtime.budgetReceived}THB. Values read from current runtime, never hardcoded into UI. Main8765 still${runtime.baselineProjects}projects/${runtime.baselinePersons}legacy researchers. No Data Foundation rebuild, identity regrouping, nationality/classification/topic/geographic/network/matching/team algorithm changes.

## ข้อผิดพลาดและการแก้ไข
The selected-focus CSS initially targeted a different row class; corrected to the existing .barrow before final tests. Final Chrome confirms a3pxhighlight border and exact API counts. No application runtime exception observed. Historical5source-hash failures remain:lib/data.mjs cloud-loader drift and public/identity.js formatting vs historical backup; source diff retained. No expected hash edits or unrelated rollback. No new data discrepancy caused by this release.

Initial archive scan flagged the scanner's own credential-detection pattern in its reproduction source, not an actual credential. Kept the packaging helper local and excluded that non-runtime tool from the ZIP allowlist; detection rules unchanged. Redacted first scan retained as evidence/package-scan-initial.json; final status is evidence/package-validation.json. Fixed escaped path separators in generated run documentation before packaging.

## สถานะตรวจรับ
${table(['Area','Status','Evidence / limit'],statuses)}

## งานค้างและเหตุผล
Owner matters remain:SQL2147database vs2143export difference4(no source DB access);2nationality values under review;2unresolved display names; confirmed first-hire/current HR status/external population definitions and existing shared-identifier/STAFF link reviews. Codex cannot infer these facts from casing/UI changes. Population promotion remains pending; no switch to8765. Historical hash-baseline governance still requires owner review. Actual final rollback switch and expert accuracy evaluation NOT_RUN. Reports/tests/run/rollback/files are included; this archive is a review package, not a complete deployable data bundle.
`);
write('02_CONTENT_AND_NAME_FORMATTING.md',`# Content inventory and name formatting
${table(['Surface','Before','After / preserved meaning'],[['All named researcher surfaces','2122uppercase,6already mixed-case,2unresolved','0all-uppercase;2128English;2unresolved unchanged'],['Career rows','Counts','Scoped counts,1decimal percent,bar; denominator=PSU persons'],['Focus heading','การกระจายโครงการตาม 12 หมุดหมาย','เปรียบเทียบโครงการตาม 12 หมุดหมาย'],['Focus scope','Implicit all-area comparison','Explicit same year/faculty/evidence; selected focus highlighted'],['Repeated prototype text','Header +sidebar','Header retained,sidebar duplicate removed'],['Snapshot/preliminary warning','PRPM1Dec2569/preliminary','Preserved'],['Names/affiliation privacy','Internal opt-in','Preserved; no names/affiliation when names off'],['Career certainty','Earliest observed,not verified first hire','Preserved;402provisional,723unknown'],['Navigation','3enabled/2disabled,12selectors/6tabs','Preserved']])}

Name implementation is a presentation-only subclass of unchanged v0.9.1 resolver. Only all-uppercase English names are candidates. Strip existing approved titles from same-person observed aliases, require identical lowercase spelling/punctuation/spacing, prefer observed mixed-case forms with fewer uppercase words, deterministically break equivalent ties. Already mixed-case names stay untouched. Case-only Unicode formatting is a fallback; tests cover accented letters,hyphens,apostrophes,initials,Roman suffix and foreign casing, but0actual records used that fallback. A canonical guard prevents spelling substitutions. No title added, no source spelling correction/translation/transliteration/fuzzy identity merge. All2130keys checked for unchanged casefold/punctuation; private lookup hash unchanged.

The2122changes do not mean2122new identities or corrected spellings. They use observed variants from the same identity's source evidence. Two unresolved name cases stay unresolved and are separate from two nationality review records. No PERSON_KEY removed. All named routes use one selected display name; canvas labels may visually truncate long names, while tooltip/profile retain the full selected display. Search inherited canonical matching is case-insensitive. No actual names exported into this report.

Both demographic percentages use d.persons under the same year/faculty/focus/evidence filters; zero denominator produces0.0%,not NaN. Career numerator is existing d.career. Row/bar values are source-derived;1decimal rounding may prevent displayed percentages summing exactly100.0. No new population metric or classification was introduced.
`);
write('03_DATA_SUMMARY.md',`# Actual runtime data summary
${table(['Metric','Value','Qualification'],[['Projects',runtime.projects,'FY2565–2569; statuses12/13excluded'],['PSU researchers',runtime.persons,'Distinct eligible PERSON_KEY, Y_PRESENT staging definition pending owner approval'],['Thai',runtime.nationality.THAI,'Aggregate USER_NATIONALITY resolution'],['International',runtime.nationality.FOREIGN,'Aggregate source nationality; no country-level display'],['Nationality Review',runtime.nationality.UNKNOWN_REVIEW,'Retained,not added to International'],['New Researchers',402,'Provisional earliest observed history ≤5years'],['Over5Years',1005,'Observed history,not current HR employment claim'],['Unknown Career Stage',723,'Insufficient observed career history'],['Collaboration pairs',runtime.edges,'Unique strict same-project eligible Y-Y pairs'],['Communities',runtime.communities,'Existing deterministic algorithm unchanged'],['Budget Requested THB',runtime.budgetRequested,'Current project scope'],['Budget Received THB',runtime.budgetReceived,'Current project scope']])}

Numbers are regression references in the request and were confirmed from live API. Runtime evidence: evidence/runtime-summary.json.104exact names-off payloads compare projects,PERSON_KEY counts,scopes,budgets,career,nationality,classifications,topics,geography,profile and network evidence across13scopes/8routes. All12focus areas remain unchanged.112protected files include original data/private/modules/tests, staged population inputs and v0.9.1source/private lookup. See evidence/preservation.json and analytics-preservation.json.

No source Excel file, raw corpus, staged derived population dataset or private lookup was rebuilt/changed in v0.9.2. Matching/Team Builder source/data unchanged and APIs403; no new semantic model. Original source-hash failures remain historical, not actual data-hash changes in this release. Current HR employment, first hire and PSU_STAFF=N meaning are not inferred. External membership rows are not presented as unique people. SQL4gap,2nationality reviews,2name variants and population approval remain open. No accuracy evaluation can be inferred from UI tests.
`);
write('04_TEST_REPORT.md',`# Executed tests
${table(['Suite','Result','Evidence'],[['Display format unit checks',unit.pass+'PASS / '+unit.fail+'FAIL','evidence/format-tests.json'],['Actual records formatting audit','2130records;2122case changes;2fallback retained','evidence/name-formatting.json'],['API/privacy/integrity',api.pass+'PASS / '+api.fail+'FAIL','evidence/api-tests.json'],['Named objects checked',api.namedRecordsChecked,'Actual private comparison locally; no name values exported'],['Analytics preservation','104/104exact matches','evidence/analytics-preservation.json'],['Focus API comparison scope','16PASS / 0FAIL','evidence/focus-comparison-tests.json'],['Chrome interactions','17PASS;0browser exceptions','evidence/ui-after.json'],['Responsive surfaces','24PASS at1280/1600/1920','Nested results in ui-after.json'],['Additional rendered focus scenarios','2PASS;12rows/API counts/highlight','evidence/focus-ui-tests.json'],['Protected data/source/private','112unchanged /0drift','evidence/preservation.json'],['Rollback source copies','7unchanged','evidence/preservation.json'],['Original160regression','REUSED155PASS /5historicalFAIL','Original114/119 +16/16 +17/17 +8/8; source/test hashes unchanged'],['Production / expert accuracy / final rollback drill','NOT_RUN','No deployment,accuracy claim or live final rollback']])}

API routes checked include researchers,profile,geography,network,topic-collaboration,explorer,project; names/affiliation opt-in,mode-off privacy,403search without permission and403disabledmatch/team,404private/static files,meta gates and same lookup cardinality. Chrome checks cover Overview/Strategic6tabs/Network,all12selectors,actual uppercase/lowercase name search,pagination,profiles,geographic display,graph hover tooltip,directory profile,year/faculty filtering,empty state,tooltip/About and responsive surfaces. Names-on DOM assertions do not save screenshots.

Focus API16cases pair FA05/FA07 with8comparison scopes:context(all),year2569context,year2568+faculty context,year2569partial/review/anchor/lsa/unclassified. Every chart retains12areas and exactly matches the all-area chart under that year/faculty/evidence scope. Two actual rendered Chrome cases:Medical/context/all-years and Medical/year2569/anchor. Medicalselectedrow3pxborder and12APIcounts match. Unclassified semantics remain as existing algorithm; tooltip explains global unclassified scope. No algorithm change.

Original160suite results are reused with source/test byte-equality; not a fresh rerun. Original119log and source diff copied; supplementary original16/17/8suite summaries retained by historical runner statuses and unchanged source evidence in preceding review. Five immutable historical failures are not suppressed/rebaselined. Unit fixture names are synthetic inputs only, never inserted into real data. Final v0.9.2 tests are fresh; timestamps UTC in evidence, report date Asia/Bangkok.
`);
write('05_PRIVACY_VALIDATION.md',`# Privacy and preservation
Internal opt-in remains required for researcher names and affiliations. New name formatting does not expose aliases,raw source rows,USER_ID_CARD,STAFF_ID or nationality of individuals. Name lookup remains private and hash-identical. Same central resolver returns no formatted display name when capability is off. Local runtime binds127.0.0.1;private/output/staging source paths404;match/team403;review405. No new auth system or production security certification.

All16after screenshots and8reused before screenshots use names-off. Before screenshot capture already had source/normalized-name guards; v0.9.2capture adds current mixed-case name guards. Actual names-on UI tested without images. Pseudonymous PERSON_KEY/project evidence are still traceable; this is not a claim of irreversible anonymization. No unneeded personally identifying profile images or names-on screenshots included.

Release allowlist excludes private lookup,raw XLSX/corpus,person dataset,identity trace,baseline source backups,.env,credentials and browser profiles/logs. Text scan compares actual long source identifiers and full source/formatted names locally, exporting only redacted issues/counts. Short numeric STAFF_ID values can overlap valid project IDs/counts; protection uses no-raw-row/person-dataset allowlist and API property assertions rather than blindly banning every short number. PNGs use capture guards plus visual inspection. Final package scan evidence/package-validation.json and MANIFEST.json record actual contents. Source hashes are allowed; no raw identifier values are printed.

No production/Docker migration/external AI/data service or Git data commit.112protected original/staged/private files unchanged; unchanged original class/identity/affiliation/matching/team algorithms. Data validation PARTIAL and population not approved; no main8765promotion.
`);
write('06_RUN_ROLLBACK.md',`# Run and rollback
Current staging: http://127.0.0.1:8769/ — v0.9.2-staging. Main: http://127.0.0.1:8765/ — original v0.8.3 unchanged. This review ZIP contains evidence/reproduction source, not private data and not a standalone deployment bundle.

## Start locally
From D:\\docker-projects\\PSURE-Research-Intelligence run:

~~~powershell
pwsh -File ./scripts/start-v092-staging.ps1
~~~

Requires existing Node24,local original project/data/staged population and private v0.9.1name lookup. Keep window/process running. If8769is already listening, inspect its PID/command line before starting another copy; do not stop8765 or any container. Runner requires explicit local committee/v09configuration and refuses8765. Confirm /api/meta uiVersion=v0.9.2-staging;features1–3true/4–5false;populationStatus=PENDING_OWNER_APPROVAL. Confirm3850/2130/45/2from Overview. Start script disables cloud flags; no deployment step.

## Internal committee demo
1. Open8769;explain FY2565–2569/snapshot1December2569/preliminary and provisional career limitation.
2. Overview:fiveKPIs,nationality/career counts+percent+bars;select Medical and show all12comparison rows with selected highlight. Apply year/faculty/evidence;comparison uses same filters while selected-area KPIs follow their scope.
3. Strategic:Portfolio→Key Researchers→Research Themes→Cross-focus→Research Geography→Project Explorer. Show project evidence and PSU/person caveats. Use internal names toggle only for authorized internal viewing; it remains off for shared screenshots.
4. Network:filters,node hover,directory/profile and edge evidence. Menus4–5remain unavailable. Do not present this as current-HR or validated AI accuracy.

## Rollback to v0.9.1
Identify process listening8769;confirm workspace and command line staging/v092/run.mjs. Stop only that process,then:

~~~powershell
pwsh -File ./scripts/start-v091-staging.ps1
~~~

Confirm metadata v0.9.1-staging and preserved data counts. No data/private restore required:old sources/lookup/dataset remain byte-identical.7baseline rollback copies and112protected hashes retained locally at output/committee_v092_review/baseline/ (excluded from ZIP);copy hashes verified. v0.9.1live baseline104payloads were captured before update. Actual final live rollback drill NOT_RUN to leave8769on requested version; main8765untouched. No promotion to main until owner population acceptance.
`);
const files=[...walk(ROOT+'/staging/v092'),...fs.readdirSync(ROOT+'/scripts').filter(n=>n.includes('v092')).map(n=>ROOT+'/scripts/'+n),ROOT+'/master.md'].map(p=>path.relative(ROOT,p).replaceAll('\\','/'));
write('07_FILES_AND_RELEASE_NOTES.md',`# Files and release notes
${files.map(p=>'- '+p).join('\n')}

New staging/v092wrapper reuses unchanged v091assets/resolver and v09data adapter/server. New name presentation subclass,career rendering,focus comparison renderer/CSS and metadata v0.9.2only. No edits original lib/,public/,server.mjs,config/,tests/,data/,private/ or v091sources. Same Node24 built-inHTTP/Vanilla/Intl technology,no added package or model. Rootmaster updated; new scripts/evidence/output/ZIP created. Operational captured browser profiles/logs kept local and excluded. Scripts whose names include prepare-capture generate reproducible local Chrome CDP test scripts.

Release:PSURE_v092_Committee_Ready.zip. File name indicates requested presentation package,not production/data-definition acceptance. See01_FINAL_REPORT.md for separate statuses. Package contents explicitly allowlisted/scanned;MANIFEST hashes verified against actual ZIP entries. Archive checksum verification is an adjacent output record to avoid circular archive self-hashing.

## Acceptance checklist
- [x] Actual staging8769updated;main8765unchanged
- [x]2122source-observed case changes;2unresolved retained;case-insensitive search and central profiles
- [x] Career scoped percentages/bars and aligned panels
- [x]12focus comparison/filter/highlight explanation;6tabs and3menus preserved
- [x] Disabled4–5UI/API and privacy controls preserved
- [x]104analytics/112protectedfiles unchanged;historical5failures retained
- [x] Chrome interactions/responsive evidence and names-offscreenshots
- [ ] Owner population/source-name/nationality/SQL/HR/external approval
- [ ] Production/default promotion,expert accuracy evaluation and final live rollback drill (outside completed scope)
`);
write('README.md',`# PSURE v0.9.2 Committee Review
Start with01_FINAL_REPORT.md;content/name details02;actual data03;executed tests04;privacy05;local run/demo/rollback06;files07. Evidence JSON has UTC timestamps; report uses Asia/Bangkok. Screenshots/before_v091 are8reused actual baseline captures;after contains16new v0.9.2captures. Names-off in all images; names-on checks saved as booleans only. Before/after Overview all-scope and Climate6tabs/network follow matching capture flow; additional Medical/year/evidence screenshots document comparison scope,not a change in classification.

UI Acceptance PASS;Data Preservation PASS;Data Validation PARTIAL;Functional Acceptance PARTIAL due retained historical5hash failures;controlled internal demo supported,ProductionNOT_READY. Owner approval pending;no main switch. This package excludes private/raw data and credentials. Reproducibility source is supplemental and depends on the existing internal workspace. No standalone data bundle or production deployment.
`);
write('master.md',`# v0.9.2 delivery tracking
${statuses.map(([area,status,basis])=>'- '+area+': '+status+' — '+basis).join('\n')}

Completed:actual source-backed casing,demographic bars/percent,all12comparison highlight,duplicate label cleanup,local8769runtime,9unit/26API/16focus/17Chrome+2focused visual checks,24responsive surfaces,104payload equality,112protected hashes and source backups,names-off evidence. Final ZIP privacy/hash validation recorded separately. Main8765unchanged. Owner questions and next steps in01_FINAL_REPORT.md;run/rollback06. No expected historical hashes edited.
`);
write('evidence/acceptance.json',JSON.stringify({at:new Date().toISOString(),committeeDemoReadiness:'READY_FOR_CONTROLLED_INTERNAL_DEMO',uiAcceptance:'PASS',dataValidation:'PARTIAL',dataPreservation:'PASS',functionalAcceptance:'PARTIAL_HISTORICAL5FAIL_RETAINED',productionReadiness:'NOT_READY',expertAccuracy:'NOT_RUN',main8765Changed:false,statuses},null,2));
write('evidence/changed-source-hashes.json',JSON.stringify(Object.fromEntries(files.map(p=>[p,hash(ROOT+'/'+p)])),null,2));
console.log(JSON.stringify({reports:9,protectedFiles:Object.keys(before).length,drift:drift.length,rollbackFiles:walk(dir+'/baseline/rollback').length,analyticsEqual:fingerprints.filter(r=>r.match).length,screenshots:walk(dir+'/screenshots').length,statuses}));
