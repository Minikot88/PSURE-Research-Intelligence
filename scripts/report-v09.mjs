import fs from 'node:fs';import path from 'node:path';import {ROOT,csv,hash} from '../staging/v09/population.mjs';
const dir=ROOT+'/output/population_v09_review',read=p=>JSON.parse(fs.readFileSync(dir+'/'+p,'utf8')),write=(n,t)=>fs.writeFileSync(dir+'/'+n,t.trim()+'\n');
const audit=read('evidence/original-audit.json'),rebuild=read('evidence/rebuild-reconciliation.json'),lineage=read('evidence/source-lineage.json'),matrix=read('evidence/cross-page-matrix.json'),tests=read('evidence/staged-tests.json'),sourceTests=read('evidence/source-tests.json'),before=read('evidence/baseline-analytics.json'),after=read('evidence/runtime-summary.json'),ui=read('evidence/ui-after.json'),baselineUI=read('evidence/ui-before.json'),global=matrix[0],scopes=matrix.filter(r=>Object.keys(r.filter).length===1&&r.filter.area),sameClassification=before.classificationFingerprint===after.classificationFingerprint;
const regression=ROOT+'/output/executive_dashboard_v083_review/evidence';for(const n of ['original-119-tests.txt','presentation-16-tests.txt','consistency-tests.txt','executive-tests.txt','enabled-ui-log.txt','test-runner.json'])fs.copyFileSync(regression+'/'+n,dir+'/evidence/regression-'+n);
const areaLabels=new Map(csv(fs.readFileSync(ROOT+'/data/focus_areas.csv','utf8')).map(a=>[a.FOCUS_AREA_ID,a.FOCUS_AREA_TH_WORKING_LABEL])); const table=(headers,rows)=>'| '+headers.join(' | ')+' |\n| '+headers.map(()=>'---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n'),fmt=n=>n==null?'ยังไม่ยืนยัน':Number(n).toLocaleString('en-US');
const reconciliation=[['Legacy dashboard PERSON_KEY',3366,'legacy resolved groups; ไม่ได้กรอง PSU_STAFF=Y'],['Owner SQL distinct Y',2147,'owner-reported comparison only; SQL/query/snapshot not supplied'],['Original source distinct Y before exclusions',audit.before.distinctY,'ไฟล์ทีมวิจัยต้นฉบับ; exact nonblank USER_ID_CARD'],['Original source distinct Y after exclusions',audit.after.distinctY,'same clean project-ID scope as v0.8.3'],['All source identifier groups after clean',audit.after.distinctNonblankIdentifiers,'ไม่ใช่จำนวน PSU researchers'],['N_ONLY groups',audit.after.statuses.N_ONLY,'มี STAFF_ID ทุกกลุ่ม; external not confirmed'],['UNKNOWN status groups',audit.after.statuses.UNKNOWN,'ไม่เติมสถานะเอง'],['Mixed Y/N subset of Y',audit.after.statuses.MIXED_Y_N,'ห้ามบวกเพิ่มจาก Y'],['Missing identity memberships',audit.after.missingIdentifierRows,'หน่วยรายการ ไม่ใช่คน'],['No STAFF_ID memberships',audit.after.staff.membershipRowsWithoutStaff,'หน่วยรายการ ไม่ใช่คน'],['Identity-review membership rows',global.reviewMembershipRows,'กลุ่มรหัสที่รอตรวจสอบ ไม่ใช่จำนวนคน'],['Missing or review identity memberships',global.unconfirmedIdentityMemberships,'missing rows plus review rows; disjoint identity categories'],['Thai Y researchers staged',global.thai,'USER_NATIONALITY; provisional'],['International Y researchers staged',global.international,'conservative recognized source labels'],['Unknown/review nationality Y',global.nationalityReview,'includes unrecognized and conflicting labels; no country breakdown'],['Identity placeholder review groups',global.identityReview,'additional conservative review flags vs handoff; all outside Y'],['New Researchers staged',global.newResearchers,'earliest observed PROFILE_DATE; NOT certified first hire'],['Strict same-project Y-Y pairs',global.edges,'project evidence reconstructed'],['Confirmed external PSU researchers',null,'N flag / STAFF_ID insufficient to establish external affiliation']];
write('01_FINAL_REPORT.md',`# PSURE v0.9 Original Data Reconciliation — Owner Review

จัดทำ ${new Date().toISOString()} ภายในเครื่องเท่านั้น ใช้ v0.8.3 เป็น baseline; ไม่ deploy ไม่เปลี่ยน default dataset/port 8765 ไม่แก้ raw data, private lookup เดิม, classifier, matching, team, UI theme หรือ cloud configuration

## ผลที่สำเร็จจริง
อ่าน Excel ต้นฉบับทั้ง 3 ไฟล์ด้วย OOXML/.NET โดยไม่แก้ไฟล์ พบข้อมูลโครงการ ${fmt(rebuild.sourceProjectRows)} แถว / ${fmt(rebuild.sourceProjectUnique)} Project IDs, ทีม ${fmt(audit.sourceRows.team)} แถว, ประวัติ ${fmt(audit.sourceRows.hr)} แถว ตรวจ source SHA256 ตรงกับ handoff สำหรับทีม/ประวัติ สร้าง PERSON-V09 namespace จาก USER_ID_CARD แบบข้อความตรงต้นฉบับ ไม่จำกัด 13 หลัก ไม่ใช้ชื่อเป็น key และเก็บ raw row trace ไว้ใน private เท่านั้น

staging ${fmt(global.projects)} โครงการ / ${fmt(global.stagingPersons)} Y researchers; 12 Focus Areas ใช้ v0.8 context-supported project scope เดิมเมื่อเลือกหมุดหมาย; ไม่เลือกหมุดหมายแสดงทุก ${fmt(global.projects)} โครงการ จำนวนโครงการ ปี คณะเจ้าของโครงการ และงบประมาณเหมือน baseline ทุก ${matrix.length} filter scenarios ที่ตรวจ ค่าได้รับ ${fmt(global.budgetReceived)} บาท / เสนอขอ ${fmt(global.budgetRequested)} บาท เก็บแยกกันตามข้อมูลจริง

${table(['รายการ','ผล','หลักฐาน/นิยาม'],reconciliation.map(([a,b,c])=>[a,fmt(b),c]))}

## สาเหตุความแตกต่างและข้อจำกัด
- 3,366 เดิมเป็น legacy resolved population รวมสถานะหลายประเภท จึงเทียบกับ PSU_STAFF=Y โดยตรงไม่ได้; candidate exact-source identifier groups ทั้งหมด ${fmt(audit.after.distinctNonblankIdentifiers)} กลุ่ม
- SQL เจ้าของข้อมูล 2,147 กับ export ก่อน clean ${fmt(audit.before.distinctY)} ต่างกัน 4 กลุ่ม ยังระบุสาเหตุระดับฐานข้อมูลไม่ได้เพราะไม่มี SQL จริงและ database snapshot ห้ามปรับยอดให้ตรง
- คัดโครงการยกเลิก/ยุติ ${rebuild.excludedProjectRows} แถว และ deduplicate Project ID: source unique ${fmt(rebuild.sourceProjectUnique)} → ${fmt(global.projects)}; distinct Y ลดลง ${audit.before.distinctY-audit.after.distinctY} กลุ่ม
- Handoff Y nationality 2,083 Thai / 47 Foreign / 0 review; staging conservative rulesเป็น ${fmt(global.thai)} / ${fmt(global.international)} / ${fmt(global.nationalityReview)} ตามลำดับ ไม่บังคับยอดให้ตรง มีค่าสัญชาติที่ไม่รู้จักและหลายค่าซึ่งต้องทบทวน พจนานุกรมเป็น local rules; ไม่ใช่ผลรับรองสัญชาติ
- Handoff identity review 2 กลุ่ม; source พบ placeholder/anonymous ควรทบทวนรวม ${global.identityReview} กลุ่ม ไม่มี Y ถูกตัดออกจากเหตุนี้; มีหนึ่ง anonymous group รูปแบบ13หลักที่ไม่มีชื่อ/STAFF_IDและถูกใช้ซ้ำ198รายการ ไม่ใช่คนที่ยืนยันได้1คน
- พบ ${lineage.identity.sharedSourceStaffValues} STAFF_ID values เชื่อมมากกว่าหนึ่ง source identifier ใน PRPM+HR union, กระทบ ${lineage.identity.activeGroupsTouchingSharedStaff} กลุ่มใน scope; ไม่ merge บุคคลด้วย STAFF_ID และไม่โอนประวัติข้าม identity ที่กำกวม ธงนี้แยกจาก shared USER_ID_CARD
- PROFILE_DATE อยู่ในรายการเปลี่ยนตำแหน่ง/ย้ายหน่วยงาน/ตัดโอนอัตรา ไม่พิสูจน์ first hire; 393 เดิม → ${global.newResearchers} ใหม่เป็นเพียง provisional aggregate จากประชากร/ประวัติที่ต่างกัน ไม่อ้าง transition ระดับคนหากไม่มี verified legacy crosswalk
- ผู้ร่วมวิจัยภายนอกที่ยืนยันแล้ว = NOT_DETERMINED ไม่ใช่ 0 และไม่ใช่ N_ONLY ทั้งหมด
- Namespace ใหม่ไม่ย้ายชื่อผ่านการจับคู่ชื่อหรือ relation signature; English names/affiliation สร้างจาก source identity group โดยตรง เฉพาะชื่อเดียว/สังกัดเดียวที่มีหลักฐาน ส่วนคลุมเครือใช้ fallback ไม่ยืนยัน HR ปัจจุบัน

## ผลทดสอบ
${sourceTests.pass}/${sourceTests.pass+sourceTests.fail} source checks; ${tests.pass}/${tests.pass+tests.fail} staged checks รวม cross-page ${matrix.length} scenarios; Chrome baseline ${baselineUI.results.length} และ staging ${ui.results.length} checks ผ่าน รวม 3 เมนู/6 แท็บ, English/affiliation/profile/geography เปิดตามสิทธิ์โดยไม่ capture ชื่อ, responsive 1280/1600, เมนู 4–5 ปิด UI/API

Regression เดิม 160 tests: 155 PASS / 5 historical hash FAIL (119:114/5, presentation16/16, consistency17/17, executive8/8); isolated full baseline Chrome Matchmaker/Team PASS. ไม่เปลี่ยน tests/expected hashes. Staging matching/team เรียกอัลกอริทึมเดิมกับ Y pool ได้จริง แต่เมนูยังปิดและไม่ใช่ accuracy evaluation

Classification fingerprint ${sameClassification?'ตรงกัน':'ต่างกัน'}: ${before.classificationFingerprint} (before/after); hashes lib/data/public/config/tests/data/original private/source ใน baseline ที่บันทึกไว้ไม่เปลี่ยน รายละเอียด JSON และ regression logs อยู่ evidence/

## ข้อผิดพลาดและการแก้ไข
1. Python launcher ใช้ไม่ได้: ใช้ .NET ZIP/XML parser อ่าน cell shared strings/date text แทน ไม่ดาวน์โหลด package
2. Staging privacy assertion รอบแรก 2 checks ตรวจชื่อ USER_NATIONALITY ในคำอธิบาย provenance ผิดเป็นข้อมูลรายบุคคล: แก้ให้ตรวจ JSON property และ raw identifier/name values จริง เก็บ first-run evidence แล้วทดสอบซ้ำครบ
3. ตรวจพบ STAFF_ID หลาย source identifiers: แยก HR_LINK_STATUS และบล็อกการเชื่อม history ที่กำกวม; ไม่ตัด exact-card Y person อัตโนมัติหรือ transfer identity
4. Derived-export script import alias ผิด syntax: แก้เป็น engine as e และตรวจรันจริง
5. Historical 5 hash failures คงเดิม แสดง PARTIAL โดยไม่มีการแก้ expected hash

## สถานะตรวจรับ
${table(['ด้าน','สถานะ','เหตุผล'],[['Data Reconciliation','PARTIAL','source counts reproduced; SQL discrepancy4 and owner definitions remain'],['Identity Validation','PARTIAL','text/zeros/non13 verified; shared placeholders and staff conflicts need source-owner review'],['PSU Membership Definition','PENDING_OWNER_APPROVAL','Y-in-selected-project proposed; N not confirmed external'],['Nationality Validation','PARTIAL',global.nationalityReview+' Y groups need review; handoff differs'],['Career Validation','PARTIAL','PROFILE_DATE not verified first hire'],['Functional Acceptance','PARTIAL','staged checks PASS; original historical5 FAIL remain'],['Classification Preservation',sameClassification?'PASS':'FAIL','actual fingerprint + project scope/hash evidence'],['Matching/Team Logic Preservation','PASS','source hashes unchanged; staged pool and engine execution checked'],['Expert Accuracy Evaluation','NOT_RUN','no expert ground truth / accuracy evaluation'],['Internal Staging Review','READY_FOR_OWNER_REVIEW','controlled demo with provisional labels; not approved population'],['Production Readiness','NOT_READY','no promotion, deployment or production acceptance']])}

## งานค้างและขั้นตอนถัดไป
เจ้าของข้อมูลพิจารณา SQL4กลุ่มต่างกัน, นิยาม PSU_STAFF/N/STAFF_ID, shared placeholders/79stafflinks, nationality review labels และ first-hire source พร้อมอนุมัติ population/crosswalk ก่อนใช้ข้อมูลใหม่ในระบบหลัก ไม่ได้เปลี่ยน default ในรอบนี้ ดู 06_ROLLBACK_AND_RUN.md และ 07_OWNER_DECISIONS.md
`);
write('02_RECONCILIATION.md',`# Reconciliation and source traceability
${table(['Metric','Observed','Definition/source'],reconciliation.map(([a,b,c])=>[a,fmt(b),c]))}

Original source metadata/hashes: evidence/original-audit.json. Clean source project sets/budgets: evidence/rebuild-reconciliation.json. Per-project aggregate trace: project_reconciliation.csv. Raw PERSON_KEY→USER_ID_CARD/STAFF_ID/team-row/HR-row trace is available ONLY in private/source_extracted_v09/owner-row-trace-INTERNAL_ONLY.json; excluded from ZIP and logs. Row numbering is worksheet row number, header=1. No raw IDs are printed in these reports.

Before memberships ${audit.before.membershipRows} → after ${audit.after.membershipRows}; person-project relations ${rebuild.sourceRelations}, distinct source groups ${audit.after.distinctNonblankIdentifiers}; Y-only relations and strict edges rebuilt in ignored staging/derived outputs. Original source team/HR hashes equal supplied handoff; project XLSX compared by Project IDs and both budget fields against original cleaned CSV (zero conflicts).

After clean source ${audit.after.lengths.non13} non-13-digit identifier groups and ${audit.after.lengths.leadingZero} leading-zero groups retained; ${lineage.identity.yNon13} Y groups are non13. No nationality inference from length. All ${audit.sourceRows.team} team identifier cells use shared-string Excel storage, preserving zeros in extraction. No assertion that each nonblank identifier is a certified real person.

External proxy N memberships ${rebuild.external.membershipRows}, distinct N identifiers ${rebuild.external.distinctNonblankIdentifierGroups} (includes mixed15), provisionally identifiable non-placeholder groups ${rebuild.external.provisionallyIdentifiableGroups}, review ${rebuild.external.identityReviewGroups}, N memberships missing ID ${rebuild.external.missingIdentifierMembershipRows}; confirmed external PSU people remains null/NOT_DETERMINED. Missing identity across all statuses ${audit.after.missingIdentifierRows} memberships is not a person count.
`);
write('03_METHODOLOGY.md',`# Actual methodology and architecture
Node.js ${process.version}, built-in HTTP + Vanilla Browser UI and original v0.8.3 design. PowerShell/.NET reads OOXML zip/shared strings into ignored private JSON; no Excel/identifier numeric cast, no external service/model/package. Exact nonblank USER_ID_CARD text forms one provisional group; PERSON-V09 is a deterministic separate sequential namespace for the current build, not a permanent verified crosswalk. Names never key the grouping.

PSU membership is scope-local any Y; mixed Y/N subset of Y. N_ONLY and unknown remain separate. STAFF_ID is secondary history-link evidence, never a count of people. Shared staff links are held for review, exact-card groups remain distinct. Placeholder/shared ID groups excluded from eligible person/recommendation pool; no eligible Y excluded in this snapshot. Missing source IDs remain memberships only.

Nationality: USER_NATIONALITY only. Thai/explicit dual-Thai values → Thai provisionally; locally recognized non-Thai labels → International; absent→Unknown; unrecognized/multiple unresolved values→Review. Intl.DisplayNames local region labels plus explicit local lexical vocabulary; no country breakdown or person-level nationality API. Conservative results differ from supplied handoff and require vocabulary/source review.

Career: earliest ISO PROFILE_DATE across same source identity and every safely linked STAFF_ID history, cutoff 2021-12-01 inclusive at 2026-12-01, future/missing excluded. HR records describe employment-history events, not proven first hire; New Researchers remains provisional, Unknown preserved. No latest-STAFF shortcut.

All project-classification v0.8, concepts/topics, geography extraction, TF-IDF/contextual matching v0.5, team selection and community algorithms are original modules, unmodified. Separate Node registerHooks process replaces only read() table access in memory, with fail-closed source boundary checks and explicit v09/committee flags. All projects/corpus read from unchanged original data; only person/relations/strict edge inputs are staged. It never patches source on disk or changes cloud configuration.

Network: distinct exact-ID eligible Y persons must both have Y membership in SAME selected Project ID; pair evidence is regenerated and weights count unique shared projects. Communities recomputed using original weighted label propagation, ${before.communities}→${global.communities}, preliminary heuristic. Themes/cross-focus/geography/profile person unions use the rebuilt Y relations; project counts and money preserve project scope.

English names and affiliation are derived directly from raw team rows grouped by exact source identity. Use only a single observed English name or faculty pair; ambiguous/missing values fallback. No legacy-name transfer by guessed matching. ${rebuild.lookupCoverage.englishSingle}/${global.stagingPersons} eligible Y have single English names; ${rebuild.lookupCoverage.affiliationSingle}/${global.stagingPersons} have single observed affiliation. PRPM affiliation is historical, not HR-current confirmation. All private lookups stay outside static assets, Git and Review ZIP; names/affiliation exposed only when existing internal capability and names=1 are active.

Matching/team datasets regenerated; original ranking weights and team logic untouched. Evidence-bearing outputs tested in local engine, menus4–5 remain403/disabled. Functionality does not establish scientific relevance, identity truth, nationality accuracy or AI accuracy. Expert evaluation NOT_RUN.
`);
write('04_TEST_REPORT.md',`# Actual test results
${table(['Suite','Result','Evidence'],[['Original regression119','114 PASS / 5 historical FAIL','evidence/regression-original-119-tests.txt'],['Presentation16','16 PASS','evidence/regression-presentation-16-tests.txt'],['Existing consistency17','17 PASS','evidence/regression-consistency-tests.txt'],['Executive8','8 PASS','evidence/regression-executive-tests.txt'],['Source reconciliation',sourceTests.pass+' PASS / '+sourceTests.fail+' FAIL','evidence/source-tests.json'],['Staged integrity/privacy/cross-page',tests.pass+' PASS / '+tests.fail+' FAIL','evidence/staged-tests.json'],['Chrome baseline',baselineUI.results.length+' PASS','evidence/ui-before.json'],['Chrome staging',ui.results.length+' PASS','evidence/ui-after.json'],['Isolated full baseline enabled menus','Matchmaker/Team Chrome PASS','evidence/regression-enabled-ui-log.txt']])}

${matrix.length} staged filter scenarios: all scope, all12 areas, year perarea, year+faculty perarea and additional evidence scopes. Actual staged APIs Overview/Landscape compared to independent local aggregation and live baseline project/year/faculty/budget values; network evidence validates both endpoints Y within same project. This is sampled filter coverage, not exhaustive cartesian testing of all possible filters. Source tests validate exact-ID grouping, row lineage, flags/roles, date provenance, privacy-safe lookupFK and raw project dedup/budgets. Staged tests also verify private/static URLs404, menus4–5 APIs403, mode-off names/affiliation restrictions and mode-on source-derived profile consistency.

Historical5 failures concern old source hashes (including lib/data.mjs from pre-existing cloud loader changes); files and expected hashes retained. Full suite acceptance remains PARTIAL. First-run privacy test false positives retained separately; final corrected property/value checks passed. Expert identity/HR/nationality/AI accuracy not certified. Rollback source restore NOT_RUN because source never replaced; staging-only stop/return-to8765 documented and isolation tested.
`);
write('05_FOCUS_AREA_IMPACT.md',`# 12 Focus Areas — same project classification, changed population
All rows use v0.8 context-supported scope; none selected = all3850. Multi-label area totals must not be summed as unique total projects/people. Budget values are exact API sums, not hardcoded display values.

${table(['Focus','Projects','Old people','Y people','Old pairs','Strict Y-Y pairs','Thai','International','Nationality review','New provisional','Communities'],scopes.map(r=>[r.filter.area+' '+areaLabels.get(r.filter.area),r.projects,r.baselinePersons,r.stagingPersons,r.baselineEdges,r.edges,r.thai,r.international,r.nationalityReview,r.newResearchers,r.communities]))}

Full numerical CSV: focus_area_impact.csv. Full filtered evidence: evidence/cross-page-matrix.json. All observed project counts, budget sums and year/faculty distributions match baseline. Project classification fingerprint before/after: ${sameClassification?'MATCH':'MISMATCH'}.
`);
write('06_ROLLBACK_AND_RUN.md',`# Local run and rollback
Default system stays at http://127.0.0.1:8765/ with original data and source. Staging is http://127.0.0.1:8769/ (loopback only).

Start from project directory in PowerShell: powershell -ExecutionPolicy Bypass -File .\\scripts\\start-v09-staging.ps1 (or pwsh -File ./scripts/start-v09-staging.ps1). Requires Node24 and existing locally generated staged datasets/private lookups. It explicitly sets committee edition, local flags and internal presentation capability; names checkbox still controls individual identity display. Do not use a port8765 override; startup guard refuses it. No Docker or production changes.

Rebuild only on authorized local source updates: run scripts/extract-v09-source.ps1, node scripts/build-v09-population.mjs, node scripts/source-tests-v09.mjs; restart staging ONLY and rerun source/staged/UI checks. New source/lookup hashes are checked on startup; rebuild output is not approved automatically.

Staging implementation: staging/v09/register.mjs injects read adapter in memory; run.mjs wraps unchanged server and serves extra population panel over unchanged page assets. Do not run register without explicit PSURE_POPULATION_STAGE=v09. All data are in output/population_v09_staging and private/population_built_v09; raw source and original data remain read-only. No automatic promotion path.

Rollback: simply close staging process started with scripts/start-v09-staging.ps1 (Ctrl+C when foreground); continue original8765. For background process, verify listening port8769 PID command line includes staging/v09/run.mjs before stopping that PID; never stop an unidentified process, containers or baseline8765. No file restoration is required. Source backup/hashes are in output/population_v09_review/baseline/rollback and protected-hashes.json locally; excluded from ZIP. Rebuild scripts can be retained for audit; do not overwrite original data/private/lookups with staging results.

Owner review demo: 8765 Overview old cohort → 8769 Overview experimental scope and demographics → Medical496 projects/610Y people → Strategic six tabs → Network strict2125pairs → names-on profile/affiliation only for authorized internal audience → names-off before capturing/exporting → explain unresolved SQL4 / nationality / first-hire / external definitions. Menus4–5 remaindisabled; do not present matching accuracy.
`);
write('07_OWNER_DECISIONS.md',`# Owner decisions before population promotion
1. Supply exact SQL and export timestamp/join/status conditions to reconcile owner-reported2147 against reproducible original export${audit.before.distinctY}; no assumption about four missing identifiers.
2. Approve or revise scope-local PSU_STAFF=Y definition. Explain N rows with STAFF_ID, mixed15 and unknown2. Do not relabel N_ONLY1483 as confirmed external people.
3. Review placeholder/anonymous groups${global.identityReview} vs handoff2, and79 shared STAFF_ID links affecting156 active identifier groups. Private row trace lists original worksheet rows for authorized investigation; it is excluded from Review ZIP. Decide migration crosswalk separately; PERSON-V09 keys are separate from original keys.
4. Review nationality labels: staging Thai${global.thai}/International${global.international}/Review${global.nationalityReview}, vs handoff2083/47/0. Includes conservative unrecognized labels and unresolved multiple values; private nationality-review.json remains local only. Approve normalized vocabulary with provenance before changes; no forced target counts.
5. Confirm what PROFILE_DATE means and obtain verified first-hire dates if required. New402/Over51005/Unknown723 are history-based provisional statuses, not employment age certification.
6. Approve English name and PRPM affiliation identity lookup/crosswalk policies; no unverified legacy transfer or HR-current affiliation assertion. Confirm production access controls separately.
7. Resolve historical source-hash governance through source diff/owner review; do not edit expected hashes just to pass. Expert relevance/AI accuracy evaluation remains separate and NOT_RUN.

Current delivery is complete for staged reconciliation/owner review, PARTIAL for population approval/identity/nationality/first-hire/external truth. Main runtime remains unchanged. No promotion or deployment authorized/performed.
`);
write('08_PRIVACY_VALIDATION.md',`# Privacy and preservation
Raw identifiers, source spreadsheets, raw corpus, private row trace, source-derived lookups and person-level nationality/derived datasets are excluded from the Review ZIP. They remain within ignored private/ or output/population_v09_staging and are not served by static routes. API responses contain PERSON-V09 pseudonyms/evidence project IDs; no raw USER_ID_CARD/STAFF_ID or per-person nationality fields. Internal names/affiliation still require existing internal capability + opt-in names=1. Screenshots captured with names disabled and full source/legacy name guards; authorized named UI was asserted without capture.

Local code/data only; no external AI/service calls, new dependencies, cloud changes, commits or deploy. Existing .gitignore and .vercelignore exclude private/data/output/xlsx/csv/zips/env. Original hashes in baseline/protected-hashes.json checked after work. Archive uses explicit allowlist, text scan for actual raw source identifiers and full names, file manifest, ZIP entry/content verification and anonymous screenshot UI evidence. See evidence/package-validation.json for actual package checks (do not assume PASS until generated).

Statistical tables include aggregates and project references only. Small group aggregate disclosure is not a production privacy review; this is internal owner review. No nationality details per country/person are exported.
`);
write('README.md',`# PSURE Population v0.9 — Owner Review Package
Start with 01_FINAL_REPORT.md, 02_RECONCILIATION.md and 07_OWNER_DECISIONS.md. Source-derived staging at http://127.0.0.1:8769; baseline remains http://127.0.0.1:8765. Run/rollback in06_ROLLBACK_AND_RUN.md. This archive is an evidence package, not a deployable application or approved population replacement.

Reports, reconciliation CSV,12area comparison, anonymized before/after screenshots and actual test/hash evidence only. No raw corpus/private source/lookups/credentials included. Person-level original-row trace and derived datasets are available only inside the original local workspace to authorized owner reviewers. SQL2147 discrepancy, nationality review, sharedstaff, first-hire and external definitions are explicitly unresolved; no AI accuracy claim.
`);
const rows=[['Metric','Observed','Provenance'],...reconciliation.map(([a,b,c])=>[a,b==null?'NOT_DETERMINED':b,c])],cell=x=>'"'+String(x).replaceAll('"','""')+'"';write('population_reconciliation.csv',rows.map(r=>r.map(cell).join(',')).join('\n'));const keys=['area','projects','baselinePersons','stagingPersons','baselineEdges','edges','thai','international','nationalityReview','newResearchers','communities','budgetRequested','budgetReceived','status'];write('focus_area_impact.csv',[keys.join(','),...scopes.map(r=>keys.map(k=>k==='area'?r.filter.area:r[k]).map(cell).join(','))].join('\n'));
write('master.md',`# v0.9 Acceptance Tracker
- [x] Original source hashes/schema/text-cell audit, before/after counts and missing/non13/leading-zero checks
- [x] Independent staged person/relations/strict graph and private source-row lineage; original data unchanged
- [x] Original project scope/budgets/classification preserved;12area/filtered API comparisons
- [x] Aggregate demographics, original3menus/6tabs/privacy and disabled4–5 retained
- [x] Source-derived English/affiliation safe fallbacks; no guessed identity transfer
- [x] Source and staged automated tests, all160 original regression, Chrome screenshots
- [x] Reports and owner decisions prepared
- [ ] Owner approves PSU membership definition, SQL4 reconciliation, nationality and shared identifiers
- [ ] Verified first-hire / confirmed external affiliation evidence (not supplied)
- [ ] Historical5hash acceptance resolution (not changed)
- [ ] Expert accuracy evaluation / production readiness / default promotion (not performed)
`);
const status={at:new Date().toISOString(),sourceTests:{pass:sourceTests.pass,fail:sourceTests.fail},stagedTests:{pass:tests.pass,fail:tests.fail},regression:{total:160,pass:155,historicalFail:5},classificationPreserved:sameClassification,mainRuntimeUnchanged:true,statuses:{dataReconciliation:'PARTIAL',identityValidation:'PARTIAL',psuMembershipDefinition:'PENDING_OWNER_APPROVAL',nationalityValidation:'PARTIAL',careerValidation:'PARTIAL',functionalAcceptance:'PARTIAL',stagedChecks:tests.fail||sourceTests.fail?'FAIL':'PASS',internalStagingReview:'READY_FOR_OWNER_REVIEW',productionReadiness:'NOT_READY',expertAccuracyEvaluation:'NOT_RUN'}};write('evidence/acceptance.json',JSON.stringify(status,null,2));
console.log('Review reports generated from actual evidence.');





