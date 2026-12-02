# Internal demo — 10 นาที

เปิด http://127.0.0.1:8765 หลังรัน `node server.mjs` ใน project root

1. Overview: แสดง 3,850 projects / 3,366 PERSON_KEY; แยกงบขอ/ได้รับ; เลื่อนดู career unknown 2,035 และ unresolved 181 keys. ระบุ snapshot 1 ธันวาคม 2569
2. Strategic: เลือก FA02 อาหาร; ดู SO1/SO2/SO3, working inclusion/exclusion, anchor/review และ multi-label. เปิด project ID ดูข้อความและบทบาท. เปิด Review Queue และสาธิต uncertain review ด้วยหมายเหตุว่าเป็นการสาธิต ไม่ใช่ expert judgment. บันทึกเฉพาะ output/reviews.jsonl
3. Network: ตั้งปี 2569 + FA02. ทุก edge อ้างโครงการร่วมภายใต้ตัวกรอง; แสดงสูงสุด 60 nodes. คลิก node ดู profile/project IDs หรือคลิก edge. รายชื่อ nodes ใช้ผ่าน keyboard ได้. ยกเลิกตัวกรองก่อนขั้นต่อไป
4. Matchmaker: ลองโจทย์สมมติในตารางด้านล่าง เปิดหลักฐานและบทบาทอันดับแรก. คะแนน cosine/aggregate ไม่ใช่ accuracy. ลอง `zzzxxyyqqv` ต้องได้ no evidence
5. Team Builder: ใส่ `food safety`, `food packaging`, `zzzxxyyqqv` คนละบรรทัด. ดู coverage/gap, actual projects, provisional career และ historical collaboration. เลือก alternatives แล้วคำนวณใหม่. ขนาดเป็นเพดาน ไม่ฝืนเติมสมาชิกเมื่อไม่เพิ่ม coverage
6. ปิดการสาธิต: 12 หมุดหมายเป็น Use Case 01 เท่านั้น; generic retrieval แยกจาก area filters. ขั้นต่อไป expert review และ relevance evaluation

## ตัวอย่างที่รันจริง

| โจทย์สมมติ | อันดับแรก | หลักฐานจริง / บทบาท | Score |
|---|---|---|---|
| ความปลอดภัยอาหาร food safety | PERSON-02079 | X650342 (2565), 25162 (2568) หัวหน้าโครงการ | 0.348641 |
| ทะเล ชายฝั่ง ocean coastal | PERSON-01807 | X650681 (2565) หัวหน้าโครงการ; X650630 (2565) ผู้ร่วมวิจัย | 0.416779 |
| ผู้สูงอายุ aging elderly | PERSON-00456 | X690184 (2569) หัวหน้าโครงการ; X690160 (2569) ผู้ร่วมวิจัย | 0.387515 |

Ocean also returns PERSON-02367 and PERSON-02123 as provisional early-career candidates with actual evidence. No verified hire/availability claim. Full evidence/version: output/demo-results.json. Optional private name lookup intentionally unused

## เนื้อหาสำหรับนำเสนอ 3 สไลด์

**1 — หลักฐานที่พร้อมใช้:** PRPM 2565–2569: 3,850 projects; 3,366 resolved person groups; 11,709 relations; 15,628 edges; 108 isolates. Hashes and integrity verified. 12 Focus Areas = Use Case 01 ภายใต้ Phase 2

**2 — จากโจทย์สู่บุคคลและทีม:** Local TF-IDF titles/keywords/abstracts → PERSON_KEY + role/project evidence → greedy skill coverage → human adjustment. Show food-safety evidence X650342 / 25162 and output/04-matchmaker.png. Rule/LSA classification remains preliminary

**3 — ข้อจำกัดและก้าวถัดไป:** Unknown history 2,035; unresolved 181 keys; lexical fallback; accuracy not evaluated. No availability/affiliation inference. Next: expert labels, relevance evaluation, optional local multilingual embedding comparison. Internal baseline demo READY; not production
