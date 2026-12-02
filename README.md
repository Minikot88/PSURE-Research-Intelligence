# PSURE Phase 2 — Local Interactive Prototype

## v0.8.3 Final Content & Visual Polish (current)

คงธีม/เมนู/6Tabsเดิม ปรับศัพท์เป็นจำนวนนักวิจัย PSU และคู่ความร่วมมือภายใน PSU ตามประวัติการร่วมโครงการ2565–2569 ไม่ใช่การยืนยันสถานะบุคลากรปัจจุบันจากHR คง New Researchers / Over 5 Years / งานวิจัยรายจังหวัด และใช้ Unknown Career Stage สำหรับข้อมูลอายุงานไม่เพียงพอ

KPIภาพรวม “ความเชื่อมโยงกับหมุดหมายหลัก” 1,680 มีหน่วยคู่โครงการ–หมุดหมายประเภทPrimary (จำนวนโครงการไม่ซ้ำที่มีPrimaryคือ1,413) เลือกหมวดเดียวคงprimaryprojectcountเดิม ปรับกราฟรายปีเป็นแท่งแนวตั้ง ย่อช่องว่างตารางนักวิจัย และแสดงสัดส่วนโครงการที่หลักฐานระบุResearchTopicยังไม่พอจากกลุ่ม__unclassifiedเดิม ไม่เปลี่ยนalgorithmหรือสร้างข้อมูล

ReviewFolder/ZIPเดิมอัปเดตเป็นฉบับFinalPolishพร้อมContentInventoryที่ตรวจเทียบruntimeแล้วและภาพใหม่ Backupsource/ZIPก่อนpolishอยู่output/executive_dashboard_v083_polish_baseline เฉพาะเครื่อง วิธีคืนpre-polishv0.8.3ใน10_ROLLBACK.md ไม่ใช่การย้อนv0.8.2 Startup/node/flagsเหมือนเดิม;Ctrl+F5เพื่ออ่านUIใหม่ Original5historicalhashfailuresคงเดิม ไม่แก้expectedhashes/production/cloud/data/private

## Executive Research Intelligence Dashboard v0.8.3 (current)

Committee Edition ใช้ design system สี Navy/Teal, Segoe UI/Tahoma ในเครื่อง, KPI พร้อมหน่วย และ information popovers แทนข้อความเทคนิคยาว หน้า Strategic คง6tabIDsเดิม แสดง13ตัวเลือก (ทั้งหมด+12หมุดหมาย) ตลอด พร้อมสีหมวดเดียวกันทุกหน้าและquick views ใช้ตัวกรองเดิม ไม่มีexternalfonts/CDN

Research Geography แสดงcoverage/provincebars/top10/table/context/provinceprofile/หลักฐานที่เปิดดูรายละเอียดได้ และนักวิจัยแบบแบ่งหน้า10คน ไม่สร้างแผนที่เมื่อไม่มีverifiedboundary. API geography/profile มี opt-in `presentation=1` เพื่อเพิ่มข้อมูลสำหรับหน้าจอและpaginationจากผลเดิม Defaultresponseเดิมและ105fingerprintsคงเดิม ไม่เปลี่ยน extraction, scope/classifier, taxonomy, ranking, community, Matching/Team หรือข้อมูลต้นฉบับ

เปิดจากrootด้วย `PSURE_PRESENTATION_EDITION=committee`, `PSURE_INTERNAL_PRESENTATION=1`, `VERCEL=0`, `PSURE_DEPLOYMENT=0` แล้ว `node server.mjs` รอlocalhost8765/api/metaHTTP200 อย่าเปิดinstanceซ้ำ กดCtrl+F5หลังอัปเดต UI. `uiVersion=v0.8.3`;presentationVersionv0.8.2/dashboardVersionv0.8.1ยังเป็นcompatibilityfieldsเดิม Menu4–5ยังdisabledUI/navigation/API

