import {PresentationNames as BaseNames,stripTitles,canonical} from '../v091/names.mjs';
export {canonical};
const mixed=s=>s!==s.toLocaleUpperCase('en')&&s!==s.toLocaleLowerCase('en');
const upper=s=>/\p{L}/u.test(s)&&s===s.toLocaleUpperCase('en')&&s!==s.toLocaleLowerCase('en');
export function displayCase(text){const words=text.split(/\s+/),last=words.at(-1);return text.replace(/[\p{L}\p{M}]+/gu,(word,offset)=>{if(word.length===1)return word.toLocaleUpperCase('en');if(words.length>=3&&word===last&&offset+word.length===text.length&&/^(?:II|III|IV|V|VI|VII|VIII|IX|X)$/.test(word))return word;const chars=Array.from(word);return chars[0].toLocaleUpperCase('en')+chars.slice(1).join('').toLocaleLowerCase('en');});}
export function formatRecord(row){const original=row.DISPLAY_NAME||'';if(row.DISPLAY_NAME_LANGUAGE!=='en'||!upper(original))return {name:original,method:'UNCHANGED'};
 const matches=[...new Set((row.SEARCH_ALIASES||[]).map(s=>stripTitles(s)).filter(s=>mixed(s)&&s.toLocaleLowerCase('en')===original.toLocaleLowerCase('en')))];
 // Only casing from the same already-resolved source name is considered; no spelling/name matching across people.
 const uppercaseWords=s=>(s.match(/[\p{L}\p{M}]+/gu)||[]).filter(w=>w.length>1&&upper(w)).length;
 matches.sort((a,b)=>uppercaseWords(a)-uppercaseWords(b)||a.localeCompare(b,'en'));
 const source=matches[0],name=source||displayCase(original);if(canonical(name)!==canonical(original))return {name:original,method:'CASE_CHANGE_HELD_FOR_REVIEW'};
 return {name,method:source?'OBSERVED_MIXED_CASE':'DISPLAY_CASE_ONLY'};
}
export class PresentationNames extends BaseNames{
 constructor(options={}){super(options);this.formats=new Map([...this.records].map(([id,r])=>[id,formatRecord(r)]));}
 selected(person){const data=super.selected(person);if(!data.displayName)return data;const name=this.formats.get(person)?.name||data.displayName;return {...data,displayName:name,displayNameShort:name};}
}
