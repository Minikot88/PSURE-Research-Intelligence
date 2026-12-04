import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
export const CLOUD = process.env.VERCEL === '1' || process.env.PSURE_DEPLOYMENT === '1';
let snapshot;
export const ROOT=path.resolve(import.meta.dirname,'..');
export function csv(text){
 const rows=[];let row=[],s='',q=false;
 for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(q&&text[i+1]==='"'){s+='"';i++;}else q=!q;}else if(c===','&&!q){row.push(s);s='';}else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&text[i+1]==='\n')i++;row.push(s);if(row.some(Boolean))rows.push(row);row=[];s='';}else s+=c;}
 if(s||row.length){row.push(s);rows.push(row);}const h=rows.shift().map(x=>x.replace(/^\uFEFF/,''));return rows.map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]??''])));
}
// Cloud tables contain career categories only; the hidden compatibility alias is never an employment date.
export function read(name){if(CLOUD){snapshot ??= JSON.parse(gunzipSync(fs.readFileSync(path.join(ROOT,'deployment','snapshot.json.gz'))));if(!snapshot[name])throw Error('Missing deployment table: '+name);return name==='persons'?snapshot[name].map(p=>Object.defineProperty({...p},'EARLIEST_OBSERVED_PROFILE_DATE',{value:p.CAREER_STAGE_PROVISIONAL,enumerable:false})):snapshot[name];}return csv(fs.readFileSync(path.join(ROOT,'data',name+'.csv'),'utf8'));}
let privateNamePattern;
export function redactPrivateNames(text){if(privateNamePattern===undefined){const dir=path.join(ROOT,'private');const file=fs.existsSync(dir)&&fs.readdirSync(dir).find(x=>x.trim()==='PSURE_UseCase01_Display_Names_INTERNAL_ONLY.csv');const names=file?csv(fs.readFileSync(path.join(dir,file),'utf8')).map(x=>x.DISPLAY_NAME_TH).filter(x=>x&&x.length>5):[];privateNamePattern=names.length?new RegExp(names.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length).join('|'),'gu'):null;}return privateNamePattern?String(text).replace(privateNamePattern,'[ปกปิดชื่อในข้อความหลักฐาน]'):String(text);}
export const cancelled=p=>/ยกเลิก|ยุติ|cancel|terminat/i.test([p.PJ_STATUS_TH,p.PROJECT_STATUS_TH].join(' '));
export function career(date){if(['UNKNOWN_NO_HISTORY','EARLY_CAREER_CANDIDATE_UNVERIFIED','OVER_5Y_OBSERVED'].includes(date))return date;return !date||date>'2026-12-01'?'UNKNOWN_NO_HISTORY':date>='2021-12-01'?'EARLY_CAREER_CANDIDATE_UNVERIFIED':'OVER_5Y_OBSERVED';}
export function scrub(v){return String(v??'').replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,'[ปกปิดอีเมล]').replace(/(?:\d[ -]?){13}/g,'[ปกปิดเลขระบุตัวตน]').replace(/(?:\+66|0)[\d -]{8,14}\d/g,'[ปกปิดโทรศัพท์]').replace(/(?:STAFF_ID|USER_ID_CARD)\s*[:=]?\s*\S+/gi,'[ปกปิดรหัส]').replace(/(?:ที่อยู่|address)\s*[:：][^\n]*/gi,'[ปกปิดที่อยู่]');}
export function safeProject(p){return Object.fromEntries(['PSU_PROJECT_ID','FUND_BUDGET_YEAR','PJ_STATUS_TH','FACULTY_OWNER_TH','PROJECT_NAME_TH','PROJECT_NAME_EN','PROJECT_KEYWORD','PROJECT_ABSTRACT_TH','PROJECT_ABSTRACT_EN','TOTAL_BUDGET_REQ','TOTAL_BUDGET_REC'].map(k=>[k,redactPrivateNames(scrub(p[k]))]));}