`npm run test:committee` รัน original119+presentation16+crosspage17+executive8 ในisolatedcommittee/full โดยไม่เปิด4–5บน8765 Historical5hashfailuresยังคงเดิมและไม่แก้expectedhashes. Crosspage235scenarios+12areas, defaultAPI105fingerprints,privacy/projectionและChrome5viewportsมีหลักฐานใน `output/executive_dashboard_v083_review/`; ReviewZIP `PSURE_Executive_Dashboard_v083_Review.zip`. ไม่มีexpertaccuracyใหม่/productionauthรับรอง/การdeploy/การเปลี่ยนcloudconfig. อ่านFinalReport/ContentInventory/DesignSystem/Demo/Rollbackในreviewfolder

## Final Committee Preparation v0.8.2 (current)

Committee เมนู1–3 ใช้ scope กลางจากผลจำแนก v0.8: เลือกหมุดหมายใช้ Context-supported candidate เป็นค่าเริ่มต้น ไม่เลือกหมุดหมายแสดงทุกโครงการจริง (3,850 ณ snapshot นี้) โดยยังกรองปี/คณะได้ ตัวกรองประเภทหลักฐานร่วมทั้งสามเมนูและ6Tabs; Legacy Anchor/LSA มีป้ายเปรียบเทียบชัดเจน ไม่เปลี่ยน classifier หรือ Matching/Team

Medical ก่อนแก้ Overview1,066/1,248 เทียบ Strategic496/796; หลังเลือก scopeเดียวกัน Overview/Strategic496โครงการ796บุคคล และ Network796บุคคล ค่าทั้งหมดคำนวณจาก Project ID/PERSON_KEY ไม่ hardcode KPI ลด scope label เหลือส่วนกลางหนึ่งจุด และส่งสิทธิ์สังกัดใน Geography/Network/Project/Profile ให้ตรง Internal Presentation Mode

เปิดจาก project root ตามคำสั่ง Committee ด้านล่าง `PSURE_PRESENTATION_EDITION=committee`, `PSURE_INTERNAL_PRESENTATION=1`, `node server.mjs` รอ HTTP ready ไม่เปิด instance ซ้ำ `/api/meta` ใช้ `presentationVersion=v0.8.2`; `dashboardVersion=v0.8.1` คงเป็น compatibility field สำหรับ consumers/tests เดิม ไม่ใช่รุ่น scope ปัจจุบัน เมนู4–5ยังปิดทั้ง UI/API

`npm run test:committee` รัน119เดิม+presentation16โดยไม่แก้ tests และ cross-page tests ใน isolated committee/full ก่อนปิด process ทดสอบ ไม่ต้องเปิด4–5ที่8765 รายงานผลตามจริงใน `output/committee_v082_review/` และ `PSURE_Committee_v082_Review.zip` คำสั่งอาจ exit1 จาก5 historicalhashfailuresที่คงไว้ ต้องอ่านรายงานแยก Functional/Historical/Expert statuses ห้ามตีความการรันได้เป็น AI accuracy

Cloud loader มี provenance จาก commit3756ae3 และ local branch ตรวจแยกจาก cloud ด้วย process flags/fixture โดยไม่เรียก deployment ระบบนี้ยังไม่มี production auth/RBAC ไม่มี expert accuracy evaluation และไม่ deploy ในรอบนี้ วิธี rollbackกลับv0.8.1อยู่ในreviewfolder ไม่เปลี่ยน expectedhashesโดยไม่มี owner review ข้อมูลรายละเอียด v0.8.1 ด้านล่างเป็นประวัติของก่อนงานนี้

## Committee Presentation Edition v0.8.1 (current)

โหมดปกติเปิด Research Overview, Strategic Research Landscape (6 Tabs) และ Research Collaboration Network ส่วน Matchmaker/Team Builder ปิดทั้ง navigation และ API โดยยังเก็บ source/tests/ข้อมูลเดิม เปิดกลับได้ผ่าน configuration และ restart

ข้อมูลโครงการวิจัยย้อนหลัง 5 ปีงบประมาณ พ.ศ. 2565–2569 จากระบบ PRPM ณ วันที่ 1 ธันวาคม 2569

เปิดจาก project root ด้วย PowerShell (หากมี instance บน 8765 อยู่แล้ว ไม่ต้องเปิดซ้ำ):

```powershell
$env:PSURE_PRESENTATION_EDITION='committee'
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
```

