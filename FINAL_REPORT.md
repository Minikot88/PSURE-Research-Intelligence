# รายงานส่งมอบ PSURE Phase 2 / Use Case 01

วันที่ 1 ธันวาคม 2569 · Local-only baseline prototype · ไม่มี production / deployment / external AI / Git commit หรือ push

## 1. งานสำเร็จจริง
พัฒนาระบบบน http://127.0.0.1:8765 ครบ 5 หน้า: Research Overview, Strategic Focus Areas, Interactive Research Landscape & Collaboration Network, AI Research Matchmaker, Research Team Builder. ใช้ข้อมูลจริงและ evidence drilldown; กรองปี/คณะ/หมวด; รวมบุคคลระดับ PERSON_KEY; ตรวจทาน classification บันทึกในเครื่อง; network กรอง project evidence ก่อนคำนวณ; team มี coverage/gap และ manual adjustment. ทดสอบ Chrome จริงทั้ง 5 หน้าและเก็บภาพแล้ว. 12 หมุดหมายแยกจาก retrieval engine และเป็นเพียง Use Case 01

## 2. ไฟล์สร้าง/แก้ไข

สร้าง:
- server.mjs; lib/data.mjs; lib/engine.mjs
- public/index.html; public/style.css; public/app.js
- package.json; package-lock.json (ไม่มี third-party dependencies)
- scripts/audit.mjs; scripts/demo.mjs; scripts/ui-smoke.mjs; scripts/post-verify.mjs
- tests/engine.test.mjs
- master.md; DATA_DICTIONARY.md; METHOD_AND_LIMITATIONS.md; DEMO_SCRIPT.md; FINAL_REPORT.md
- output/data-audit.json; output/test-results.txt; output/ui-smoke.json; output/demo-results.json; output/post-verification.json; output/01-overview.png ถึง output/05-team.png; output/reviews.jsonl; isolated browser profile ใน output/browser-profile ทั้งหมด ignored และ internal-only

แก้: README.md (เพิ่มวิธีเปิด/ทดสอบ พร้อมเก็บ original handoff context), .gitignore (เพิ่ม logs, node_modules, test artifacts). ไม่แก้ data/, private/, metrics.json, manifest.json หรือ MASTER_PROMPT.md

## 3. วิธีการและโมเดลจริง
Node.js 24.22.3 + built-in HTTP + vanilla UI/Canvas. Local weighted **word TF-IDF / cosine v1**: Intl.Segmenter Thai/English; title weight 3 / keyword 2 / abstract 1; log TF/IDF; min cosine 0.035; retrieve 40 projects; researcher score 0.8 best + 0.2 top-3 mean; top 30 resolved people. ไม่มี pretrained semantic model, LLM หรือ external API. Python launcher ใช้ไม่ได้จึงเลือก Node ที่พร้อมใช้

Classification ใช้ supplied v0.1 rule/v0.3 TF-IDF-SVD พร้อม working inclusion/exclusion, evidence terms, primary/secondary/uncertain/no-match และ local expert-review input; ไม่อ้างเป็น classifier ใหม่ที่ validated. Profiles สร้างจาก resolved project relations และ role; team ใช้ greedy skill coverage ไม่เติมสมาชิกเมื่อไม่ช่วย coverage. Model accuracy **NOT_RUN** เพราะไม่มี expert labels

## 4. ตรวจข้อมูลก่อนและหลัง

| รายการ | ก่อน | หลัง | สถานะ |
|---|---:|---:|---|
| Projects | 3,850 | 3,850 | PASS |
| PERSON_KEY | 3,366 | 3,366 | PASS |
| Person-project relations | 11,709 | 11,709 | PASS |
| Project-area scores | 46,200 | 46,200 | PASS |
| Candidate pairs | 3,744 | 3,744 | PASS |
| Collaboration edges | 15,628 | 15,628 | PASS |

