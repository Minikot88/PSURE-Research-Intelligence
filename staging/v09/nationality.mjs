// Local source-value normalization only. No person names, identifiers, identifier length or network inference.
export const cleanNationality=value=>String(value??'').normalize('NFKC').trim().replace(/\s+/gu,' ').toLowerCase();
const aliases=new Map();
const add=(canonical,values)=>{for(const value of values)aliases.set(cleanNationality(value),canonical);};
for(const locale of ['en','th']){const labels=new Intl.DisplayNames([locale],{type:'region'});for(let a=65;a<=90;a++)for(let b=65;b<=90;b++){const code=String.fromCharCode(a,b),label=labels.of(code);if(label&&label!==code)add(code,[label]);}}
add('TH',['ไทย','Thai','Thailand']);
add('LR',['Liberian','Liberian Nationalities']);add('LK',['Sri Lankan','SRILANKAN']);add('RS',['Serbian']);
add('BD',['Bangladeshi','บังคลาเทศ','บังกลาเทศ']);add('IR',['Iranian']);add('EG',['Egyptian']);add('IN',['Indian']);
add('DE',['German','เยอรมัน']);add('PH',['Filipino','ฟิลิปปินส์']);add('GB',['British','English','อังกฤษ','UK']);
add('AU',['Australian','ออสเตรเลียน']);add('PK',['Pakistani']);add('NG',['Nigerian']);add('MY',['Malaysian']);
add('ID',['Indonesian']);add('MM',['Burmese','พม่า','เมียนมา']);add('TR',['Turkish']);add('CN',['Chinese']);
add('CH',['Swiss']);add('GR',['Greek','กรีก']);add('DZ',['algerienne','Algerian']);add('US',['American','USA','US','อเมริกัน']);
add('JO',['Jordanian']);add('KOREA_UNSPECIFIED',['Korean','Korea','เกาหลี']);add('KR',['เกาหลีใต้']);
const missing=new Set(['','-','–','—','?','null','none','n/a','ไม่ระบุ','ไม่ทราบ','ไม่มี']);
export function nationalityValue(value){const text=cleanNationality(value);if(missing.has(text))return {classification:'UNKNOWN',canonical:[],reason:'MISSING_SOURCE_VALUE'};
 const direct=aliases.get(text);if(direct)return {classification:direct==='TH'?'THAI':'FOREIGN',canonical:[direct],reason:'EXACT_COUNTRY_OR_EXPLICIT_DEMONYM_ALIAS'};
 const parts=text.split(/\s*(?:,|\/|;|\band\b|และ)\s*/u).filter(Boolean);if(parts.length>1){const mapped=parts.map(p=>aliases.get(p));if(mapped.every(Boolean)){const canonical=[...new Set(mapped)].sort();return {classification:canonical.includes('TH')?'THAI':'FOREIGN',canonical,reason:canonical.includes('TH')?'EXPLICIT_DUAL_THAI_PROVISIONAL':'EXPLICIT_MULTIPLE_NON_THAI_VALUES'};}}
 return {classification:'REVIEW',canonical:[],reason:'UNCONFIRMED_SOURCE_LABEL'};
}
export function classifyNationality(rows){const values=[...new Set(rows.map(r=>cleanNationality(r.USER_NATIONALITY)))].map(nationalityValue).filter(v=>v.classification!=='UNKNOWN');if(!values.length)return 'UNKNOWN';if(values.some(v=>v.classification==='REVIEW'))return 'REVIEW';if(values.every(v=>v.classification==='THAI'))return 'THAI';if(new Set(values.map(v=>JSON.stringify(v.canonical))).size>1)return 'REVIEW';return values[0].classification;}
