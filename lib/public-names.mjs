export const publicNameQuery=value=>String(value||'').normalize('NFKC').replace(/^(?:(?:Prof|Dr|Mr|Mrs|Ms)\.\s*)+/i,'').trim().toLocaleLowerCase('en').replace(/\s+/g,' ');
export class PublicNames {
 constructor(rows){this.enabled=true;this.records=new Map(rows.map(r=>[r.PERSON_KEY,r]));}
 selected(id){const r=this.records.get(id);return r?.DISPLAY_NAME?{displayName:r.DISPLAY_NAME,displayNameShort:r.DISPLAY_NAME,displayNameLanguage:r.DISPLAY_NAME_LANGUAGE,displayNameStatus:r.DISPLAY_NAME_STATUS}:{displayNameStatus:'PERSON_KEY_FALLBACK',displayNameMessage:'ยังไม่มีชื่อที่ยืนยันได้'};}
 searchText(id){return publicNameQuery(id+' '+(this.records.get(id)?.DISPLAY_NAME||''));}
}
