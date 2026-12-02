import fs from 'node:fs';
import {ROOT,csv,read} from '../lib/data.mjs';
import {DisplayNames} from '../lib/english-display-names.mjs';
// Public English names explicitly authorized by the user. Export no other fields.
const source=csv(fs.readFileSync(`${ROOT}/private/PSURE_Display_Names_EN_INTERNAL_ONLY.csv`,'utf8'));
const resolver=new DisplayNames({enabled:true,rows:source});
const rows=read('persons').flatMap(({PERSON_KEY})=>{
 const selected=resolver.selected(PERSON_KEY);
 return selected.displayNameStatus==='SINGLE_OBSERVED_NAME' ? [{PERSON_KEY,DISPLAY_NAME_EN:selected.displayName,DISPLAY_NAME_STATUS:'SINGLE_OBSERVED_NAME'}] : [];
});
fs.mkdirSync(`${ROOT}/deployment`,{recursive:true});
fs.writeFileSync(`${ROOT}/deployment/english-names.json`,JSON.stringify(rows));
console.log(`Public English names: ${rows.length}; ambiguous/missing names withheld`);
