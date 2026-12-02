import fs from 'node:fs';
const old=fs.readFileSync('scripts/capture-committee-v082.mjs','utf8'),head=old.slice(0,old.indexOf('await wait("document.querySelectorAll'));
fs.writeFileSync('scripts/capture-v083.mjs',head.replaceAll('committee_v082_review','executive_dashboard_v083_review').replaceAll('committee-v082-committee','executive-v083-final').replaceAll('--window-size=1600,1100','--window-size=1600,900')+fs.readFileSync('scripts/ui-v083.txt','utf8'));
