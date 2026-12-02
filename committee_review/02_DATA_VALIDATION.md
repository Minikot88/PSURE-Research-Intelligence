# 02 Data Validation

ตรวจจากระบบจริง ณ 1/12/2569 16:31:16 (Asia/Bangkok). Internal only. Snapshot ข้อมูล 1 ธันวาคม 2569. รอบนี้ไม่แก้ application/source/data ไม่เพิ่มฟังก์ชัน ไม่เริ่ม/หยุด container ไม่ deploy และไม่ส่งข้อมูลภายนอก

เทียบ metrics.json และ data hashes จาก manifest.json ของ Handoff v0.4 โดยอ่านไฟล์ใหม่ในรอบนี้

| Metric | Handoff | ตรวจจริง | ผล |
|---|---:|---:|---|
| projects | 3850 | 3850 | PASS |
| resolved_person_groups | 3366 | 3366 | PASS |
| person_project_relations | 11709 | 11709 | PASS |
| projects_with_resolved_person | 3796 | 3796 | PASS |
| projects_without_resolved_person | 54 | 54 | PASS |
| collaboration_edges | 15628 | 15628 | PASS |
| people_with_collaborators | 3258 | 3258 | PASS |
| isolated_person_groups | 108 | 108 | PASS |
| connected_components_including_isolates | 182 | 182 | PASS |
| largest_component | 2992 | 2992 | PASS |
| repeat_collaboration_edges | 3972 | 3972 | PASS |
| project_area_scores | 46200 | 46200 | PASS |
| candidate_project_area_pairs | 3744 | 3744 | PASS |

Checks: dataHashes=true; keys=true; uniqueRelations=true; relationFK=true; scoresCartesian=true; candidateFK=true; edgeEvidence=true; careerConsistency=true; baseline=true. Data hashes ทุกไฟล์ตรง. Unique project/person keys, unique pairs, foreign keys, full project×12 Cartesian และ edge IDs/weights ตรวจใหม่แล้ว. data/ ไม่ถูกเขียน. ข้อมูล cancelled/terminated พบ 0; ตัวกรอง code ป้องกันสถานะเหล่านี้และมี unit test

## บุคคลและประวัติเริ่มงาน
393 EARLY_CAREER_CANDIDATE_UNVERIFIED; 938 OVER_5Y_OBSERVED; 2,035 UNKNOWN_NO_HISTORY. Cutoff >=2021-12-01 inclusive ถึง snapshot 2026-12-01. ใช้ earliest observed profile ที่ upstream resolve ทุก STAFF_ID ของบุคคลแล้ว ไม่ใช้จำนวน STAFF_ID เป็นจำนวนคน. ประวัติจริงยังไม่รับรองครบ ไม่สามารถยืนยันวันเริ่มงานจริงจาก delivered extract เท่านั้น

Unresolved 181 keys / 594 membership rows แยกจาก person count. External 211 memberships ไม่ใช่ unique people. Network 15628 edges / 182 components / largest 2992 / isolates 108; evidence คือโครงการร่วม ไม่ใช่ความคล้ายคลึง

## 12 Focus Areas
| ID | หมวด | SO | Candidate pairs | Rule anchor | Latent review | เทียบ handoff |
|---|---|---|---:|---:|---:|---|
| FA01 | การเกษตร | SO1 | 886 | 60 | 826 | PASS |
| FA02 | อาหาร | SO1;SO2;SO3 | 605 | 32 | 573 | PASS |
| FA03 | สุขภาวะ | SO2;SO5 | 128 | 24 | 104 | PASS |
| FA04 | สังคมสูงวัย | SO2 | 68 | 20 | 48 | PASS |
| FA05 | การแพทย์ | SO2 | 1066 | 298 | 768 | PASS |
| FA06 | ทะเลและมหาสมุทร | SO3 | 154 | 109 | 45 | PASS |
| FA07 | การเปลี่ยนแปลงสภาพภูมิอากาศ | SO3 | 42 | 26 | 16 | PASS |
| FA08 | ภาษาและการศึกษา | SO4 | 567 | 243 | 324 | PASS |
| FA09 | สันติภาพและความขัดแย้ง | SO4 | 29 | 19 | 10 | PASS |
| FA10 | ฮาลาล | SO1;SO4 | 50 | 9 | 41 | PASS |
| FA11 | เศรษฐกิจสร้างสรรค์ | SO5 | 23 | 11 | 12 | PASS |
| FA12 | การท่องเที่ยว | SO5 | 126 | 93 | 33 | PASS |

รวม 3,744 pairs ไม่ใช่จำนวนโครงการ unique. มี candidate 2,089 projects; ไม่มี candidate 1761; multi-label 1036 projects. Review queue 135 rows, supplied expert labels 0. Classification ยัง preliminary ไม่ใช่ expert truth

งบขอ 1,622,089,130 / ได้รับ 3,035,321,460 บาท แสดงคนละ source field; blank requested/received = 0/0. ยอดได้รับมากกว่าขอจึงไม่อนุมาน approval rate. Project-owner faculty ไม่ใช่ person affiliation

## ความพร้อมชื่อสำหรับประชุมภายใน
Private lookup มี 3366 rows, 3366 unique keys; FK valid=true; SINGLE_OBSERVED_NAME=3,326, MULTIPLE_NAMES_REVIEW=40. ตรวจเฉพาะ aggregate ไม่คัดลอกชื่อ. Backend และ UI ปัจจุบันไม่โหลด lookup จึงแสดง PERSON_KEY เท่านั้น. Data lookup readiness PARTIAL; name rendering readiness NOT READY. ห้ามเติมชื่อจาก review rows โดยเดา; ต้องอนุมัติการแก้ implementation แยกต่างหาก. ZIP ไม่มีชื่อจริงหรือ private lookup
