import {safeProject,scrub,redactPrivateNames} from './data.mjs';
// Opt-in, additive display projections. No classifier, scope or extraction decisions are changed.
export function geographyPresentation(model,f,authorized){
 const d=model.geography(f,authorized),projects=model.selected(f),scopeIds=new Set(projects.map(p=>p.PSU_PROJECT_ID)),contexts=['RESEARCH_SITE','DATA_COLLECTION_SITE','BENEFICIARY_AREA'];
 const selectedRows=model.geo.rows.filter(r=>scopeIds.has(r.projectId)&&(f.context==='ALL'||(f.context?r.context===f.context:contexts.includes(r.context)))&&(!f.province||String(r.provinceId)===f.province)&&(!f.location||r.locationId===f.location)),ids=new Set(selectedRows.map(r=>r.projectId)),groups=new Map();
 for(const r of model.e.relations)if(ids.has(r.PSU_PROJECT_ID)){if(!groups.has(r.PERSON_KEY))groups.set(r.PERSON_KEY,new Set());groups.get(r.PERSON_KEY).add(r.PSU_PROJECT_ID);}
 const rows=[...groups].map(([person,ids])=>({person,projects:ids.size,topics:[...new Set([...ids].flatMap(id=>model.topics.relevant(id,f.area).map(c=>c.label)))].slice(0,3),evidence:[...ids].map(id=>({projectId:id,title:safeProject(model.e.byId.get(id)).PROJECT_NAME_TH||safeProject(model.e.byId.get(id)).PROJECT_NAME_EN})),...(authorized?{...model.names.selected(person),affiliation:model.affiliations.selected(person)}:{})})).sort((a,b)=>b.projects-a.projects||a.person.localeCompare(b.person));
 const size=10,page=Math.min(Math.max(1,Math.floor(+f.peoplePage||1)),Math.max(1,Math.ceil(rows.length/size)));
 return {...d,presentation:{version:'display-v0.8.3',researchers:{page,pageSize:size,total:rows.length,rows:rows.slice((page-1)*size,page*size)},projectTitles:Object.fromEntries([...new Set(d.evidence.map(e=>e.projectId))].map(id=>{const p=safeProject(model.e.byId.get(id));return [id,p.PROJECT_NAME_TH||p.PROJECT_NAME_EN||id]})),boundaryStatus:'NOT_AVAILABLE_VERIFIED_BOUNDARY; province charts and tables only'}};
}
export function profilePresentation(model,person,f,authorized){
 const d=model.profile(person,f),r=model.allResearchers(f).find(r=>r.person===person),projects=new Set(d.evidence.map(e=>e.project.PSU_PROJECT_ID)),collaborators=new Map();
 for(const relation of model.e.relations)if(relation.PERSON_KEY!==person&&projects.has(relation.PSU_PROJECT_ID)){if(!collaborators.has(relation.PERSON_KEY))collaborators.set(relation.PERSON_KEY,new Set());collaborators.get(relation.PERSON_KEY).add(relation.PSU_PROJECT_ID);}
 return {...d,presentation:{version:'display-v0.8.3',topics:r?.topicEvidence||[],roles:{lead:r?.lead||0,collaborator:r?.collaborator||0},methods:r?.methodTechnologyEvidence||[],collaborators:[...collaborators].map(([person,ids])=>({person,projects:[...ids],count:ids.size,...(authorized?{...model.names.selected(person),affiliation:model.affiliations.selected(person)}:{})})).sort((a,b)=>b.count-a.count||a.person.localeCompare(b.person)).slice(0,10),totalCollaborators:collaborators.size}};
}
