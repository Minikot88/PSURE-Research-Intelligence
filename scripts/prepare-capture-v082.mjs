import fs from 'node:fs';
const old=fs.readFileSync('scripts/capture-committee-v081.mjs','utf8'),head=old.slice(0,old.indexOf('await wait("document.querySelectorAll'));
fs.writeFileSync('scripts/capture-committee-v082.mjs',head.replaceAll('committee_presentation_v081_review','committee_v082_review').replaceAll('committee-v081-committee','committee-v082-committee')+fs.readFileSync('scripts/ui-committee-v082.txt','utf8'));