รอ http://127.0.0.1:8765/api/meta ตอบกลับก่อนเริ่มสาธิต ตรวจ edition=committee และ features เมนู 1–3=true, 4–5=false ชื่ออังกฤษ/สังกัดยังใช้สิทธิ์และ checkbox Internal Presentation Mode เดิม โหมดนี้สำหรับ localhost ภายใน ไม่ใช่ production authentication

ตั้ง `PSURE_PRESENTATION_EDITION=full` แล้ว restart เพื่อเปิด 5 เมนู ไม่ต้องเปลี่ยน Matching Engine หรือข้อมูล ทดสอบครบแบบ isolated ด้วย `npm run test:committee` (รัน original119 ใน full configuration แล้วตรวจ committee และ Chrome) ผลจริง: baseline114/119 และหลัง114/119 ข้อผิดพลาด hash เดิม5รายการไม่เพิ่ม; testsใหม่16/16 และ Chrome ผ่าน จึง Functional Acceptance=PARTIAL ไม่ใช่119/119PASS ไม่แก้ historical assertions เพื่อซ่อน source drift ที่มีอยู่ก่อนรอบนี้

เอกสาร/ภาพปิดชื่อ/สรุป12หมวด/Demo/rollback อยู่ `output/committee_presentation_v081_review/` และ ZIP `PSURE_Committee_Presentation_v081_Review.zip` รายงาน v0.8 ด้านล่างเป็นประวัติก่อนรอบนี้ ปัจจุบันพบ policy PDF ใน docs/reference และตรวจชื่ออังกฤษ/SO links ตรง12/12 แต่ไม่ได้รับรอง classification criteria หรือความแม่นยำ Expert Accuracy=NOT_RUN, Production=NOT_READY ไม่มี deployment/Docker migration/การแก้ source CSV

## Focus Classification & Concept Intelligence v0.8

Strategic Landscape ใช้ผลจำแนกใหม่แบบ contextual concept/rules แยก primary objective, secondary relevance, supporting context, background และ insufficient evidence พร้อมเหตุผล/source field. ไม่ใช้ LSA หรือคำโดดเป็นการรับรองอัตโนมัติ. แยก concept8ประเภท และ Research Topics แบบ parent/subtopics ออกจาก Methods/Technologies/Geographic Context โดยคง5หน้าหลัก/6Tabsเดิม

ข้อมูลจำแนก/แนวคิดใหม่อยู่ `output/classification_concepts_v08_review/derived/` ไม่ทับ CSV v0.1/v0.3 หรือ human reviews. APIใหม่ใช้ `intelligence=2`; v0.7ใช้1และAPIเดิมคงเดิมเพื่อcompatibility/regression. Matching/Team/Overview baseline และ Researcher Profile หลักฐานเดิมยังใช้ข้อมูลเดิมและมีป้ายกำกับ;ผล v0.8 อยู่Strategic/KeyResearchers/ProjectDetail. Geography extraction v0.7, network/community, names/affiliation resolversไม่เปลี่ยน

ใช้ working framework ในdata/classification_framework.csv; PDFมหาวิทยาลัยที่ถูกอ้างในCSVไม่พบในworkspace จึงยังไม่ได้ยืนยันการตีความกับต้นฉบับ. Local rule/lexical baseline ไม่มี LLM/embedding. ไม่มี expert labels: accuracy NOT_RUN;ลดcandidateไม่ได้แปลว่าแม่นยำขึ้น. Review samples แยก development/heldout ตามProjectIDก่อนทบทวน และไม่สร้างexpertlabels

เปิดใช้ตามเดิม `$env:PSURE_INTERNAL_PRESENTATION='1'` แล้ว `node server.mjs` ในprojectroot รอconsoleURLและ/api/meta200ก่อนทดสอบ. อย่าเปิดinstanceซ้ำถ้า8765เปิดอยู่แล้ว. รายงาน/วิธีrollbackใน `output/classification_concepts_v08_review/`, ZIP `PSURE_Classification_Concepts_v08_Review.zip`. ไฟล์raw/privateและภาพระบุตัวตนไม่รวมZIP;ไม่deployหรือทำDocker migration

## Topic Intelligence & Geographic Refinement v0.7

