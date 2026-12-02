# 04 Test Report

ตรวจจากระบบจริง ณ 1/12/2569 16:31:16 (Asia/Bangkok). Internal only. Snapshot ข้อมูล 1 ธันวาคม 2569. รอบนี้ไม่แก้ application/source/data ไม่เพิ่มฟังก์ชัน ไม่เริ่ม/หยุด container ไม่ deploy และไม่ส่งข้อมูลภายนอก

## วิธีทดสอบ
1. Read-only source/data audit และ HTTP API collection: tools/collect.mjs
2. รัน existing suite: node --test --test-reporter=spec tests/engine.test.mjs → evidence/automated-tests.txt
3. Chrome headless จริง isolated profile, ผ่าน existing UI ที่ URL จริง → tools/capture.mjs, evidence/ui-review.json และ screenshots/
4. Export verification และ source/data hash recheck → tools/verify.mjs, evidence/final-verification.json

ไม่มีการบันทึก expert review ในรอบนี้ ไม่มี POST mutation ที่สำเร็จ. Existing suite ทดสอบ missing-token POST ซึ่งถูกปฏิเสธ 403 ไม่เปลี่ยนข้อมูล. Test แรกอ่าน audit artifact เดิม จึงเสริมด้วย fresh data validation ทุกไฟล์ในรอบนี้

Automated suite: 14 tests / 14 PASS / 0 FAIL ครอบคลุม CSV parsing, career inclusive/unknown, scoring, no-match, dedup/roles, multilabel, filtered network, global network, team coverage/manual, privacy patterns, cancelled filter, API five views/static deny-list และ missing review token

| UI | ผล | Evidence |
|---|---|---|
| Research Overview | PASS | 4 live KPIs, 3850 projects, full page career and unresolved counts |
| Strategic Focus Areas | PASS | 12 areas, summary/no candidate, FA02 scope/exclusions and project evidence |
| Landscape & Network | PASS | FA02/year2569 filters, graph and person evidence interaction |
| AI Matchmaker | PASS | Exact original query returned 30 people; first PERSON-02659 agrees with API; quality concern retained |
| Team Builder | PASS | Exact query 1 member; manually decomposed three skills 3 members, adjustment; coverage is lexical only |

UI runtime exceptions: 0. Fresh screenshots รวม viewport/full-page/drilldown/no-match/team variants. ภาพยาวอาจต้อง zoom เพื่ออ่าน. DOM/UI ไม่มี source-code injection หรือข้อมูลสมมติ; ใช้ control เดิมเท่านั้น

## ปัญหาที่พบ
Docker API ถูก sandbox ปฏิเสธรอบแรก → อ่าน inspect ภายใต้สิทธิ์ที่อนุญาตได้; ไม่แก้ containers. พบ containers คนละ workspace ผู้ใช้ยืนยัน Node scope จึง Docker N/A. ไม่พบ runtime error ระหว่างรอบ UI ปัจจุบัน. พบ semantic relevance failure ของ Use Case A ตาม 08_USE_CASE_A_ANALYSIS.md; ไม่แก้ฟังก์ชันเพราะรอบนี้เก็บหลักฐานเท่านั้น

## ขอบเขตที่ยังไม่ทดสอบ
ตัวสแกน privacy รอบแรกพบตัวเลข 13 หลักภายใน SHA-256 (hashes[9].expected/actual) เป็น false positive ไม่ใช่เลขบัตรจากข้อมูลบุคคล ตรวจชนิด field แล้วยกเว้นเฉพาะ token ที่เป็น SHA-256 64 hex ก่อนสแกน identifiers ซ้ำ ผลสุดท้ายไม่พบ pattern ที่กำหนดหรือ exact private display name ใน text exports. ไม่ได้ลบหลักฐาน hash และไม่ได้ผ่อนการตรวจชื่อจริง

Expert relevance benchmark NOT_RUN; load/concurrency/long-running soak NOT_RUN; full privacy certification NOT_RUN; production integration/deployment NOT_RUN; real-name rendering NOT READY (UI ไม่รองรับ). Privacy test เป็น pattern checks/field allowlist ไม่ใช่การรับรอง anonymization
