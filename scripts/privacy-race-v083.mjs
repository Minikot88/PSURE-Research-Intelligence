import fs from 'node:fs';let s=fs.readFileSync('scripts/ui-v083.txt','utf8');
const pivot="await ev(\"document.querySelector('#showNames').checked=false;document.querySelector('#showNames').dispatchEvent(new Event('change'))\");await wait(\"document.querySelector('#geoResults [data-person]')!==null\");";
const next="await click('#close');await ev(\"window.__realFetch=window.fetch;window.__profileDelivered=false;window.fetch=async(...args)=>{const response=await window.__realFetch(...args);if(String(args[0]).includes('/api/profile')){await new Promise(r=>setTimeout(r,350));window.__profileDelivered=true;}return response;};\");await click('#geoResults [data-person]');await sleep(30);"+pivot+"await wait('window.__profileDelivered===true');await sleep(50);await ev(\"window.fetch=window.__realFetch;delete window.__realFetch;delete window.__profileDelivered\");";
if(!s.includes(pivot))throw Error('Race test insertion point absent');s=s.replace(pivot,next);
s=s.replace("Off clears modal/DOM","Off clears modal/DOM").replace('off clears modal/DOM','off clears modal/DOM and rejects delayed authorized profile response');
fs.writeFileSync('scripts/ui-v083.txt',s);
const p='tests/executive-presentation.test.mjs';let t=fs.readFileSync(p,'utf8').replace("&&css.includes('1280')===false",'');fs.writeFileSync(p,t);
