# 03 AI Methodology

ตรวจจากระบบจริง ณ 1/12/2569 16:31:16 (Asia/Bangkok). Internal only. Snapshot ข้อมูล 1 ธันวาคม 2569. รอบนี้ไม่แก้ application/source/data ไม่เพิ่มฟังก์ชัน ไม่เริ่ม/หยุด container ไม่ deploy และไม่ส่งข้อมูลภายนอก

## สิ่งที่ใช้งานจริง
Local weighted WORD TF-IDF/cosine v1, ไม่ใช่ LLM, pretrained embedding หรือ character n-gram. Intl.Segmenter('th', word), NFKC lowercase, token length>1, explicit Thai/English stoplist. Title weight 3, keyword 2, abstract 1. TF=1+ln(weighted frequency); IDF=ln((N+1)/(df+1))+1; cosine normalized. No query expansion/translation. Threshold 0.035; retrieve at most 40 projects; person API at most 30. Empty/out-of-vocabulary queries return no evidence

## Classification
ใช้ supplied v0.1 rule และ v0.3 TF-IDF/SVD scores/candidates; แสดง working inclusion/exclusion ภาษาไทย/อังกฤษเพื่อ human review. Primary = highest supplied candidate similarity, secondary = remaining candidates, ทั้งหมด uncertain-preliminary; no candidate → no-match. ไม่มี contextual model ใหม่และไม่มี automatic exclusion reasoning ที่ validated. Focus Area เป็น optional filter แยก generic matching; PSU_STRATEGIC_TH ไม่ใช่ ground truth

## Researcher Expertise / Score / Ranking
Aggregate actual project relations by PERSON_KEY across resolved staff histories. แสดง role/year/title/project ID และ topics จาก candidate mapping. No current affiliation inference. For each person: score = 0.8 × best project cosine + 0.2 × mean of up to 3 highest retrieved project cosines. Evidence count ไม่ใช่ ranking score; role แสดงเป็น evidence ไม่มี role weight, recency weight หรือ career bonus. Sort descending score; ties PERSON_KEY localeCompare ascending. Coauthors with identical evidence can tie. ไม่บังคับให้ match ทุกส่วนของโจทย์ จึงเกิด partial-word relevance ได้

## Team
แต่ละ skill query retrieve/rank แยกกัน จากนั้น greedy เลือกคนที่เพิ่มจำนวน skills covered มากที่สุด แล้ว score descending แล้ว PERSON_KEY. Dedup identity; manual selections มาก่อน; stop เมื่อไม่เพิ่ม coverage แม้ยังไม่ถึง size limit. Historical edges เฉพาะคนในทีมและ filtered project evidence. Coverage หมายถึงมี lexical evidence เหนือ threshold ไม่ใช่ยืนยัน competency

## Early-career opportunity
ใช้ provisional cutoff และคืน early-career ใน candidate pool/alternatives เมื่อมี matched projects. ไม่มี quota, score bonus, age preference หรือ guarantee ว่าทีมจะมีคนรุ่นใหม่. Unknown history ไม่ถูกจัดเป็น established. Top20 Use Case A: early-career 3, observed >5y 5, unknown 12

## Accuracy / validation
NOT_RUN: ไม่พบ expert labels ใน supplied review queue; ไม่มี precision@20, recall, nDCG, accuracy หรือ ground-truth test set. Functional tests PASS ไม่เท่ากับความแม่นยำ. การตรวจรอบนี้พบ counterexamples จริง: อันดับแรกของโจทย์อาหารเป็น AI แปลภาษา; decomposed team ให้หลักฐาน quality ของแบบประเมินพยาบาลและ production ของอาหารสัตว์. เป็น reviewer qualitative observation ไม่ใช่คะแนน accuracy และไม่แก้อันดับเพื่อให้ดูดี

สำหรับ Independent Benchmark: ใช้ exact original Thai query, corpus snapshot/hash เดียวกัน, filters ว่างทุกตัว; เปรียบเทียบ PERSON_KEY/project IDs; แยกผล query expansion/manual decomposition ออกชัดเจน; ระวัง ties และ cap 40 projects/30 people. CSV มี 20 rows โดย evidence_json เก็บหลักฐานทั้งหมดของแต่ละคน; project list ทั้ง 40 อยู่ 05b และ evidence/use-case-a.json. ไม่รวม abstracts/full corpus/real names ใน ZIP
