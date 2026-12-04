import {registerHooks} from 'node:module';import fs from 'node:fs';
if(process.env.PSURE_POPULATION_STAGE!=='v09')throw Error('Explicit PSURE_POPULATION_STAGE=v09 required');
if(process.env.VERCEL==='1'||process.env.PSURE_DEPLOYMENT==='1')throw Error('Staging cannot use cloud runtime');
const target=new URL('../../lib/data.mjs',import.meta.url).href,adapter=new URL('./population.mjs',import.meta.url).href;
registerHooks({load(url,context,next){if(url!==target)return next(url,context);let source=fs.readFileSync(new URL(url),'utf8');const start=source.indexOf('export function read(name)'),end=source.indexOf('\nlet privateNamePattern;',start);if(start<0||end<0)throw Error('Data adapter boundary changed; do not patch source');source=`import {stageTable} from ${JSON.stringify(adapter)};\n`+source.slice(0,start)+'export function read(name){return stageTable(name); }'+source.slice(end);return {format:'module',source,shortCircuit:true};}});