Strategic Landscape คง Navigation และ6Tabsเดิม เพิ่ม Research Themes แบบ ranked cards จาก bilingual concepts/keyphrases, multi-topic project evidence, researcher topicsสูงสุด5ประเด็น พร้อมตัวกรอง Topic/Career/Role/Affiliation. เพิ่ม evidence scope ร่วมทั้ง6Tabs (all/anchor/LSA/accepted/rejected/uncertain) โดยไม่แก้ classification baseline. Rule Anchor ไม่ใช่ expert-verified

ใช้ shared text normalization สำหรับ HTML/entities/URL encoding/RTF/Unicode/whitespace และ privacy redaction. วิเคราะห์ชื่อไทย/อังกฤษ/keywords/abstractsจากข้อมูลจริง; ใช้ title/keyword weight สูงกว่าabstract. เป็น local lexical analysis ไม่ใช่ semantic clustering หรือ pretrained AI model. ไม่เปลี่ยน CSV, Matching v0.5, Team, network/community, name/affiliation resolver

หน้า Strategic ใช้ API พารามิเตอร์ `intelligence=1` สำหรับ v0.7; APIเดิมยังคงเพื่อ backward compatibility และรัน regression70เดิมโดยไม่แก้ tests. Geographyใช้ cleaned evidence และบริบทที่เข้มขึ้น รองรับUNKNOWNเมื่อadminnameกำกวม; ทุกcandidateยังUNVERIFIED. มีตาราง/กราฟจังหวัด ไม่มีboundaryassetที่เหมาะสมและไม่สร้างพิกัด

รายงานใน `output/topic_geography_v07_review/`, ZIP `PSURE_Topic_Geography_v07_Review.zip`. Baseline70/70, final92/92, Chrome5หน้าหลัก/6StrategicTabsและXSS/privacy probesผ่าน. รูปในreviewปิดชื่อทั้งหมด;ตรวจชื่อ/สังกัดจริงในbrowserโดยไม่capture. ไม่มี expert labels: accuracy NOT_RUN. Unclassifiedและuncertainphrasesแสดงตามจริง

เปิดด้วย `$env:PSURE_INTERNAL_PRESENTATION='1'` แล้ว `node server.mjs` ในprojectroot;รอconsole URLและHTTP root/api/meta200ก่อนเริ่ม. โหลดlocalindexตอนเริ่มจึงอาจใช้เวลา;ไม่เปิดinstanceซ้ำหาก8765ใช้งานอยู่แล้ว. Internal modeเป็นtrustedlocalhostflag ไม่ใช่productionauth. Rollbackดู `output/topic_geography_v07_review/11_ROLLBACK.md`;ไม่ต้องแก้data/private

## Researcher Affiliation v0.6.2

หน้า Strategic Research Landscape > Key Researchers เพิ่มคอลัมน์คณะ/หน่วยงานต้นสังกัด ตัวกรองแยกจากคณะเจ้าของโครงการ และค้นด้วยชื่ออังกฤษ/ชื่อคณะ/PERSON_KEY พร้อมจำนวนผลลัพธ์และ pagination ที่ตรงกัน. Researcher Profile ใช้ resolver กลางเดียวกัน. Layout/Tabs, English name resolver และวิธีจัดอันดับ/วิเคราะห์/Matching v0.5 คงเดิม

ต้นทาง `private/PSURE_Researcher_Affiliation_INTERNAL_ONLY.csv` เชื่อมด้วย PERSON_KEY เท่านั้น: 3,366 keys/FK ถูกต้อง; 2,005 สังกัดเดียว, 1,349 ไม่มีข้อมูล, 12 หลายสังกัด/รอตรวจสอบ. แสดง FAC_NAME_THAI จากต้นฉบับสำหรับสังกัดเดียว; ที่เหลือใช้ข้อความสถานะ ไม่อนุมานจากเจ้าของโครงการ. ข้อมูลสังกัดอ้างอิงจาก PRPM ยังไม่ใช่ต้นสังกัดปัจจุบันที่ยืนยันจาก HR

ต้องเปิด capability ภายในตามคำสั่ง v0.6.1 ด้านล่างและเปิด checkbox Internal Presentation Mode จึงเห็น/กรองต้นสังกัดรายบุคคลได้. เมื่อ names=0 หรือไม่มีสิทธิ์ API ไม่ส่งต้นสังกัด และปฏิเสธคำขอกรองข้อมูลส่วนบุคคลด้วย 403. Lookup ไม่อยู่ใน static allowlist. โหมดนี้สำหรับ localhost ที่เชื่อถือได้ ไม่ใช่ระบบ login/RBAC สำหรับ production

