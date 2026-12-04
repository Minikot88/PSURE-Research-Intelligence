export const affiliationLabel=record=>record?.affiliation?.label||'เปิด Internal Presentation Mode เพื่อดูข้อมูล';
export function affiliationHTML(record,esc){return `<span class="affiliation-value">${esc(affiliationLabel(record))}</span>`;}
export const affiliationNote='ข้อมูลสังกัดอ้างอิงจาก PRPM ยังไม่ใช่ต้นสังกัดปัจจุบันที่ยืนยันจาก HR';
