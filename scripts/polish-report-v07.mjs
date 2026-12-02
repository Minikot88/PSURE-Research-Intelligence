import fs from 'node:fs';const p='scripts/report-v07.mjs';fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace('全部PASS','ผ่านทั้งหมด'));