รายงานและหลักฐาน: `output/researcher_affiliation_v062_review/`; ภาพชื่อจริงและต้นสังกัดอยู่ `output/researcher_affiliation_v062_INTERNAL/` ภายในเครื่องเท่านั้นและไม่รวม Review ZIP. Baseline 55/55 และ final 70/70 tests; Chrome ครบ5หน้าหลัก + identity/affiliation probes; 10 names-off payload fingerprints และ12 protected module hashes คงเดิม. ชื่อคณะยาว64ตัวอักษรทดสอบที่1600/1280px. อ่าน rollback ใน `output/researcher_affiliation_v062_review/07_ROLLBACK.md` โดยคืน source จาก baseline/rollback แล้ว restart; ไม่ต้องเปลี่ยน data/private

## English Identity v0.6.1 (Dashboard v0.6 / Matching v0.5 unchanged)

ใช้ `private/PSURE_Display_Names_EN_INTERNAL_ONLY.csv` เท่านั้นสำหรับชื่ออังกฤษ: 2,671 SINGLE_OBSERVED_NAME; อีก652ไม่มีชื่อและ43รอตรวจใช้ PERSON_KEY พร้อมข้อความสถานะ. ไม่แปล/ถอดเสียงชื่อหรือรวมคนด้วยชื่อ

เปิด Internal Presentation Mode โดยตั้ง `$env:PSURE_INTERNAL_PRESENTATION='1'` แล้วรัน `node server.mjs` (หยุดเฉพาะinstanceเดิมก่อนหากเปิดอยู่). เปิด http://127.0.0.1:8765 ชื่ออังกฤษจะเปิดเป็นค่าเริ่มต้นและจำตัวเลือกข้ามหน้า/รีโหลดในsessionของtab. Checkboxยังใช้ปิดชื่อได้; legacy `PSURE_DISPLAY_NAMES=1` ยังคงเป็นcapabilityสำหรับเปิดเอง. ปิด capabilityทั้งหมดให้ลบทั้ง2envแล้วrestart. APIไม่ส่งชื่อเมื่อnames=0หรือไม่ระบุ

ค้นนักวิจัยผ่านช่องNetworkด้วยชื่อเต็ม/ชื่อ/นามสกุลหรือPERSON_KEY (ไม่สนตัวพิมพ์และช่องว่างเกิน). Nodeแสดงชื่อย่อจากต้นฉบับพร้อมชื่อเต็มเมื่อhover/click; บางlabelซ่อนเพื่อลดการซ้อน แต่nodeยังคลิกได้. ภาษาอังกฤษที่ไม่มี/ขัดแย้งยังfallback ไม่สร้างชื่อเอง

รายงานใน output/display_names_v061_review; ภาพชื่อจริงแยกอยู่ output/display_names_v061_INTERNAL เฉพาะภายในเครื่อง ไม่รวมReviewZIP. ผลanalytics/Matching names-off9APIและprotectedmodulesคงเดิม. รัน `node --test --test-reporter=spec tests/*.test.mjs` หลังHTTPready. Rollbackโดยคืนไฟล์จาก baseline/rollback ตามsource-hashes.jsonของv0.6.1แล้วrestart; data/privateไม่ต้องrestore

## Current Dashboard v0.6 / Matching Engine v0.5

Overview สำหรับผู้บริหาร, Strategic Landscape แบบ Portfolio/Key Researchers/Themes/Cross-focus/Geography/Project Explorer และ force-directed community network พร้อม filters/zoom/pan/evidence. Matching modules และ exact-query payloads ของ v0.5 คงเดิม. รายงานใน output/strategic_landscape_v06_review/

Geography เป็น offline text-candidate extraction จาก5textfields ไม่ใช้ owner campus/faculty หรือที่อยู่บุคลากร. มีตารางและ province/focus/person drill-down แต่ไม่มี confirmed-site map. Themes/locations/communities เป็นผลเบื้องต้น ต้อง human review. Gazetteerและlicenses/provenanceอยู่ assets/geography; runtimeไม่ต้องInternet. หากชุดreferenceหาย ให้ใช้ scripts/fetch-geography-v06.mjs เพื่อดึงเฉพาะpublic referenceก่อนเริ่มแอป

