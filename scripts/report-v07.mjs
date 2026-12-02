import fs from 'node:fs';import assert from 'node:assert/strict';const dir='output/topic_geography_v07_review',get=p=>JSON.parse(fs.readFileSync(`${dir}/${p}`)),put=(p,s)=>fs.writeFileSync(`${dir}/${p}`,s.trim()+'\n'),comparison=get('03_THEMES_BEFORE_AFTER.json'),t=comparison.summary,geo=get('05_GEOGRAPHY_BEFORE_AFTER.json'),g=geo.after,alias=get('evidence/concept-normalization.json'),ui=get('evidence/ui-review.json'),src=get('evidence/source-validation.json'),app=get('evidence/application-status.json'),preserved=get('09_MATCHING_PRESERVATION.json'),samples=get('06_EVIDENCE_REVIEW_SAMPLES.json');assert.match(fs.readFileSync(`${dir}/evidence/all-tests.txt`,'utf8'),/tests 92[\s\S]*pass 92[\s\S]*fail 0/);assert.equal(ui.status,'PASS');assert.ok(preserved.results.every(r=>r.identical));const table=comparison.after.map(a=>{const b=comparison.before.find(b=>b.area===a.area);return `| ${a.area} ${a.label} | ${a.projects} | ${a.persons} | ${b.themes.length} | ${a.topicCount} | ${a.unclassifiedProjects} |`;}).join('\n'),activeConcepts=new Set(comparison.after.flatMap(a=>a.themes.filter(t=>t.kind==='DICTIONARY_CONCEPT').map(t=>t.id))).size,activePhrases=t.distinctMeaningfulTopics-activeConcepts;
put('01_FINAL_REPORT.md',`
# PSURE Phase 2 — v0.7 Final Report

ตรวจ2ธันวาคม2569 (Asia/Bangkok) บน D:\\docker-projects\\PSURE-Research-Intelligence, Node.js ${app.node} + built-in HTTP + Vanilla Browser UI เดิม. Application http://127.0.0.1:8765; root/meta200, dashboardv0.7/Matchingv0.5. ไม่มี production, deployment, Docker migration, external AI หรือ geocoding

## 1. งานที่สำเร็จ

- Shared analysis text แยกจากCSV: HTML/script/style/entities/numeric/URL-encoding/RTF/Unicode/whitespace/null และ Thai/English tokenization พร้อมprivacy redaction. ทุกdata/privatehashคงเดิม
- Research Themes เป็น ranked topic cards/ตัวเลือกครบทุกtopic. ใช้ explicit bilingual concepts และ recurring2–4wordphrasesจากข้อมูลจริง; multi-topicสูงสุด6ต่อโครงการ พร้อมunclassified. แสดง uniqueprojects/PERSON_KEY,aliases,kind/status และsource-field evidence
- Theme drill-down มีโครงการจริง นักวิจัย/บทบาท/career/Englishname/affiliationตามสิทธิ์ และคู่ร่วมโครงการจริง ไม่สร้างความร่วมมือจากsimilarity
- Key Researchers แสดงtopicหลักสูงสุด5จากโครงการของคนนั้น พร้อมตัวกรองTopic/Career/Role/Affiliationและsearch/pages. ลำดับกิจกรรมเดิม:uniqueprojects→leadcount→PERSON_KEY;ไม่ถือผู้ร่วมว่าเชี่ยวชาญทุกทักษะ
- Evidence scopeร่วม6Tabs:all preliminary/anchor/LSA/accepted/rejected/uncertain. Human scopeใช้สถานะล่าสุดรายproject-areaที่มีจริง;ไม่สร้างexpertlabelหรือเปลี่ยนclassification baseline. UIใช้ชื่อFocusAreaในตารางที่เหมาะสม
- Geographyใช้cleanedsourceevidence,clause-localcontext/ambiguousguards/UNKNOWN,จังหวัด/บริบท/คน/topics/evidencepages. แยกuniqueprojectsกับproject-locationrelations. ไม่มีboundaryassetจึงใช้ตารางและกราฟจังหวัด;ไม่สร้างพิกัด
- รักษา5หน้าหลัก/6Tabsและresolverชื่อ/สังกัด/Matching/Team/person/network/community. APIเดิมคงเดิม;หน้าStrategicขอanalysisรุ่นใหม่ด้วยintelligence=1

## 2. ไฟล์ที่สร้างและแก้ไข

แก้5ไฟล์เดิม: server.mjs, public/executive.js, public/style.css, README.md, master.md. เพิ่ม lib/text-preparation.mjs, lib/topic-intelligence.mjs, lib/geographic-refinement.mjs, lib/strategic-intelligence.mjs, public/strategic-v07.js, assets/topics/concepts.json, tests/topic-geography.test.mjs และ scripts/*v07*. รายการครบในevidence/change-inventory.json. ไม่แก้original lib/ หรือtestsเดิม70checks;ตรวจhashจริง. Workspaceไม่มี.git;ไม่ได้commit/pushข้อมูล

## 3. วิธีวิเคราะห์จริง

Local weighted dictionary/phrase extraction + exact lexical grouping. Dictionary${alias.dictionaryConcepts}นิยาม/${alias.totalDeclaredAliases}aliases (${t.dictionaryConcepts}conceptพบในcorpus),${t.recurringKeyphrases}eligible recurringphrases. ไม่ใช้embedding/LLMหรือsemanticclustering. รายละเอียดสูตร/การคัดวลี/ข้อจำกัดอยู่02_METHODOLOGY.md

## 4. Research Themes ก่อน/หลัง

Generic label instancesตามpolicyเดียวกันทั้ง12หมวด: ${t.beforeGeneric}→${t.afterGeneric};ก่อนมีsingle-wordlabelinstances${t.beforeSingleWordLabels}. Active distincttopicIDsใน12หมวด${t.distinctMeaningfulTopics}:concept${activeConcepts}+statisticalphrases${activePhrases}. จำนวนนี้คือผ่านเกณฑ์lexicalcandidate ไม่ใช่meaningfulnessที่ผู้เชี่ยวชาญรับรอง. Globalunclassified${t.globalUnclassified}/3850โครงการ. บัญชีทุกtopicมีproject/personcountsและIDsใน03_THEMES_BEFORE_AFTER.json. มีตัวอย่างกระจายครบ12หมวด รวมunclassifiedและuncertainใน06

DictionaryรวมThai/Englishaliasesเป็นcanonicalIDตามexplicitledger;${alias.bilingualCanonicalGroups}bilingualgroups,exactaliasข้ามconceptชนกัน${alias.exactAliasCrossConceptCollisions.length}. ไม่ได้ประเมินparaphrase/synonymdupsที่dictionaryยังไม่รู้ (NOT_EXPERT_EVALUATED)

## 5. Geographic Analysis ก่อน/หลัง

| ตัวชี้วัด (all corpus) | v0.6.2 | v0.7 |
|---|---:|---:|
| Uniqueprojectsมีmentionใดๆ | ${geo.before.withAnyMention} | ${g.withAnyMention} |
| Uniqueprojectsมีsite/collection/beneficiarycandidate | ${geo.before.siteCandidates} | ${g.siteCandidates} |
| จังหวัดในmentionsทั้งหมด | ${geo.before.provinces} | ${g.provinces} |
| Project–locationpairs ไม่ซ้ำ | ${geo.before.relations} | ${g.projectLocationRelations} |
| Evidenceexcerptsมีformattingartifacts | ${geo.before.artifactExcerpts} | ${g.artifactExcerpts} |

หลังปรับยังไม่มีsiteevidence${g.withoutSiteCandidate}โครงการ; ambiguouslocationUNKNOWN${g.unknownLocationProjects};โครงการที่พบmentionทั้ง${g.unverifiedProjects}ยังUNVERIFIED. ไม่ใช้coverageหรือจำนวนที่ลดลงอ้างaccuracy. Contextcountsและpersoncountsไม่บวกเป็นuniqueเพราะซ้อนกันได้. ดู05_GEOGRAPHY_BEFORE_AFTER.jsonและmd

## 6. ผลทดสอบ

Baseline70/70ก่อนแก้;final92/92 (70เดิมไม่แก้+22ใหม่),fail0/skip0. Chrome${ui.results.length}ชุดตรวจPASS:5หน้าหลัก/6StrategicTabs,scope,topicdrilldown,career/role/pages,geography,English/affiliation,modeoff,XSS. Runtimeexceptions0. Capability-offแยกprocess9HTTPchecksPASS. ภาพbefore3ภาพจริงจากv0.6.2archive และafter20ภาพใหม่namesoff;ไม่มีภาพชื่อจริงในชุดv0.7

Hashdata19/privateCSV3ครบ,originalmodules/resolvers/testsไม่เปลี่ยน,10legacyAPIfingerprintsตรงทั้งหมด รวมMatching/Team. การแยกAPIรุ่นใหม่ไม่ปิดregression:ชุดใหม่ทดสอบv0.7sourceevidence/counts/privacy/scopeโดยตรง

## 7. ข้อผิดพลาดและการแก้ไข

พบThaifragment/genericlabelsในรอบแรก:เพิ่มcontextualstopwordsและกันเศษalias;เพิ่มexplicitconceptledgerจากdomainvocabularyโดยทุกผลยังต้องมีsourcehit. พบจังหวัดในชื่อมหาวิทยาลัย/คำสามัญ:เพิ่มguard. พบlegacyextractorทิ้งadminnameกำกวมเมื่อไม่มีparent:เพิ่มUNKNOWNfallbackในชั้นใหม่และpositivefixture. Dictionaryใหม่ครอบคลุมphrasefixtureเดิมจึงเปลี่ยนfixtureเป็นคำทดสอบที่ไม่อยู่dictionary;แก้DFpolicyให้corpusเล็กทดสอบได้

รอบtestsที่เริ่มก่อนappโหลดindexเสร็จเกิดECONNREFUSED:เก็บlogattempt-tests-before-readyแล้วรอmeta200ก่อนrerun. อีกครั้งstrictprivacycheckพบaffiliationNoteทั่วไปในmodeoff:ย้ายAPIfieldนี้ไปauthorizedbranch (UIใช้noteคงที่ได้),เก็บattempt-tests-privacy-metadataแล้วrerun92/92. Privacy scanรอบแรกพบรูปแบบเลขในgeneratedphrasehashIDs;ตรวจfieldpathsและคำนวณSHA256จากlabelยืนยันว่าเป็นIDแล้วแยกออกจากnumberpatternscanเช่นเดียวกับfullSHA256 ไม่เปลี่ยนข้อมูลหรือปิดการตรวจเลขในfree-text. ไม่มีknownfailingtestสุดท้าย

## 8. งานค้าง/ข้อจำกัด

Mapgeometry BLOCKED_BOUNDARY_ASSET;มีเพียงgazetteer/สิทธิ์และsourcehashที่ตรวจแล้ว ใช้provincebarsแทนตามfallbackที่อนุญาต. Topicquality/semanticduplicatesและsiteaccuracyยังไม่มีexpertlabels. Statisticalphrasesอาจเป็นfragment,ชื่อพื้นที่,metadataหรือกว้างเกินบริบท;ตัวอย่างuncertainแสดงเพื่อreview ไม่ซ่อน. Conceptในabstractอาจเป็นbackground/negativecontext ไม่จำเป็นต้องเป็นประเด็นหลัก. ไม่ยืนยันHRหรือความเชี่ยวชาญทุกทักษะ. โหลดlocalindexตอนเริ่มอาจต้องรอ;ไม่มีperformanceSLA

## 9–15. Acceptance แยกสถานะ

| รายการ | สถานะและหลักฐาน |
|---|---|
| Functional Acceptance | PASS —92tests/ChromeและHTTPscopechecks |
| Topic Analysis Validation | PARTIAL —traceability/dedup/aliaschecksPASS;meaningfulness/recall/precisionยังไม่ประเมิน |
| Geographic Data Readiness | PARTIAL —cleanedcandidateevidenceพร้อมinternalreview;ทุกแห่งUNVERIFIED;mapgeometryblocked |
| Matching Preservation | PASS —10fixturesและprotectedsourcehash |
| Expert Accuracy Evaluation | NOT_RUN —ไม่มีexpertlabels |
| Internal Demo Readiness | READY สำหรับtransparentlocaldemoพร้อมแจ้งข้อจำกัด |
| Production Readiness | NOT READY —trustedlocalhostflagไม่ใช่productionauth/RBAC |

## 16. Rollback และขั้นถัดไป

ใช้backupsourceก่อนv0.7ในbaseline/rollback;ตรวจhashครบ แต่restoreจริงNOT_RUNเพื่อคงระบบส่งมอบ. วิธีคืน5ไฟล์และเปิดระบบใน11_ROLLBACK.md/README.md. ขั้นถัดไป:ให้ผู้เชี่ยวชาญตรวจตัวอย่าง06/เติมlabels;ทบทวนuncertainphrases/context;หาboundaryassetที่provenance/licenseเหมาะสมหากต้องทำmap. ไม่deployหรือส่งrawdataภายนอก
`);
put('02_METHODOLOGY.md',`
# Methodology v0.7

## Architecture และขอบเขต

Nodebuilt-inHTTP/VanillaUIเดิม. lib/strategic-intelligence.mjsเป็นcompositionlayerใหม่ ใช้engine/person/relations/classificationsเดิมและresolverเดิมโดยไม่แก้. UI5viewsคงเดิม;เฉพาะStrategic6Tabsเรียกintelligence=1. OriginalAPIยังบริการv0.6.2เพื่อcompatibilityและ70regressionchecks;newAPIมีtestsเฉพาะ22ข้อ. ไม่ถือlegacyfingerprintเป็นหลักฐานของคุณภาพanalysisใหม่

## Shared text

อ่าน5fields(PROJECT_NAME_TH/EN,PROJECT_KEYWORD,PROJECT_ABSTRACT_TH/EN)ไปnormalizedmapแยก ไม่เปลี่ยนobjects/CSVเดิม. DecodeURLไม่เกิน2passes,commonHTMLentities/numericrefs,stripHTML/script/style/comments,CSS/RTFcontrolgroups/Unicode/hex,normalizeNFKCและThaiำ,whitespace/nullplaceholder. Privacyใช้scrubและknownThai/Englishfullnamepatterns;UIescapeทุกlabel/matchedtext/excerpt ไม่renderprojectHTML. Intl.Segmenter('th')เป็นICUwordsegmentation ไทย/อังกฤษ ไม่ใช่semanticmodel

## Topic extraction/grouping

Dictionary${alias.dictionaryConcepts}concept/${alias.totalDeclaredAliases}aliasesในassets/topics/concepts.jsonเป็นlocalcuratedvocabulary ไม่ใช่ผลลัพธ์โครงการที่hardcode. ใช้exactcase-insensitivealiasพร้อมEnglishwordboundaries;ไม่mergeจากspellingdistance. แยกnaturalrubber/foodquality/foodsafety/ML/deeplearningและcarevsolderadults. ตัวอย่างcanonicalmappingในdictionaryพร้อมactualmatchedalias/field/span/excerpt/SHA256ของnormalizedfield

Weightsชื่อTH/EN4,keyword5,abstractTH/EN0.5ต่อfield/aliashit. Fullabstractsมีส่วนในconceptmatching;statisticalphrasecandidateขุดเฉพาะtitle/keywordsเพื่อลดboilerplate. ใช้2–4ICUwords,contextualstopwordsคัดcandidate(ไม่ลบทิ้งจากanalysistext),ห้ามน้ำ/สาร/เชื้อเป็นlabelลำพังแต่เก็บเช่นคุณภาพน้ำ/สารต้านอนุมูลอิสระ/เชื้อก่อโรค

Statisticalphraseต้องพบอย่างน้อย3projectsและdf<max(4,0.85N);Thaiต้อง≥3segments/12charactersยกเว้นfullkeywordchunk. ตัดphraseที่ซ้อนaliasหรือเป็นเศษalias;ไม่รวมเข้าคอนเซ็ปต์โดยไม่มีaliashitจริง. Scoreweight×log(1+N/df). ให้conceptที่มีtitle/keywordweight≥4มาก่อน แล้วsortweightedidf;ลดnestedstatisticalphrasesในprojectและเลือกสูงสุด6topics. Groupตามexactcanonical/phraseID ไม่ทำembeddingหรือsemanticclustering. Projectหนึ่งเข้าหลายtopicsได้;หากไม่มีeligiblehitเป็น__unclassified

ประเมินทางเลือก:single-wordpartitionเดิมสั้นและตรวจง่ายแต่generic/สูญเสียmultitopic;dictionaryช่วยbilingualaliasesแต่coverageขึ้นกับvocabulary;recurringphrasesเพิ่มdomaintermsแต่มีfragment/metadata. เลือกhybridlexicalเพื่อoffline/traceability;ไม่มีlocalembeddingassetพร้อมในworkspaceและไม่ดาวน์โหลดหรือส่งcorpusออก. ไม่อ้างsemanticaccuracy

## Researcher / collaboration

PERSON_KEYเท่านั้น. Topicของบุคคลมาจากสมาชิกprojecttopicsets นับuniqueprojectต่อtopicแล้วเลือกtop5(หากไม่พอไม่เติม);แนบfield/projectevidenceและrole. Rankinguniqueprojects/leadcount/PERSON_KEYคงหลักเดิม. Careerใช้earliestobservedprofile/cutoffเดิม≤5ปีprovisional;unknownไม่เปลี่ยนกลุ่ม. Rolefilterเลือกคนที่มีบทบาทนั้นอย่างน้อย1projectในscope โดยcolcountsยังเป็นกิจกรรมทั้งหมดในscope ไม่เฉลี่ยเป็นskill. Affiliationfilter/searchต้องauthorized. Collaborationจับคู่คนที่ร่วมprojectจริงภายในtopic/scopeและdedupProjectID ไม่ใช้textsimilarity

## Evidence scopes

All=classificationcandidatesเดิมของarea;anchor/LSAใช้EVIDENCE_TIERเดิม;humanaccepted/rejected/uncertainใช้latestrecordรายproject-areaจากreviewsจริงที่ไม่ใช่smoketest. Scopeyear/ownerfaculty/evidenceเดียวกันใช้portfolio/researchers/themes/cross/geography/explorer. Humanreviewไม่เท่ากับexpertaccuracy;ไม่มีrecordก็0. Cross-focusใช้evidencescopeเดียวกันทั้งสองarea. Project/personcountsเป็นsetsและไม่บวกmulti-labels

## Geography

Reusesofflinegazetteermatcherเดิมบนnormalizedfields แล้วใช้clause-localresearch/data/beneficiarycues,university/campus/address/reference/common-provinceguards. Explicitambiguousadminnamesไม่มีparentเก็บUNKNOWN;ไม่บังคับหาareaทุกproject. Excerptsมาจากnormalizedsourcefieldจริง(ไม่ใช่generatedsummaries). Countsแยกuniqueproject,project+locationpair,และevidencerow(project/location/context/field)ชัดเจน;multiplecontexts/areasoverlapได้

Province/district/subdistrictnamesและcountryreferencesมีprovenance/licensesเดิมและตรวจhash7assets. ไม่มีboundarygeometryและไม่ใช้subdistrictcentroidแทนsite. ไม่geocodeexternal. ทั้งหมดUNVERIFIED;จำนวนcandidate/coverageไม่ใช่accuracy
`);
put('03_THEMES_BEFORE_AFTER.md',`
# Research Themes ก่อน/หลัง — ทั้ง12FocusAreas

ก่อนเป็นdisjointstrongestsingle-termTF-IDF;หลังเป็นoverlappingconcept/keyphrasegroups. จึงห้ามเปรียบเทียบtopiccountsว่าเป็นaccuracyหรือบวกแถวเป็นจำนวนโครงการ/คนรวม

| Area | โครงการ | PERSON_KEY | กลุ่มก่อน | Topicsหลังรวมunclassified | Unclassifiedหลัง |
|---|---:|---:|---:|---:|---:|
${table}

Genericlabelinstancesตามfixedlocalpolicy${t.beforeGeneric}→${t.afterGeneric};single-wordinstancesเดิม${t.beforeSingleWordLabels}. ActiveconceptIDs${activeConcepts}/activephraseIDs${activePhrases}รวม${t.distinctMeaningfulTopics}ที่ผ่านlexicalpolicy ไม่ใช่expert-ratedmeaningfulness. Corpusglobalunclassified${t.globalUnclassified}/3850 (${(100*t.globalUnclassified/3850).toFixed(2)}%). เอกสารJSONให้counts/IDsทุกtopicและนิยามครบ

Declaredbilingualcanonicalgroups${alias.bilingualCanonicalGroups}/${alias.totalDeclaredAliases}aliases;exactcross-conceptaliascollisions${alias.exactAliasCrossConceptCollisions.length}. UncoveredThai/EnglishparaphraseduplicatesยังNOT_EXPERT_EVALUATED ไม่อ้างว่ากำจัดsemanticduplicatesทั้งหมดแล้ว

ตัวอย่างใน06กระจายทุก12area:dictionary2/statistical2/unclassifiedหากมี. กลุ่มlexicalอาจกว้างหรือmetadata จึงstatusUNCERTAIN. ClassificationเดิมยังมีLSAcandidatesข้ามdomain;Topicที่พบจริงในprojectของFocusAreaหนึ่งไม่ได้ยืนยันว่าprojectเหมาะสมกับareaนั้น. ลองscopeRuleAnchorเพื่อดูหลักฐานanchorแยก
`);
put('05_GEOGRAPHY_BEFORE_AFTER.md',`
# Geography ก่อน/หลัง

| Metric | ก่อน | หลัง |
|---|---:|---:|
| Uniqueprojectsมีanymention | ${geo.before.withAnyMention} | ${g.withAnyMention} |
| Uniqueprojectsมีsitecandidate | ${geo.before.siteCandidates} | ${g.siteCandidates} |
| จังหวัด(anymention) | ${geo.before.provinces} | ${g.provinces} |
| Project-locationpairs | ${geo.before.relations} | ${g.projectLocationRelations} |
| Formattingartifactexcerpts | ${geo.before.artifactExcerpts} | ${g.artifactExcerpts} |

หลังมีevidencerows${g.totalEvidence}จาก5sourcefields;ไม่เท่ากับproject-locationpairsเพราะfield/contextซ้ำต่างกันได้. Withoutsite${g.withoutSiteCandidate},explicitambiguousUNKNOWN${g.unknownLocationProjects},unverifiedmentionprojects${g.unverifiedProjects}. ไม่มีจังหวัด/พิกัดที่ยืนยันแล้วจากขั้นตอนนี้

| Context | Uniqueprojects | PERSON_KEY |
|---|---:|---:|
${Object.entries(g.contextProjects).map(([c,n])=>`| ${c} | ${n} | ${g.contextPeople[c]} |`).join('\n')}

แก้syntheticfalse-positivefixtures:เผยแพร่/อย่างแพร่หลาย,ตากแห้ง,น่านน้ำ,มหาวิทยาลัยสงขลานครินทร์ไม่เป็นprovincecandidateจากsubstring. “เก็บข้อมูลในจังหวัดแพร่”ยังเป็นcandidateได้. “ตำบลในเมือง”ไม่มีparentยังUNKNOWNแทนการเดาหรือทิ้งเงียบ. ตัวอย่างProjectIDจริงที่หาย/เปลี่ยนcontextอยู่JSON;เป็นheuristicchangeยังไม่ใช่expertjudgmentว่าทุกกรณีถูก

Mapfeasibility:BLOCKED_BOUNDARY_ASSET. assets/geographyมีprovince/district/subdistrictgazetteer,countrynames,licenses/provenance ไม่มีprovincepolygons. ใช้provincebarsและevidencetableตามfallback;ไม่externalgeocodeหรือสร้างcentroid/sitecoordinates
`);
put('07_TEST_REPORT.md',`
# Test report v0.7

Baseline70/70pass,0failก่อนแก้ในbaseline/tests.txt. Final92/92pass,0fail/skipในevidence/all-tests.txt;เพิ่ม22ในtests/topic-geography.test.mjs. Original70testsourcehashไม่เปลี่ยน ไม่มีการลด/ปิดregression

คำสั่ง node --test --test-reporter=spec tests/*.test.mjs หลังconsoleURLและ/api/meta200. Capabilityภายในต้องเปิดสำหรับliveidentitytests. Runtimeindexโหลดก่อนlisten;อย่าเริ่มtestsก่อนready

## New automated coverage (22 executable tests)

HTML/numeric/named/URLdecoding;RTF/Unicode/null;Thai/Englishsegmentation;knownnames/identifierprivacy;safe-rendercontract;explicitbilingualmapping;contextualstopwords;recurringkeyphrases;multitopic/unclassifieddedup;evidencespans/hashes;cleanedlocations;common-word/institutionguards;unknown/ownerhandling;context/relationsdedup;latesthumanstatusfixtures;live6-scopeconsistency;topicdrilldowncounts;career/role/rank/topictrace;names/affiliationmodeoff;shared-projectpairs;matching/legacyfingerprints;data/private/original70sourcehash. ผ่านทั้งหมด

## Chrome live UI

${ui.results.map(r=>'- '+r.view+': PASS'+(r.evidence?' — '+r.evidence:'')).join('\n')}

Runtimeexceptions0;5หน้าหลักและทุกStrategicTab. XSSใช้transientfetchfixtureเฉพาะbrowser:maliciouslabelกลายเป็นescapedtext ไม่มีimg/handlerexecution แล้วrestorefetch ไม่เขียนdata. ภาพafter20ภาพnamesoff. Before3ภาพจากv0.6.2realChromearchiveที่เก็บก่อนแก้ ไม่ใช่freshcaptureของcodeใหม่. ภาพทุกภาพguardเทียบprivateThai/EnglishnamesในDOMก่อนcapture;ไม่มีnamedภาพของv0.7

## Privacy / source / preservation

Capability-off9realHTTPchecksในisolatedephemeralportPASS;ไม่มีชื่อ/สังกัดแม้names=1,privatefilters403,bulk/static404. Existing8765serverไม่เปลี่ยนconfig. Sourcehash:data19/private3CSVเดิม,oldlib/modules/resolvers/test70คงเดิม. 10legacyAPIresponsesตรงSHA256ครบ รวมprojects/match/team;newStrategicresponsesเจตนาเปลี่ยนเฉพาะintelligence=1และตรวจต่างหาก

## Errors/retests

- Earlytestattemptก่อนHTTPready:ECONNREFUSED;เก็บattemptlogและรอreadyแล้วrerun
- NewprivacyassertionพบgenericaffiliationNotefieldnamesoff:แก้authorizedbranchแล้ว92/92
- Initialphrasefragments/DFsmallfixture/newdictionarycollidingtestphrase:ปรับcandidatepolicy/fixture,ไม่มีแก้70เดิม
- Institution/commonprovincefalsepositivesและdroppedambiguousadmin:แก้newrefinementlayer,positive/negativefixturesผ่าน

ไม่ทดสอบexpertaccuracy,HRconfirmation,productionauth/loadSLAหรือactualrollbackrestore. Backuphashผ่านแต่restoreNOT_RUN. FunctionalPASSไม่ใช่accuracy
`);
put('08_PRIVACY_VALIDATION.md',`
# Privacy validation

ชื่ออังกฤษและต้นสังกัดใช้resolverเดิมไม่เปลี่ยนhash. เฉพาะservercapabilityเปิดและnames=1จึงส่งidentityfields;modeoffไม่มีdisplayName/affiliationในv0.7researchers/geography/collaboration. Filtersที่อนุมานข้อมูลส่วนบุคคล403เมื่อไม่ได้รับสิทธิ์. Capability-off9HTTPchecksในprocessแยกผ่าน. Private/static/bulk404

Sharedtextใช้privacyfilterเดิมและเสริมEnglishlookupfullnameก่อนcandidate/excerptanalysis. HTML/script/stylecleansing+escapingผ่านunitและChromeXSSfixture. NoexternalAI/geocodingcalls;ไม่แก้CSV;hashdata/privateคงเดิม. Scopeprivacyยังเป็นtrustedlocalhostflagเดิม ไม่ใช่login/RBAC;อย่าเปิดportสู่network/production

Packageไม่รวมprivate/rawcorpus/credentials/.env/browserprofile/sourcebackup/namedimages. Evidenceexportsมีเฉพาะcounts/topicIDs/ProjectIDs/PERSON_KEYและselectedsanitizedsnippetsที่จำเป็น. PERSON_KEYเป็นpseudonymภายใน ไม่ใช่การรับรองanonymity. ภาพทั้งหมดnamesoffพร้อมknownnameDOMguard ไม่ใช่OCRcertification. Textscanยกเว้นfullSHA256และshortphrasehashIDsที่ตรวจคำนวณจากlabelแล้วเท่านั้น;ยังตรวจfree-textตามเดิม. Manifest/ZIPentryhashตรวจในevidence/final-verification.jsonและoutput/topic-v07-archive-verification.json. ไม่ได้upload/commitข้อมูล;workspaceไม่มี.git

Actualnames/affiliationsทดสอบในbrowserโดยไม่capture/log. ก่อนส่งต่อควรใช้ZIPที่ตรวจแล้ว ไม่ใช้rawoutput/private/sourcebackup. HRcurrentaffiliationยังไม่ยืนยันและcareerยังprovisional
`);
put('10_KNOWN_LIMITATIONS.md',`
# Known limitations / outstanding work

1. Topic Analysis Validation PARTIAL:exactalias/phraseevidence/dedupตรวจผ่าน แต่relevance/centrality/negation/recall/precisionยังไม่ประเมิน. Fullabstractconceptอาจเป็นbackgroundหรือnegativecontext. Statisticalphraseบางส่วนอาจเป็นfragment/metadata/ชื่อพื้นที่;ไม่เรียกsemanticclustering
2. Dictionary${alias.dictionaryConcepts}conceptไม่ครอบคลุมทุกสาขาและparaphrases;${t.globalUnclassified}globalprojectsยังunclassified. Candidatephrasecountsไม่ใช่expertmeaningfulness. Coverageสูงไม่ใช่accuracy. Knownuncertainตัวอย่างใน06ยังรอexpertlabels
3. Classificationbaselineเดิมไม่ได้แก้;LSAcandidateอาจcross-domain. RuleAnchorแยกจากLSAและห้ามเรียกexpert-verified. Humanreviewscopeมี0หากไม่มีrecordจริง
4. Geography${g.withoutSiteCandidate}projectsยังไม่มีsiteevidence,${g.unknownLocationProjects}explicitambiguousprojectsUNKNOWN. AllmentionsUNVERIFIED;${g.unverifiedProjects}mentionprojectsไม่ใช่confirmedlocations. Heuristicguardsอาจตัดvalidmentionหรือพลาดcontext. ไม่ใช้personaddress/campuscentroid
5. Map BLOCKED_BOUNDARY_ASSET:มีgazetteer/licenses/provenanceแต่ไม่มีpolygons. Fallbacktables/barsพร้อม;หากต้องmapต้องหาlicensed/vettedassetก่อน ไม่เดาพิกัด
6. ชื่อ/สังกัดPRPMและearliestobservedcareerยังไม่HR-confirmed. Projectroleไม่ยืนยันทุกskill. Displayมีfallbackเดิมตามcoverage
7. Startupทำlocalindexก่อนlistenจึงต้องรอconsole/meta200;ทดสอบบนChrome1600px ไม่มีmobile/cross-browser/loadSLA. Topiccardsแสดงtop30 ส่วนที่เหลือเลือกจากdropdownครบ และdrilldownแสดงfirst12projects/10peopleต่อpageตามUI
8. Noexpertlabels→ExpertAccuracyNOT_RUN;productionNOT_READY. Internalflagไม่ใช่auth/RBAC. ActualrollbackrestoreNOT_RUNแต่sourcebackuphashตรวจครบ

ขั้นถัดไป:reviewตัวอย่างกระจาย12areasและunknownsโดยผู้เชี่ยวชาญ,สร้างlabeledsetเพื่อprecision/recall,ปรับvocabulary/phraseboundariesจากfeedback,ยืนยันHRและlocationdataกับเจ้าของข้อมูล,หาprovincegeometryหากต้องการmap. ไม่ทำproductionในรอบนี้
`);
put('11_ROLLBACK.md',`
# Rollback v0.7 → v0.6.2

Localbackupอยู่output/topic_geography_v07_review/baseline/rollback;source-hashes.jsonเก็บSHA256ต้นฉบับทุกไฟล์ที่สำรอง. ไม่รวมbackupในZIP. ตรวจbackuphashครบแล้ว แต่ไม่ได้restoreจริง (NOT_RUN) เพื่อคงระบบที่ส่งมอบ. Data/privateไม่แก้จึงไม่ต้องrestore

หยุดเฉพาะNodeapp8765ด้วยCtrl+Cในterminalที่รันอยู่ แล้วใช้PowerShell:

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$psureBackup = Join-Path (Get-Location) 'output\\topic_geography_v07_review\\baseline\\rollback'
$psureFiles = @('server.mjs','public/executive.js','public/style.css','README.md','master.md')
foreach ($psureFile in $psureFiles) {
  Copy-Item -LiteralPath (Join-Path $psureBackup $psureFile) -Destination (Join-Path (Get-Location) $psureFile) -Force
}
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

เปิดroot/metaตรวจdashboardVersionกลับv0.6.2. ไฟล์module/UI/assetsใหม่ไม่ถูกอ้างโดยserver/executiveเดิม จึงเก็บไว้ได้ไม่ต้องลบ. รัน70testsเดิมโดยใช้รายชื่อไฟล์tests/จากbaseline/source-hashes.json;ไม่รวมtests/topic-geography.test.mjsเมื่อrollbackเพราะเป็นchecksเฉพาะv0.7. ตรวจ10payloadhashเทียบbaseline/payload-hashes.json. อย่ารันbaseline-v07ซ้ำทับbackup (scriptป้องกันoverwrite). ไม่stop/deletecontainerหรือแก้production
`);
put('README.md',`
# PSURE Topic & Geography v0.7 Review

เริ่ม01_FINAL_REPORT.md →02_METHODOLOGY →03Themes/04ResearcherEvidence/05Geography/06ReviewSamples →07Tests/08Privacy/09Matching →10Limitations/11Rollback. JSONมีcounts/IDs/selectedsanitizedevidence;ไม่ใช่rawcorpusหรือpackageติดตั้งบนเครื่องใหม่

## เปิดระบบเดิม

~~~powershell
Set-Location 'D:\\docker-projects\\PSURE-Research-Intelligence'
$env:PSURE_INTERNAL_PRESENTATION='1'
node server.mjs
~~~

หากเปิดอยู่แล้วใช้http://127.0.0.1:8765instanceเดิม. รอconsoleURLและ/api/meta200ก่อนเริ่ม;โหลดlocalindexก่อนlisten. ไม่exportmetaเต็มเพราะมีlocalreviewtoken. โหมดภายในสำหรับtrustedlocalhostเท่านั้น

## Demo flow

Overview → StrategicเลือกFocusArea → Allpreliminaryscopeและ6Tabs → Themesดูcanonical/phrase/projectcounts → เลือกtopicดูsourcefield/project/role/career/actualcollaboration → KeyResearchersกรองtopic/career/role/affiliationตามสิทธิ์ → RuleAnchorเทียบscope/LSA → humanacceptedหากว่างแสดง0จริง → Geographyเลือกcontext/provinceดูcleanedexcerptและproject-locationpairs → ปิดInternalModeยืนยันprivacy → Network/Matchmaker/Teamเดิม

12FocusAreasเป็นUseCase01 ไม่ใช่ทั้งPSUREPhase2. แจ้งlexicalpreliminary/UNVERIFIED/HRและcareerข้อจำกัดก่อนสาธิต;ไม่อ้างaccuracy. รูปในscreenshotsปิดชื่อทั้งหมด;v0.7ไม่มีnamedcapture. PackagePSURE_Topic_Geography_v07_Review.zipอยู่rootและไม่รวมprivate/rawcorpus/sourcebackup/profile/credentials

ตรวจซ้ำnode --test --test-reporter=spec tests/*.test.mjsหลังHTTPreadyและcapabilityเปิด. ผลส่งมอบ92/92. Rollbackอ่าน11ก่อนคืน5sourcefiles;ไม่เปลี่ยนdata/private. Helperintegrate/baseline/refineเป็นdevelopmentscripts ไม่ใช่คำสั่งเปิดใช้และไม่ต้องรันซ้ำ
`);
fs.copyFileSync('master.md',`${dir}/master.md`);const newFiles=[...['lib/text-preparation.mjs','lib/topic-intelligence.mjs','lib/geographic-refinement.mjs','lib/strategic-intelligence.mjs','public/strategic-v07.js','assets/topics/concepts.json','tests/topic-geography.test.mjs'],...fs.readdirSync('scripts').filter(p=>p.includes('v07')).map(p=>'scripts/'+p)];fs.writeFileSync(`${dir}/evidence/change-inventory.json`,JSON.stringify({at:new Date().toISOString(),modifiedExisting:src.modifiedExisting,newSourceAndHelpers:newFiles,output:dir,baselineTestSourceUnchanged:true,dataPrivateUnchanged:true,noGitRepository:true},null,2));console.log('v0.7 reports generated from final 12-area comparison, geography, 92tests, Chrome and preservation evidence');
