import fs from 'node:fs';
const generated=fs.readFileSync('scripts/capture-v091.mjs','utf8'),start=generated.indexOf('const click=selector=>');if(start<0)throw Error('Capture boundary changed');fs.writeFileSync('scripts/capture-v091.mjs',generated.slice(0,start)+fs.readFileSync('staging/v091/capture-body.txt','utf8'));