เปิด `node server.mjs` ตามเดิม; optionalชื่อภายในใช้ `$env:PSURE_DISPLAY_NAMES='1'` ก่อนเริ่มและUIcheckbox. รอHTTPreadyก่อนทดสอบ `node --test --test-reporter=spec tests/*.test.mjs`. Final44/44 tests และChrome5/5ผ่าน; source/data/matching preservation มีหลักฐาน. Full dashboard rollbackใช้ไฟล์เดิมใน output/strategic_landscape_v06_review/baseline/rollback ตามsource-hashes.json แล้วrestart. คำสั่ง transform/integrate/refine เป็นdevelopment helpers ไม่ต้องรันซ้ำ

## Current Matching Engine v0.5

ปรับเป็น Local bilingual concept expansion + contextual lexical reranking (ไม่มี pretrained embedding/LLM). แยก Domain/Technology/Objective, DIRECT_MATCH/COMPLEMENTARY_EXPERTISE/PARTIAL_MATCH, evidence และ gaps. ค้นทั้ง corpus ไม่บังคับ Focus Area; unknown vocabulary ใช้ lexical partial evidence หรือไม่แนะนำเมื่อไม่พอ. Project-level evidence ไม่รับรองว่าผู้ร่วมโครงการเชี่ยวชาญทุกทักษะ

เปิดตามปกติ `node server.mjs`. หากต้องการเปิดความสามารถชื่อภายใน: `$env:PSURE_DISPLAY_NAMES='1'` ก่อนเริ่ม แล้วติ๊ก checkbox แสดงชื่อใน UI (ค่าเริ่มต้นของ UI ปิด). เฉพาะ SINGLE_OBSERVED_NAME ผ่าน local backend; ชื่อที่ขัดแย้งใช้ PERSON_KEY. ไม่ expose lookup endpoint หรือ static file และไม่อนุมานสังกัด

Rollback engine: หยุด instance ของต้นแบบ ตั้ง `$env:PSURE_MATCHING_VERSION='baseline'` แล้วเปิด `node server.mjs`; กลับ v0.5 ใช้ `Remove-Item Env:PSURE_MATCHING_VERSION -ErrorAction SilentlyContinue` แล้ว restart. Full source backup ก่อนแก้ใน output/matching_v05_review/baseline/rollback/. ไม่เปลี่ยน data/ ระหว่าง rollback

ทดสอบ `node --test --test-reporter=spec tests/*.test.mjs` (เปิด local server ก่อน), เปรียบเทียบ `node scripts/evaluate-v05.mjs`, Chrome `node scripts/capture-v05.mjs` (isolated Chrome profile). Review outputs ใน output/matching_v05_review/. Benchmark เป็น development comparison ไม่ใช่ gold-standard accuracy และ runtime ไม่อ่าน private/benchmark. รายงานก่อนหน้าด้านล่างเป็น baseline history; สูตร v1 ไม่ใช่สูตรปัจจุบัน

## เปิดใช้งานบน Windows

ต้องมี Node.js >=22 (ทดสอบ 24.22.3); ไม่มี dependency ให้ติดตั้ง ไม่ต้องใช้ npm หรือ Python

```powershell
cd D:\docker-projects\PSURE-Research-Intelligence
node server.mjs
```

