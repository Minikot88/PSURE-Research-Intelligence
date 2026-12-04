import fs from 'node:fs';
import {handler,committee} from '../server.mjs';
import {ROOT} from './data.mjs';
import {publicNameQuery} from './public-names.mjs';
const population=JSON.parse(fs.readFileSync(`${ROOT}/deployment/population-summary.json`,'utf8'));
const originalMatches=committee.affiliations.matches.bind(committee.affiliations);
committee.affiliations.matches=(id,filter='all',query='',names)=>originalMatches(id,filter,'',names)&&publicNameQuery(query).split(' ').filter(Boolean).every(t=>publicNameQuery(names.searchText(id)+' '+(committee.affiliations.selected(id)?.label||'')).includes(t));
const network=committee.network.bind(committee);committee.network=(f={},resolve)=>network({...f,q:publicNameQuery(f.q)},resolve);
function summary(projects){
 const ids=new Set(projects.map(p=>p.PSU_PROJECT_ID)),statuses={Y_PRESENT:0,N_ONLY:0,UNKNOWN:0,MIXED_Y_N:0,IDENTITY_REVIEW:0},nationality={THAI:0,FOREIGN:0,UNKNOWN_REVIEW:0},career={};let identifierGroups=0,eligibleY=0,identityReviewMembershipRows=0,identityReviewExcludedFromY=0;
 for(const row of population.groups){const memberships=row.memberships.filter(r=>ids.has(r.project));if(!memberships.length)continue;identifierGroups++;const y=memberships.some(r=>r.y),n=memberships.some(r=>r.n),status=y?'Y_PRESENT':n?'N_ONLY':'UNKNOWN';statuses[status]++;if(y&&n)statuses.MIXED_Y_N++;if(row.review){statuses.IDENTITY_REVIEW++;identityReviewMembershipRows+=memberships.reduce((s,r)=>s+r.count,0);}if(y){if(row.review){identityReviewExcludedFromY++;continue;}eligibleY++;nationality[row.nationality]++;career[row.career]=(career[row.career]||0)+1;}}
 return {...population.labels,projects:ids.size,identifierGroups,statuses,eligibleY,identityReviewMembershipRows,identityReviewExcludedFromY,nationality,career,missingIdentityMembershipRows:population.missing.filter(r=>ids.has(r.project)).reduce((s,r)=>s+r.count,0)};
}
export default async function cloudHandler(req,res){
 const u=new URL(req.url,'https://psure.example'),f=Object.fromEntries(u.searchParams);
 if(u.pathname==='/api/population'){res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});return res.end(JSON.stringify(summary(committee.selected(f))));}
 const end=res.end.bind(res);res.end=function(chunk,...args){if(typeof chunk==='string'&&u.pathname.startsWith('/api/')){let d;try{d=JSON.parse(chunk);}catch{}if(d){if(['/api/overview','/api/executive','/api/landscape'].includes(u.pathname)){d={...d,population:summary(committee.selected(f))};if(u.pathname!=='/api/landscape')d={...d,externalMemberships:null,unresolvedKeys:null};}if(u.pathname==='/api/meta')d={...d,uiVersion:'v0.9.2',reviewWritable:false,publicEnglishNames:false,populationStatus:'PENDING_OWNER_APPROVAL'};chunk=JSON.stringify(d);}}return end(chunk,...args);};
 if(u.pathname==='/api/profile'&&!committee.e.persons.some(p=>p.PERSON_KEY===f.person)){res.writeHead(404,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:'Person not in eligible identity pool'}));}
 return handler(req,res);
}
