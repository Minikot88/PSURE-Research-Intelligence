import fs from 'node:fs';const base=JSON.parse(fs.readFileSync('assets/topics/concepts.json'));const families=[
['agriculture','พืช สัตว์ และระบบการผลิตเกษตร',['FA01'],'natural-rubber oil-palm rice plant-disease aquaculture shrimp'],
['food-systems','อาหาร คุณภาพ และสารชีวภาพ',['FA02'],'food-safety food-quality food-packaging food-processing shelf-life food-fermentation probiotics antioxidants bioactive-compounds pathogens antimicrobial'],
['wellbeing','สุขภาวะและการส่งเสริมสุขภาพ',['FA03'],'mental-health social-wellbeing health-promotion'],
['elderly-care','การดูแลและคุณภาพชีวิตวัยสูงอายุ',['FA04'],'elderly-care'],
['medical-care','ชีวการแพทย์ การรักษา และการดูแล',['FA05'],'cancer diabetes cardiovascular rehabilitation telemedicine oral-health herbal-medicine'],
['ocean-life','ระบบนิเวศและทรัพยากรทะเล',['FA06'],'marine-ecosystems mangroves coral-reefs seagrass seaweed'],
['climate-carbon','ภูมิอากาศและการจัดการคาร์บอน',['FA07'],'carbon-footprint carbon-sequestration blue-carbon'],
['learning','การเรียนรู้ ภาษา และระบบการศึกษา',['FA08'],'digital-literacy learning-outcomes higher-education english-teaching active-learning blended-learning'],
['peace-society','สันติภาพ ความขัดแย้ง และสังคม',['FA09'],'peacebuilding social-inequality peace-process conflict-resolution social-participation'],
['creative-culture','ทุนวัฒนธรรมและเศรษฐกิจสร้างสรรค์',['FA11'],'cultural-heritage creative-economy cultural-capital entrepreneurship'],
['tourism-services','การท่องเที่ยวและบริการ',['FA12'],'sustainable-tourism community-tourism cultural-tourism'],
['materials-energy','วัสดุ พลังงาน และเทคโนโลยีการผลิต',[],'renewable-energy solar-energy biomass biodiesel hydrogen energy-storage nanomaterials nanoparticles polymer-composites biodegradable'],
['environment-water','น้ำและสิ่งแวดล้อม',[],'microplastics wastewater-treatment water-quality'],
['industrial-systems','โซ่อุปทานและระบบเศรษฐกิจ',[],'supply-chain circular-economy logistics']
];const roots=families.map(([id,label,areas])=>({id:'group-'+id,label,areas,relationship:'CURATED_ORGANIZING_RULE_NOT_EXPERT_HIERARCHY'})),mapping=new Map();for(const [id,,areas,ids]of families)for(const x of ids.split(' '))mapping.set(x,{parent:'group-'+id,areas});const domain=new Set(['tourism-research','climate-change','water-resources']),technology=new Set(['machine-learning','deep-learning','artificial-intelligence','computer-vision','internet-of-things']),methods=new Set(['image-processing','electrochemistry','randomized-trial']);const definitions=base.map(c=>({id:'concept-'+c.id,label:c.label,aliases:c.aliases,type:domain.has(c.id)?'RESEARCH_DOMAIN':technology.has(c.id)?'RESEARCH_TECHNOLOGY':methods.has(c.id)?'RESEARCH_METHOD':c.id==='older-adults'||c.id==='shrimp'?'POPULATION_OR_TARGET_GROUP':'RESEARCH_TOPIC',...(mapping.get(c.id)||{parent:'group-industrial-systems',areas:[]}),source:'assets/topics/concepts.json v0.7 explicit alias vocabulary'}));
const extra=[
['halal-domain','ฮาลาล / Halal',['ฮาลาล','ฮะลาล','หะลาล','halal'],'RESEARCH_DOMAIN','group-halal-products',['FA10']],
['halal-food','อาหารฮาลาล / Halal food',['อาหารฮาลาล','halal food','halal foods'],'RESEARCH_TOPIC','group-halal-products',['FA10','FA02']],
['halal-cosmetics','เครื่องสำอางฮาลาล / Halal cosmetics',['เครื่องสำอางฮาลาล','halal cosmetics','halal cosmetic'],'RESEARCH_TOPIC','group-halal-products',['FA10']],
['halal-tourism','การท่องเที่ยวฮาลาล / Halal tourism',['การท่องเที่ยวฮาลาล','halal tourism','muslim-friendly tourism','muslim friendly tourism'],'RESEARCH_TOPIC','group-halal-services',['FA10','FA12']],
['halal-certification','การรับรองและมาตรฐานฮาลาล / Halal certification',['การรับรองฮาลาล','มาตรฐานฮาลาล','halal certification','halal assurance','halal standard'],'RESEARCH_TOPIC','group-halal-assurance',['FA10']],
['halal-logistics','ห่วงโซ่อุปทานฮาลาล / Halal supply chain',['ห่วงโซ่อุปทานฮาลาล','halal supply chain','halal logistics'],'RESEARCH_TOPIC','group-halal-services',['FA10']],
['halal-authentication','การตรวจพิสูจน์ฮาลาล / Halal authentication',['ตรวจสอบฮาลาล','halal authentication','halal detection','halal traceability'],'RESEARCH_TOPIC','group-halal-assurance',['FA10']],
['halal-pharmaceutical','ยาฮาลาล / Halal pharmaceutical',['ยาฮาลาล','halal pharmaceutical'],'RESEARCH_TOPIC','group-halal-products',['FA10']],
['pls-sem','PLS-SEM / โมเดลสมการโครงสร้าง',['PLS-SEM','partial least squares structural equation','โมเดลสมการโครงสร้าง'],'RESEARCH_METHOD',null,[]],
['artificial-neural-network','โครงข่ายประสาทเทียม / Artificial neural network',['artificial neural network','artificial neural networks','โครงข่ายประสาทเทียม','โครงข่ายใยประสาทเทียม'],'RESEARCH_TECHNOLOGY',null,[]],
['southern-border','จังหวัดชายแดนภาคใต้ / Southern border provinces',['southern border provinces','จังหวัดชายแดนภาคใต้','ชายแดนใต้'],'GEOGRAPHIC_CONTEXT',null,[]],
['muslim-population','ประชากรมุสลิม / Muslim population',['มุสลิม','muslim population','muslim consumers'],'POPULATION_OR_TARGET_GROUP',null,[]],
['patients','ผู้ป่วย / Patients',['ผู้ป่วย','patients'],'POPULATION_OR_TARGET_GROUP',null,[]],
['quality-inspection','การตรวจสอบคุณภาพ / Quality inspection',['ตรวจสอบคุณภาพ','quality inspection'],'RESEARCH_OBJECTIVE',null,[]],
['efficiency-improvement','การเพิ่มประสิทธิภาพ / Efficiency improvement',['เพิ่มประสิทธิภาพ','efficiency improvement'],'RESEARCH_OBJECTIVE',null,[]],
['climate-adaptation','การปรับตัวต่อภูมิอากาศ / Climate adaptation',['ปรับตัวต่อการเปลี่ยนแปลงสภาพภูมิอากาศ','climate adaptation','climate change adaptation'],'RESEARCH_TOPIC','group-climate-carbon',['FA07']]
];for(const [id,label,aliases,type,parent,areas]of extra)definitions.push({id:'concept-'+id,label,aliases,type,parent,areas,source:'v0.8 curated explicit vocabulary; no project IDs or outcomes'});roots.push({id:'group-halal-products',label:'ผลิตภัณฑ์ฮาลาล',areas:['FA10']},{id:'group-halal-services',label:'บริการและห่วงโซ่คุณค่าฮาลาล',areas:['FA10']},{id:'group-halal-assurance',label:'มาตรฐานและการตรวจพิสูจน์ฮาลาล',areas:['FA10']});fs.mkdirSync('assets/concepts',{recursive:true});fs.writeFileSync('assets/concepts/taxonomy_v08.json',JSON.stringify({version:'typed-concepts-v0.8',types:['RESEARCH_DOMAIN','RESEARCH_TOPIC','RESEARCH_METHOD','RESEARCH_TECHNOLOGY','RESEARCH_OBJECTIVE','GEOGRAPHIC_CONTEXT','POPULATION_OR_TARGET_GROUP','OTHER_OR_UNCERTAIN'],roots,definitions},null,2));
