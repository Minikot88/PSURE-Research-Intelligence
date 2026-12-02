import fs from 'node:fs';
const dir='output/executive_dashboard_v083_review',changes=[];
const edit=(file,replacements)=>{let s=fs.readFileSync(file,'utf8');for(const [old,next,meaning]of replacements){const count=s.split(old).length-1;if(count){s=s.replaceAll(old,next);changes.push({file,old,new:next,count,meaning});}}fs.writeFileSync(file,s);};
const definition='นับบุคลากร PSU ที่มีส่วนร่วมในโครงการวิจัยย้อนหลัง 5 ปีงบประมาณ พ.ศ. 2565–2569 โดยนับรายบุคคลไม่ซ้ำจาก PERSON_KEY ไม่รวมผู้ร่วมวิจัยภายนอกและรายการที่ยังไม่สามารถเชื่อมโยงตัวตนได้';
edit('public/ui-kit.js',[
 ['จำนวนบุคคลที่สามารถเชื่อมโยงกับโครงการวิจัยได้ นับแต่ละบุคคลเพียงครั้งเดียวจาก PERSON_KEY ไม่ใช่จำนวน STAFF_ID และไม่รวมรายการที่ยังเชื่อมโยงบุคคลไม่ได้',definition,'PERSON_KEYเดิม ไม่ใช่HRปัจจุบัน'],
 ["UNKNOWN_NO_HISTORY:'ยังไม่มีข้อมูลอายุงาน'","UNKNOWN_NO_HISTORY:'Unknown Career Stage'",'คงunknown ไม่อนุมานอายุงาน'],
 ['จุดแทนนักวิจัยหนึ่งบุคคล','จุดแทนนักวิจัย PSU หนึ่งบุคคล','resolvedPSU personsเดิม'],
 ['นักวิจัยร่วมหมายถึง PERSON_KEY','นักวิจัย PSU ร่วมหมายถึง PERSON_KEY','cross-focus intersectionเดิม'],
 ['จำนวนคู่ความสัมพันธ์ระหว่างโครงการกับหมุดหมายที่ระบบจำแนกว่าเป็นวัตถุประสงค์หลัก โครงการหนึ่งอาจสัมพันธ์กับหลายหมุดหมาย ตัวเลขนี้ไม่ใช่จำนวนโครงการวิจัยที่ไม่ซ้ำ','จำนวนคู่โครงการ–หมุดหมายประเภท Primary ที่ระบบจำแนกว่าเป็นวัตถุประสงค์หลัก โครงการหนึ่งอาจเชื่อมโยงกับหลายหมุดหมาย หน่วยเป็นคู่โครงการ–หมุดหมาย ไม่ใช่จำนวนโครงการวิจัยที่ไม่ซ้ำ','primarypairsเดิม ไม่เปลี่ยนmetric']
]);
edit('public/executive-dashboard.js',[
 ['card,bars,info','card,bars,annualChart,info','ใช้กราฟรายปีแบบแท่งแนวตั้ง'],
 ['จำนวนนักวิจัยที่เกี่ยวข้อง','จำนวนนักวิจัย PSU','resolvedPSU countเดิม'],['คู่ความร่วมมือวิจัย','คู่ความร่วมมือภายใน PSU','internalcoprojectpairsเดิม'],
 ["bars(d.years,{color:'#3478A8'})","annualChart(d.years,{color:'#3478A8'})",'annualcountเดิม'],
 ['ข้อมูลนักวิจัยและช่วงอาชีพ','ข้อมูลนักวิจัย PSU และช่วงอาชีพ','ประชากรบุคลากร PSU ตามsnapshot'],
 ["label:'ยังไม่มีข้อมูลอายุงาน'","label:'Unknown Career Stage'",'unknown unchanged'],
 ['เครือข่ายความร่วมมือวิจัย','เครือข่ายความร่วมมือภายใน PSU','internalPSUnetworkเดิม'],
 ['ค้นนักวิจัย','ค้นนักวิจัย PSU','internalPSUlookupตามสิทธิ์'],
 ['นักวิจัยที่แสดงสูงสุด','นักวิจัย PSU ที่แสดงสูงสุด','nodecapเดิม'],
 ['รายชื่อนักวิจัยและหลักฐานประกอบ','รายชื่อนักวิจัย PSU และหลักฐานประกอบ','samepersons'],
 ['${n(d.totalPeople)} คน','${n(d.totalPeople)} นักวิจัย PSU','totalpeople unit'],
 ['ความสัมพันธ์ที่แสดง','คู่ภายใน PSU ที่แสดง','sameedges']
]);
edit('public/strategic-executive.js',[
 ['card,bars,info','card,bars,annualChart,info','verticalannualchart'],
 ['จำนวนนักวิจัยที่เกี่ยวข้อง','จำนวนนักวิจัย PSU','samePERSON_KEY'],['ความสอดคล้องกับหมุดหมายหลัก','ความเชื่อมโยงกับหมุดหมายหลัก','sameprimarypairs'],
 ["0,area?'โครงการ':'รายการ'","0,area?'โครงการ':'คู่โครงการ–หมุดหมาย'",'unitprimarypairs'],
 ["bars(d.years,{color:colorFor(area)})","annualChart(d.years,{color:colorFor(area)})",'sameannualcounts'],
 ['นักวิจัยที่เกี่ยวข้องรายหมุดหมาย','นักวิจัย PSU รายหมุดหมาย','samecrossfocuspersons'],['นักวิจัยรายหมุดหมาย','นักวิจัย PSU รายหมุดหมาย','samecrossfocuspersons'],
 ['นักวิจัยที่มีประสบการณ์ทั้งสองหมุดหมาย','นักวิจัย PSU ที่มีประสบการณ์ทั้งสองหมุดหมาย','sameintersection'],
 ["['researchers','นักวิจัยที่เกี่ยวข้อง'","['researchers','นักวิจัย PSU'",'tabID unchanged'],
 ['<h2>นักวิจัยที่เกี่ยวข้อง</h2>','<h2>นักวิจัย PSU</h2>','ranking unchanged'],
 ['<th>นักวิจัย</th>','<th>นักวิจัย PSU</th>','PSU cohort only'],
 ['นักวิจัยที่เกี่ยวข้องกับพื้นที่','นักวิจัย PSU ที่เกี่ยวข้องกับพื้นที่','samegeofilteredpeople'],
 ['${n(d.persons)} นักวิจัย','${n(d.persons)} นักวิจัย PSU','sameunion'],['${n(g.totalPeople)} นักวิจัย','${n(g.totalPeople)} นักวิจัย PSU','samegeo union'],
 ['จังหวัดที่พบหลักฐาน','จังหวัดที่พบหลักฐาน','sameprovincecounts'],
 ['<th>นักวิจัย</th>','<th>นักวิจัย PSU</th>','sameprovincepeople']
]);
edit('public/profile-executive.js',[
 ['ประสบการณ์วิจัยจากโครงการจริง','ประสบการณ์วิจัยของนักวิจัย PSU จากโครงการจริง','ไม่อ้างHRปัจจุบัน'],
 ['เครือข่ายผู้ร่วมวิจัย','เครือข่ายผู้ร่วมวิจัยภายใน PSU','existingresolvedcollaborators'],
 ['นักวิจัยและบทบาท','นักวิจัย PSU และบทบาท','sameprojectpersons'],['<th>นักวิจัย</th>','<th>นักวิจัย PSU</th>','externalnotincluded']
]);
edit('public/index.html',[
 ['บุคคลที่เชื่อมโยงได้ (ก่อนใช้ตัวกรอง)','นักวิจัย PSU ที่เชื่อมโยงได้ (ก่อนใช้ตัวกรอง)','snapshotcohortnotcurrentHR'],
 ['นับนักวิจัยระดับบุคคลด้วย PERSON_KEY ไม่ใช่ STAFF_ID; ไม่รวมรายการระบุตัวตนไม่ได้เป็นจำนวนคน',definition,'sameoriginalcount']
]);
fs.writeFileSync(dir+'/evidence/polish-content-changes.json',JSON.stringify({at:new Date().toISOString(),definition,changes,preservedLatest:['New Researchers','Over 5 Years','งานวิจัยรายจังหวัด']},null,2));console.log('PSU/career/Primary wording updated without analytics changes');
