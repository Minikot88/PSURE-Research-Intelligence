import {StrategicV08} from './strategic-v08.mjs';
import {normalizeIdentitySearch} from './display-names.mjs';
import {safeProject,career,scrub} from './data.mjs';
import {createHash} from 'node:crypto';

// A presentation selection adapter. Classifier records, matching and legacy instances are read-only.
export function committeeScope(model){
 const scoped=Object.create(model),engine=model.e;
 scoped.selected=function(f={}){
  if(f.area||(f.evidence&&f.evidence!=='context'))return StrategicV08.prototype.selected.call(this,f);
  let projects=engine.filtered({...f,area:''});
  if(f.theme)projects=projects.filter(p=>this.topics.has(p.PSU_PROJECT_ID,f.theme,f.area));
  return projects;
 };
 const legacyScope=StrategicV08.prototype.scope;
 scoped.scope=function(f={}){const ids=new Set(this.selected(f).map(p=>p.PSU_PROJECT_ID)),people=new Set(engine.relations.filter(r=>ids.has(r.PSU_PROJECT_ID)).map(r=>r.PERSON_KEY)),fingerprint=set=>createHash('sha256').update(JSON.stringify([...set].sort())).digest('hex');return {...legacyScope.call(this,f),selectionVersion:'committee-v0.8.2',projectSetHash:fingerprint(ids),personSetHash:fingerprint(people),evidence:!f.area&&(!f.evidence||f.evidence==='context')?'all-projects':f.evidence||'context',classificationVersion:'v0.8'};};
 scoped.portfolio=function(f={}){return {...StrategicV08.prototype.portfolio.call(this,f),scope:this.scope(f)};};
 const filteredEngine=f=>{const e=Object.create(engine);e.filtered=()=>scoped.selected(f);return e;};
 scoped.network=function(f={},resolveName=()=>null){const landscape=Object.create(model.legacy);landscape.e=filteredEngine(f);return {...landscape.network({...f,q:normalizeIdentitySearch(f.q)},resolveName),scope:this.scope(f)};};
 scoped.focus=function(f={}){return engine.areas.map(a=>{const selected={...f,area:a.FOCUS_AREA_ID},p=this.selected(selected),ids=new Set(p.map(x=>x.PSU_PROJECT_ID)),rows=this.classifier.rows.filter(r=>r.area===a.FOCUS_AREA_ID&&ids.has(r.projectId));return {...a,projects:ids.size,persons:new Set(engine.relations.filter(r=>ids.has(r.PSU_PROJECT_ID)).map(r=>r.PERSON_KEY)).size,primary:rows.filter(r=>r.relation==='PRIMARY_RESEARCH_OBJECTIVE').length,secondary:rows.filter(r=>r.relation==='SECONDARY_RELEVANCE').length,classificationVersion:'v0.8',evidence:f.evidence||'context'};});};
 scoped.overview=function(f={}){const d=engine.overview.call(filteredEngine(f),f),net=engine.network.call(filteredEngine(f),f,engine.persons.length);return {...d,scope:this.scope(f),faculties:d.faculties.sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label)),focus:this.focus(f),network:{people:net.totalPeople,edges:net.totalEdges,isolates:net.isolated}};};
 scoped.geography=function(f={},authorized=false){const g=StrategicV08.prototype.geography.call(this,f,authorized);
  // The v0.8 geographic method omits the authorized argument in its inherited call.
  // Attach the existing resolver here, without altering extraction or the legacy method.
  g.people=g.people.map(p=>authorized?{...p,affiliation:this.affiliations.selected(p.person)}:p);
  const scopeIds=new Set(this.selected(f).map(p=>p.PSU_PROJECT_ID)),source=this.geo.rows.filter(r=>scopeIds.has(r.projectId)),contexts=['RESEARCH_SITE','DATA_COLLECTION_SITE','BENEFICIARY_AREA'];
  const selectedIds=new Set(source.filter(r=>(f.context==='ALL'||(f.context?r.context===f.context:contexts.includes(r.context)))&&(!f.province||String(r.provinceId)===f.province)&&(!f.location||r.locationId===f.location)).map(r=>r.projectId));
  g.focusDistribution=engine.areas.map(a=>({area:a.FOCUS_AREA_ID,label:a.FOCUS_AREA_TH_WORKING_LABEL,projects:this.selected({...f,area:a.FOCUS_AREA_ID}).filter(p=>selectedIds.has(p.PSU_PROJECT_ID)).length})).filter(a=>a.projects);
  return g;
 };
 scoped.profile=function(person,f={}){const ids=new Set(this.selected(f).map(p=>p.PSU_PROJECT_ID)),relations=engine.relations.filter(r=>r.PERSON_KEY===person&&ids.has(r.PSU_PROJECT_ID)),topics={};for(const a of engine.areas){const n=new Set(relations.filter(r=>this.classifier.record(r.PSU_PROJECT_ID,a.FOCUS_AREA_ID)?.status==='CONTEXT_SUPPORTED_CANDIDATE').map(r=>r.PSU_PROJECT_ID)).size;if(n)topics[a.FOCUS_AREA_ID]=n;}return {person,career:career(this.personMap.get(person)?.EARLIEST_OBSERVED_PROFILE_DATE),scope:this.scope(f),evidence:relations.map(r=>({role:r.RESEARCH_ROLES,project:safeProject(engine.byId.get(r.PSU_PROJECT_ID))})),topics,classificationVersion:'v0.8'};};
 return scoped;
}
