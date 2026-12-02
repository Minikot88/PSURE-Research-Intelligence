import fs from 'node:fs';
const edit=(p,fn)=>{const s=fs.readFileSync(p,'utf8'),next=fn(s);if(next===s)throw Error('No edit '+p);fs.writeFileSync(p,next);};
edit('server.mjs',s=>s.replace("import {loadPresentationConfig", "import {committeeScope} from './lib/committee-scope.mjs';\nimport {loadPresentationConfig")
 .replace('export const handler =', 'export const committee = committeeScope(intelligenceV08);\nexport const handler =')
 .replace('{ ...p, ...displayNames.selected(p.person || p.id) }','{ ...p, ...displayNames.selected(p.person || p.id), ...(presentation.edition===\'committee\'?{affiliation:affiliations.selected(p.person||p.id)}:{}) }')
 .replace("edition:presentation.edition, features:","presentationVersion:'v0.8.2', classificationScope:presentation.edition==='committee'?'v0.8 context-supported; no area = all projects':'legacy/full compatibility; intelligence=2 for v0.8', edition:presentation.edition, features:")
 .replace("        if (f.intelligence === '2')",`        if(presentation.edition==='committee') {
          const allowed=f.names==='1'&&displayNames.enabled;
          if(['/api/overview','/api/executive'].includes(url.pathname))return json(committee.overview(f));
          if(url.pathname==='/api/strategic')return json(committee.focus(f));
          if(url.pathname==='/api/landscape')return json(committee.portfolio(f));
          if(url.pathname==='/api/researchers'){const d=committee.researchers(f,allowed);return d.denied?json({error:'Internal Presentation Mode required'},403):json(d);}
          if(url.pathname==='/api/explorer')return json(committee.explorer(f));
          if(url.pathname==='/api/geography')return json(committee.geography(f,allowed));
          if(url.pathname==='/api/topic-collaboration')return json(committee.collaboration(f,allowed));
          if(url.pathname==='/api/classification-evidence')return json(committee.classificationEvidence(f));
          if(['/api/network','/api/network-v06'].includes(url.pathname))return json(committee.network(f,id=>allowed?displayNames.searchText(id):null));
          if(url.pathname==='/api/profile')return json(committee.profile(f.person,f));
          if(url.pathname==='/api/classification-summary'){const p=committee.selected({...f,area:'',evidence:'context'}),mapped=p.filter(p=>!committee.classifier.unclassified.has(p.PSU_PROJECT_ID));return json({uniqueProjects:p.length,candidateProjects:mapped.length,noCandidate:p.length-mapped.length,classificationVersion:'v0.8'});}
        }
        if (f.intelligence === '2')`));
edit('public/app.js',s=>s.replace("area: $('#area').value, names:","area: $('#area').value, evidence: $('#sharedEvidence')?.value||'context', names:")
 .replace("if (view < 3) { await renderDashboard(view, { api, esc, n, showPerson, showProject, render });", "if (view < 3) { await renderDashboard(view, { api, esc, n, showPerson, showProject, render, committee:meta.edition==='committee' });")
 .replace("...(view === 1 ? { intelligence: 2 } : {})", "...(view < 3&&meta.edition==='committee'||view===1 ? { intelligence: 2 } : {})")
 .replace('โครงการหลักฐานเดิม','โครงการตามขอบเขตที่เลือก')
 .replace("$('#editionBadge').textContent=", "document.querySelector('#sharedEvidenceControl').hidden=meta.edition!=='committee';$('#sharedEvidence').onchange=render;$('#editionBadge').textContent=")
 .replace("'● COMMITTEE PRESENTATION'","'● COMMITTEE PRESENTATION · v0.8.2'"));
edit('public/index.html',s=>s.replace('</select></label><button id="apply">',`</select></label><label id="sharedEvidenceControl" hidden>ประเภทหลักฐาน<select id="sharedEvidence"><option value="context">v0.8 สอดคล้องตามบริบท (ค่าเริ่มต้น)</option><option value="partial">เกี่ยวข้องบางส่วน</option><option value="review">รอตรวจทาน</option><option value="insufficient">หลักฐานไม่พอในรายการเดิม</option><option value="unclassified">ยังไม่มีหมุดหมายรองรับ</option><option value="all">หลักฐานทั้งหมดสำหรับตรวจทาน</option><option value="accepted">คนตรวจ: ควรรวม</option><option value="rejected">คนตรวจ: ควรตัดออก</option><option value="uncertain">คนตรวจ: ยังไม่แน่ใจ</option><option value="anchor">Legacy Rule Anchor — เปรียบเทียบ</option><option value="lsa">Legacy LSA — เปรียบเทียบ</option></select></label><button id="apply">`)
 .replace('ข้อมูลโครงการวิจัยย้อนหลัง 5 ปีงบประมาณ พ.ศ. 2565–2569 จากระบบ PRPM ณ วันที่ 1 ธันวาคม 2569<br>ข้อมูลบุคลากรนับ','ข้อมูลบุคลากรนับ'));
