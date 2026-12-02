# 07 Presentation Readiness

ตรวจจากระบบจริง ณ 1/12/2569 16:31:16 (Asia/Bangkok). Internal only. Snapshot ข้อมูล 1 ธันวาคม 2569. รอบนี้ไม่แก้ application/source/data ไม่เพิ่มฟังก์ชัน ไม่เริ่ม/หยุด container ไม่ deploy และไม่ส่งข้อมูลภายนอก

## สรุป
Internal Demo Readiness: PARTIAL. พร้อมสาธิต dashboard/filters/evidence/network และการทำงานของ lexical baseline อย่างโปร่งใส. ยังไม่พร้อมเสนอผล Use Case A เป็นทีมนักวิจัยที่ถูกต้องหรืออ้างว่า AI เข้าใจโจทย์ครบ. Production Readiness: NOT READY

## พร้อมสาธิตจริง
Overview ของ PRPM จริง, 12 Focus Areas กับ multi-label/no-match, project/person evidence, filtered co-project network, score components, no-evidence response, team coverage/gap/manual controls. Screenshots และ HTTP/UI tests รองรับ. ใช้ PERSON_KEY สำหรับบุคคล เพราะ real-name UI ยังไม่รองรับ

## ไม่ควรสาธิตในฐานะผลสำเร็จเชิงคุณภาพ
ไม่อ้างว่าอันดับแรก/ทีมของโจทย์ AI+food เป็นผู้เชี่ยวชาญครบโจทย์; ไม่อ้าง semantic reasoning, model accuracy, verified appointment dates, current affiliation, willingness/availability หรือ production readiness. ไม่เปิด private lookup ในที่ประชุมโดยไม่ตรวจสิทธิ์และชื่อ 40 กลุ่มที่ต้อง review

## Demo flow 10 นาที
1. Overview: scope snapshot/unique person/unknown career/budget fields (2 นาที)
2. Strategic FA02: preliminary anchors/review, no-match และ evidence (2 นาที)
3. Network FA02 ปี2569: edges จากโครงการร่วมจริง; person drilldown (2 นาที)
4. Exact Use Case A: แสดงผลจริงและ Chinese translation counterexample เพื่ออธิบาย baseline limitation ไม่ปิดบัง (2 นาที)
5. Team exact vs manually decomposed skills: อธิบาย lexical coverage ไม่ใช่ verified multidisciplinary capability; human review/benchmark เป็น next stage (2 นาที)

หากต้องการสาธิต successful food matching ให้ใช้ตัวอย่างเดิม food safety เป็นคนละ query พร้อมป้ายชัดเจน ห้ามนำผลแทน exact Use Case A ใน benchmark

## วันประชุม
เปิด PowerShell ใน D:\docker-projects\PSURE-Research-Intelligence; Node >=22; รัน node server.mjs เฉพาะเมื่อยังไม่มี instance; เปิด http://127.0.0.1:8765 (ไม่ใช้ localhost hostname เพราะ Host allowlist). รอ index ~5–10 วินาที. ทดสอบ /api/overview ต้อง 200; ตรวจ KPI 3850/3366; เปิดครบ5หน้าและทดลอง exact query. ไม่ต้อง npm install, Docker, production หรือ Internet. หยุดด้วย Ctrl+C เฉพาะ instance ที่ผู้ดูแลเปิดเองหลังจบงาน. ปัจจุบัน review ไม่ start/stop server

กรณี application ไม่พร้อม ใช้ screenshots/CSV/JSON ที่ระบุเวลาเป็น evidence playback และบอกว่าไม่ใช่ live session. ห้ามรายงาน live READY ถ้า health check วันประชุมไม่ผ่าน

## ขั้นต่อไป
ให้ผู้เชี่ยวชาญทำ labels และ independent benchmark; ประเมิน precision@k/nDCG ตามโจทย์; ตรวจ conjunctive AI+food capability และ complementary skills; ประเมิน local multilingual embeddings เมื่อมีอนุมัติรอบพัฒนา; ออกแบบการใช้ชื่อจริงจาก SINGLE_OBSERVED_NAME ใน local backend พร้อมสิทธิ์; ยืนยัน HR/budget scope กับเจ้าของข้อมูล. ไม่มีการทำสิ่งเหล่านี้ในรอบ review