Data SHA-256 ทั้งหมดตรง manifest ก่อนใช้งานและไม่เปลี่ยนหลังพัฒนา. Unique keys/pairs, foreign keys, complete project×12 area Cartesian, edge project evidence, career consistency ผ่าน. Source manifest instruction hashes ต่างสำหรับ README/.gitignore หลังแก้โดยตั้งใจ ไม่ rewrite baseline manifest

ข้อมูล career: 393 early-career candidates / 938 observed >5y / 2,035 unknown; inclusive cutoff 2021-12-01. Unresolved 181 keys แยกจาก person count; 108 isolates. ไม่พบ cancelled/terminated ในข้อมูลต้นทาง; code มีตัวกรองและทดสอบ predicate แล้ว. 1,761 projects ไม่มี candidate หมุดหมาย ไม่ฝืนเข้าหมวด. คณะเจ้าของโครงการไม่ใช้แทน affiliation

ยอดงบขอ 1,622,089,130 บาท / ได้รับ 3,035,321,460 บาท แสดง source fields แยก ไม่ตีความ approval rate. ต้องให้เจ้าของข้อมูลอธิบาย financial scope ก่อนนำไปวิเคราะห์เชิงนโยบาย

## 5. ผลทดสอบจริงรายฟังก์ชัน

คำสั่ง: `node scripts/audit.mjs`, `node --test --test-reporter=spec tests/engine.test.mjs`, `node scripts/demo.mjs`, `node scripts/ui-smoke.mjs`, `node scripts/post-verify.mjs`

| ตรวจ | ผล | หลักฐาน |
|---|---|---|
| Data integrity/schema/hash/FK/edge evidence | PASS | output/data-audit.json และ post-verification.json |
| CSV escaped quote/newline | PASS | test-results.txt |
| Career 5y inclusive / >5y / unknown / future | PASS | test-results.txt |
| Ranking content / components / no count-only ranking | PASS | test-results.txt |
| No-match / empty query / no forced team | PASS | test-results.txt; Chrome Matchmaker |
| PERSON_KEY dedup / real project roles | PASS | test-results.txt |
| Multilabel / no-match classification | PASS | test-results.txt |
| Filtered network weights and global counts/isolates | PASS | test-results.txt; Chrome Network |
| Team coverage/gap / dedup / manual selection | PASS | test-results.txt; Chrome Team Builder |
| Privacy identifier patterns / API field allowlist / raw-directory denial | PASS | test-results.txt |
| Review rejects missing token, valid review persists | PASS | test-results.txt; Chrome Strategic |
| Overview UI | PASS | ui-smoke.json; 01-overview.png |
| Strategic + project evidence + review UI | PASS | ui-smoke.json; 02-strategic.png |
| Filtered graph + person profile UI | PASS | ui-smoke.json; 03-network.png |
| Matchmaker + no evidence UI | PASS | ui-smoke.json; 04-matchmaker.png |
| Team + gap + recompute UI | PASS | ui-smoke.json; 05-team.png |

Automated suite: **14 tests passed, 0 failed** ในรอบสุดท้าย. Chrome smoke: **5/5 views PASS**. ภาพ overview และ team ได้ตรวจด้วยสายตา และแก้กราฟแท่งที่ไม่แสดงแล้ว

3 real-data demo queries ใน DEMO_SCRIPT.md/output/demo-results.json: food safety → PERSON-02079, projects X650342/25162; ocean coastal → PERSON-01807, X650681/X650630; aging elderly → PERSON-00456, X690184/X690160. Queries เป็นโจทย์สาธิตสมมติ แต่นักวิจัย/โครงการ/role เป็นข้อมูลจริง. ผลทั้งหมดเป็น retrieval evidence ไม่ใช่ expert relevance labels