เปิด [Localhost Prototype](http://127.0.0.1:8765) รอสร้าง index ประมาณ 5–10 วินาที. หยุด Ctrl+C. Backend รับ Host 127.0.0.1 เท่านั้น; ไม่เปิด LAN, production หรือ deployment. ถ้าพอร์ตถูกใช้ให้หยุด instance เดิม

5 หน้าใช้งานจริง: Overview, Strategic Focus Areas, Collaboration Network, AI Matchmaker, Team Builder. เลือกปี/คณะ/หมวด, project/person drilldown, local review, coverage/gap และปรับทีม

## ทดสอบและหลักฐาน

เปิด server ค้างไว้ แล้วรันอีก terminal จาก root:

```powershell
node scripts/audit.mjs
node --test --test-reporter=spec tests/engine.test.mjs
node scripts/demo.mjs
node scripts/ui-smoke.mjs
```

UI smoke ใช้ Chrome headless ที่ C:/Program Files/Google/Chrome/Application/chrome.exe; ตั้ง CHROME_PATH หากติดตั้งที่อื่น. ใช้ isolated profile ใน output/browser-profile ไม่ดาวน์โหลด browser. Smoke review เป็น uncertain พร้อมหมายเหตุ UI smoke test ไม่ใช่ expert judgment. ใน Codex sandbox ต้องรัน server/tests ใน environment ที่อนุญาต localhost เดียวกัน; EACCES/ETIMEDOUT รอบแรกแก้โดยเริ่ม server ใหม่แล้วทดสอบซ้ำ

หลักฐาน local: output/data-audit.json, output/test-results.txt, output/ui-smoke.json, output/01-overview.png ถึง 05-team.png, output/demo-results.json, output/post-verification.json. ทั้งหมด ignored และ internal-only

วิธีจริง: Local weighted **word TF-IDF / cosine v1** (Intl.Segmenter Thai/English). ไม่มี LLM หรือ pretrained embedding; supplied v0.1 rule/v0.3 TF-IDF-SVD ยัง preliminary. คะแนนไม่ใช่ probability/accuracy. ไม่ใช้ optional private names. Internal baseline demo **READY**; ยังไม่ประเมิน expert relevance/accuracy

เอกสาร: [Acceptance](master.md), [Dictionary](DATA_DICTIONARY.md), [Method & Limitations](METHOD_AND_LIMITATIONS.md), [Demo / 3-slide content](DEMO_SCRIPT.md), [Final report](FINAL_REPORT.md). Source data read-only; output ใหม่ใน output/. ไม่มี commit/push/deploy. งบได้รับมากกว่างบขอใน snapshot นี้ จึงแสดงแยก ไม่อนุมาน approval rate

## Original handoff context (preserved)

Local-only internal research prototype. Snapshot: 2026-12-01 (BE 2569). Extract archive into a local project folder, open the folder in Codex and instruct it to follow MASTER_PROMPT.md end-to-end. No deployment or connection to production is authorized. The 12 focus areas are one use case only.

## Data and evidence
- `data/projects.csv`, `focus_areas.csv`: cleaned PRPM projects and latest framework.
- `classification_framework.csv`: proposed working definitions, not official additional definitions.
- `persons.csv`, `person_project_relations.csv`: provisional person-level resolution and links, no real STAFF_ID or card numbers. `unresolved_project_relations.csv` and `external_memberships.csv` are separate membership records, not unique people.
- `project_area_scores.csv`, `project_area_candidates.csv`, `project_mapping_summary.csv`, `person_area_project_evidence.csv`, `person_area_profiles.csv`, `focus_area_summary.csv`, `review_queue.csv`, `no_candidate_review.csv`, `rule_evidence.csv`: previous preliminary v0.1/v0.3 mapping and review queues. LSA is TF-IDF + SVD, not a pretrained language model. No expert validation yet.
- `collaboration_edges.csv`: new undirected edge list derived from unique resolved person-project pairs. Each edge is supported by at least one shared project; weights are number of distinct shared projects.
- `network_person_summary.csv`: new per-person historical project/role/network aggregates. PROJECT_OWNER_FACULTIES describes project owners, not current personal affiliation.
- `network_focus_area_summary.csv`: new candidate/anchor summaries; network edges filtered to projects in each candidate area. Multi-label overlaps are intentional. Early-career counts are provisional.
- `metrics.json`: actual handoff metrics and integrity checks; `manifest.json`: SHA-256 of bundled data and instructions.

Names are not in a dedicated lookup in this package. If required for an authorized internal meeting, the separately delivered display-name lookup can be placed in `private/`. It has 3,326 groups with a single observed display name and 40 groups needing name review. The source free text may still contain sensitive information; keep all data local, do not upload or commit it. Use `.gitignore` before creating a Git repository. This handoff is not anonymization certification. Dates reflect earliest observed history, not a verified complete hire history. 181 unresolved staff keys are not counted as resolved persons. No app or contextual model has been executed here.
