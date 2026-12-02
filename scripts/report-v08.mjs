import fs from 'node:fs';import assert from 'node:assert/strict';const dir='output/classification_concepts_v08_review',get=p=>JSON.parse(fs.readFileSync(`${dir}/${p}`)),put=(p,s)=>fs.writeFileSync(`${dir}/${p}`,s.trim()+'\n'),comparison=get('03_BEFORE_AFTER_12_AREAS.json'),summary=comparison.summary,halal=comparison.areas.find(a=>a.area==='FA10'),taxonomy=get('05_RESEARCH_CONCEPT_TAXONOMY.json'),hierarchy=get('06_TOPIC_HIERARCHY.json'),src=get('evidence/source-validation.json'),ui=get('evidence/ui-review.json'),app=get('evidence/application-status.json'),geo=get('evidence/geography-preservation.json'),samples=get('07_DEVELOPMENT_REVIEW_SAMPLES.json'),held=get('07_HELDOUT_REVIEW_QUEUE.json'),testText=fs.readFileSync(`${dir}/evidence/all-tests.txt`,'utf8'),testCount=+testText.match(/tests (\d+)/)[1];assert.equal(ui.status,'PASS');assert.match(testText,/pass 119[\s\S]*fail 0/);const table=comparison.areas.map(a=>`| ${a.area} ${a.label} | ${a.before.projects} → ${a.after.projects} | ${a.before.persons} → ${a.after.persons} | ${a.added} / ${a.removed} | ${a.after.topicParentGroups} / ${a.after.topicLeafGroups} | ${a.after.noRelevantTopicProjects} |`).join('\n'),relations=['PRIMARY_RESEARCH_OBJECTIVE','SECONDARY_RELEVANCE','SUPPORTING_CONTEXT','BACKGROUND_MENTION','INSUFFICIENT_EVIDENCE'],rtable=comparison.areas.map(a=>`| ${a.label} | ${relations.map(k=>a.relationCounts[k]).join(' | ')} |`).join('\n');
put('01_FINAL_REPORT.md',`
# PSURE Phase 2 — v0.8 Final Report

ตรวจ2ธันวาคม2569 (Asia/Bangkok). Localapp http://127.0.0.1:8765;Node${app.node}/built-inHTTP/VanillaUIเดิม. Root/meta200,dashboardv0.8,Matchingv0.5. ไม่มีproduction/deploy/Docker/externalAI/geocoding

## งานที่สำเร็จ

สร้างderivedclassificationครบ${summary.areaProjectPairs}project-area pairs แยกprimary/secondary/support/background/insufficient พร้อมเหตุผลและfield/span/matchedtext. เก็บv0.1/v0.3/humanreviewsเดิม ไม่ใช้LSAหรือkeywordอย่างเดียวเป็นexpertverification. Defaultcontext-supportedscopeรองรับmulti-label;${summary.multiLabelProjects}projectsมีมากกว่าหนึ่งlabelและ${summary.unclassifiedProjects}projectsยังไม่มีcontext-supportedarea

แยกconcept8ประเภทด้วยexplicitbilingualtaxonomy/contextualroles;Methods,Technologies,GeographicContextไม่อยู่ในResearchTopics. Parent/subtopiccountsเป็นunionของProjectID/PERSON_KEY. ไม่บังคับทุกprojectมีtopic;เก็บuncertain/unclassified. Englishname/affiliation/career/filter/rankingหลักเดิมคงไว้;ไม่ถือco-investigatorเชี่ยวชาญทุกconcept

Strategic6Tabsใช้classification/reviewscopeร่วม;Themesมีparent/subtopicsและtype selector8ประเภท. KeyResearchersแยกtopicsจากmethods/technology. Explorerมีstatusbadge/field evidence;ProjectDetailแสดงv0.8แยกlegacy. Navigation/5viewsไม่เปลี่ยน. Focus labelsที่ผู้บริหารใช้เป็นชื่อแทนcode

## ไฟล์และarchitecture

แก้ server.mjs,public/executive.js,public/app.js,public/style.css,README.md,master.md. เพิ่ม lib/focus-classification-v08.mjs,lib/research-concepts-v08.mjs,lib/strategic-v08.mjs,assets/classification/focus_rules_v08.json,assets/concepts/taxonomy_v08.json,public/strategic-v08.js,tests/classification-concepts.test.mjs และscripts/*v08*. รายการเต็มevidence/change-inventory.json

NewAPIใช้intelligence=2. APIlegacyและv0.7(intelligence=1)ยังคงเพื่อbackwardcompatibilityและ92regressionsโดยไม่แก้testsเดิม. Originallib/modules/name/affiliation/Geographyv0.7ไม่เปลี่ยนhash. Matching/TeamและOverviewfocusbaselineยังใช้ชุดเดิมพร้อมป้ายกำกับ ไม่แอบเปลี่ยนผลmatchingจากclassificationใหม่. ResearcherProfileแสดงหลักฐานเดิม;v0.8focusedtopicsอยู่KeyResearchers/ProjectDetail. ไม่มี.gitในworkspace;ไม่commit/pushข้อมูล

## วิธีวิเคราะห์จริง

Localcontextualrules+explicitconcepttaxonomy ใช้sharedtextprepv0.7. Corefocus+application/target+objectiveframeในtitleหรือexplicitresearchaimในabstract;มีbackground/negative/boundaryguards. PSU Strategicเป็นcomparison/support ไม่ใช่groundtruth. ไม่มีLLMหรือpretrainedsemanticmodel. WorkingframeworkจากCSVอ้างมหาวิทยาลัยPDFหน้า2–4 แต่ไม่พบPDFจริง จึงไม่อ้างว่าได้ตรวจต้นฉบับนโยบายหรือรับรองscopeอย่างเป็นทางการ. รายละเอียด02

## Before / after — ครบ12FocusAreas

| หมุดหมาย | Projectsก่อน→หลัง | PERSON_KEYก่อน→หลัง | เพิ่ม / ตัดจากsupported | Parent / subtopicsหลัง | ไม่มีtopicที่พอหลัง |
|---|---:|---:|---:|---:|---:|
${table}

ก่อน=candidatesv0.7จากrule/LSA;หลัง=context-supportedตามrulesv0.8 ไม่ใช่นิยามexpertlabelsเดียวกัน. ตัวเลขซ้อนกันข้ามหมวดได้ ห้ามบวกเป็นuniqueรวม. Changesพร้อมreasonทุกคู่ใน03_CLASSIFICATION_CHANGES.json;rawcorpusไม่รวมpackage

## FA10 Halal เชิงลึก

Baselineจริง${halal.before.projects}projects/${halal.before.persons}people/${halal.before.anchor}anchor/${halal.before.lsa}LSA/${halal.before.topicGroups}mixedgroups;Tourism30/SouthernBorder9/PLS-SEM8ตรงกับข้อสังเกตผู้ใช้. หลังcontext-supported${halal.after.projects}projects/${halal.after.persons}PERSON_KEY;เพิ่ม${halal.added}/ตัด${halal.removed}จากsupported. ${halal.after.topicParentGroups}parentgroups/${halal.after.topicLeafGroups}subtopics,${halal.after.noRelevantTopicProjects}projectsยังไม่มีtopicที่พอ. Methods/Geographyแยกselector;Tourismที่ไม่มีhalalไม่ถูกยืนยันFA10จากsimilarityเดิม

ผลลดลงไม่ใช่accuracy. เก็บรายการถูกตัดในinsufficientscopeและreviewqueue ไม่ลบโครงการจากcorpus. ExplicitHalal+Tourism/food/otherdomainsยังmulti-labelได้ หากมีobjectivecontextรองรับ

## Tests / preservation / privacy

Baseline92/92ก่อนแก้;final${testCount}/119ผ่าน,0fail/skip (92เดิม+27ใหม่). Chrome${ui.results.length}ชุดตรวจPASS ครบ5หน้าหลัก/6Tabs/type/hierarchy/scopes/filters/projectdetails/privacy/XSS;runtimeexceptions0. Capability-off9HTTPchecksในisolatedprocessPASS. 20legacy/v0.7fixturesตรงhashทั้งหมด รวมMatching/Team. Geographyv0.7rows${geo.rows}hashเดียวกันและใช้objectเดิม;projectpopulationเปลี่ยนตามscopeใหม่เท่านั้น

Data19/privateCSV3hashไม่เปลี่ยน,ต้นทางrule/LSA/personresolutionและresolversเดิมคงเดิม. ภาพbefore3จากv0.7archiveจริง;ภาพafterใหม่ทั้งหมดnamesoffและguardprivateThai/EnglishnamesในDOM. ไม่มีnamedcapture. Private/rawcorpus/credentials/.env/browserprofile/sourcebackupไม่รวมZIP. Reviewexportsเป็นpseudonymousIDsและsanitizedevidenceที่จำเป็น ไม่อ้างanonymouscertification

## ข้อผิดพลาดและการแก้

Coreclassifier/concept/legacyregressionsรอบแรก116/116ผ่าน;เพิ่มprojectdetail/split/broaderdedupchecksเป็น119. UIprobeพบstatusอยู่ในdetailsที่ปิด จึงเพิ่มvisiblebadgeในExplorerและrerunChromeผ่าน. พบexactknownaliasอาจซ้ำเป็นstatisticalOTHER จึงไม่promote/duplicatealiasที่ตรงcanonicalledger และเพิ่มassertion. NormalizeProjectDetailv0.8ด้วยsharedanalysistext;legacyAPIคงเดิม. ตรวจcomparisonครบ12หมวดพบgenericThai“การศึกษา”ทำให้เข้าFA08โดยไม่มีhumaneducationcontext จึงตัดgenerictermจากcore/target เพิ่มspecificeducationtermsและThai-negative/positiveassertions แล้วคำนวณ/รันทดสอบซ้ำทั้งหมด. Source-span/hashทุกconceptและreviewsamplesตรวจในevidence/evidence-integrity.json. ไม่มีknownfailingtestสุดท้าย

## งานค้างและเหตุผล

OriginalpolicyPDFไม่มี;expertlabelsไม่มี จึงยังไม่ประเมินprecision/recall/semanticcentralityหรือpolicyagreement. Dictionary/rulesอาจพลาดบริบทหรือจับbackground,firstmatch/windowจำกัด และหลายprojectไม่มีcontextพอ;unclassifiedไม่แปลว่าไม่เกี่ยวข้องจริง. Topicsใช้curatedhierarchyไม่ใช่semanticclusteringที่รับรอง;coverageจำกัดและuncertainคงไว้. HR/career/locationยังข้อจำกัดเดิม;GeographyUNVERIFIEDและไม่มีboundaryassetเดิม ไม่เพิ่มmapในv0.8. Startupต้องรอindexก่อนHTTPready. ActualrollbackrestoreNOT_RUNแต่backuphashครบ

## Acceptance

| รายการ | สถานะ |
|---|---|
| Functional Acceptance | PASS —119tests/Chrome/traceability/privacy |
| Classification Validation | PARTIAL —rule integrity/sourceevidenceผ่าน;policy/precision/recallไม่ประเมิน |
| Research Topic Validation | PARTIAL —typing/hierarchy/dedup/countsผ่าน;meaningfulness/coverageรอexpert |
| Matching Preservation | PASS —20fixtures/protectedmodules |
| Expert Accuracy Evaluation | NOT_RUN —ไม่มีexpertlabels |
| Internal Demo Readiness | READY สำหรับtransparentlocalhostdemoพร้อมข้อจำกัด |
| Production Readiness | NOT READY —trustedlocalflagไม่ใช่productionauth/RBAC |

## เปิดใช้ / rollback / ขั้นถัดไป

ใช้instanceเดิมที่8765;หากปิดอยู่ตั้งPSURE_INTERNAL_PRESENTATION=1แล้วnode server.mjsในroot รอconsole/meta200. ดูREADME. Rollbackคืน6ไฟล์เดิมจากbaseline/rollbackแล้วrestartNodeตาม12_ROLLBACK.md ไม่แก้data/privateหรือcontainer. ขั้นต่อไปขอpolicyPDF/labelsจริง ให้ผู้เชี่ยวชาญreviewdevก่อน แล้วประเมินheldoutที่แยกไว้ ไม่ใช้queuepredictionsเป็นgroundtruth
`);
put('02_CLASSIFICATION_METHODOLOGY.md',`
# Classification & concept methodology v0.8

## Provenance

ใช้data/classification_framework.csvทั้ง12แถว(WORKING_SCOPE/BOUNDARY_EXAMPLES/CONCEPT_GROUPS/SOURCE),focus_areas.csvและ5projecttextfields. SOURCEอ้าง12หมุดหมายมหาวิทยาลัยPDFหน้า2–4 แต่ไม่มีPDFในroot/data/private/assets จึงเป็นworkinginterpretation ไม่ใช่การตรวจนโยบายต้นฉบับ. SourceCSV/PSUStrategic/LSA/humanreviewsไม่ถูกเขียนทับ. configsมีversion/hashและไม่มีProjectIDboosts

## Contextual focus rules

ทุก3850project×12areaเป็น46200pairs. SharedanalysisTextจากv0.7cleanHTML/entities/RTF/encoding/Unicode/null/PII และเก็บrawsourceแยก. assets/classification/focus_rules_v08.jsonกำหนดcorefocus/targetcontext/boundary. EvidenceมีProjectID,field,matchedtext,normalizedspanและexcerpt;priorPSUfieldแยกcomparisononly

Titleต้องมีcore+application/target+objectiveframeในwindowใกล้กันจึงPRIMARY_RESEARCH_OBJECTIVE;abstractต้องมีexplicitaimและobjective/targetจึงSECONDARY_RELEVANCE;cross-fieldkeyword/titleconditionsเป็นsecondaryได้เมื่อมีcoreobjectiveแล้ว. Core+targetแต่objectiveไม่พอเป็นSUPPORTING_CONTEXT;weak/backgroundmentionsเป็นBACKGROUND_MENTION;ไม่มีพอหรือnegativeเป็นINSUFFICIENT. StatusmapคือCONTEXT_SUPPORTED_CANDIDATE/PARTIAL_RELEVANCE/REQUIRES_REVIEW/INSUFFICIENT_EVIDENCE

ไม่ใช้LSAsimilarity/oldanchorเป็นคะแนนยืนยัน ผลเก่าเก็บเป็นlegacycomparison. RuleAnchorไม่ใช่expertverified. PSUSTRATEGIC_TH/ENตรวจcoreเป็นsupport/comparisononly ไม่เลื่อนเป็นsupportedด้วยตัวเอง. Firstcorematchต่อfield/windowประมาณ180ก่อน/240หลัง,objective/negative/backgroundregexเป็นheuristics ไม่แยกnegation/causalityครบ ไม่อ้างLLM/semanticmodel

Boundaryexamples:animalfeedลบเฉพาะจากfood-gatingviewโดยคงoffset(ไม่ลบsource);clinicalextractไม่ได้เกษตรหากไม่มีproductioncontext;AI/MLไม่ได้educationหากไม่มีhumaneducationcontext;materialagingไม่ใช่Aging;genericenergy/carbonmaterialไม่Climate;religion/border/tourismไม่ได้Halalถ้าไม่มีhalalrelatedcore/application;multidomainยังได้หลายlabelsหากแต่ละareaมีหลักฐาน

## Typed concepts / normalization

assets/concepts/taxonomy_v08.jsonมี${taxonomy.definitions.length}นิยาม/${taxonomy.types.length}typesและ${taxonomy.roots.length}organizingparents. Reuse83v0.7aliasdefinitionsโดยแยกroles เพิ่มHalalproduct/service/assurance,PLS-SEM,ANN,geography,populations/objectives. ExactbilingualaliasesมีcanonicalID;ไม่mergeจากspellingdistance. Exactknownaliasesไม่เก็บซ้ำเป็นstatisticalOTHER. UnrecognizedrecurringphrasesคงOTHER_OR_UNCERTAIN ไม่เป็นmainTopicโดยอัตโนมัติ

EachoccurrenceมีProjectID/field/span/matchedtext/hash/type/mapping. ANN/ML/deeplearningเมื่อมีmethod/techniquecueใกล้เคียงอาจเป็นRESEARCH_METHOD มิฉะนั้นtechnology;fermentationอาจTopicเมื่อมีfoodcontextหรือMethodเมื่อเป็นกระบวนการ. Rolesต่างfieldอยู่ได้หลายtype;ไม่สรุปผู้ร่วมเชี่ยวชาญทุกrole

Halal+cosmetic/food/tourism/certification/logisticsใกล้กันใช้CONTEXTUAL_DOMAIN_OBJECT_CONJUNCTION บันทึกช่วงข้อความจริงที่ครอบคลุมทั้งสอง ไม่สร้างexcerptใหม่. SouthernBorderProvincesเป็นGEOGRAPHIC_CONTEXTไม่ใช่TopicหรือHalalobjective. Locationsจากunchangedv0.7gazetteerเป็นgeographicconceptsและยังUNVERIFIED

## Hierarchy / researchers

Parentsเป็นcuratedorganizingrulesมิใช่learnedsemanticclusters. เฉพาะactualtopicchildrenที่มีevidenceในselectedscopeจึงแสดง. Parentprojects/personsเป็นsetunion;child/parentและmulti-labelซ้อนกันได้. Topicsกรองตามrelevantarea metadataและprojectclassificationscope ไม่ยัดmethod/locationเป็นtopics. Explicitbroaderrelationship(เช่นHalalsupplychainกับsupplychain/logistics)ซ่อนbroaderduplicateเมื่อมีspecificevidence ไม่รวมสิ่งต่างความหมายจากspelling

ResearcheridentityPERSON_KEY;activityrankinguniqueprojects→leadroles→PERSON_KEYเดิม. Topicsนับuniqueprojectsต่อconceptและแสดงสูงสุด5เมื่อมีหลักฐานพอ;methods/technologiesแยก. Career<=5ปีจากearliestobservedเดิม/provisional/unknown,Englishname/affiliationresolverเดิม. Personroleไม่รับรองทุกprojectskill. ProjectDetailแยกv0.8จากlegacy;Profileหลักฐานเดิมมีป้ายกำกับ

## Scopes / compatibility / evaluation

Defaultcontext=primary+secondary. partial/review/insufficientremoved/allreviewable/unclassifiedglobalและhumanaccepted/rejected/uncertainตามจริง. Oldanchor/LSAเป็นcomparisonoptionsชัดเจน. Humanlabelsใช้latestproject-areaเดิม ไม่เขียนหรือสร้างlabels. Portfolio/researchers/themes/cross/geography/explorerใช้selectedscopeร่วม. Crossfocusใช้scopeเดียวกันทั้งสองฝั่ง

intelligence=2คือv0.8;1คือv0.7;legacyAPIคงเดิมและ92testsไม่แก้. Matching/Team/Overviewbaselineคงเดิม. GeographyobjectและrowsSHA256เท่าเดิม;พื้นที่UNVERIFIEDและno-boundaryblockerเดิมไม่เปลี่ยน

Splitก่อนreview:SHA256('PSURE-v08-heldout|'+ProjectID)bucket%5==0เป็นheldout20%โดยdesign (จริง${summary.heldoutProjects}),development${summary.developmentProjects}. Projectเดียวกันทุกareaอยู่partitionเดียว. Devsamplesตรวจแหล่งข้อมูล;heldoutqueueสร้างเพื่อให้expertlabelภายหลัง ไม่ใช้tuningหรืออ้างaccuracy. Reviewqueueเลือกแบบdeterministicสูงสุด2ตัวอย่างต่อpredictedrelation/area/partition ไม่ใช่randomrepresentativesampleของ730heldoutทั้งหมด. ได้ตรวจaggregatefullcorpusเพื่อdiagnosticและใช้v0.7lexicalfeaturesที่เตรียมจากfullcorpusอยู่แล้ว จึงไม่อ้างว่าเป็นblind/independentstatisticalevaluation. ไม่อ่านheldoutindividualcasesหรือlabelsเพื่อtuning;queueเป็นpoolสำหรับfutureexpertlabelingหลังล็อกวิธี. Aggregatebeforeafterไม่ใช่evaluation. ทุกexpertLabelnull และExpertAccuracyNOT_RUN
`);
put('03_BEFORE_AFTER_12_AREAS.md',`
# Before/after ทั้ง12หมุดหมาย

| หมุดหมาย | Projectsก่อน→หลัง | PERSON_KEYก่อน→หลัง | เพิ่ม / ตัดจากsupported | Parent / subtopics | ไม่มีtopicที่พอ |
|---|---:|---:|---:|---:|---:|
${table}

ก่อนคือv0.7rule/LSAcandidates ไม่ใช่expertlabels;หลังdefaultcontext-supportedrules. Changedpairs/reasonsทุกแถวใน03_CLASSIFICATION_CHANGES.json;derivedfullmatrix46200rowsอยู่derived/focus_classification_v08.json. จำนวนuniqueคนใช้PERSON_KEYเดิมตามprojectsในscope ไม่ใช้STAFF_ID/ชื่อ

| หมุดหมาย | Primary | Secondary | Supporting | Background | Insufficient |
|---|---:|---:|---:|---:|---:|
${rtable}

แถวละ3850projects;รวมข้ามareaคือpairs ไม่ใช่uniqueprojects. Multi-labelglobal${summary.multiLabelProjects};globalunclassified${summary.unclassifiedProjects}. Added/removedไม่เท่ากับแก้ถูก/ผิด เพราะไม่มีexpertgroundtruth. Topic/method/technology/geography/target/objective/uncertaincountsทุกareaอยู่JSONในconceptTypes(Topicsนับleafcanonicalconceptsแยกparentcounts)

FA10 baseline50/81/9anchor/41LSA/86mixedgroups →contextsupported${halal.after.projects}/${halal.after.persons};added${halal.added}/removed${halal.removed}. OldTourism30/PLSSEM8/SouthernBorder9ไม่เป็นhalalTopicโดยอัตโนมัติแล้ว. DetailReviewSamplesให้ProjectID/field/actualmatchของcasesที่เก่าเข้าแต่ใหม่ไม่supported ไม่ประกาศเป็นexpert-validatedfalsepositives
`);
put('04_FOCUS_AREA_EVIDENCE.md',`
# Focus area evidence

04_FOCUS_AREA_EVIDENCE.jsonเก็บworkingScope/boundary/citationครบ12areaและsource-backeddevelopmentpositiveexamples. 07_DEVELOPMENT_REVIEW_SAMPLES.jsonมีprimary/secondary/support/background/removedcandidatesตามที่พบจริง;หากstratumไม่มีไม่เติมตัวอย่างสมมติ. 07_HELDOUT_REVIEW_QUEUE.jsonแยกไว้สำหรับexpertlabelภายหลัง ห้ามใช้predictionแทนtruth

ทุกrecordอ้างProjectID,normalizedsourcefield/span/matchedtext/excerpt และpriorPSUcomparisonแยก;derivedmatrixมีreasoncodesทุกpair. RawprojectCSVอยู่เครื่องเดิมไม่รวมZIP. conceptmatchedfields/hashทุกentryอยู่derived/research_concepts_v08.json. Mechanicalspan/hashvalidationในevidence/evidence-integrity.jsonไม่ใช่semanticaccuracy
`);
put('06_TOPIC_HIERARCHY.md',`
# Research topic hierarchy / typed views

ใช้curatedparents${taxonomy.roots.length}นิยาม แต่UIแสดงเฉพาะparentที่มีactualtopicchildprojects. ไม่มีการhardcodeจำนวนโครงการ/คน/ผลลัพธ์. Maincardsแสดงสูงสุด12กลุ่ม และdropdown/childdetailsดูทั้งหมดได้. Methods/Technologies/Geography/Domain/Objective/Target/Uncertainเลือกดูแยกประเภท

${hierarchy.areas.map(a=>`## ${a.label}\n\n`+a.parents.map(t=>`- ${t.label}: ${t.projects}โครงการ/${t.persons}PERSON_KEY`+(t.subtopics.length?' — '+t.subtopics.map(s=>s.label+' ('+s.projects+')').join('; '):'')).join('\n')).join('\n\n')}

Parentcountsเป็นunion ไม่ใช่sumchildren. Taxonomyหรือparentnameไม่ได้รับรองsemanticcentrality/expertise. Unclassifiedไว้ตามจริง;conceptsจากbackgroundหรือdictionarygapยังต้องexpertreview
`);
put('08_TEST_REPORT.md',`
# Test report v0.8

Baseline92/92passก่อนเปลี่ยนแปลง. Final119/119pass,0fail/skip;92testsourceเดิมไม่ถูกแก้/ลดเกณฑ์ เพิ่ม27ในtests/classification-concepts.test.mjs. คำสั่งnode --test --test-reporter=spec tests/*.test.mjsหลังHTTPreadyและinternalcapabilityเปิด

Newtestsครอบคลุมtourism/religion≠Halal,objective/background/PSUcontext,clinical≠Agri,AI≠genericdomain,animalfeed,interdisciplinarymulti-label,sourceoffsets,8types/contextualANNrole,bilingualcanonicaldedup,explicitbroaderdedup,parentunion,method/geographyexclusion,uncertain,12areafilterconsistency,11scopes/hierarchy,identity/privacy,Geographyidenticalunderanchorpopulations,20fingerprints,92originalsource/data/privatehash,dev-heldoutdisjointandnolabels,projectdetailv08vslegacy

## Chromeจริง

${ui.results.map(r=>'- '+r.view+': PASS'+(r.evidence?' — '+r.evidence:'')).join('\n')}

ครบ5pages/6Tabs,${ui.results.length}checksets,exceptions0. ก่อน3ภาพจริงจากv0.7archive;หลังภาพใหม่namesoffทุกภาพพร้อมprivateThai/EnglishnameDOMguard. Testidentityจริงในbrowserโดยไม่capture/log. XSSใช้transientresponsefixtureเฉพาะbrowser ไม่มีdata/reviewwrites

Capability-off9HTTPchecksในephemeralportprocessผ่าน ไม่เปลี่ยนapp8765. Data/private/oldlib/resolvers/Geography/tests92hashคงเดิม. Evidenceintegrityตรวจทุกexportedconceptfield/span/hashและdev/heldoutsamplesโดยmachine;ไม่ทำrelevancelabeling. GeographyrowsSHAตรงและcontrolledanchorpopulationsให้evidence/countsเหมือนv0.7

UIรอบแรกหาINSUFFICIENTtextในdetailsที่ปิดไม่เจอ จึงเพิ่มvisiblebadgeแล้วrerunผ่าน. Exactaliasstatduplicateแก้canonicaldedupและfixture. Logsก่อนแก้เก็บevidence/ui-attempt-before-visible-badge.json. Unit/coretestsไม่พบknownfailureสุดท้าย. ไม่ได้ทดสอบexpertprecision/recall,policyPDFalignment,production/loadSLAหรือactualrollbackrestore
`);
put('09_PRIVACY_VALIDATION.md',`
# Privacy validation

NoexternalAI/geocodingcalls. RawCSV/private/hashเดิม;versionedderiveddatasetsไม่มีSTAFF_ID/card/credentials. Sharedtextv0.7scrub/knownThai+Englishnamefilterและescaping;v0.8ProjectDetailใช้normalizedanalysisfields. Names/affiliationใช้resolverเดิมเฉพาะcapability+names=1;modeoffไม่ส่งidentityfieldsและprivatefilter403. Capability-off9realHTTPchecksผ่าน

Screenshotsทั้งหมดปิดชื่อและguardknownnameDOM;ไม่มีnamedcapture. Packageไม่รวมrawcorpus/private lookup/.env/credentials/browserprofile/sourcebackup. DerivedmatrixมีProjectID/area/status/reasons;conceptindexมีProjectID/typedconcept/field/match/span/hashที่จำเป็น ไม่รวมfullabstract. Dev/heldoutreviewqueuesมีselectedsanitizedsnippetsและexpertLabelnull. PERSON_KEYเป็นpseudonymภายในไม่ใช่anonymouscertification

Textscanตรวจknownfullname/email/card/phone/privatekey โดยยกเว้นfullSHA256และshortphrasehashIDsที่ตรวจคำนวณจากmatchedtextแล้ว. ไม่ใช้OCRทุกพิกเซล;ไม่อ้างสมบูรณ์ทางanonymization. Manifest/ZIPentryhashตรวจจริงในevidence/final-verification.jsonและoutput/classification-v08-archive-verification.json

InternalPresentationModeคือtrustedlocalhostflagเดิม ไม่ใช่login/RBAC;ไม่เปิดportnetwork/production. Humanreviewsเดิมอ่านอย่างเดียวในclassifier;ไม่สร้างexpertlabelsและไม่ใช้heldoutfeedbacktuning. ไม่commit/pushอะไร(workspaceไม่มี.git)
`);
put('11_KNOWN_LIMITATIONS.md',`
# Limitations / remaining work

- OriginalpolicyPDFไม่มี;frameworkCSVเป็นworkinginterpretation ต้องให้เจ้าของนโยบายยืนยัน. SO/PSUstrategyไม่ใช่truth
- Contextualrulesไม่ใช่LLM/embedding/semanticmodel;firsthit/window/regexอาจพลาดnegation/context,topiccentrality,Thaiwordvariantsหรือnewdomains. ไม่มีexpertlabelsจึงไม่รู้precision/recall. Candidatecountsลดไม่ใช่accuracy
- ${summary.unclassifiedProjects}globalprojectsไม่มีcontext-supportedarea;ไม่ได้หมายถึงไม่เกี่ยวข้องจริง. TopicunclassifiedแยกจากFocusunclassified. Multi-labelซ้อนตามหลักฐานได้ ไม่บวกหมวดรวมเป็นunique
- Typedvocabulary${taxonomy.definitions.length}definitionsมีcoverageจำกัด;unknownphrasesคงOTHER_OR_UNCERTAIN. Parenthierarchycuratedไม่ใช่learnedsemanticclusters. Methods/technologiesจากโครงการไม่รับรองว่าผู้ร่วมเชี่ยวชาญทั้งหมด
- Dev${summary.developmentProjects}/heldout${summary.heldoutProjects}แยกProjectID;ไม่มีlabels. Queuegeneratedเพื่อfutureexpertreview ไม่ใช่validationbenchmarkที่มีtruthหรือblindindependenttest. V0.7lexicalfeaturesใช้fullcorpusและaggregatefullcorpusถูกใช้diagnostic;samplequeueไม่ใช่randomsampleทั้งpool. ห้ามปรับruleจากheldoutแล้วอ้างheldoutaccuracy
- Names/affiliation/careerเป็นobservedPRPM/provisional ไม่HRconfirmed. Geographyv0.7UNVERIFIED/no-boundaryเดิม. Extractionคงเดิมแต่projectpopulationเปลี่ยนตามclassification
- Matching/Team/OverviewbaselineและProfileหลักฐานเดิมคงไว้ ไม่ใช่ใช้refinedclassificationโดยอัตโนมัติ. หน้าStrategic/ProjectDetailระบุversionชัดเจน;อย่าสับสนผลสองรุ่น
- Startupindexอาจต้องรอconsole/meta200;Chrome1600pxทดสอบจริง ไม่รับรองmobile/cross-browser/loadSLA. Prototypeไม่พร้อมproductionauth/RBAC. ActualrollbackrestoreNOT_RUNแต่sourcebackuphashครบ

ขั้นถัดไป:ขอPDFต้นฉบับ,ให้expertsตรวจdevcasesและสร้างlabelprotocol,ล็อกrulesก่อนประเมินheldout,วัดprecision/recallแยกarea/statusและtopictyping,ทบทวนuncertain/unclassifiedจากข้อมูลจริง. ไม่deployในรอบนี้
`);
put('12_ROLLBACK.md',`
# Rollback v0.8 → v0.7

Backupsourceอยู่output/classification_concepts_v08_review/baseline/rollback;SHA256ในbaseline/source-hashes.json. ตรวจbackuphashครบ แต่ไม่ได้restoreจริง(NOT_RUN)เพื่อคงระบบส่งมอบ. Backupไม่รวมZIPและdata/privateไม่ต้องrestore

หยุดเฉพาะNodeapp8765ด้วยCtrl+Cในterminalที่รันอยู่ แล้วPowerShell:

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$psureBackup = Join-Path (Get-Location) 'output\\classification_concepts_v08_review\\baseline\\rollback'
$psureFiles = @('server.mjs','public/executive.js','public/app.js','public/style.css','README.md','master.md')
foreach ($psureFile in $psureFiles) {
  Copy-Item -LiteralPath (Join-Path $psureBackup $psureFile) -Destination (Join-Path (Get-Location) $psureFile) -Force
}
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

รอmeta200/versionv0.7. Newmodules/UI/assetsderivedของv0.8ไม่ถูกอ้างหลังrestore เก็บไว้ได้ไม่ต้องลบ. รัน92testsเดิมจากรายชื่อtests/ในbaseline/source-hashes.json ไม่รวมtests/classification-concepts.test.mjsหลังrollback. เปรียบเทียบ20payloads. baseline-v08ป้องกันoverwrite อย่ารันhelpersintegrate/build/refineซ้ำเพื่อเปิดระบบ. ไม่เปลี่ยนCSV/humanreviews/container/production
`);
put('README.md',`
# v0.8 Classification & Concepts Review

เริ่ม01Final→02Methodology→03Comparison/Changes→04FocusEvidence→05Taxonomy→06Hierarchy→07Dev/HeldoutQueues→08Tests/09Privacy/10Preservation→11Limitations/12Rollback. derived/คือผลรุ่นใหม่แยกจากsourceCSV:46200focuspairs,typedconceptevidenceและprojectsplit. ไม่ใช่rawcorpusหรือinstaller

## เปิดระบบเครื่องเดิม

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

ถ้า8765เปิดอยู่แล้วใช้instanceเดิมที่http://127.0.0.1:8765 รอconsoleURLและ/api/meta200. ไม่เก็บmetaเต็มเพราะมีlocaltoken. Internalflagสำหรับtrustedlocalhost ไม่ใช่productionauth

## Demo flow

Overviewดูbaselineที่ติดป้าย → Strategicเลือกฮาลาล/Context-supportedscope → Portfoliocounts → Themesparent/subtopic → MethodsPLS-SEM/GeographicContextแยกselector(เลือกAllreviewableเพื่อดูcandidatesเดิมได้) → drilldownProjectDetailv0.8vslegacy → KeyResearchersrelevanttopicsแยกmethods/career/roles/affiliationตามสิทธิ์ → Insufficient/removedดูเหตุผลที่ตัด → humanreview0ถ้าไม่มีจริง → Geographyv0.7ตามnewpopulation → ปิดInternalModeยืนยันprivacy → Network/Matching/Teamเดิม

12FocusAreasเป็นUseCaseหนึ่งของPSURE ไม่ใช่ขอบเขตทั้งหมด. แจ้งrules/workingpolicy/expertNOT_RUNก่อนสาธิต;ห้ามเรียกcandidateลดว่าaccuracyดีขึ้น. Heldoutqueueให้expertหลังล็อกrules ไม่ใช้tuning. ZIPPSURE_Classification_Concepts_v08_Review.zipอยู่root ไม่รวมprivate/rawcorpus/credentials/namedimages/sourcebackup. Rollbackอ่าน12ก่อนคืน6ไฟล์

ตรวจซ้ำnode --test --test-reporter=spec tests/*.test.mjsเมื่อHTTPready/capabilityเปิด;ผล${testCount}/119ผ่าน. Helpersbaseline/integrate/build/refineเป็นdevelopmentscripts ไม่ต้องรันเปิดใช้งานปกติ
`);
fs.copyFileSync('master.md',`${dir}/master.md`);fs.writeFileSync(`${dir}/evidence/change-inventory.json`,JSON.stringify({at:new Date().toISOString(),modifiedExisting:src.modifiedExisting,newSourceAndHelpers:['lib/focus-classification-v08.mjs','lib/research-concepts-v08.mjs','lib/strategic-v08.mjs','public/strategic-v08.js','assets/classification/focus_rules_v08.json','assets/concepts/taxonomy_v08.json','tests/classification-concepts.test.mjs',...fs.readdirSync('scripts').filter(p=>p.includes('v08')).map(p=>'scripts/'+p)],output:dir,original92TestFilesUnchanged:true,dataPrivateUnchanged:true},null,2));console.log('v0.8 final/method/comparison/evidence/taxonomy/hierarchy/test/privacy/limitations/rollback reports generated');
