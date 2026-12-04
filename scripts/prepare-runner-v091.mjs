import fs from 'node:fs';
let text=fs.readFileSync('staging/v09/run.mjs','utf8');text=text.replace("from './population.mjs'","from '../v09/population.mjs'");text="import {presentationAsset} from './assets.mjs';import {PresentationNames,canonical} from './names.mjs';\n"+text;
text=text.replace("names=new DisplayNames({enabled:committee.names.enabled,rows:csv(fs.readFileSync(privateDir+'/display_names.csv','utf8'))})","names=new PresentationNames({enabled:committee.names.enabled})");
const a=text.indexOf('function asset(url)'),b=text.indexOf('const server=http.createServer',a);if(a<0||b<0)throw Error('Source runner boundary changed');text=text.slice(0,a)+`const asset=presentationAsset;
const nameManifest=JSON.parse(fs.readFileSync(ROOT+'/output/committee_v091_review/evidence/name-coverage.json'));if(hash(ROOT+'/private/researcher_names_v091/lookup.json')!==nameManifest.lookupHash)throw Error('Name lookup integrity failed');
const filterOnly=affiliations.matches.bind(affiliations);committee.affiliations.matches=(person,filter='all',query='')=>filterOnly(person,filter,'',names)&&canonical(query).split(' ').filter(Boolean).every(term=>canonical(names.searchText(person)+' '+(affiliations.selected(person)?.label||'')).includes(term));
const originalNetwork=committee.network.bind(committee);committee.network=(f={},resolve)=>originalNetwork({...f,q:canonical(f.q)},resolve);
`+text.slice(b);
text=text.replace("u.pathname==='/'?'text/html; charset=utf-8':'text/javascript; charset=utf-8'","u.pathname==='/'?'text/html; charset=utf-8':u.pathname.endsWith('.css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8'");
text=text.replace("uiVersion:'v0.9-staging'","uiVersion:'v0.9.1-staging'").replace('approved staging identity pool','eligible staging identity pool').replace('PSURE v0.9 staging ready','PSURE v0.9.1 staging ready');fs.writeFileSync('staging/v091/run.mjs',text);

