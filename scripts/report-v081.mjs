import fs from 'node:fs';import assert from 'node:assert/strict';const dir='output/committee_presentation_v081_review',get=p=>JSON.parse(fs.readFileSync(`${dir}/${p}`)),put=(p,s)=>fs.writeFileSync(`${dir}/${p}`,s.trim()+'\n'),summary=get('04_FOCUS_AREA_SUMMARY.json'),policy=get('05_POLICY_REFERENCE_COMPARISON.json'),src=get('evidence/source-validation.json'),reg=get('evidence/regression-comparison.json'),ui=get('evidence/ui-committee.json'),enabled=get('evidence/ui-enabled.json'),runner=get('evidence/test-runner.json'),app=get('evidence/application-status.json');assert.equal(ui.status,'PASS');assert.equal(enabled.status,'PASS');assert.equal(runner.presentation.exitCode,0);assert.equal(reg.sameFailureSet,true);const table=summary.areas.map(a=>`| ${a.label} | ${a.projects} | ${a.persons} | ${a.primary}/${a.secondary} | ${a.topicParentGroups}/${a.topicSubgroups} | ${a.geography.withAnyMention}/${a.geography.withSiteCandidate} | ${a.geography.provinceCount} |`).join('\n');
put('01_FINAL_REPORT.md',`
# PSURE v0.8.1 — Committee Presentation Edition

จัดเตรียมวันที่ 2 ธันวาคม 2569 (Asia/Bangkok) ในโหมดปกติ บน http://127.0.0.1:8765 ไม่มีการ deploy, Docker migration หรือเรียก external AI services

## งานที่สำเร็จจริง

- เปิดเมนู 1 Research Overview, 2 Strategic Research Landscape, 3 Research Collaboration Network
- ปิดเมนู 4–5 ทั้งปุ่ม, direct client navigation และ API /api/match, /api/analysis, /api/team, /api/projects?q=… (403 FEATURE_DISABLED) เส้นทาง project/profile/explorer ที่ใช้ร่วมกับเมนู 1–3 ยังใช้งานได้
- เก็บ source/Matching v0.5/Team Builder/tests/data ครบ เปิดกลับได้ด้วย PSURE_PRESENTATION_EDITION=full และ restart ไม่ต้องแก้ algorithm
- รักษา layout/navigation/Strategic 6 Tabs เพิ่มข้อความขอบเขตข้อมูลตามที่กำหนดตรงตัว ตรวจปีจริง 2565–2569 ครบ 5 ค่า
- ลดศัพท์ภายในใน status, types, career, คำอธิบายและจำนวนคน โดยเก็บ machine values ของตัวกรองและความหมายทางสถิติเดิม
- English names/PRPM affiliation ยังใช้ Internal Presentation Mode เดิม ภาพส่งออกปิดชื่อทั้งหมด
- ตรวจ PDF 4 หน้า เปรียบเทียบชื่ออังกฤษและ SO links ครบ 12 หมวด พร้อมรายงานส่วนที่ PDF ไม่ได้ระบุ โดยไม่เปลี่ยน classifier
- มีสรุป JSON/CSV/Markdown ทั้ง 12 หมวด ภาพ 8 หน้าหลักสำหรับนำเสนอและภาพ interaction เพิ่ม, Demo Script เมนู 1–3, privacy/rollback/evidence

## ขอบเขตข้อมูล

${app.dataScope}

ข้อมูลจริง 3,850 โครงการ, 3,366 PERSON_KEY, 15,628 คู่ความร่วมมือ; ปี 2565–2569. แต่ละหมุดหมายซ้อนกันได้ ห้ามรวมยอดแถวเป็นจำนวนโครงการหรือคนไม่ซ้ำทั้งมหาวิทยาลัย. Early-career จากประวัติแรกสุดที่พบยังเป็น provisional; ต้นสังกัด PRPM ไม่ใช่ HR ปัจจุบันที่ยืนยันแล้ว

## ผลก่อนและหลัง

ก่อน: เปิดเมนู 1–5 และ matching/team APIs. หลัง: Committee เปิด 1–3, ปิด 4–5; full configuration เปิดครบได้จริงใน isolated process. ผล v0.8 ไม่เปลี่ยน: 77 API payloads ที่ Committee อนุญาต SHA256 ตรงก่อนแก้ทั้งหมด; 3 payloads ที่ตั้งใจปิดถูกตรวจใน full configuration ด้วยชุด all80 assertions และ Chrome ของเมนู 4–5

ทุก lib/algorithm/resolver และ source tests เดิมคง hash เทียบ baseline ที่เริ่มรอบนี้ ข้อมูล 19 CSV/private 3 CSV คงเดิม. ไม่แตะผลจำแนก v0.8 หรือ classification framework. Overview focus chart ยังเป็น baseline เดิมและมีป้ายกำกับ; สรุปสำหรับสไลด์ใช้ refined v0.8 Strategic scope เท่านั้น

## ผลทดสอบตามจริง

| ชุดตรวจ | ผล |
|---|---|
| Baseline tests เดิมก่อนแก้ | 119 รัน: 114 ผ่าน / 5 ไม่ผ่าน / 0 skip |
| เดิมหลังแก้ ใน isolated full-enabled configuration | 119 รัน: 114 ผ่าน / 5 ไม่ผ่าน / 0 skip |
| Presentation tests ใหม่ | 16/16 PASS |
| Chrome Committee 3 เมนู/6 Tabs/direct navigation/API/privacy | PASS, runtime exceptions 0 |
| Chrome re-enabled Matchmaker/Team ใน isolated full | 2/2 PASS |
| Classification/analysis fingerprints | 77/77 Committee ที่อนุญาตคงเดิม; all80 ใน full PASS |
| Data/private/current protected source | PASS |

5 failures เดิมเป็น historical source-hash checks ที่พบตั้งแต่ก่อนงานนี้ โดย lib/data.mjs ถูกเพิ่ม cloud loader มาก่อน และ public/identity.js มีรูปแบบ source ต่างจาก archive เดิม. เก็บ source ปัจจุบัน ไม่ย้อนงานส่วนอื่น ไม่เปลี่ยน tests ไม่เขียนทับ historical baselines. ชื่อ failure ทั้ง 5 ก่อน/หลังตรงกัน จึงไม่รายงานว่า119ผ่านทั้งหมด รายละเอียดใน06_TEST_REPORT.mdและevidence/regression-comparison.json

## ไฟล์ที่สร้างหรือแก้

แก้ server.mjs, public/app.js, public/index.html, public/executive.js, public/strategic-v08.js, public/style.css, package.json, README.md, master.md. เพิ่ม config/committee-presentation.json, config/full-prototype.json, config/presentation.mjs, public/presentation.js, tests/presentation.test.mjs และ scripts/*v081*. รายการเต็ม evidence/change-inventory.json. ไม่แก้ lib/data.mjs หรือ resolver ที่มี drift ก่อนรอบนี้ และไม่เรียก cloud/production runtime

## ข้อผิดพลาดและการแก้

1. พบ 5 historical-hash failures ก่อนเริ่ม เก็บไว้และแยกจาก checks ที่เพิ่มใหม่ ไม่ลดเกณฑ์เพื่อให้ผ่าน
2. Runtime PDF ไม่มี fitz/Poppler จึงใช้ bundled pypdf + pypdfium2 สกัดและ render ครบ4หน้า ตรวจภาพจริง ไม่ติดตั้ง/อัปโหลดเอกสาร
3. รัน original119 และ all80 comparison พร้อมกันครั้งแรกพบ ECONNRESET เพิ่มชั่วคราว ปรับ runner เป็น serial และ --test-concurrency=1 เพื่อให้ server รับงานไม่ทับกัน แล้ว rerun กลับเหลือ5 failuresเดิม / new16ผ่านทั้งหมด เก็บ attempt log ไว้
4. ปรับ option labels เป็นไทยโดยคง option.value เดิม และทดสอบ type selector ผ่าน Chrome ไม่เปลี่ยน data หรือผลวิเคราะห์

## งานค้างและข้อจำกัด

ต้องให้เจ้าของ source ทบทวน 5 historical-hash drift กับงาน cloud ที่เพิ่มมาก่อนรอบนี้ หากต้องการ regression suite เป็นสีเขียวทั้งหมด. การทบทวนดังกล่าวอยู่นอกขอบเขต presentation และไม่ได้ลบ/ยกเว้น checks. นโยบาย PDF ยืนยันชื่อ/SO links ได้ แต่ไม่กำหนด detailed inclusion/exclusion หรือรับรองความแม่นยำ. Expert accuracy ยัง NOT_RUN. Production ยังไม่พร้อม auth/RBAC และไม่ได้ทดสอบ. Startup ต้องรอ local index ก่อน HTTP ready. Restore rollback จริง NOT_RUN แต่ backup hashes ตรวจครบ

## สถานะตรวจรับ

| สถานะ | ผลและขอบเขต |
|---|---|
| Functional Acceptance | PARTIAL — features ใหม่/functional checks ผ่าน แต่119เดิมยังมี5 preexisting hash failures |
| Committee Presentation Readiness | READY สำหรับสาธิตภายในเฉพาะเมนู1–3 พร้อมแจ้งข้อจำกัด ไม่ใช่การรับรอง119ผ่านทั้งหมด |
| Classification Preservation | PASS — current source/protected hashes +80 isolated assertions/77 live payloads |
| Matching and Team Builder Preservation | PASS — code เดิม, matching fixtures และ re-enabled UI/API ใน isolated full |
| Policy Reference Validation | PASS เฉพาะชื่ออังกฤษ/SO links12/12; algorithm criteria NOT_DEFINED_IN_SOURCE |
| Expert Accuracy Evaluation | NOT_RUN |
| Production Readiness | NOT READY |

## เปิดใช้ / rollback / ขั้นต่อไป

Committee เป็นค่าเริ่มต้นของ normal local mode หรือกำหนด PSURE_PRESENTATION_EDITION=committee แล้ว node server.mjs. เปิด Internal Presentation Mode เฉพาะการนำเสนอภายในที่ได้รับอนุญาตตามเดิม. เปิดครบ5ด้วยค่า full; fullที่ใช้ทดสอบอยู่ process/portแยกและปิดแล้ว ไม่เปิด4–5ในappหลัก. อ่าน07_DEMO_SCRIPT.mdและ09_ROLLBACK.md. ขั้นต่อไปคือซ้อม flow1–3 ใช้04summaryปรับPowerPoint และให้เจ้าของ source จัดการ historical drift โดยผ่านการ review ไม่แก้ผลวิเคราะห์อัตโนมัติ
`);
put('02_FEATURE_FLAGS.md',`
# Feature flags

Normal local default: committee. อ่าน config/committee-presentation.json หรือ config/full-prototype.json ตอนเริ่ม process; เปลี่ยน config ต้อง restart. Query parameter/client JS เปลี่ยน server flags ไม่ได้

| Menu | Committee | Full |
|---|---|---|
| 01 Research Overview | enabled | enabled |
| 02 Strategic Research Landscape | enabled | enabled |
| 03 Research Collaboration Network | enabled | enabled |
| 04 AI Research Matchmaker | disabled | enabled |
| 05 Research Team Builder | disabled | enabled |

API ที่ปิด: /api/match, /api/analysis, /api/team และ ranked project retrieval /api/projects?q=… ตอบ403 FEATURE_DISABLED ก่อนเรียก engine. Common evidence APIs /api/project, /api/profile, /api/explorer, /api/geography, /api/network-v06 ยังเปิด. Public nav มี disabled/aria-disabled และ guard ที่ exported navigateToView/render ป้องกัน direct calls. Backend เป็นตัวบังคับสุดท้าย

PowerShell: $env:PSURE_PRESENTATION_EDITION='committee' หรือ 'full'; node server.mjs. Invalid value fail closed. ไม่ expose config editor/API. Preexisting cloud source branch คง full behavior ไว้; ไม่เรียกหรือ deploy branch นั้นในรอบนี้
`);
fs.writeFileSync(`${dir}/02_FEATURE_FLAGS.json`,JSON.stringify({normalDefault:JSON.parse(fs.readFileSync('config/committee-presentation.json')),reEnable:JSON.parse(fs.readFileSync('config/full-prototype.json')),environment:'PSURE_PRESENTATION_EDITION=committee|full',restartRequired:true,cloud:'Preexisting behavior retained; not deployed/tested in this task'},null,2));
put('03_BEFORE_AFTER.md',`
# Before / after

| รายการ | ก่อน | หลัง |
|---|---|---|
| Normal menus | 1–5 เปิด | 1–3 เปิด;4–5 disabled |
| Matching/Team endpoints | 200 เมื่อ valid request | 403 ใน committee;200/fixture parity ใน isolated full |
| Direct client navigation | ไปได้5หน้า | guard ปฏิเสธ3/4 indexes ใน committee |
| Data scope | snapshot date หลายตำแหน่ง | ข้อความ5FYและsnapshotตรงข้อกำหนด ในDashboard/Overview/Strategic/Network/footer |
| ปีงบประมาณ | 2565–2569 | เท่าเดิม ตรวจจาก CSV/meta |
| Strategic layout/tabs | 6 Tabs | 6 Tabsเดิม |
| Analysis/classification | v0.8 | v0.8เดิม ไม่มี algorithm change |
| Identities | Internal Presentation Mode | resolver/สิทธิ์เดิม ไม่มีชื่อในภาพส่งออก |
| Original119 | 114PASS/5preexistingFAIL | 114PASS/5failuresเดิม |

Before images3ภาพมาจาก archived real v0.8 review ที่เก็บไว้ก่อนรอบนี้ ไม่ใช่ fresh capture ของ source cloud edits ก่อนเริ่ม. Source ปัจจุบันและ80 fingerprints เก็บก่อนแก้ใน baseline/. After imagesเป็น Chrome ของ Committee จริง. จึงใช้ภาพดูpresentationและใช้hash/APIตรวจanalysispreservationแยกกัน
`);
put('04_FOCUS_AREA_SUMMARY.md',`
# สรุปสำหรับปรับ PowerPoint — ผล v0.8 เดิม

${app.dataScope}

Scope: Context-supported candidate. นักวิจัยเป็น PERSON_KEY ไม่ซ้ำ. พื้นที่เป็นข้อความที่ยัง UNVERIFIED ไม่ใช่ confirmed research sites. Primary/Secondary เป็นผลกฎเบื้องต้น ไม่ใช่ expert labels. หมุดหมายซ้อนกันได้ ห้ามบวกแถวเป็นยอดมหาวิทยาลัย

| หมุดหมาย | โครงการ | นักวิจัย | Primary/Secondary | Parent/Subtopics | Mention/Site candidates | จังหวัดจากmentions |
|---|---:|---:|---:|---:|---:|---:|
${table}

JSON ให้ top-level counts, ประเภทหลักฐานทุกrelation, ชื่อประเด็น/ประเด็นย่อยพร้อมcounts, geographycontexts/people/provinces/relations ทั้ง12หมวด. CSV สำหรับนำเข้าPowerPoint/Excelมีตัวเลขหลัก ไม่ใส่ชื่อบุคคล. Overview ทั้งมหาวิทยาลัย3850projects/3366people/network15628pairs. Early-careerและHRยังprovisionalตามข้อมูลเดิม

${summary.areas.map(a=>`## ${a.label}\n\nประเด็นหลัก: `+a.topics.filter(t=>t.id!=='__unclassified').map(t=>t.label+' ('+t.projects+'โครงการ/'+t.persons+'คน)').join('; ')+`. ยังไม่มีtopicพอ ${a.topicUnclassified}โครงการ. พื้นที่:mention${a.geography.withAnyMention},sitecandidate${a.geography.withSiteCandidate},project-locationrelations${a.geography.projectLocationRelations};ทุกแห่งยังไม่ยืนยัน.`).join('\n\n')}
`);
put('05_POLICY_REFERENCE_COMPARISON.md',`
# Policy reference comparison

พบPDF4หน้าในdocs/referenceภายใต้ชื่อไฟล์encoded/garbled (ไม่ใช่ชื่อไทยตามที่อ้างตรงตัว) แต่เนื้อหาคือ12FocusAreasที่ต้องการ. เก็บpath/hashในJSON. Renderและอ่านภาพครบ4หน้า:หน้า1ActionPlanS1–S8,หน้า2ชื่อ/สัญลักษณ์SO,หน้า3mapping,หน้า4SO1–SO5และลำดับ12หมุดหมาย. ใช้visualreviewเป็นหลักเพราะThai combining marksในtext extractionบางตัวขาด

| System | PDF English | SO links | ชื่ออังกฤษ | SO |
|---|---|---|---|---|
${policy.rows.map(r=>`| ${r.systemThaiWorkingLabel} | ${r.pdfEnglish} | ${r.pdfSO.join(', ')} | MATCH | MATCH |`).join('\n')}

ผล12/12ชื่ออังกฤษและ12/12SOlinksตรงหลังnormalizecase/whitespace. ความต่าง:PDFuppercase/ขึ้นบรรทัด,systemmixedcase;ชื่อFocusภาษาไทยในระบบเป็นworkingtranslationsเพราะPDFให้ชื่ออังกฤษ;detailedWORKING_SCOPE/BOUNDARY_EXAMPLES/conceptrulesไม่ได้ระบุในPDF จึงยังตรวจรับalgorithmcriteriaจากPDFนี้ไม่ได้. การเปรียบเทียบนี้ไม่ใช่expertaccuracyและไม่เปลี่ยนframework/ผลจำแนกอัตโนมัติ
`);
put('06_TEST_REPORT.md',`
# Test report v0.8.1

## Original119 — unchanged

Baseline:119run/114pass/5fail/0skip. After:119run/114pass/5fail/0skip ใน isolated full-enabled server. Failure names ก่อนและหลังตรงกันทั้งหมด (regression-comparison.json). ทั้ง5เป็น historical source-hash gates ที่ fail ก่อนงานนี้ โดยdata.mjsเพิ่มcloud loaderและidentity.jssourceformatต่างจากarchive. ไม่เปลี่ยนassertion,ไม่skip,ไม่rewritehistoricalbaseline,ไม่ย้อนsourceที่ownerแก้มาก่อน

การรัน: npm run test:committee หรือ node scripts/test-v081.mjs. Runnerเปิด committee/full บน ephemeral loopback ports, original119filesใช้ fetch preloadเปลี่ยนเฉพาะAPIportไปfull. Assertion/fixtures/data/testsเดิมไม่เปลี่ยน. HTTPHost-denial testยังตรวจprimaryloopbackguard. PrimaryCommittee8765ไม่ถูกเปลี่ยนเป็นfullระหว่างtests

## New checks

16/16PASS:flagsdefault/full/cloudpreservation/invalidfailclosed,disabledAPIpaths,clientguard,exactscope/actualyears,executivetranslations,livemeta/403/noqueryoverride,3menusAPIs,reenabledmatch/team/analysisfixtures,all80fingerprints,selectivenames/affiliation,data/private/currentprotectedsource. ChromeCommittee5checksetsPASS ครบ3เมนู/6Tabs/directnavigation/API/privacy/type selector. IsolatedfullChromeMatchmaker+Team2/2PASS. Runtimeexceptions0ทั้งสองชุด

## Attempts and fixes

Paralleloriginal119+new80loopครั้งแรกเกิดECONNRESETหนึ่งfunctionalcheckและหนึ่งใหม่ เก็บattempt-parallel-presentation-tests.txt. ปรับserial/--test-concurrency=1 ลดงานทับกันแล้วrerun เหลือ5 historical failuresเดิม และ16newPASS;serverstderrรอบfinalว่าง. ไม่ลดchecksหรือเปลี่ยนalgorithm

77committeepayloadsที่เปิดคงSHA256เท่าก่อน;3ที่ตั้งใจปิด403ตรวจด้วยall80fullassertions. Data19/private3/currentlib/resolvers/119testsคงhash. Capturebefore3archived,after8หลัก+interactions,enabled_test2แยกจากdemo. ทุกภาพnamesoff+known-nameDOMguard;identitycheckedwithoutcapture

ไม่ทดสอบexpertaccuracyหรือproduction. Suiteรวม135 executable tests:130pass/5preexistingfail จึง FunctionalAcceptancePARTIAL ไม่อ้าง135/135PASS
`);
put('07_DEMO_SCRIPT.md',`
# Demo Script — ใช้เฉพาะเมนู1–3 (ประมาณ8–10นาที)

## ก่อนประชุม

เปิดnormalCommitteeด้วย PSURE_PRESENTATION_EDITION=committee, PSURE_INTERNAL_PRESENTATION=1 และ node server.mjs ในroot. รอconsoleURLและ/api/metaตอบ200 ตรวจeditioncommitteeและflags4–5false. อย่าเปิดinstanceซ้ำถ้า8765ใช้งานอยู่. ทดสอบเปิดbrowserที่http://127.0.0.1:8765และrefreshเพื่อโหลดassetใหม่. เตรียมscreenshotsเป็นสำรอง ไม่เปิดเมนู4–5ในการนำเสนอ

## 01 Research Overview — 2นาที

กล่าวข้อความขอบเขตข้อมูล5FY2565–2569/PRPMsnapshot1ธ.ค.2569. ชี้3850projects/3366resolvedPERSON_KEY/15628historicalcollaborationpairs. เปลี่ยนปีใน5ค่าที่มีจริงแล้วคืนทุกปี. งบขอ/ได้รับเป็นsourcefieldsแยก ไม่ใช้คำนวณอัตราอนุมัติ. Overviewfocuschartเป็นbaselineเดิมเพื่อเปรียบเทียบ;refinedv0.8อยู่หน้าStrategic. แสดงunknowncareer/unresolvedและข้อจำกัด

## 02 Strategic Research Landscape — 5นาที

เลือกฮาลาลและscopeสอดคล้องตามบริบทเบื้องต้น:17projects/60peopleตามv0.8 ไม่กล่าวว่าการลดcandidateแปลว่าaccuracy. Portfolioดูปี/คณะเจ้าของโครงการ(ไม่ใช่affiliation). KeyResearchersดูprojectroles/careerและevidence;เปิดInternalPresentationModeเฉพาะวงประชุมภายในที่ได้รับอนุญาตเพื่อดูEnglishnames/PRPMaffiliation แล้วปิดก่อนบันทึกภาพ. Missing/reviewยังfallbackตามจริง

Themesดู3parentgroups/5subtopicsและ4projectsที่ยังไม่มีtopicพอ;ดูmethodแยกจากtopic เลือกกลุ่มเปิดProjectID/field evidence. Cross-focusอธิบายmulti-labelและคนอาจร่วมคนละโครงการ ห้ามบวกยอดข้ามหมวด. Geographyดูmentions/sitecandidates/contextsและproject-locationpairs;ทุกพื้นที่UNVERIFIED ไม่มีพิกัดสมมติ. Explorerค้นprojectและเปิดหลักฐาน เปรียบเทียบv0.8กับlegacyที่มีป้าย. ไม่บันทึกhumanreviewหรืออ้างexpertverifiedในdemoนี้

## 03 Research Collaboration Network — 2นาที

คืนตัวกรองตามต้องการ เปิดเครือข่ายที่มาจากร่วมโครงการจริง. เปลี่ยนจำนวนโครงการร่วมขั้นต่ำ/จำนวนnodes ทดลองzoom/reset คลิกnode/edgeดูProjectIDหลักฐาน. Communityเป็นกลุ่มความร่วมมือเชิงประวัติ ไม่ใช่กลุ่มความเชี่ยวชาญที่รับรอง

## ตอบคำถาม / ปิดการสาธิต

12หมุดหมายเป็นUseCaseหนึ่งของPSUREPhase2;ผลวิเคราะห์ยังเป็นlocalrulebaselineและexpertaccuracyNOT_RUN. Menus4–5ปิดในรอบนี้ โค้ดยังอยู่และตรวจในisolatedfullแล้ว ไม่เปิดต่อหน้าที่ประชุม. แจ้งpreexisting5hash-checkfailuresหากถามความพร้อมทางวิศวกรรม;presentationfunctionalchecksผ่าน แต่ไม่อ้างsuite119ผ่านทั้งหมด. ขั้นต่อไปexpertreview/labelsและทบทวนhistoricalsourceprovenanceโดยเจ้าของระบบ
`);
put('08_PRIVACY_VALIDATION.md',`
# Privacy validation

Normalmodeเท่านั้น:CLOUDflags0,localhostguardเดิม,private static/bulklookupไม่เปิด. InternalPresentationMode/name+affiliationresolverไม่เปลี่ยนhashเทียบcurrentbaseline. names0ไม่ส่งindividualnames/affiliation;names1/capabilityตามเดิม. Chromeเช็คชื่อ/affiliation/profileโดยไม่capture แล้วปิดmodeก่อนทุกภาพ. Fulltestภาพแยกenabled_testและnamesoffเช่นกัน

NoexternalAI/noProduction/noDocker/noRawCSVedits. Source/hashcurrentlib/dataCloudadditionที่มีมาก่อนเก็บไว้ ไม่เรียกdeploymentruntime. Packageไม่รวมprivate/rawcorpus/.env/credentials/browserprofile/sourcebackup. มีเฉพาะaggregates12areas/sanitizedpseudonymousscreens/evidenceจำเป็นและpolicyreferencepagesที่ไม่มีข้อมูลบุคลากร ไม่อ้างanonymizationcertification

TextscanknownThai/Englishfullname+identifierpatterns;SHA256metadataและverifiedgeneratedphrasehashIDsไม่ถือเป็นcard/phone. ScreensตรวจDOMก่อนcapture ไม่ใช่OCRทุกพิกเซล. Internalflagเป็นtrustedlocalhostpresentationไม่ใช่login/RBAC. การเปิดชื่อสำหรับประชุมต้องอยู่ภายในขอบเขตที่ได้รับอนุญาต;ห้ามส่งprivatefolderหรือnamedimagesออกไป
`);
put('09_ROLLBACK.md',`
# Rollback v0.8.1 → sourceก่อนรอบนี้

Backupอยู่output/committee_presentation_v081_review/baseline/rollback ตามsource-hashes.json. เป็นsourceปัจจุบันก่อนงานนี้ซึ่งมีcloud editsมาก่อน ไม่ใช่การย้อนกลับไปarchiveเก่า. Backuphashตรวจครบ แต่restoreจริงNOT_RUN ไม่แตะdata/private/humanreviews

หยุดเฉพาะNodeinstance8765(Ctrl+Cในterminalเดิม). คืนไฟล์:

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$psureBackup = Join-Path (Get-Location) 'output\\committee_presentation_v081_review\\baseline\\rollback'
$psureFiles = @('server.mjs','public/app.js','public/index.html','public/executive.js','public/strategic-v08.js','public/style.css','package.json','README.md','master.md')
foreach ($psureFile in $psureFiles) {
  Copy-Item -LiteralPath (Join-Path $psureBackup $psureFile) -Destination (Join-Path (Get-Location) $psureFile) -Force
}
Remove-Item Env:PSURE_PRESENTATION_EDITION -ErrorAction SilentlyContinue
node server.mjs
~~~

ไฟล์ใหม่config/presentationและpublic/presentationจะไม่ถูกอ้างหลังrestore เก็บไว้ได้ไม่ต้องลบ. หลังrollbackใช้119testfilesจากbaseline/source-hashes.json ไม่รวมpresentation.test.mjs. Historicalhashfailures5เดิมไม่ถูกแก้ด้วยrollback. ถ้าเพียงต้องการเปิดเมนู4–5อีกครั้งไม่ต้องrollback:ใช้PSURE_PRESENTATION_EDITION=fullแล้วrestart. ไม่แตะcloud/production/container
`);
put('10_KNOWN_LIMITATIONS.md',`
# Known limitations / remaining work

- 5historicalsourcehashchecks failก่อนเริ่มและยังfailหลัง;114/119เดิมผ่าน,new16/16ผ่าน. ต้องให้เจ้าของsourceทบทวนcloudaddition/formattingเทียบarchiveก่อนปรับprovenanceอย่างมีreview ห้ามแก้expectedhashเงียบ ๆ เพื่อให้เขียว
- การสาธิต3menusพร้อมตามChrome/APIchecks แต่FunctionalAcceptanceรวมPARTIAL ไม่ใช่119/119PASS. Matching/Teamทดสอบisolatedenabled ไม่อยู่demoflow
- Policycomparisonยืนยันชื่ออังกฤษ/SOlinks12/12;ชื่อไทยเป็นworkingtranslationและPDFไม่ได้กำหนดalgorithmcriteria. ไม่ปรับclassifierอัตโนมัติ
- ผลv0.8ยังlocalcontextualrulebaseline ไม่ใช่LLM/semantic/expertvalidated. ExpertAccuracyNOT_RUN;coverageหรือลดcandidatesไม่ใช่accuracy
- PERSON_KEYไม่ใช่STAFF_ID;careerobserved/provisionalและaffiliationPRPMไม่ใช่HRcurrentconfirmed. Locationทั้งหมดUNVERIFIED/no-boundaryfallbackเดิม
- Overviewchartใช้legacybaselineที่ติดป้าย ส่วน04summaryใช้refinedv0.8. ตัวเลขข้ามหมวดและgeographiccontextsซ้อนกันได้
- InternalPresentationModeไม่ใช่auth/RBAC;ProductionNOT_READY. Existingcloudsourcechangesคงเดิมแต่ไม่deploy/ไม่รับรองcloudsecurityในรอบนี้
- Startuplocalindexต้องรอHTTPready. Testsใช้serialลดECONNRESETจากconcurrentload. ActualrollbackrestoreNOT_RUNแม้backuphashครบ
`);
put('README.md',`
# Committee Presentation v0.8.1 Review

เริ่ม01Final→02Flags→03BeforeAfter→04FocusSummary(json/csv/md)→05PolicyComparison→06Tests→07Demo→08Privacy→09Rollback→10Limitations. Screenshots/afterสำหรับเมนู1–3และ6Tabs;enabled_testเป็นหลักฐานre-enable4–5เท่านั้น ไม่ใช้demo

## เปิดระบบ

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$env:PSURE_PRESENTATION_EDITION='committee'
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

ถ้า8765เปิดอยู่แล้วใช้instanceเดิม รอconsoleและ/api/meta200/editioncommittee. เปิดbrowserhttp://127.0.0.1:8765. Reloadเพื่อโหลดUIใหม่. Namescheckboxอาจจำค่าปิดจากsessionเดิม;เปิดเฉพาะภายในตามสิทธิ์ ไม่บันทึกภาพnamedโดยไม่จำเป็น

Fullconfiguration:เปลี่ยนPSURE_PRESENTATION_EDITION='full'แล้วrestartเฉพาะlocalNode. ค่าdefaultnormalmodeเป็นcommittee. Invalideditionไม่เริ่มทำงาน. Tests:npm run test:committee เปิด2isolatedportsเพื่อrunoriginal119+new16และfullUI;ผลfinal130pass/5preexistingfailรวม135 ไม่แก้testsเดิม. อย่าตีความexit1ว่าdisabledfeatureผิด เพราะยังมีhistoricalhashfailuresตามreport

ZIPPSURE_Committee_Presentation_v081_Review.zipอยู่root ไม่รวมprivate/rawcorpus/credentials/namedimages/browserprofiles/rollback. Rollbackอ่าน09ก่อนคืนsource;sourcebackupเก็บเฉพาะเครื่องเดิม. ไม่deployหรือเปลี่ยนstack
`);
fs.copyFileSync('master.md',`${dir}/master.md`);fs.writeFileSync(`${dir}/evidence/change-inventory.json`,JSON.stringify({at:new Date().toISOString(),modifiedExisting:src.changedExisting,newFiles:['config/committee-presentation.json','config/full-prototype.json','config/presentation.mjs','public/presentation.js','tests/presentation.test.mjs',...fs.readdirSync('scripts').filter(p=>p.includes('v081')).map(p=>'scripts/'+p)],output:dir,existing119TestSourcesUnmodified:true,analyticsSourceUnmodified:true,preexistingHistoricalFailures:5},null,2));console.log('Committee reports/demo/flags/12-area summary/policy/privacy/rollback generated with explicit114+5baseline status');
