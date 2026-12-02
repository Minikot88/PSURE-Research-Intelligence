import fs from 'node:fs';
const edit=(p,fn)=>fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8')));
edit('public/ui-kit.js',s=>s.replace('style="width:${Math.max(0,Math.min(100,r.count/max*100))}%;background:${r.color||color};"','data-bar-percent="${Math.max(0,Math.min(100,r.count/max*100))}" data-bar-color="${r.color||color}"'));
edit('public/strategic-executive.js',s=>s.replace('style="--focus-color:${colorFor(a.FOCUS_AREA_ID)}"','data-focus-color="${colorFor(a.FOCUS_AREA_ID)}"').replace('style="width:${covered}%"','data-bar-percent="${covered}"'));
edit('public/executive-dashboard.js',s=>s.replace('style="background:${colors[i%colors.length]}"','data-community-color="${colors[i%colors.length]}"'));
edit('public/index.html',s=>s.replace('ฐานข้อมูลเต็มนับโครงการไม่ซ้ำและบุคคลที่เชื่อมโยงได้ ก่อนใช้ตัวกรอง จำนวนฐานข้อมูลแสดงที่หน้า Overview','ฐานข้อมูลเต็ม <span id="baseProjectCount">กำลังอ่านข้อมูล</span> โครงการ · <span id="basePersonCount">กำลังอ่านข้อมูล</span> บุคคลที่เชื่อมโยงได้ (ก่อนใช้ตัวกรอง)'));
edit('public/app.js',s=>s.replace("}; await render(); } catch (e)","}; await render();api('executive',{area:'',year:'',faculty:'',evidence:'context'}).then(d=>{$('#baseProjectCount').textContent=n(d.projects);$('#basePersonCount').textContent=n(d.persons);}).catch(()=>{}); } catch (e)"));
fs.appendFileSync('public/executive.css','\nsmall{letter-spacing:normal}.bar-fill{min-height:9px}.barrow{min-height:22px}\n');
console.log('CSP-safe CSSOM visual decoration; no CSP relaxation or analytics changes');