edit('public/executive.js',s=>s.replace('<p class="data-scope">${esc(DATA_SCOPE_LABEL)}</p><div class="cards','<p class="scope-version">${h.committee?\'ผลจำแนก v0.8 · เลือกหมุดหมายใช้หลักฐานสอดคล้องตามบริบท; ไม่เลือกหมุดหมายแสดงทุกโครงการ\':\'Legacy classification สำหรับเปรียบเทียบ · Full prototype\'}</p><div class="cards')
 .replace('<p class="data-scope">${esc(DATA_SCOPE_LABEL)}</p><p class="muted">Community','<p class="muted">${h.committee?\'ผลจำแนก v0.8 · ขอบเขตเดียวกับภาพรวมและ Strategic Landscape\':\'Legacy classification สำหรับเปรียบเทียบ\'}</p><p class="muted">Community')
 .replace('ภาพรวม 12 Focus Areas · baseline เดิม','ภาพรวม 12 Focus Areas')
 .replace('ผลจำแนก v0.8 ดูหน้า Strategic Landscape; Matching/Team ใช้ baseline เดิม','${h.committee?\'v0.8 · ใช้ปี คณะ และประเภทหลักฐานเดียวกับทั้ง 3 เมนู\':\'Legacy classification · Full prototype\'}')
 .replace('anchor=650*a.anchors/max,review=650*a.review/max','anchor=650*(a.primary??a.anchors)/max,review=650*(a.secondary??a.review)/max')
 .replace('anchor ${a.anchors} review ${a.review}','หลัก ${a.primary??a.anchors} รอง ${a.secondary??a.review}')
 .replace('สีเข้ม: Rule anchor · สีอ่อน: LSA รอตรวจบริบท','${h.committee?\'สีเข้ม: วัตถุประสงค์หลัก · สีอ่อน: เกี่ยวข้องรอง (ประเภทหลักฐานอื่นแสดงยอดรวม)\':\'สีเข้ม: Legacy Rule anchor · สีอ่อน: Legacy LSA\'}')
 .replace('anchor=650*(a.primary??a.anchors)/max,review=650*(a.secondary??a.review)/max','anchor=650*(h.committee?Math.min(a.projects,a.primary||0):a.anchors)/max,review=650*(h.committee?Math.max(0,a.projects-(a.primary||0)):a.review)/max')
 .replace('แสดงจริง ${d.shownNodes} / ${d.totalPeople} nodes และ ${d.shownEdges} edges · ผ่านเกณฑ์ขั้นต่ำ ${d.qualifyingEdges} edges · isolated ${d.isolated} · unresolved memberships ${d.unresolvedMemberships}','แสดง ${d.shownNodes} จาก ${d.totalPeople} นักวิจัย · ${d.shownEdges} เส้นเชื่อมที่แสดง / ${d.totalEdges} คู่ทั้งหมด · ผ่านเกณฑ์ขั้นต่ำ ${d.qualifyingEdges} คู่ · ไม่มีผู้ร่วมในขอบเขตนี้ ${d.isolated} คน · สมาชิกที่ยังระบุกลุ่มบุคคลไม่ได้ ${d.unresolvedMemberships} รายการ')
 .replace("${identityHTML(p,esc)}</button>`","${identityHTML(p,esc)}</button>${p.affiliation?' · '+affiliationHTML(p,esc):''}`"));
edit('public/strategic-v08.js',s=>s.replace("states.set(key,s);if(!$('#showNames')", "if(h.committee)s.evidence=$('#sharedEvidence').value;states.set(key,s);if(!$('#showNames')")
 .replace('<p class="data-scope">${esc(DATA_SCOPE_LABEL)}</p>','')
 .replace("||'เลือกหมุดหมาย'","||'ทุกโครงการ'")
 .replace("if(!area){$('#portfolio').innerHTML='<div class=\"panel\">เลือกหมุดหมายเพื่อสำรวจข้อมูลจริง · การจับคู่โจทย์นอกหมุดหมายใช้ Matchmaker ได้</div>';return;}","if(!area&&!h.committee){$('#portfolio').innerHTML='<div class=\"panel\">เลือกหมุดหมายเพื่อสำรวจข้อมูลจริง</div>';return;}")
 .replace("s.evidence=$('#strategicEvidence').value;s.theme", "s.evidence=$('#strategicEvidence').value;if(h.committee)$('#sharedEvidence').value=s.evidence;s.theme")
 .replace("${esc(evidenceScopes.find(([id])=>id===s.evidence)[1])}","${esc(!area&&s.evidence==='context'&&h.committee?'ทุกโครงการ — ไม่จำกัดการจำแนก':evidenceScopes.find(([id])=>id===s.evidence)[1])}")
 .replace('PERSON_KEY ไม่ซ้ำ','นักวิจัยไม่ซ้ำ').replace('${esc(c)}</td>','${esc(presentationText(c))}</td>')
 .replace('โครงการมี site candidates','พบหลักฐานพื้นที่เบื้องต้น').replace('ยังไม่มี site evidence','ยังไม่พบหลักฐานพื้นที่').replace('พบ mention ใดๆ','พบข้อความกล่าวถึงพื้นที่'));
console.log('v0.8.2 committee routing/shared UI scope integrated; original algorithms/tests untouched');
