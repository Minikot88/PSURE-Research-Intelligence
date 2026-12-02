// Versioned bilingual working vocabulary, independent of project IDs and benchmark membership.
const concept=(id,label,terms)=>({id,label,terms:terms.split('|')});
export const DOMAINS=[
 concept('food','อาหารมนุษย์ / Food','อาหาร|food|โภชนาการ|nutrition|เนื้อสัตว์|meat|milk|น้ำนม|ผลิตภัณฑ์นม|seafood|ผลไม้|fruit|ผัก|vegetable|rice grain|เมล็ดข้าว|ข้าวสาร|ทุเรียน|durian|มังคุด|mangosteen|มะม่วง|mango|ส้ม|citrus|เบเกอรี่|beverage|เครื่องดื่ม|ไข่ไก่|egg|ขนมปัง|bread|fish fillet|เนื้อปลา'),
 concept('agriculture','เกษตร / Agriculture','เกษตร|agricultur|crop|farming|สวนยาง|ยางพารา|rubber|ปาล์มน้ำมัน|oil palm|เพาะปลูก|ผลผลิตพืช'),
 concept('ocean','ทะเล / Ocean','ทะเล|มหาสมุทร|ชายฝั่ง|ocean|marine|coastal|coral|ปะการัง'),
 concept('climate','ภูมิอากาศ / Climate','ภูมิอากาศ|climate|carbon|คาร์บอน|greenhouse|ก๊าซเรือนกระจก'),
 concept('health','การแพทย์ / Health','การแพทย์|สุขภาพ|medical|clinical|patient|ผู้ป่วย|cancer|มะเร็ง|โรค|nursing|พยาบาล'),
 concept('aging','สูงวัย / Aging','ผู้สูงอายุ|สูงวัย|elderly|aging|ageing|older adult'),
 concept('education','การศึกษา / Education','การศึกษา|การเรียนการสอน|นักเรียน|นักศึกษา|education|student|curriculum|หลักสูตร'),
 concept('language','ภาษา / Language','ภาษา|แปลภาษา|language|translation|linguistic'),
 concept('peace','สันติภาพ / Peace','สันติภาพ|ขัดแย้ง|peace|conflict|ชายแดนใต้'),
 concept('halal','ฮาลาล / Halal','ฮาลาล|halal'),
 concept('tourism','ท่องเที่ยว / Tourism','ท่องเที่ยว|tourism|tourist|hospitality'),
 concept('creative','สร้างสรรค์ / Creative','เศรษฐกิจสร้างสรรค์|creative economy|design|ออกแบบ|cultural heritage|มรดกวัฒนธรรม'),
 concept('energy','พลังงาน / Energy','พลังงาน|energy|battery|แบตเตอรี่|solar|เซลล์แสงอาทิตย์|hydrogen|ไฮโดรเจน'),
 concept('cyber','ความมั่นคงไซเบอร์ / Cybersecurity','ไซเบอร์|cybersecurity|cyber security|network intrusion|การบุกรุกเครือข่าย|cryptograph|เข้ารหัส'),
 concept('materials','วัสดุ / Materials','วัสดุ|material|polymer|พอลิเมอร์|nanocomposite|นาโนคอมโพสิต'),
 concept('manufacturing','อุตสาหกรรม / Manufacturing','manufacturing|industrial|อุตสาหกรรม|โรงงาน|production line|สายการผลิต'),
];
export const METHODS=[
 concept('ai','AI / การเรียนรู้ของเครื่อง','ai|artificial intelligence|ปัญญาประดิษฐ์|machine learning|การเรียนรู้ของเครื่อง|deep learning|การเรียนรู้เชิงลึก|neural network|โครงข่ายประสาท|convolutional|random forest|support vector machine|computer vision|คอมพิวเตอร์วิทัศน์|image processing|image analysis|การประมวลผลภาพ|การวิเคราะห์ภาพ'),
 concept('sensor','เซนเซอร์ / Spectroscopy','sensor|เซนเซอร์|ตัวตรวจวัด|spectroscop|สเปกโทร|hyperspectral|near infrared|near-infrared|อินฟราเรด|electronic nose|จมูกอิเล็กทรอนิกส์|electronic tongue'),
 concept('iot','IoT / Automation','iot|internet of things|อินเทอร์เน็ตของสรรพสิ่ง|automation|อัตโนมัติ|robot|หุ่นยนต์'),
 concept('biotech','ชีวภาพ / Biotechnology','biotechnolog|เทคโนโลยีชีวภาพ|genomic|จีโนม|fermentation|หมัก|microbial|จุลินทรีย์'),
 concept('survey','สำรวจ / Social methods','survey|แบบสอบถาม|qualitative|เชิงคุณภาพ|interview|สัมภาษณ์'),
 concept('simulation','จำลอง / Simulation','simulation|จำลอง|finite element|ไฟไนต์เอลิเมนต์|computational fluid'),
];
export const OBJECTIVES=[
 concept('packaging','บรรจุภัณฑ์ / Packaging','บรรจุภัณฑ์|packaging|edible film|edible coating'),
 concept('quality','ตรวจคุณภาพ / Quality inspection','คุณภาพ|quality|inspection|ตรวจสอบ|classification|จำแนก|grading|คัดเกรด|คัดแยก|sorting|defect|ตำหนิ|ripeness|ความสุก|adulteration|ปลอมปน|non-destructive|nondestructive|ไม่ทำลาย|องค์ประกอบ|composition'),
 concept('productivity','ประสิทธิภาพการผลิต / Production','ประสิทธิภาพ|ผลิต|production|processing|process optimization|กระบวนการ|ผลผลิต|yield|productivity|efficiency|แปรรูป'),
 concept('safety','ความปลอดภัย / Safety','ปลอดภัย|safety|contamination|ปนเปื้อน|pathogen|เชื้อก่อโรค|foodborne'),
 concept('diagnosis','วินิจฉัย / Diagnosis','วินิจฉัย|diagnos|screening|คัดกรอง|รักษา|treatment'),
 concept('conservation','อนุรักษ์ / Conservation','อนุรักษ์|conservation|biodiversity|ความหลากหลายทางชีวภาพ|ฟื้นฟู|restoration'),
 concept('adaptation','ปรับตัว / Adaptation','ปรับตัว|adaptation|mitigation|ลดการปล่อย|ลดคาร์บอน'),
 concept('teaching','เรียนรู้ / Teaching','สอน|teaching|learning outcome|ผลสัมฤทธิ์|การเรียนรู้|curriculum|หลักสูตร'),
 concept('security','ความมั่นคง / Security','security|มั่นคง|intrusion|บุกรุก|attack|โจมตี|privacy|ความเป็นส่วนตัว'),
 concept('storage','กักเก็บ / Storage','กักเก็บ|storage|capacity|ความจุ|charging|ประจุ|electrode|ขั้วไฟฟ้า'),
];
export const CONTEXTS=[concept('animal_feed','อาหารสัตว์','อาหารสัตว์|animal feed|feed formulation|feed supplementation|feed intake'),concept('clinical_scale','แบบประเมินทางการศึกษา/คลินิก','แบบประเมิน|แบบวัด|questionnaire|psychometric|nursing student|นักศึกษาพยาบาล'),concept('translation','งานแปลภาษา','แปลภาษา|translation|language translation'),concept('human_food','อาหารมนุษย์โดยชัดแจ้ง','อาหารมนุษย์|human food|food safety|food quality|คุณภาพอาหาร|ความปลอดภัยอาหาร|ความปลอดภัยของอาหาร|food processing|แปรรูปอาหาร')];
const norm=s=>String(s??'').normalize('NFKC').toLowerCase();
export function occurrences(text,term,normalized=false){const s=normalized?text:norm(text),t=norm(term);let pos=-1,start=0;const found=[];while((pos=s.indexOf(t,start))>=0){start=pos+t.length;if(/^[a-z0-9 ]+$/.test(t)&&!t.endsWith('agricultur')&&t.length<5){if(/[a-z0-9]/.test(s[pos-1]||'')||/[a-z0-9]/.test(s[pos+t.length]||''))continue;}found.push(pos);if(found.length===3)break;}return found;}
export function detect(text,list){return list.filter(c=>c.terms.some(t=>occurrences(text,t).length));}
export function understand(query){const text=norm(query),domains=detect(text,DOMAINS),methods=detect(text,METHODS),objectives=detect(text,OBJECTIVES),contexts=detect(text,CONTEXTS);const exclusions=[];if(domains.some(x=>x.id==='food')&&(!contexts.some(x=>x.id==='animal_feed')||/ไม่รวม|exclude|excluding|not animal feed/.test(text)))exclusions.push('animal-feed-only');
 const primary=domains.length?domains:[];const required=[...primary.map(x=>({key:'domain:'+x.id,label:x.label,type:'domain',concept:x.id})),...methods.map(x=>({key:'method:'+x.id,label:x.label,type:'method',concept:x.id})),...objectives.map(x=>({key:'objective:'+x.id,label:x.label,type:'objective',concept:x.id}))];
 return {version:'contextual-lexical-v0.5',query,domains:domains.map(x=>x.id),technology:methods.map(x=>x.id),objectives:objectives.map(x=>x.id),applicationContext:contexts.map(x=>x.id),requiredExpertise:required,inclusion:'Domain plus specific method/objective evidence; transferable methods labelled separately',exclusion:exclusions,primaryConcepts:domains.map(x=>x.label),supportingConcepts:[...methods,...objectives].map(x=>x.label),expandedTerms:[...new Set([...domains,...methods,...objectives].flatMap(x=>x.terms))],recognized:required.length>0,limitations:'Deterministic working vocabulary; not semantic model/validated parsing; unrecognized intent remains partial'};
}
export const ALL_CONCEPTS=[...DOMAINS.map(x=>({...x,key:'domain:'+x.id,type:'domain'})),...METHODS.map(x=>({...x,key:'method:'+x.id,type:'method'})),...OBJECTIVES.map(x=>({...x,key:'objective:'+x.id,type:'objective'})),...CONTEXTS.map(x=>({...x,key:'context:'+x.id,type:'context'}))];
