# PSURE Committee Review

ZIP รวมเฉพาะเอกสาร ผลลัพธ์ หลักฐาน และ screenshots ตาม package-manifest.json. เครื่องมือ collector/capture/report/verify อยู่ committee_review/tools/ ใน workspace เดิม ไม่ได้รวมใน ZIP; ชื่อเครื่องมือในรายงานอธิบายวิธีเก็บหลักฐาน ไม่ใช่ standalone installer

ตรวจจากระบบจริง ณ 1/12/2569 16:31:16 (Asia/Bangkok). Internal only. Snapshot ข้อมูล 1 ธันวาคม 2569. รอบนี้ไม่แก้ application/source/data ไม่เพิ่มฟังก์ชัน ไม่เริ่ม/หยุด container ไม่ deploy และไม่ส่งข้อมูลภายนอก

อ่านตามลำดับ 01_PROJECT_STATUS.md → 02_DATA_VALIDATION.md → 03_AI_METHODOLOGY.md → 04_TEST_REPORT.md → 08_USE_CASE_A_ANALYSIS.md → 07_PRESENTATION_READINESS.md. 05_USE_CASE_A_RESULTS.csv คือ20อันดับแรกจาก exact query; 05b คือ40โครงการ; 06 คือสอง team experiments ที่แยกเงื่อนไขชัดเจน. master.md เป็น acceptance tracker. evidence/ เป็นข้อมูลตรวจใหม่และ screenshots/ เป็นภาพใหม่จากระบบจริง (ไม่มีภาพ mockup)

ข้อค้นพบหลัก: app ใช้งานได้และ data ตรง handoff แต่ Use Case A อันดับแรกเป็นงาน AI แปลภาษา จึงยังไม่พร้อมรับรอง scientific matching/team quality. แยก functional PASS จาก AI accuracy NOT_RUN. UI แสดง PERSON_KEY ไม่ใช่ชื่อจริง แม้ private lookup มี3326 single-name groups และ40 review groups

เปิดระบบเดิม: cd D:\docker-projects\PSURE-Research-Intelligence แล้ว node server.mjs หากยังไม่มี instance; เปิด http://127.0.0.1:8765. ไม่ต้อง Docker. รอบ review นี้ไม่เปลี่ยน source/data ไม่ start/stop containers/server. เครื่องมือใน tools/ ต้องรันจาก workspace เดิมและมี source data; ZIP ไม่ใช่ application installer และไม่รวม raw corpus/private lookup

Internal use only. ไม่รวมเลขบัตรจริง, STAFF_ID จริง, credentials, .env, raw data, names, abstracts หรือ browser profiles. มีเพียง PERSON_KEY ที่จำเป็นสำหรับ benchmark, project titles/IDs/roles และ career categories. มี privacy pattern scan และ selected screenshot inspection แต่ไม่ใช่ full anonymization certification. ไม่ส่งออกภายนอกอัตโนมัติ. ห้าม commit โฟลเดอร์นี้หรือ ZIP ขึ้น public repository

มาตรฐานการอ่านหลักฐาน: evidence timestamps UTC; รายงานแสดง Asia/Bangkok. API health milliseconds เป็น single probe ไม่ใช่ load benchmark. Source/data hashes ตรวจใหม่ก่อน-หลัง; manifest ของ ZIPใช้ตรวจความครบถ้วน. การใช้กับ ChatGPTให้ผู้มีสิทธิ์นำแพ็กเกจไปใช้ภายในตามช่องทางที่อนุมัติเอง ไม่มีการ upload ในรอบนี้
