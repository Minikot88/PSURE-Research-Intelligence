import fs from 'node:fs';
const dir='output/committee_v082_review',get=p=>JSON.parse(fs.readFileSync(dir+'/'+p)),put=(p,s)=>fs.writeFileSync(dir+'/'+p,s.trim()+'\n'),reg=get('evidence/regression-comparison.json'),matrix=get('evidence/cross-page-matrix.json'),areas=get('02_CROSS_PAGE_12_AREAS.json'),pres=get('evidence/preservation.json'),drift=get('evidence/source-drift.json'),ui=get('evidence/ui-committee.json'),enabled=get('evidence/ui-enabled.json'),app=get('evidence/application-status.json'),runner=get('evidence/test-runner.json');
if(reg.consistency.fail||ui.status!=='PASS'||enabled.status!=='PASS'||!reg.sameFailureSet)throw Error('Evidence not acceptable');
const status=`| สถานะ | ผล |\n|---|---|\n| Cross-page Data Consistency | PASS — ${matrix.rows.length} scenarios และ chart36area/filter checks |\n| Functional Acceptance | PARTIAL — เดิม${reg.after.pass}/${reg.after.tests}, ยังมี${reg.after.fail} historical hash failures; presentation16และcross-page${reg.consistency.tests}ผ่าน |\n| Historical Source Integrity | PARTIAL — พบ Git provenance/local isolation และ behavior equivalence แต่ยังไม่อนุมัติ historical rebaseline |\n| Classification Preservation | PASS — modules/rules/taxonomy/source data unchanged; all80 full compatibility fingerprints |\n| Matching/Team Builder Preservation | PASS — unchanged source, old fixtures, isolated full API/Chrome |\n| Expert Accuracy Evaluation | NOT_RUN — ไม่มี expert labels/accuracy evaluation ใหม่ |\n| Committee Demo Readiness | READY สำหรับ internal localhost เมนู1–3 พร้อมข้อจำกัด |\n| Production Readiness | NOT READY — ไม่ deploy และไม่รับรอง auth/RBAC หรือ cloud production |`;
const table='| หมุดหมาย | ก่อน Overview โครงการ/คน | Strategic v0.8 | หลัง Overview = Strategic โครงการ/คน | Network คน/คู่ | งบได้รับ (บาท) |\n|---|---:|---:|---:|---:|---:|\n'+areas.map(r=>`| ${r.area} ${r.label} | ${r.before.executive.projects}/${r.before.executive.persons} | ${r.before.landscape.projects}/${r.before.landscape.persons} | ${r.after.overviewProjects}/${r.after.overviewPersons} | ${r.after.networkPersons}/${r.after.networkEdges} | ${r.after.budgetReceived} |`).join('\n');
put('01_FINAL_REPORT.md',`
# PSURE v0.8.2 Final Committee Preparation
วันที่2ธันวาคม2569 · normal local mode · ${app.url} · ไม่deploy/ไม่Docker migration/ไม่externalAI

## งานที่สำเร็จจริง
- Committee เมนู1–3ใช้ selection adapter ร่วมจากผลจำแนก v0.8; เลือกหมุดหมายค่าเริ่มต้น Context-supported candidate; ไม่เลือกหมุดหมายใช้ทุกโครงการจริงตามปี/คณะที่เลือก โดยไม่บังคับให้ผ่านclassification
- Overview KPI/chart12หมวด/budget/year/ownerfaculty/career, Network nodes/edges และ Strategic6Tabs ใช้ Project ID/PERSON_KEY union เดียวกัน มี projectSetHash/personSetHash ให้ตรวจว่าเป็นชุดเดียวกัน ไม่ใช่เพียงจำนวนเท่ากัน
- Medical: Overview1066โครงการ1248คน →496โครงการ796คน ตรงStrategicเดิม496/796 และNetwork796คน ไม่hardcodeKPI
- ตัวกรองปี/คณะ/หมุดหมาย/evidenceร่วมทั้ง3เมนู; ตัวเลือกในStrategic syncกับส่วนกลาง LegacyAnchor/LSA ระบุเปรียบเทียบชัดเจน
- ลดscope labelเหลือ1จุดส่วนกลาง; เก็บlayout/navigation/6Tabs/warningsเดิม แก้Geography authorization ที่v0.8ไม่ได้ส่งargumentต่อ โดยใช้affiliation/name resolverเดิม ไม่แก้extraction
- ตรวจEnglishname/affiliationในGeography, KeyResearchers,Network,ProfileแบบDOM; ภาพทั้งหมดปิดชื่อ เมนู4–5ยังdisabledUI/directnavigation/API403 และเปิดทดสอบได้จริงเฉพาะisolatedfull
- ตรวจsource driftและgitdiffโดยไม่rollbackงานอื่น/ไม่เปลี่ยนexpectedhash/tests; เก็บbackupและวิธีrollbackv0.8.1

## ผลก่อนและหลัง
${table}

ไม่เลือกหมุดหมายแสดง3850โครงการและ3366PERSON_KEYตามข้อมูลจริง; ปี2565–2569. ยอดข้ามหมุดหมายซ้อนกัน ห้ามบวกเป็นจำนวนรวมไม่ซ้ำ. งบเสนอขอ/ได้รับเป็นคนละsource field ไม่ใช้หาอัตราอนุมัติ. Early-career≤5ปีจากประวัติแรกสุดที่พบยังprovisional; HR affiliationปัจจุบันยังไม่ยืนยัน

## การทดสอบและสถานะ
baseline119:${reg.before.pass}ผ่าน/${reg.before.fail}ไม่ผ่าน;หลัง119:${reg.after.pass}ผ่าน/${reg.after.fail}ไม่ผ่าน โดยfailure setเดิมตรงกัน. Baselineและหลังpresentation16/16ผ่าน. Cross-page${reg.consistency.pass}/${reg.consistency.tests}ผ่าน. Matrix${matrix.rows.length}scenariosครอบคลุม12หมวด/ทุก5ปี/คณะหลักของแต่ละหมวด/ปีร่วมคณะ/empty/11evidence scopes;ไม่ใช่exhaustiveCartesianทุกคณะ×ปี×scope. เทียบchartอีก36area-filter checks และdeep endpointsทุก12หมวด. Chrome3เมนู/6Tabs/sharedfilters/identity/privacy/directnavigation5checksetsPASS; isolatedfullMatchmaker/Team2checksPASS

${status}

## รายการไฟล์
Existing modified: ${pres.changedExisting.join(', ')}. Added lib/committee-scope.mjs, tests/committee-consistency.test.mjs และ scripts/*v082*. รายการเต็ม evidence/change-inventory.json. ไม่แก้lib/data,identity/affiliation/network renderer,classification/Matching/Team modules,assets/rules,taxonomy,rawCSV,private lookup หรือtestsเดิม135ข้อ

## ข้อผิดพลาดและการแก้
1. Baseline isolated startupครั้งแรกtimeout180วินาที;เก็บlogแล้วretryสำเร็จ. Runnerv082เริ่มisolated processesตามลำดับและให้startup300วินาที ไม่มีการตัดtests
2. พบPortfolioคืนscopeแบบflattened ต่างจากOverview/Network ทำให้newtestอ่านscope metadataไม่ได้;เพิ่มnestedscopeในadapterแล้วrerunครบ ไม่แก้assertionsเพื่อลดเกณฑ์ เก็บattempt-01ไว้
3. พบGeographyไม่ได้ส่งauthorizedต่อในv0.8method;แก้เฉพาะcommitteeadapterให้ใช้resolverเดิมและตรวจon/off/profileจริง
4. ลดlabel/codeในUIโดยเก็บmachine values;Chromeตรวจ sharedscope/year/6Tabs และภาพใหม่หลังแก้
5. 5historicalhashfailuresยังคงอยู่ตั้งแต่baseline ดู03_SOURCE_DRIFT.md และregressioncomparison ไม่แก้expectedhashเพียงเพื่อให้ผ่าน
6. ขยายChromecheckสำหรับprojectdrilldownครั้งแรกใช้selectorจากUIเก่าผิดจึงtimeout;แก้ตัวเก็บหลักฐานให้ตรงexplorerRowsจริงแล้วrerun เก็บattempt-ui-project-selectorไว้ ไม่ใช่การแก้ระบบเพื่อลดการตรวจ

## งานค้างและเหตุผล
Ownerต้องพิจารณาข้อเสนอreview/rebaselinehistoricalsourceแยกงานถ้าต้องการsuiteสีเขียวครบ: data loaderมีcommitอ้างอิง แต่การเปลี่ยนformatidentityก่อนfirstcommitไม่มีtransitionrecordครบ;รอบนี้ไม่อนุมัติแทน. ExpertaccuracyNOT_RUN ไม่มีexpertgoldlabels. Geographic locationsยังUNVERIFIEDและไม่มีverifiedboundary/coordinates. ActualrollbackrestoreNOT_RUNแต่backuphashesตรวจครบ. Productionไม่ได้ทดสอบ/ไม่มีauthRBACที่รับรอง. ปิดขอบเขตพัฒนาสำหรับประชุม ไม่ได้ทำPSUREPhase2ทั้งหมด

## เปิดใช้/ต่อไป
Committeeที่8765กำลังใช้งาน local normal mode. ดู07_DEMO_SCRIPT.md/09_ROLLBACK.md/README.md. ขั้นต่อไปซ้อมflow1–3ใช้Medicalและ12-areaCSVปรับสไลด์ แจ้งข้อจำกัดexpert/HR/geographyและhistoricalfailures. ใช้ZIPreviewเฉพาะภายใน ไม่ส่งprivate/rawcorpus/namedimages. ไม่เปิด4–5เพื่อdemoรอบนี้
`);
put('02_CROSS_PAGE_12_AREAS.md',`# Cross-page consistency\n\n${table}\n\nทุกแถวcontext default/all years/all owner faculties. JSONเก็บbudgetทั้ง2field/career/years/faculties/hash;CSVสำหรับPowerPoint. matrixรายละเอียด${matrix.rows.length}scenarioอยู่evidence/cross-page-matrix.json. ScopefingerprintsตรวจProjectIDและPERSON_KEY union;Networkpairsสร้างoracleจากrelationsแยกจากsourceedgefile. ทุกedgeที่renderต้องมีsharedprojectตรงและอยู่scope. Threshold/community/query/nodecapเป็นdisplaycontrolsไม่เปลี่ยนฐานจำนวนโครงการหรือคน\n\n${matrix.coverage}`);
put('03_SOURCE_DRIFT.md',`
# Historical source drift review — PARTIAL
เก็บsourceปัจจุบัน ไม่rollbackหรือแก้hashassertions. ดูevidence/source-drift.jsonและdrift-*.diff

lib/data.mjs: archive→currentเพิ่มzlib/CLOUD flags/lazy gziploader; localCSVbranchเดิมยังอยู่. Gitcommit3756ae3 "Prepare redacted read-only Vercel deployment" บันทึกการเปลี่ยนนี้ Currenthashตรงcommitและbaselinev0.8.1. Cloudsupportไม่จำเป็นสำหรับCommitteeแต่เก็บเพราะเป็นงานอื่นที่มาก่อน. ไม่เรียกdeploymentserviceหรือแก้ไฟล์deployment

public/identity.js: archivecompact→formattedsource;currentตรงfirstcommit1982c42และ3756ae3 ไม่มีdiffในcommit3756. probes${drift.identityEquivalenceProbes.count}กรณีผ่านสำหรับlabel/message/title/HTML/presentationmode. หลักฐานบอกbehaviorเหมือนในกรณีที่ทดสอบ ไม่พิสูจน์เจ้าของ/เหตุผลของformattransitionก่อนfirstcommit. ไม่เปลี่ยนresolver

Local runtime isolation3process checksPASS: flags0/0อ่านCSV3850และไม่แตะsnapshot; flagVERCELหรือPSURE_DEPLOYMENT=1เข้าcloudbranchด้วยgzipfixtureในหน่วยความจำ ไม่อ่านdeploymentcorpus/ส่งภายนอก. Normal Committeeเปิดflags0;ไม่รับรองcloudprivacyproduction. ServercloudเดิมมีpublicEnglishNames semanticsต่างจากlocal ต้องreviewก่อนนำไปใช้จริง

ความเป็นส่วนตัว:localcapability+namesrequestยังควบคุมการส่งชื่อ/สังกัด;staticallowlistไม่เปิดprivate. Originaltestsยัง5hashfailจากlib/dataก่อนตรวจไฟล์ถัดไป แม้runtimeequivalence/ข้อมูลต้นฉบับคงเดิมก็ยังไม่ใช่historicalintegrityPASS

ข้อเสนอให้เจ้าของพิจารณา: reviewcommit/diff/approvalและlocal-cloudthreatboundaryก่อน จากนั้นแยกimmutablehistoricalarchiveassertionsออกจากapprovedcurrentruntimecontractด้วยการเพิ่มmigrationrecordและchecks ไม่ลบหรือลดassertions. ยังไม่มีการปรับhistoricalbaselineรอบนี้ ไม่มีexpectedhashใหม่ถูกเขียนลงtests
`);
put('04_TEST_REPORT.md',`# Actual test report\n\n| Suite | Before | After |\n|---|---|---|\n| Original119 unchanged | ${reg.before.pass}PASS/${reg.before.fail}FAIL | ${reg.after.pass}PASS/${reg.after.fail}FAIL |\n| Presentation16 unchanged |16PASS/0FAIL|${reg.presentation.pass}PASS/${reg.presentation.fail}FAIL|\n| New cross-page |NOT_RUN baseline|${reg.consistency.pass}PASS/${reg.consistency.fail}FAIL|\n| ChromeCommittee |v0.8.1archive screenshots|${ui.results.length}checksetsPASS|\n| Chromeisolatedfull |baselinePASS|${enabled.results.length}PASS|\n\nOriginalfailure names:\n${reg.after.failures.map(s=>'- '+s).join('\n')}\n\nCommands: node scripts/test-v082.mjs;node scripts/capture-committee-v082.mjs;node scripts/drift-v082.mjs. npm run test:committee invokesv082. Runnerexit1 remains honest becauseoriginal5hashchecks fail. No tests modified/skipped to makegreen. Initialnewscopefailure and startupattemptlogs retained. Testports ephemeralloopback and closed;maincommittee stays8765disabled4–5. Matching/Team/UI enabled only isolatedfull. Evidence files include raw teststdout/stderr,runexitcodes,${matrix.rows.length}matrix,sourcehashes,Chromechecks. Original16 retains80fullfingerprintassertions. ScopeAPIcompatibility dashboardVersionv0.8.1 kept;presentationVersionv0.8.2 identifiescurrentedition.`);
put('05_METHODOLOGY_AND_LIMITATIONS.md',`# Scope methodology and limits\n\nNo new AI model/classifier. committeeScope delegates to original StrategicV08.selected(f) for area/evidence choice. Default noarea/context selects all source projects after status/year/ownerfaculty filters. Context perarea is status CONTEXT_SUPPORTED_CANDIDATE (primary+secondary). Other evidence choices retain original logic, including explicitly labelledlegacyAnchor/LSA and humanreview filters. API committee routes use adapter regardlessintelligence query;full preserves originalroutes forcomparisons. Classification algorithm,concept/extraction/community/ranking/Matching/Team unchanged\n\nOverview invokes existing overview and network aggregators on a non-mutating engine facade whosefilteredmethod returns sharedselectedset. Landscape reuses6tabmethods on sameinstanceprototype. Network usesoriginaledgeprojectionandcommunities withscope-selectedprojects;weight=distinctsharedprojectevidence. Budgets summedonceperproject;peopleunionPERSON_KEY;careerusesoriginalearliestobserveddate. Profile topics usev0.8records, explicitlegacyprojectevidence remainslabelledcomparison. Geofocusdistribution usesv0.8, whilegeographic extractionunchanged\n\nGlobaldefaultincludesunclassifiedprojects;contextchartcanoverlap acrossareas. Noarea alternative evidence intentionallyfilters corpus (e.g.unclassified) and UIstatescurrentchoice. Node cap,query,community,minShared aredisplaycontrols;showncountsneednot equalallnodes/alledges. Themes/concepts/locations remainpreliminary;individualmembershipdoesnotcertifyallskills. Facultyowner≠individualaffiliation;PRPMaffiliationnotHR-current. Earlycareerprovisional/unknownhistoryreported. LocalinternalflagnotloginRBAC. No expertaccuracy orproductionvalidation. Filtermatrix samplesrepresentativefaculties,notallCartesiancombinations.`);
put('06_PRIVACY_VALIDATION.md',`# Privacy validation\n\nOriginaldata/private${pres.dataPrivate.length}CSVhashesunchanged;resolver/modules/original135testsunchanged. No lookupstaticendpoint,no rawdata/privatecontents inreviewZIP. ServerattachesEnglishnameandaffiliationonlynames1+existingcapability;names0suppressed. Geographyusescentralexistingresolver,notprojectownerinference. Chrome validatesEnglish/affiliation/profile/on-off withoutcapturingnames,thenoffbeforeeveryimage. KnownThai/EnglishfullnameDOMguardprotectscaptures. Textscan ofpackage reports nofullnames/IDcard/phone/email/privatekey;64hexhashmetadataexcludedfromidentifierpatternscan. NotOCR/anonymizationcertification. PseudonymousPERSON_KEY/projectIDsandshortsanitizedresearchtext remainfortraceability;internaluseonly\n\nNoexternalAI,production,Docker,privatecommit. Realnames notexported. Beforepicturesprovenancev0.8.1archive;newpicturesactualnormalcommitteeapp. Cloudpathfixturetestsareinmemoryunitchecks,notdeployment/privacyapproval.`);
put('07_DEMO_SCRIPT.md',`
# Final Committee Demo — เมนู1–3เท่านั้น (ประมาณ8–10นาที)
ก่อนประชุม:เปิดnormalCommitteeตามREADME รอHTTP200;ตรวจ/api/meta editioncommittee,presentationVersionv0.8.2,3featureson/2off;Chromehardreloadเพื่อไม่ใช้cachedJS. ไม่เปิดinstanceซ้ำ. ใช้ชื่อเฉพาะประชุมภายในที่ได้รับอนุญาต และไม่บันทึกภาพชื่อส่งออก

1. Overview:ทุกปี/ทุกคณะ/ไม่เลือกหมุดหมาย/evidencecontext แสดง3850โครงการจริงและ3366PERSON_KEY อธิบาย5ปี2565–2569/PRPMsnapshot1ธันวาคม2569 งบขอ/ได้รับแยก ข้อมูลอายุงานยังไม่ครบ
2. เลือกMedical:496โครงการ796คน;chart12areasใช้v0.8เดียวกัน มีmulti-labelห้ามรวมยอดหมวดเป็นจำนวนรวม. เปลี่ยนปี2569แล้วคืนทุกปีเพื่อโชว์filter
3. Strategic:ตรวจ496/796ตรงOverview;Portfolioดูปี/คณะเจ้าของโครงการ. KeyResearchersแสดงEnglishnames/PRPMaffiliationตามinternalmode อธิบายไม่ใช่HRcurrentและไม่รับรองexpertise. ResearchThemesเปิดประเด็นและโครงการจริง;Crossfocusแสดงการทับซ้อน;Geographyดูหลักฐานข้อความที่ยังUNVERIFIEDไม่มีพิกัดสมมติ;ExplorerเปิดprojectID/ชื่อ/บทบาท/หลักฐานจำแนก รวมครบ6Tabs
4. Network:ใช้Medical/year/faculty/evidenceเดียวกัน ฐาน796คน;บนcanvasแสดงnodeสูงสุด60ตามค่าเริ่มต้นไม่ใช่ทั้งหมด. คลิกnode/edgeดูprofile/โครงการร่วม;pan/zoom. Communityเป็นhistoricalcollaborationไม่ใช่กลุ่มexpertise
5. ถ้าต้องอธิบายscopeเลือกpartialที่ตัวกรองกลาง แล้วเปรียบทั้ง3เมนู;คืนcontextก่อนจบ. เลือกLegacycomparisonเฉพาะเมื่อจำเป็นและชี้ป้ายไม่ปะปนv0.8default
6. แจ้งผลเบื้องต้น ไม่มีexpertaccuracy;historicalhash5failยังรอownerreview;privacyโหมดภายในไม่ใช่productionauth. เมนู4–5ปิดและไม่อยู่demoรอบนี้

Recovery:ถ้าตัวเลขต่างให้ตรวจปี/คณะ/area/evidenceให้ตรงกันก่อน. เมื่อไม่เลือกหมวดcontext=ทุกโครงการ;alternateevidenceลดชุดได้ตามความหมาย. ถ้าEnglish/affไม่แสดงให้ตรวจcapabilityและcheckbox/ชื่อmissingconflictตามsource ไม่เติมชื่อ/สังกัดเอง. ไม่สลับfullในวันประชุม;ถ้าต้องrestoreใช้09_ROLLBACKและแจ้งว่ากลับmixedscopev0.8.1
`);
put('08_FEATURE_CONFIGURATION.md',`# Feature configuration\n\nconfig/committee-presentation.json และ full-prototype.jsonคงเดิม. PSURE_PRESENTATION_EDITION=committee normaldefault;fullต้องrestart. Committee3on2off,403FEATURE_DISABLEDสำหรับmatch/analysis/team/projects?q. Queryedition=fullไม่overrideflag. Legacycomparisonเก็บในfullroutes/intelligence=1/2และbackup;Committeeanalysisendpointsบังคับsharedv0.8adapterแต่เลือกexplicitlegacyAnchor/LSAได้มีป้าย. CLOUDenv0เท่านั้นสำหรับnormalcommittee. Cloudbranchfull behaviorเดิมไม่ได้deploy. ${JSON.stringify(app.features)}\n\nMeta: presentationVersionv0.8.2;dashboardVersionv0.8.1 isretainedcompatibilityfield sooriginal16tests/consumerskeepcontract. Actualscope selectionVersioncommittee-v0.8.2/classificationVersionv0.8.`);
put('09_ROLLBACK.md',`
# Rollback source v0.8.2 → v0.8.1
Backupbaseline/rollbackอยู่เฉพาะเครื่อง ไม่รวมZIP. ทุกsourcebackuphashตรวจตรงก่อนแก้;restoreจริงNOT_RUN. หยุดเฉพาะNode8765(Ctrl+Cterminalเดิม)แล้วคืนไฟล์existingที่เปลี่ยนตามรายการนี้ ไม่แตะdata/private/assets/outputreviews:

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$psureBackup=Join-Path (Get-Location) 'output\\committee_v082_review\\baseline\\rollback'
$psureFiles=@(${pres.changedExisting.map(p=>"'"+p+"'").join(',')})
foreach($psureFile in $psureFiles){Copy-Item -LiteralPath (Join-Path $psureBackup $psureFile) -Destination (Join-Path (Get-Location) $psureFile) -Force}
$env:VERCEL='0'; $env:PSURE_DEPLOYMENT='0'
$env:PSURE_PRESENTATION_EDITION='committee'
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

ไฟล์ใหม่committee-scopeไม่ถูกอ้างหลังrestore เก็บไว้ได้ ไม่ต้องลบsource. v0.8.1จะกลับOverview/NetworklegacyและStrategicv0.8ต่างscopeตามเดิม พร้อม119historicalhash5failเหมือนbaseline. ใช้test135เดิมเพื่อเทียบ ไม่ใช้newscopeassertionsคาดv0.8.2หลังrollback. Fullconfigurationสำหรับเปิด4–5ไม่ใช่rollbackและไม่ใช่Committeedemo;ทดสอบแล้วเฉพาะisolatedport. ห้ามrestorearchiveเก่าทับcloudworkโดยพลการ
`);
put('README.md',`# PSURE Committee v0.8.2 Review\n\nInternal evidence package; sourcebackups/rawCSV/private lookup/credentials/namedimages/browserprofilesexcluded. Startwith01_FINAL_REPORT.md,02_CROSS_PAGE_12_AREAS.csv/json,03_SOURCE_DRIFT.md,04_TEST_REPORT.md,07_DEMO_SCRIPT.md. Actualstatusnotallgreen:original119has5preexistinghashfailures. ${matrix.rows.length}crosspagecasespass;expertaccuracyNOT_RUN;productionNOT_READY. Screensbeforearev0.8.1archive,newafterareChromeactualnormalcommittee. Hashesandstdouttraceevidence. Noexternaluploadperformed. ZIPfilePSURE_Committee_v082_Review.zipverifiedagainstpackage-manifest;archiveverificationkeptoutsideZIPinoutput/committee-v082-archive-verification.json\n\n${status}`);
fs.copyFileSync('master.md',dir+'/master.md');
const baseline=JSON.parse(fs.readFileSync(dir+'/baseline/source-hashes.json')),newFiles=['lib/committee-scope.mjs','tests/committee-consistency.test.mjs',...fs.readdirSync('scripts').filter(p=>p.includes('v082')).map(p=>'scripts/'+p)];fs.writeFileSync(dir+'/evidence/change-inventory.json',JSON.stringify({modifiedExisting:pres.changedExisting,newFiles,original135TestsUnchanged:true,rawDataPrivateUnchanged:true},null,2));console.log('v0.8.2 factual reports/demo/drift/rollback generated');
