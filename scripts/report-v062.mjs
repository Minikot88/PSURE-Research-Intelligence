import fs from 'node:fs';import assert from 'node:assert/strict';
const dir='output/researcher_affiliation_v062_review',get=p=>JSON.parse(fs.readFileSync(`${dir}/${p}`)),put=(p,text)=>fs.writeFileSync(`${dir}/${p}`,text.trim()+'\n');
const source=get('evidence/source-validation.json'),coverage=get('02_AFFILIATION_COVERAGE.json'),ui=get('evidence/ui-review.json'),layout=get('evidence/layout-review.json'),cap=get('evidence/capability-off-privacy.json'),app=get('evidence/application-status.json'),fingerprints=get('06_MATCHING_AND_ANALYTICS_PRESERVATION.json');
assert.equal(app.rootStatus,200);assert.equal(app.metaStatus,200);assert.equal(cap.status,'PASS');assert.equal(layout.status,'PASS');assert.equal(ui.results.length,7);assert.ok(ui.results.every(r=>r.status==='PASS'));assert.ok(source.dataUnchanged&&source.privateUnchanged&&source.existing55TestSourcesUnchanged&&source.protectedModules.every(r=>r.unchanged));assert.ok(fingerprints.results.length===10&&fingerprints.results.every(r=>r.identical));
assert.match(fs.readFileSync(`${dir}/evidence/all-tests.txt`,'utf8'),/tests 70[\s\S]*pass 70[\s\S]*fail 0/);
put('01_FINAL_REPORT.md',`
# PSURE Phase 2 — Researcher Affiliation v0.6.2

ตรวจรับภายในวันที่ 2 ธันวาคม 2569 (Asia/Bangkok). ทำเฉพาะการแสดงและกรองต้นสังกัดบน v0.6.1; ไม่มี production/deploy/Docker migration และไม่ส่งข้อมูลไปบริการภายนอก

## งานที่สำเร็จจริง

- Key Researchers เพิ่มคอลัมน์คณะ/หน่วยงานต้นสังกัดถัดจากชื่ออังกฤษ รวม6คอลัมน์. Tabs และตารางของแท็บอื่นคงเดิม
- resolver กลางใน lib/affiliation.mjs เชื่อม PERSON_KEY เท่านั้น และใช้ร่วมกับ Researcher Profile. ไม่ใช้ชื่อหรือ STAFF_ID เป็น key และไม่อนุมานจากคณะเจ้าของโครงการ
- Single แสดง FAC_NAME_THAI; missing แสดง “ไม่พบข้อมูลต้นสังกัด”; review แสดง “พบหลายสังกัด/รอตรวจสอบ”. ใช้หมายเหตุ PRPM/HR ตามข้อกำหนดทั้งตารางและ profile
- ตัวกรองต้นสังกัด52หน่วยงาน +ทุกหน่วยงาน/ไม่มีข้อมูล/รอตรวจ แยกจากคณะเจ้าของโครงการด้านบน. ค้นชื่ออังกฤษ/ชื่อคณะ/PERSON_KEY ได้; resetหน้า1 เมื่อเปลี่ยนคำค้น/ตัวกรอง และ total/page ตรงผลที่กรอง
- คงลำดับกิจกรรมเดิม แล้วกรองเป็น subsequence; ไม่คำนวณ ranking/score/aggregation ใหม่. Cache รายชื่อที่จัดลำดับแล้วได้4scope และผูก revision กับ reviews.jsonl
- ปิด Internal Presentation Mode แล้วไม่ส่งข้อมูลต้นสังกัด; ตัวกรอง/ช่องค้นข้อมูลบุคคล disabled และ API ปฏิเสธคำขอกรองด้วย403. ไม่มี endpoint bulk affiliation หรือ static private lookup
- แสดงชื่อคณะยาว64ตัวอักษรได้โดย wrap; ทดสอบ1600/1280px ไม่มี page overflow และมี table scroll สำรอง

## ผลตรวจข้อมูลก่อนและหลัง

| รายการ | ผล |
|---|---:|
| แถว/unique PERSON_KEY | 3,366 / 3,366 |
| Foreign Key และความครอบคลุม persons | ครบทั้งหมด |
| SINGLE_OBSERVED_AFFILIATION | 2,005 |
| NO_AFFILIATION_DATA | 1,349 |
| MULTIPLE_OR_INCOMPLETE_AFFILIATIONS_REVIEW | 12 |
| ใช้ fallback รวม | 1,361 |
| คณะจาก single ที่เลือกกรองได้ | 52 |
| Single ที่ FAC_ID หรือ FAC_NAME_THAI ไม่ครบ | 0 |
| FAC_ID เดียวมีชื่อคณะขัดกันใน single | 0 |

Hash data19ไฟล์และ private CSV3ไฟล์ตรง baseline ทุกไฟล์. ข้อมูลโครงการ3,850 / บุคคล3,366 / ความสัมพันธ์11,709 / network edges15,628 คงเดิมตาม manifest และ tests. ต้นสังกัดมาจากสมาชิกทีมวิจัย PRPM ไม่ใช่คณะเจ้าของโครงการและยังไม่ใช่ต้นสังกัดปัจจุบันที่ HR ยืนยัน

## วิธีการที่ใช้จริง

เพิ่ม lookup/resolver และ presentation filtering ใน Node.js built-in HTTP + Vanilla Browser UI เดิม. ไม่มี AI/model ใหม่. English resolver, Matching v0.5, Team Builder, themes, geography, community และ landscape algorithms ไม่เปลี่ยน (12 protected modules hash เท่าเดิม). ผล10 API fixtures แบบ names-off เท่ากับ v0.6.1 ทุกชุด; ดู06_MATCHING_AND_ANALYTICS_PRESERVATION.json. สิ่งนี้พิสูจน์ preservation ของชุดทดสอบ ไม่ใช่การประเมินความแม่นยำ

## การทดสอบและข้อผิดพลาด

Baseline55/55 ผ่านก่อนแก้; final70/70 ผ่าน (55เดิมไม่แก้ +15ใหม่). Chrome5หน้าหลัก +English identity +affiliation รวม7ชุด PASS, Runtime exceptions0. เพิ่ม layout1600/1280px และ isolated capability-off process7 HTTP checks PASS. รายละเอียดและข้อจำกัดของหลักฐานดู03_TEST_REPORT.md

ระหว่างทำพบ test assertion คาดว่า resolver serialize เป็น {} ทั้งที่มีเพียง enabled boolean; ปรับ assertion ให้ตรวจว่าไม่เผย map/ข้อมูลบุคคล แล้วทดสอบซ้ำผ่าน70/70. UI probe no-match รอก่อน pagerโหลดจบ; ปรับให้รอทั้งpagerและzero rows แล้ว Chromeผ่าน. readiness probeแรกเรียก /api/health ได้404 เพราะไม่มี endpointนี้; เปลี่ยนการตรวจเป็น / และ /api/meta ที่มีจริง ได้200ทั้งคู่ โดยไม่เพิ่ม endpoint. ไม่พบ application defect ที่ยังค้างจากการทดสอบรอบสุดท้าย

## สถานะตรวจรับ

| แยกสถานะ | ผล/ขอบเขต |
|---|---|
| Application Status | PASS — root/meta200, dashboard v0.6.2 |
| Data Validation Status | PASS — coverage/FK/hash ตาม02 และ evidence/source-validation.json |
| Affiliation Functionality | PASS — column/filter/search/pages/profile/fallback ตาม tests/UI |
| Privacy ภายใน scope | PASS — mode-off/capability-off/static denial; รายละเอียด04 |
| Matching & Analytics Preservation | PASS — protected source และ10fixtures คงเดิม |
| AI Validation | NOT_RUN — รอบนี้ไม่ประเมินความแม่นยำหรือยืนยันผู้เชี่ยวชาญ |
| Acceptance v0.6.2 | PASS เฉพาะ scopeและfixturesที่ตรวจ |
| Internal Demo Readiness | READY สำหรับ localhost ภายในที่ได้รับอนุญาต พร้อมแจ้งข้อจำกัด |
| Production Readiness | NOT READY — local trusted-host prototype, ไม่มี production auth/RBAC |
| ทดสอบ restore rollback จริง | NOT_RUN — backup hashes ตรวจครบ; ไม่restoreขณะส่งมอบ |

## ไฟล์ที่เปลี่ยนแปลง

แก้ runtimeเดิม: server.mjs, public/app.js, public/executive.js, public/style.css. เพิ่ม runtime: lib/affiliation.mjs, public/affiliation.js. เพิ่ม tests/affiliation.test.mjs (15tests). แก้ README.md และ master.md. เพิ่ม scripts/*v062* สำหรับ baseline/integration/capture/layout/privacy/validation/reports/package; ดูรายการครบใน evidence/change-inventory.json. ไม่มี .git ใน workspace นี้ จึงตรวจ source diff ด้วย baseline SHA256; ไม่ได้ commit ข้อมูลหรือไฟล์ใดขึ้น GitHub

หลักฐานส่งมอบอยู่ output/researcher_affiliation_v062_review/: รายงาน01–07, README/master, coverageJSON, preservationJSON, evidence, screenshots/before และ after. Baseline/rollback เก็บ sourceเดิมภายในเครื่อง ไม่รวม ZIP. ภาพชื่อจริงพร้อมต้นสังกัดอยู่ output/researcher_affiliation_v062_INTERNAL/ เท่านั้น ไม่รวม ZIP

## งานค้างและขั้นตอนถัดไป

ไม่มีงาน implement ที่ค้างใน scope v0.6.2. ยังไม่มีข้อมูลสังกัด1,349คนและ12คนต้องตรวจหลาย/ไม่ครบ จึงแสดง fallback ตามจริง; ไม่เติมข้อมูลแทนต้นทาง. การยืนยัน HR และ expert accuracy อยู่นอก scope และไม่ได้ดำเนินการ. ตัวกรองครั้งแรกของ scopeที่ยังไม่cache อาจช้าเพราะอ่านครบทุกpageของ aggregationเดิม; ควรwarm scopeก่อนสาธิต

## เปิดใช้และ rollback

แอปที่ตรวจยังอยู่ http://127.0.0.1:8765. เปิดภายในด้วย PowerShell ใน working directory: ตั้ง PSURE_INTERNAL_PRESENTATION=1 แล้ว node server.mjs; หาก instanceเดิมเปิดอยู่ ใช้ของเดิม ไม่เปิดซ้ำ. วิธีพร้อมคำสั่งใน README.md. Rollback คืน sourceเดิมจาก baseline/rollback ตาม07_ROLLBACK.md แล้วrestartเฉพาะ Node instanceนี้; ไม่แก้ data/private. ขั้นถัดไปคือสาธิต Key Researchers: English names →คณะ→ค้นหา→page→profile→ปิดmode พร้อมอธิบาย PRPM/HR และfallback
`);
put('02_AFFILIATION_COVERAGE.md',`
# Affiliation coverage และ provenance

ตรวจไฟล์ private/PSURE_Researcher_Affiliation_INTERNAL_ONLY.csv จริงก่อนใช้. ผลละเอียดและSHA256ใน02_AFFILIATION_COVERAGE.json; ไม่แนบ lookup หรือคู่บุคคล–คณะใน review package

| การตรวจ | ผล |
|---|---:|
| Schema | PERSON_KEY, FAC_ID, FAC_NAME_THAI, AFFILIATION_STATUS |
| Total / unique / blank PERSON_KEY | 3366 / 3366 / 0 |
| Foreign Key ต่อ data/persons.csv | ทุกkeyถูกต้อง; ครอบคลุมpersonsทั้งหมด |
| Single | 2005 (59.57%) |
| No data | 1349 (40.08%) |
| Multiple/incomplete review | 12 (0.36%) |
| Single ขาด id/name | 0 |
| Faculty optionsจาก single | 52 |
| FAC_ID มีหลายชื่อใน single | 0 |

เปอร์เซ็นต์ปัด2ตำแหน่งจึงอาจรวมเกิน100เล็กน้อย. ก่อน–หลังใช้ไฟล์เดิม byte-for-byte: data19ไฟล์/private3CSV hashตรง baseline. จำนวนบุคคลนับ PERSON_KEY เดิม ไม่รวม/แยกบุคคลจากชื่อหรือ FAC_ID. ป้ายreviewไม่เปิดเผยรายชื่อสังกัดที่ขัดกัน; missingไม่ใช้คณะเจ้าของโครงการเติมแทน

ข้อมูลสังกัดอ้างอิงจาก PRPM ยังไม่ใช่ต้นสังกัดปัจจุบันที่ยืนยันจาก HR. ช่อง FAC_ID ใช้เลือกตัวกรองที่มาจาก lookup; ไม่ตีความว่าเชื่อม owner faculty ของโครงการโดยอัตโนมัติ
`);
put('03_TEST_REPORT.md',`
# Test report — 2 ธันวาคม 2569

## Baseline และ regression

- v0.6.1 ก่อนแก้:55tests,55pass,0fail — baseline/tests.txt
- หลังแก้:70tests,70pass,0fail,0skip — evidence/all-tests.txt
- ชุดเดิม55testsไม่ถูกแก้ source; เพิ่ม15testsใน tests/affiliation.test.mjs
- คำสั่ง: node --test --test-reporter=spec tests/*.test.mjs หลังlocalhostพร้อมและ capabilityภายในเปิด. Testsอาศัย data/private ภายในเครื่อง; ZIPไม่ใช่ชุดข้อมูลสำหรับรันทดสอบซ้ำจากภายนอก

| New test | ผล |
|---|---|
| Lookup schema/count/status | PASS |
| Unique PERSON_KEY และ FK | PASS (ในtestschema) |
| Single ตามต้นฉบับ ไม่อ้างHR | PASS |
| Missing/conflicting fallback ไม่เผย candidate | PASS |
| Duplicate/incomplete source withholding | PASS |
| Disabled resolver ไม่เผย lookup | PASS |
| Faculty/status filters | PASS |
| English/faculty search, total, pagination, stable order | PASS |
| ไม่อนุมาน owner faculty และ PRPM note | PASS |
| Renderer permission-vs-missing, escaping | PASS |
| Live profile/Key/English resolver consistency | PASS |
| Live filters/page2/source correctness | PASS |
| Live name/faculty query และ empty result | PASS |
| Mode-off403/static404/no affiliation fields | PASS |
| 10 preserved API fixtures | PASS |
| Data/private/identity/analytics hash preservation | PASS |

ตารางแยก FK อธิบายต่างหากแต่รวมอยู่ testแรก จึงมี15 executable testsใหม่

## Chrome UI จริง

evidence/ui-review.json:7PASS/0exceptions/ไม่มีerror. Headless Chrome ที่1600px, ใช้ localhostจริง ไม่ใช่ static mockup

| หน้า/interaction | ผล |
|---|---|
| Research Overview: KPI/chart/year/faculty | PASS |
| Strategic Landscape:6tabs, evidence, pages, filters | PASS |
| Collaboration Network:force/community/filter/zoom/profile | PASS |
| Matchmaker:exact query/evidence/no-match | PASS |
| Team Builder:requirements/coverage/size/early-career option | PASS |
| English identity เดิม:tabs/project/match/team/network/persistence | PASS |
| Affiliation:6columns, faculty/status/name query/pages/empty/profile/mode-off | PASS |

evidence/layout-review.json:ชื่อคณะยาวที่สุดในตัวเลือก64ตัวอักษร ตรวจที่1600/1280px;6columns,wrap,textcontained,ไม่มีpageoverflow,scrollสำรอง PASS. มี3แถวที่พบใน scopeตัวอย่างนี้ ไม่ใช่การตรวจvisualทุกkeyหรือทุกความกว้าง

evidence/capability-off-privacy.json:สร้าง Node process แยกบน ephemeral localhost port โดยลบ2envflags;7 HTTP checks PASS (2responsesไม่มีidentity fieldsแม้names=1,3filter403,2lookup/static404). ไม่หยุดแอป8765

## ก่อน/หลัง และที่เก็บภาพ

screenshots/before มี11ภาพจริงจากชุด v0.6.1 ที่ตรวจไว้ก่อนหน้า คัดลอกพร้อมbaselineก่อนแก้ (ไม่ใช่การถ่ายใหม่จากcurrentcode). screenshots/after มี12ภาพใหม่จาก Chrome v0.6.2 รวม5หน้าหลัก/แท็บ/interaction/mode-off. ภาพเหล่านี้names-off และตรวจDOMว่าไม่มีชื่อจากprivate lookupก่อนcapture. ภาพโหมดมีชื่อ/ต้นสังกัด5ภาพอยู่output/researcher_affiliation_v062_INTERNALเท่านั้นและไม่รวมZIP

## Preservation และ readiness

10 API fixtures names-off ตรงSHA256เดิมทั้งหมด. 12 protected modules และ55test sourcesเดิมคงเดิม. Root และ/api/meta200;dashboardv0.6.2/Matchingv0.5. ไม่มี dedicated/api/health จึงใช้ endpointที่มีจริง. ไม่เก็บtokenในหลักฐาน

## ข้อผิดพลาดและการแก้

1. Assertion serialization เดิมคาด{} แต่มี enabledboolean:แก้เฉพาะtestให้ตรวจmap/ข้อมูลไม่รั่ว; rerun70/70
2. No-match Chrome probeรอzero rowsก่อนpagerโหลด:รอpagerทั้งหมด0ด้วย แล้วrerun7ชุดผ่าน
3. Readiness probeเรียก/api/health404:แก้probeไป root/meta ไม่แก้runtimeหรือเพิ่มendpoint

ไม่มี known failing test สุดท้าย. ไม่ได้ประเมิน AI accuracy, ยืนยันHR, ทดสอบproduction security หรือrestore rollbackจริง. Functional PASS ไม่ใช่ความแม่นยำทางวิจัย
`);
put('04_PRIVACY_VALIDATION.md',`
# Privacy validation — internal-only

## ขอบเขตที่ตรวจผ่าน

- ข้อมูลรายบุคคลแสดงต่อเมื่อ server capability เดิมเปิดและrequestnames=1. names=0/ไม่ระบุไม่ส่งaffiliation. ทดสอบทั้ง Key Researchers และProfile
- หาก capabilityปิด แม้names=1ก็ไม่ส่งชื่อ/ต้นสังกัด;7 real HTTP checksในisolatedprocessผ่าน. Filter/queryที่ใช้ข้อมูลบุคคล403เพื่อไม่เผยผลรวมที่อนุมานได้
- Private lookupไม่อยู่staticallowlist; /private/PSURE_Researcher_Affiliation_INTERNAL_ONLY.csv และ/api/affiliationsได้404. Resolverใช้privateMap ไม่serializeข้อมูลรวม
- เมื่อปิดcheckbox UI เดิมปิด/ล้างmodal; Key tabใหม่ไม่แสดงfacultyรายบุคคลและdisablefilter/search. ไม่ใช้ownerfacultyเป็นfallback
- ไม่มี externalAI/network model calls เพิ่ม ไม่มี credentials/.env/raw private/ข้อมูลบัตร/STAFF_ID ในpackage. ข้อมูลเดิมไม่เปลี่ยนhash; ไม่ได้commitอะไร (workspaceไม่มี.git). .gitignoreครอบคลุมdata/private/output/CSV/ZIP/.env

## แยกที่เก็บหลักฐาน

Review folderและZIPมีเฉพาะsafe screenshotsที่ปิดชื่อและไม่มีlookupชื่อในDOMก่อนcapture. ภาพชื่อจริง/ต้นสังกัดแยกในoutput/researcher_affiliation_v062_INTERNAL ภายในเครื่องเท่านั้น. ห้ามส่งโฟลเดอร์นั้นหรือbrowserprofile/rollback/rawprivateให้บุคคลภายนอกโดยไม่ได้รับอนุญาต

ZIPคัดตามpackage-manifestและตรวจhashสมาชิก;ไม่รวมbaseline/rollback,INTERNAL_ONLYimages,private,.env,credentials,browserprofile. Textscanตรวจชื่อเต็มnormalizeจากThai/Englishprivatelookup และpatternsบัตร/โทรศัพท์/email/privatekey;ผลในevidence/final-verification.jsonและarchive auditนอกpackage. ไม่ใช้OCRทุกพิกเซล จึงไม่อ้างเป็นanonymization certification. PERSON_KEY/ProjectIDคงไว้เพื่อtraceability ถือเป็นข้อมูลpseudonymousภายใน ไม่ใช่การรับรองว่าเป็นanonymous

## ข้อจำกัดการอนุญาต

Internal Presentation Mode เป็นlocal trusted-user flagเดิม ไม่ใช่login/RBAC. เมื่อcapabilityเปิด ผู้เข้าถึงlocalhostสามารถขอnames=1ได้;ไม่ควรเปิดportออกnetworkหรือใช้production. ปิดcapabilityต้องลบทั้งPSURE_INTERNAL_PRESENTATIONและPSURE_DISPLAY_NAMESแล้วrestart. Sourceอ้างอิงPRPMที่ยังไม่ยืนยันHR;ห้ามตีความเป็นcurrentaffiliation
`);
put('05_KNOWN_LIMITATIONS.md',`
# ข้อจำกัดและงานต่อ

- 1,349คนไม่มีต้นสังกัดและ12คนหลายสังกัด/ข้อมูลไม่ครบ รวม1,361fallback. ไม่สร้างข้อมูลแทนและไม่เผยcandidateที่ขัดกัน
- 2,005singleเป็นobservedPRPMteam-membershipaffiliation ยังไม่ใช่currentHR. หากต้องใช้ทางการต้องให้เจ้าของข้อมูลตรวจยืนยัน
- English fallbackจากv0.6.1เดิมยังคงอยู่;ความครบของชื่อกับต้นสังกัดเป็นคนละเรื่อง
- ตัวกรองเป็นpresentationfilterหลังaggregationเดิม เพื่อรักษาลำดับและผลเดิม. Cold scopeอาจใช้เวลาหลายวินาทีในการอ่านครบทุกpage (observedภายใต้paralleltestsประมาณ19วินาทีสำหรับtestblockรวม ไม่ใช่p95). Cache4scopeช่วยคำขอถัดไป;ควรเลือกFocusAreaให้warmก่อนประชุม. ไม่เปลี่ยนalgorithmเพื่อปรับperformanceในรอบนี้
- ทดสอบlayout1600และ1280pxบนChrome;ไม่ได้รับรองmobile/ทุกbrowserหรือทุกfaculty-personcombination
- Names/affiliationmodeใช้trustedlocalhost ไม่ใช่productionauth. Sourcebackupและnamedimagesเก็บlocalเท่านั้น
- Preservationมีหลักฐานsourcehashและ10exactfixtures ไม่ใช่proofทุกinput. AIaccuracy/HRconfirmation/production/readinessด้านsecurityนอกscopeและNOT_RUN
- ไม่ได้restore rollbackจริงในรอบนี้;backuphashครบ. ไม่พบimplementงานค้างหรือknownfailingtestในscopev0.6.2
`);
put('07_ROLLBACK.md',`
# Rollback v0.6.2 → v0.6.1 (local only)

Backupอยู่ D:\\docker-projects\\PSURE-Research-Intelligence\\output\\researcher_affiliation_v062_review\\baseline\\rollback และhashในbaseline/source-hashes.json. ครบsourceเดิมก่อนv0.6.2และตรวจbackuphashทั้งหมดแล้ว. Backupไม่รวมในZIP;ต้องใช้เครื่องนี้. data/privateไม่ถูกแก้จึงไม่restore

1. หยุดเฉพาะNodeinstanceของPSUREที่8765 เช่นCtrl+Cในterminalที่รันอยู่;ไม่ยุ่งDocker/production
2. ในPowerShellที่workingdirectory ใช้คำสั่งคืนเฉพาะ6ไฟล์ที่แก้เดิมดังนี้

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$psureBackup = Join-Path (Get-Location) 'output\\researcher_affiliation_v062_review\\baseline\\rollback'
$psureRestoreFiles = @('server.mjs','public/app.js','public/executive.js','public/style.css','README.md','master.md')
foreach ($psureFile in $psureRestoreFiles) {
  Copy-Item -LiteralPath (Join-Path $psureBackup $psureFile) -Destination (Join-Path (Get-Location) $psureFile) -Force
}
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

3. ไฟล์ใหม่lib/affiliation.mjs/public/affiliation.jsจะไม่ถูกอ้างโดยv0.6.1;เก็บไว้ได้ ไม่ต้องลบเพื่อrollback. tests/affiliation.test.mjsเป็นv0.6.2เท่านั้น จึงห้ามนำไปรวมการทดสอบbaselineหลังrollback
4. เปิด127.0.0.1:8765ตรวจ/api/metaว่าdashboardVersionกลับv0.6.1;ใช้รายชื่อtestไฟล์จากbaseline/source-hashes.jsonกรองtests/เพื่อรัน55testsเดิม. เปรียบเทียบ10 names-off payloadsกับbaseline/payload-hashes.jsonโดยไม่เรียกbaseline-v062.mjsซ้ำ เพราะจะเขียนทับbackup. Englishnamesใช้resolverเดิม

รอบนี้ตรวจความครบและhashbackup PASS แต่ไม่ได้ทำrestoreจริง (NOT_RUN) เพื่อคงระบบv0.6.2ที่ตรวจรับ. คำสั่งintegrate/prepare/baselineเป็นdevelopmenthelpers ไม่ต้องรันในการเปิดใช้ปกติ และไม่ควรรันbaselineซ้ำทับหลักฐาน
`);
put('README.md',`
# v0.6.2 Researcher Affiliation Review

ตรวจ2ธันวาคม2569สำหรับinternallocalhost. เริ่มอ่าน01_FINAL_REPORT.md;coverage02,test03,privacy04,limitations05,preservation06,rollback07. หลักฐานละเอียดอยู่evidence/และbaseline/. รายงานกับภาพในZIPไม่มีlookupรายบุคคลหรือภาพชื่อจริง;ไม่ใช่ชุดแอป/ข้อมูลสำหรับติดตั้งบนเครื่องอื่น

## เปิดระบบที่เครื่องเดิม

URL http://127.0.0.1:8765 (ขณะตรวจroot/meta200,Node${app.node}). หากเปิดอยู่แล้วใช้instanceเดิม. หากยังไม่เปิด:

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

รอหน้าแอปและ/api/metaตอบ200ก่อนเริ่ม. ไม่ใช้/api/healthเพราะไม่มีendpointนี้. ไม่เก็บresponsemetaเต็มเพราะมีlocalreviewtoken

## Demo flow

1. Overviewดูข้อมูลเดิม → StrategicLandscapeเลือกFocusAreaเช่นอาหาร
2. เปิดInternalPresentationModeแล้วเข้าKeyResearchers:ชื่ออังกฤษและต้นสังกัดอยู่คู่กัน
3. เลือกต้นสังกัดจากfilterภายในtab (แยกจากownerfacultyด้านบน),ค้นชื่ออังกฤษ/ชื่อคณะ,ดูtotal/page;ตัวกรองcoldscopeอาจต้องรอ
4. เลือกmissing/reviewเพื่ออธิบายข้อมูลไม่ครบ;เปิดชื่อไปProfileและตรวจต้นสังกัด/หลักฐาน
5. ปิดmodeยืนยันว่าต้นสังกัดถูกซ่อนและfilterdisabled. กลับNetwork/Matchmaker/Teamเพื่อสาธิตผลเดิมถ้าจำเป็น

แจ้งทุกครั้งว่าPRPMaffiliationไม่ใช่HRcurrentaffiliation;คะแนน/หมวดหมู่เป็นbaselineไม่ใช่accuracy. ห้ามเผยภาพnamedจากoutput/researcher_affiliation_v062_INTERNALนอกการใช้งานที่อนุญาต

## ตรวจซ้ำ

node --test --test-reporter=spec tests/*.test.mjs ในrootเมื่อcapabilityเปิดและHTTPพร้อม;ผลส่งมอบ70/70. scripts/validate-v062.mjsและprivacy-capability-v062.mjsเป็นlocalchecks. อ่านlimitationsก่อนตีความPASS. Rollbacksourceดู07;ไม่แก้ข้อมูลหรือcontainer. ReviewZIPชื่อPSURE_Researcher_Affiliation_v062_Review.zipอยู่projectroot;ไม่รวมrawdata/private/rollback/browserprofile/namedimages
`);
const current=fs.readFileSync('master.md','utf8');fs.writeFileSync(`${dir}/master.md`,current);
const added=['lib/affiliation.mjs','public/affiliation.js','tests/affiliation.test.mjs',...fs.readdirSync('scripts').filter(p=>p.includes('v062')).map(p=>'scripts/'+p)];
fs.writeFileSync(`${dir}/evidence/change-inventory.json`,JSON.stringify({at:new Date().toISOString(),comparison:'Source SHA256 baseline; no .git repository; generated output excluded from source comparison',modifiedExisting:source.sourceChanges,newSourceAndHelpers:added,outputDirectory:dir,localOnlyImagesDirectory:'output/researcher_affiliation_v062_INTERNAL',dataChanged:false,privateChanged:false},null,2));
console.log('Thai final/coverage/test/privacy/limitations/rollback/README/master reports written from verified evidence');
