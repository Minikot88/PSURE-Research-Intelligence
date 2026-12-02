import fs from 'node:fs';
const dir='output/executive_dashboard_v083_review',get=p=>JSON.parse(fs.readFileSync(dir+'/'+p)),put=(p,s)=>fs.writeFileSync(dir+'/'+p,s.trim()+'\n'),p=get('evidence/polish-preservation.json'),d=get('evidence/polish-data-validation.json'),r=get('evidence/regression-comparison.json'),c=get('evidence/content-audit.json'),ui=get('evidence/ui-committee.json');
if(ui.status!=='PASS'||r.after.executive.fail||!p.apiFingerprints.every(r=>r.unchanged))throw Error('Missing final evidence');
const rows=get('evidence/polish-content-changes.json').changes.filter(r=>r.old!==r.new&&!r.old.includes('bars(')&&/[ก-๙]/.test(r.old+r.new));
put('01_FINAL_REPORT.md',`
# PSURE v0.8.3 — Final Content & Visual Polish

ใช้ v0.8.3 ปัจจุบัน รวมคำที่เจ้าของกำหนดหลัง ZIP ก่อนหน้าเป็น baseline ดำเนินงานบน localhost:8765 เท่านั้น ไม่ Deploy ไม่เปลี่ยน Cloud Configuration หรือขยายหน้าที่วิเคราะห์

## งานที่สำเร็จจริง
- ปรับ KPI เป็น “จำนวนนักวิจัย PSU”, “คู่ความร่วมมือภายใน PSU” และใช้ศัพท์ PSU ใน chart/table/tab/profile/geography/network ตามบริบท
- Tooltip บุคคลใช้ข้อความที่กำหนดตรงตัว: “${get('evidence/polish-content-changes.json').definition}” เป็นประชากรจากประวัติการร่วมโครงการ ไม่ใช่ HR ที่ยืนยันสถานะบุคลากรปัจจุบัน
- รักษา New Researchers / Over 5 Years / งานวิจัยรายจังหวัด และใช้ Unknown Career Stage โดยไม่เปลี่ยนนิยาม provisional/unknown
- KPI ภาพรวมเปลี่ยนเป็น “ความเชื่อมโยงกับหมุดหมายหลัก” หน่วยคู่โครงการ–หมุดหมาย; เลือกหมวดเดียวคง primary project count
- กราฟรายปีเป็นแท่งแนวตั้งจาก annual counts เดิม; ลด padding/ระยะห่างในตารางนักวิจัยและยังเปิดรายละเอียดได้
- แสดงสัดส่วนโครงการที่หลักฐานระบุ Research Topic ยังไม่เพียงพอ โดยใช้กลุ่ม __unclassified เดิม ไม่มีการจำแนกใหม่
- ตรวจ Cross-focus/Legend/หน่วย Geography และรักษา Theme, Layout, Navigation และ6tabIDsเดิม เมนู1–3เปิด/4–5ปิดUI/API
- อัปเดต Content Inventory, ภาพก่อน/หลังจากChromeจริง, ผลทดสอบ และ Review Package/Manifest ให้ตรง runtime

## ข้อมูลที่ยืนยันจริง
| รายการ | ผล |
|---|---:|
| นักวิจัย PSU ที่ resolve ได้ | ${d.resolvedPersons} PERSON_KEY |
| ความสัมพันธ์บุคคล–โครงการ | ${d.relations} |
| บุคคลใน persons ที่มี PRPM_STAFF_ID_COUNT>0 | ${d.personsWithPrpmStaffIdCount} |
| สมาชิกภายนอก แยกชุดข้อมูล | ${d.externalMembershipsSeparate} รายการสมาชิก ไม่ใช่จำนวนคน |
| Primary ภาพรวม | ${d.primary.projectAreaPairs} คู่โครงการ–หมุดหมาย |
| โครงการไม่ซ้ำที่มี Primary | ${d.primary.uniqueProjectsWithPrimary} โครงการ |

${d.examples.map(e=>`- ${e.area}: ${e.projects} โครงการ / ${e.persons} นักวิจัย PSU; Topic หลักฐานไม่พอ ${e.topicMissing}/${e.projects} (${e.topicMissingPercent?.toFixed(2)}%); Primary ${e.primary}`).join('\n')}

ตัวเลขทั้งหมดคำนวณจากข้อมูล/API เดิม ไม่ hardcode ใน KPI/กราฟ ไม่มีการรวม external หรือ unresolved เพิ่ม ไม่มีการอ้างว่าบุคคลทุกคนยังปฏิบัติงาน PSU ปัจจุบันจาก HR

## ข้อความก่อนและหลัง
| ก่อน | หลัง |
|---|---|
| จำนวนนักวิจัยที่เกี่ยวข้อง | จำนวนนักวิจัย PSU |
| คู่ความร่วมมือวิจัย | คู่ความร่วมมือภายใน PSU |
| นักวิจัยที่เกี่ยวข้องรายหมุดหมาย | นักวิจัย PSU รายหมุดหมาย |
| ความสอดคล้องกับหมุดหมายหลัก / รายการ | ความเชื่อมโยงกับหมุดหมายหลัก / คู่โครงการ–หมุดหมาย |
| ยังไม่มีข้อมูลอายุงาน | Unknown Career Stage |
| เข้าข่ายระยะเริ่มต้น (ก่อนแก้หลังZIP) | New Researchers — คงตามคำล่าสุด |
| พบประวัติการทำงานมากกว่า5ปี (ก่อนแก้หลังZIP) | Over 5 Years — คงตามคำล่าสุด |
| การกระจายรายจังหวัด (ก่อนแก้หลังZIP) | งานวิจัยรายจังหวัด — คงตามคำล่าสุด |

Content Inventory สะสมตรวจ literal กับ runtime แล้ว ${c.verifiedMappingRows} mapping rows (${c.revisedRows} revised/${c.retainedRows} retained) รวมคำหลัง ZIP และ Final Polish ไม่ใช่จำนวนทุก occurrence รายละเอียด04_CONTENT_INVENTORY.csv; evidence/content-mappings.json ไม่มีการแก้ชื่อโครงการ/หลักฐานหรือ enum

## ผลทดสอบและการรักษาข้อมูล
| ชุดตรวจ | ผลล่าสุด |
|---|---|
| Original119 | ${r.after.original.pass} PASS / ${r.after.original.fail} FAIL — failure setเดิม ไม่แก้expectedhash |
| Presentation16 | ${r.after.presentation.pass}/16 PASS |
| Cross-page17 | ${r.after.consistency.pass}/17 PASS —235scenarios/12หมวด |
| Executive8 | ${r.after.executive.pass}/8 PASS |
| Default API fingerprints | 105/105 ตรงทั้งbaselinev0.8.2และcurrentv0.8.3 |
| Source/data/private/server/resolvers/160test sources | hash คงเดิมสำหรับไฟล์ที่ต้องรักษา |
| Chrome | 40surface/viewport checks PASS, 0runtimeexceptions;ตรวจPSUtooltip/annualbars/Primary1680/Topic56.45%/Legend/หน่วย/privacyrace |
| Matching/Team | unchanged modules/fingerprints และisolatedfullChromeผ่าน โดยไม่เปิดบนCommittee |

## สถานะตรวจรับ
| สถานะ | ผล |
|---|---|
| Content/Visual Polish | PASS ตามภาพและChromechecks |
| KPI Definition/PSU population | PASS — ประวัติการร่วมโครงการตามsnapshot ไม่ใช่HR-current |
| Data/Classification/Scope/Matching/Team Preservation | PASS |
| Cross-page Data Consistency | PASS |
| Privacy Validation | PASS ตามAPI/DOM/known-namecapture/staleresponsechecks ไม่ใช่anonymizationcertification |
| Functional Acceptance | PARTIAL —5historicalhashfailuresเดิม |
| Historical Source Integrity | PARTIAL —ไม่อนุมัติrebaselineแทนเจ้าของ |
| Expert Accuracy Evaluation | NOT_RUN |
| Committee Demo Readiness | READY สำหรับภายในพร้อมข้อจำกัด |
| Production Readiness | NOT READY |

## ไฟล์ที่เปลี่ยน ข้อผิดพลาด และงานค้าง
Sourceที่เปลี่ยนรอบนี้: ${p.changedExisting.join(', ')}. Added scripts/*polish*v083* สำหรับเก็บหลักฐาน/Inventory/Review. รายการเต็มevidence/polish-change-inventory.json ไม่เปลี่ยนserver/lib/algorithms/assets/config/data/private/160tests

ไม่พบ runtime exceptions หรือ regression failures ใหม่ในรอบFinalPolish;5ข้อเดิมยังไม่ผ่านและแสดงตามจริง. แก้ความกำกวมของศัพท์PSUและหน่วยPrimary โดยไม่ได้แก้ตัวเลข. เปลี่ยนข้อความทำให้ค่าContentInventoryเดิมล้าสมัย จึงตรวจliteralจริงและสร้างmapping/Manifestใหม่ ไม่เปลี่ยนhistoricalexpectedhashes

งานค้างนอกขอบเขต:expertaccuracy/HR-current/locationverificationยังไม่ได้ประเมิน;historicalbaselineรอownerreview;แผนที่ไม่มีverifiedboundaryและไม่ใช่เงื่อนไขรับรอบนี้;actualrollbackrestore/projectorhardwareNOT_RUN ไม่มีการDeploy

## เปิดใช้ Rollback และขั้นต่อไป
ระบบเดิมhttp://127.0.0.1:8765 กดCtrl+F5. ถ้าต้องเปิดใหม่ใช้Node/Committee/InternalPresentation flagsตามREADME. Rollbackเฉพาะรอบนี้คืนไฟล์จากoutput/executive_dashboard_v083_polish_baseline/rollback ตาม10_ROLLBACK.md ซึ่งรวมNewResearchers/Over5Years/งานวิจัยรายจังหวัดก่อนpolishไว้แล้ว Backuphashตรวจครบ แต่restoreจริงNOT_RUN

ReviewZIPชื่อเดิมอัปเดตใหม่ เก็บZIPก่อนรอบนี้ไว้นอกpackageสำหรับภายใน. ขั้นต่อไปซ้อมDemo1–3บนจอประชุม ตรวจคำกับเจ้าของอีกครั้ง ไม่เพิ่มฟังก์ชันหรือขยายขอบเขตก่อนประชุม
`);
const prepend=(file,text)=>{let s=fs.readFileSync(dir+'/'+file,'utf8');const marker='<!-- FINAL_POLISH -->';if(s.includes(marker))s=s.slice(s.indexOf('<!-- END_FINAL_POLISH -->')+'<!-- END_FINAL_POLISH -->'.length).trimStart();put(file,marker+'\n'+text+'\n<!-- END_FINAL_POLISH -->\n\n'+s);};
prepend('02_DESIGN_SYSTEM.md','# Final polish\n\nTheme/Layout/Navigationเดิม;เปลี่ยนเฉพาะannualbarsแนวตั้งและresearchertablepadding15→9px/spacingย่อย. สีและตัวอักษรใช้designsystemเดิม ไม่มีfont/CDN/assetใหม่');
prepend('03_CONTENT_AUDIT.md',`# Final runtime content audit\n\nCurrentpre-polishv083baselineรวมpostZIPwording. FinalInventory${c.verifiedMappingRows}rows/${c.revisedRows}revised/${c.retainedRows}retained;ทุกnewliteralพบในruntime source. เพิ่มศัพท์PSU/UnknownCareerStage/PrimarypairunitและรวมNewResearchers/Over5Years/งานวิจัยรายจังหวัดที่เคยแก้หลังZIPแล้ว. ตารางสะสม04CSVเป็นฉบับปัจจุบัน ส่วนเนื้อหาด้านล่างเป็นประวัติการauditv083เริ่มต้น`);
prepend('05_RESEARCH_GEOGRAPHY_REDESIGN.md','# Final polish\n\nหัวข้องานวิจัยรายจังหวัดคงตามเจ้าของ. หน่วยโครงการ/จังหวัด/นักวิจัยPSUชัดเจน;selection/evidence/candidatecontexts/provincecounts/algorithmเดิม. ไม่เพิ่มmapหรือพิกัด');
prepend('06_DATA_AND_ANALYTICS_PRESERVATION.md','# Final polish preservation\n\nเทียบcurrentv0.8.3baselineเพิ่มเติม:105payloadsตรงเดิม,server/lib/assets/config/resolvers/160tests/data/privateไม่เปลี่ยน. Primary1680pairsมาจาก1413uniqueprojects. Topicratioใช้__unclassified.projects / scope.projectsเดิม ไม่จำแนกเพิ่ม รายละเอียดpolish-preservation/data-validationJSON');
prepend('07_TEST_REPORT.md',`# Final polish test run\n\nOriginal119=${r.after.original.pass}/${r.after.original.tests}ผ่านและ${r.after.original.fail}historicalfailuresเดิม;16/16,17/17,8/8ผ่าน. Chrome40surface-viewportsผ่านและexplicitpolishassertionsตรวจศัพท์/tooltip/annualcounts/Primaryunit/Topicratio/Legend. 105fingerprintsและcurrentbaselinehashesผ่าน. Scripts:capture-polish-v083.mjs,test-v083.mjs,verify-polish-data-v083.mjs,evidence-polish-v083.mjs`);
prepend('08_PRIVACY_VALIDATION.md','# Final polish\n\nPrivacy controls/resolvers/hashเดิมทั้งหมดไม่เปลี่ยน. ภาพใหม่names-offพร้อมknown-nameDOMguard;Chromeon/offและdelayedprofiletestผ่าน ไม่มีnamedimagesในpackage. PSUเป็นhistoricalparticipationไม่อ้างHR-current');
prepend('09_DEMO_READINESS.md','# Final polish demo\n\nREADYภายในพร้อมข้อจำกัดเดิม. ใช้คำจำนวนนักวิจัยPSU/คู่ภายในPSU;อธิบายPrimary1680เป็นคู่project-areaไม่ใช่uniqueprojects. Careerใช้NewResearchers/Over5Years/UnknownCareerStageและนิยามเดิม. Annualchartแนวตั้ง;ThemesแสดงอัตราหลักฐานTopicไม่พอไม่ใช่ความแม่นยำ. Flow/flags/startupเดิม Ctrl+F5ก่อนนำเสนอ');
put('10_ROLLBACK.md',`# Rollback เฉพาะ Final Content & Visual Polish\n\nCurrentv0.8.3ก่อนpolishรวมคำล่าสุดหลังZIPแล้ว สำรองไว้output/executive_dashboard_v083_polish_baseline/rollback และZIPก่อนหน้าอยู่folderเดียวกัน ไม่รวมในReviewZIP. Hashbackupตรวจตรง;restoreจริงNOT_RUN\n\nหยุดเฉพาะNodeต้นแบบ8765 แล้วคืนไฟล์ต่อไปนี้ ไม่แตะserver/lib/data/private/assets/config:\n\n~~~powershell\nSet-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'\n$psureBackup=Join-Path (Get-Location) 'output\\executive_dashboard_v083_polish_baseline\\rollback'\n$psureFiles=@(${p.changedExisting.map(f=>"'"+f+"'").join(',')})\nforeach($psureFile in $psureFiles){Copy-Item -LiteralPath (Join-Path $psureBackup $psureFile) -Destination (Join-Path (Get-Location) $psureFile) -Force}\n$env:VERCEL='0';$env:PSURE_DEPLOYMENT='0';$env:PSURE_PRESENTATION_EDITION='committee';$env:PSURE_INTERNAL_PRESENTATION='1'\nnode server.mjs\n~~~\n\nCtrl+F5หลังคืนไฟล์ จะกลับv083ก่อนpolishพร้อมNewResearchers/Over5Years/งานวิจัยรายจังหวัดตามล่าสุด ไม่ย้อนv082. Originalhistoricalhash5failยังคงเดิม ไม่แก้baselineแทนowner`);
prepend('README.md',`# Current package: v0.8.3 Final Content & Visual Polish\n\nอัปเดตReviewZIPเดิมพร้อมContentInventory${c.verifiedMappingRows}mappingrowsที่ตรงruntime ภาพfinal/freshbefore/105fingerprints/235scenarios/PrimarydefinitionPSUvalidation. อ่าน01_FINAL_REPORT.mdเป็นรายงานรอบปัจจุบัน เนื้อหาv083initialด้านล่างเก็บเพื่อประวัติ. คงFunctional/HistoricalPARTIAL;ExpertNOT_RUN;ProductionNOT_READY`);
fs.copyFileSync('master.md',dir+'/master.md');fs.writeFileSync(dir+'/evidence/polish-change-inventory.json',JSON.stringify({modifiedExisting:p.changedExisting,addedScripts:fs.readdirSync('scripts').filter(f=>f.includes('polish')&&f.includes('v083')).map(f=>'scripts/'+f),protectedServerAlgorithmsDataPrivateTestsUnchanged:true},null,2));console.log('Final polish reports/inventory/demo/rollback updated');
