// Đổi tờ hướng dẫn giáo viên (mo-phong/<bài>/index.md) thành HTML cho trang giao-vien/. Bỏ phần dành cho người viết mã.
const h = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const BO_MUC = /^(Nguồn|Kiểm lại)/;
const chu = (s) => h(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(“])\*(?!\s)(.+?)\*(?=[\s).,:;”]|$)/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/&lt;(\/?(?:sub|sup))&gt;/g, '<$1>').replace(/([A-Za-zλΔ])_([A-Za-z0-9]+)/g, '$1<sub>$2</sub>');
export function huongDan(md) {
  let s = md.replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^# .*\n/m, '').replace(/^<iframe.*\n/m, '');
  s = s.split(/^(?=## )/m).filter((m) => !BO_MUC.test(m.replace(/^## /, ''))).join('');
  // câu có lệnh chạy bài kiểm: bỏ từ đầu câu đó tới hết dòng
  s = s.split('\n').map((d) => { const i = d.indexOf('`node '); if (i < 0) return d; const k = Math.max(d.lastIndexOf('. ', i) + 1, 0); return d.slice(0, k).trimEnd(); }).filter((d) => !/^[-\s]*$/.test(d) || d === '').join('\n');
  s = s.replace(/^(Vẽ bằng|Cảnh 3D dùng|Quy trình thiết kế) .*$/gm, '').replace(/ ?Bài kiểm [^.\n]*\.(?=\s|$)/g, '');
  const ra = [], dong = s.split('\n'); let i = 0;
  const o = (d) => d.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.replace(/\\\|/g, '|').trim());
  while (i < dong.length) {
    const d = dong[i]; let m;
    if (!d.trim()) i++;
    else if ((m = /^(#{2,4}) (.*)/.exec(d))) { ra.push(`<h${m[1].length}>${chu(m[2])}</h${m[1].length}>`); i++; }
    else if (d.startsWith('|')) {
      const b = []; while (dong[i]?.startsWith('|')) b.push(o(dong[i++]));
      ra.push(`<div class="cuon-bang"><table><thead><tr>${b[0].map((x) => `<th>${chu(x)}</th>`).join('')}</tr></thead><tbody>${b.slice(2).map((r) => `<tr>${r.map((x) => `<td>${chu(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if ((m = /^(-|\d+\.) /.exec(d))) {
      const the = m[1] === '-' ? 'ul' : 'ol', re = the === 'ul' ? /^- / : /^\d+\. /, muc = [];
      while (i < dong.length && (re.test(dong[i]) || (/^\s{2,}\S/.test(dong[i]) && muc.length))) { if (re.test(dong[i])) muc.push(dong[i].replace(re, '')); else muc[muc.length - 1] += ' ' + dong[i].trim().replace(/^- /, ''); i++; }
      ra.push(`<${the}>${muc.map((x) => `<li>${chu(x)}</li>`).join('')}</${the}>`);
    } else { const p = []; while (dong[i]?.trim() && !/^(#{2,4} |\||- |\d+\. )/.test(dong[i])) p.push(dong[i++]); ra.push(`<p>${chu(p.join(' '))}</p>`); }
  }
  return ra.join('\n');
}