## 6. ข้อผิดพลาดและการแก้ไข
- Python alias เปิดไม่ได้ → ใช้ Node built-in stack ไม่ติดตั้งเกินจำเป็น
- Audit รอบแรกอ่าน edge delimiter เป็น semicolon และใช้ชื่อ career category ผิด → แก้ checker ให้ตรง pipe delimiter และ OVER_5Y_OBSERVED; rerun ผ่าน ไม่แก้ source data
- HTTP tests รอบแรก EACCES/ETIMEDOUT จาก sandbox server isolation → หยุด instance เดิม เปิดใหม่ใน environment ที่อนุญาต localhost แล้ว HTTP tests ผ่าน
- เริ่ม server ซ้อนพบ EADDRINUSE → หยุด process เดิมก่อนเปิดใหม่
- In-app browser tool timeout → ใช้ isolated local Chrome headless/CDP แล้วตรวจ UI ครบจริง
- กราฟแท่ง style inline ถูก CSP บล็อก → เปลี่ยนเป็น HTML meter แล้วตรวจ screenshot รอบสุดท้าย
- Chrome debug port file อาจค้างหลัง rerun → ลบเฉพาะ DevToolsActivePort ใน isolated output profile ก่อนเริ่ม smoke

## 7. งานที่ยังไม่ได้ทำและเหตุผล
- Local pretrained multilingual embedding / LLM contextual inference: NOT_RUN; ไม่มีโมเดลพร้อมใน project และอนุญาต fallback. ไม่ดาวน์โหลดหรือส่งข้อมูลภายนอก
- Expert relevance/accuracy benchmark: NOT_RUN; ไม่มี expert-labelled test set. ต้องจัดทำก่อนอ้าง accuracy
- Complete HR verification, current affiliation, researcher availability/consent: ไม่มีข้อมูลรองรับ จึงไม่เติมเอง
- Full free-text anonymization certification: NOT_RUN; regex ปิดรูปแบบ identifiers ที่พบบ่อยเท่านั้น ไม่รับรองครอบคลุมชื่อ/ที่อยู่ที่ไม่มี label/รูปแบบพิเศษ
- Optional private display names: ไม่ใช้ (optional); สาธิตด้วย PERSON_KEY
- ทำ slide deck จริง: ไม่อยู่ในสิ่งส่งมอบบังคับ; เตรียมเนื้อหา 3 สไลด์ไว้ใน DEMO_SCRIPT.md แล้ว

## 8. Acceptance Status
**PASS สำหรับ local retrieval baseline prototype ตาม fallback ที่อนุญาต**: 5 views ทำงานจริง, evidence traceability, tests, docs และ 3 demo cases มีหลักฐาน. Classification baseline functionality PASS; pretrained contextual model และ expert accuracy NOT_RUN; privacy pattern checks PASS แต่ full anonymization NOT_RUN. ไม่ตีความ functional PASS เป็น AI accuracy หรือ production readiness

## 9. Internal Demo Readiness
**READY** สำหรับสาธิตภายในเครื่อง ด้วย baseline/ข้อจำกัดที่แสดงใน UI และเอกสาร. ไม่เปิดเผย data/ private/ output/ สู่สาธารณะ. ไม่มี production integration, deployment หรือ data commit

## 10. วิธีเปิดและดำเนินงานต่อ
PowerShell: `cd D:\docker-projects\PSURE-Research-Intelligence` → `node server.mjs` → http://127.0.0.1:8765. ไม่ต้อง install dependencies. ทำตาม DEMO_SCRIPT.md. หยุด Ctrl+C

ต่อไปให้ผู้เชี่ยวชาญตรวจ relevance/candidate inclusion-exclusion ในเครื่อง สร้าง holdout labels และวัด retrieval quality จากนั้นจึงพิจารณา local multilingual embeddings ภายใต้สิทธิ์และทรัพยากรที่พร้อม; ตรวจประวัติเริ่มงานและ financial scope กับเจ้าของข้อมูลก่อนนำผลไปตัดสินใจจริง
