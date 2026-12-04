import {presentationAsset} from './assets.mjs';import {PresentationNames,canonical} from './names.mjs';
import http from 'node:http';import fs from 'node:fs';import {ROOT,loadPopulation,populationSummary,csv,hash} from '../v09/population.mjs';
if(process.env.PSURE_POPULATION_STAGE!=='v09'||process.env.PSURE_PRESENTATION_EDITION!=='committee')throw Error('Staging requires explicit local committee configuration');
const {handler,committee,engine}=await import('../../server.mjs');
const {DisplayNames}=await import('../../lib/display-names.mjs'),{Affiliations}=await import('../../lib/affiliation.mjs');
const s=loadPopulation(),privateDir=ROOT+'/private/population_built_v09',names=new PresentationNames({enabled:committee.names.enabled}),affiliations=new Affiliations({enabled:committee.names.enabled,rows:csv(fs.readFileSync(privateDir+'/affiliations.csv','utf8'))});
for(const [name,expected]of Object.entries(s.audit.sourceHashes))if(hash(ROOT+'/private/source/'+name)!==expected)throw Error('Original source changed: rebuild and review staging');
for(const [name,expected]of Object.entries(s.audit.identityLookupHashes))if(hash(privateDir+'/'+name)!==expected)throw Error('Staging lookup integrity check failed');
// Separate namespace; source-derived lookup only. Never transfer names by a guessed legacy match.
committee.names.selected=names.selected.bind(names);committee.names.searchText=names.searchText.bind(names);committee.affiliations.selected=affiliations.selected.bind(affiliations);committee.affiliations.faculties=affiliations.faculties.bind(affiliations);
const asset=presentationAsset;
const nameManifest=JSON.parse(fs.readFileSync(ROOT+'/output/committee_v091_review/evidence/name-coverage.json'));if(hash(ROOT+'/private/researcher_names_v091/lookup.json')!==nameManifest.lookupHash)throw Error('Name lookup integrity failed');
const filterOnly=affiliations.matches.bind(affiliations);committee.affiliations.matches=(person,filter='all',query='')=>filterOnly(person,filter,'',names)&&canonical(query).split(' ').filter(Boolean).every(term=>canonical(names.searchText(person)+' '+(affiliations.selected(person)?.label||'')).includes(term));
const originalNetwork=committee.network.bind(committee);committee.network=(f={},resolve)=>originalNetwork({...f,q:canonical(f.q)},resolve);
const server=http.createServer(async(req,res)=>{const u=new URL(req.url,'http://127.0.0.1');if(!/^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host||'')){res.writeHead(403);return res.end('Localhost only');}const f=Object.fromEntries(u.searchParams),json=(x,status=200)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(x));};
 if(u.pathname==='/api/review')return json({error:'Staging is read only'},405);
 if(u.pathname==='/api/profile'&&!s.eligibleKeys.has(f.person))return json({error:'Person not in eligible staging identity pool'},404);
 if(u.pathname==='/api/population')return json(populationSummary(committee.selected(f)));
 const source=asset(u.pathname);if(source!==null){res.writeHead(200,{'Content-Type':u.pathname==='/'?'text/html; charset=utf-8':u.pathname.endsWith('.css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});return res.end(source);}
 const end=res.end.bind(res);res.end=function(chunk,...args){if(typeof chunk==='string'&&u.pathname.startsWith('/api/')){try{let d=JSON.parse(chunk);if(['/api/overview','/api/executive','/api/landscape'].includes(u.pathname)){d={...d,population:populationSummary(committee.selected(f))};if(u.pathname!=='/api/landscape')d={...d,externalMemberships:null,unresolvedKeys:null};}if(u.pathname==='/api/meta'){delete d.token;d={...d,uiVersion:'v0.9.2-staging',reviewWritable:false,staging:true,populationStatus:'PENDING_OWNER_APPROVAL'};}chunk=JSON.stringify(d);}catch{}}return end(chunk,...args);};await handler(req,res);
});
const port=Number(process.env.PSURE_STAGE_PORT||8769);if(port===8765)throw Error('Staging cannot replace baseline port');server.listen(port,'127.0.0.1',()=>console.log('PSURE v0.9.2 staging ready on localhost:'+port));


