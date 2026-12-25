// Ô tìm bài, dùng ở mọi trang. Gõ có dấu hay không dấu đều được; gõ có dấu mà khớp thì chỉ lấy bài khớp dấu ("tụ" không ra "từ").
(() => {
  const hop = document.querySelector('.tim'), o = hop.querySelector('input'), ds = hop.querySelector('.tim-kq'), bao = hop.querySelector('.tim-bao'), goiY = hop.querySelector('.tim-goi'), loc = [...hop.querySelectorAll('[data-loai]')];
  const thuong = (s) => s.normalize('NFC').toLowerCase(), khong = (s) => thuong(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'), an = (s) => s.replace(/[&<"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '"': '&quot;' })[c]);
  let bai, loai = '';
  const tu = (s) => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const nap = async () => { if (bai) return; const r = await fetch('/tim.json'); if (!r.ok) throw r.status; bai = (await r.json()).map((b) => ({ ...b, co: [b.ten, `${b.chuDe} ${b.tu} ${b.lop.map((l) => 'lớp ' + l).join(' ')}`, `${b.hoi} ${b.ta}`].map((x) => [tu(thuong(x)), tu(khong(x))]) })); };
  // điểm: từ nằm ở tên bài đáng giá nhất, rồi tới chủ đề và từ khoá, cuối cùng là câu mô tả
  const cham = (b, q, dau) => { let t = 0; for (const x of q) { const i = b.co.findIndex((c) => c[dau ? 0 : 1].some((w) => w === x || (x.length > 1 && w.startsWith(x)))); if (i < 0) return 0; t += [9, 4, 1][i]; } const lien = q.join(' '); b.co.forEach((c, i) => { if (q.length > 1 && (' ' + c[dau ? 0 : 1].join(' ') + ' ').includes(' ' + lien)) t += [20, 10, 3][i]; }); if (t && b.co[0][dau ? 0 : 1].join(' ').startsWith(lien)) t += 8; return t; };
  const tim = (s) => { const xep = (q, dau) => bai.map((b) => [cham(b, q, dau), b]).filter(([d]) => d).sort((a, c) => c[0] - a[0]).map(([, b]) => b); const coDau = khong(s) !== thuong(s), kq = coDau ? xep(tu(thuong(s)), 1) : []; return kq.length ? kq : xep(tu(khong(s)), 0); };
  const ve = () => {
    const s = o.value.trim(), co = !!s || !!loai; goiY.hidden = co; ds.innerHTML = ''; bao.textContent = ''; if (!co || !bai) return;
    const het = s ? tim(s) : bai, kq = het.filter((b) => !loai || b.loai === loai);
    ds.innerHTML = kq.map((b) => `<li><a href="/${b.loai}/${b.ma}/"><img src="/anh/${b.ma}.jpg" width="1280" height="720" alt="" loading="lazy"><span><b>${an(b.ten)}</b><small>${b.loai === 'video' ? 'Video' : 'Thí nghiệm'}, lớp ${b.lop.join(', ')}</small></span></a></li>`).join('');
    const ten = loai === 'video' ? 'video' : loai ? 'thí nghiệm' : 'bài';
    bao.textContent = kq.length ? `${kq.length} ${ten}` : het.length ? `Không có ${ten} nào khớp. Bấm “Tất cả” để xem ${het.length} bài khớp.` : `Không có bài nào khớp “${s}”. Em thử một từ ngắn hơn, ví dụ “lực” hay “điện”.`;
  };
  const mo = async () => { hop.showModal(); o.focus(); o.select(); try { await nap(); ve(); } catch { bao.textContent = 'Chưa tải được danh sách bài. Kiểm tra mạng rồi mở lại ô này.'; } };
  document.querySelectorAll('[data-tim]').forEach((n) => n.addEventListener('click', mo));
  addEventListener('keydown', (e) => { if (e.key === '/' && !hop.open && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); mo(); } });
  o.addEventListener('input', ve); hop.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ds.querySelector('a')?.click(); });
  loc.forEach((n) => n.addEventListener('click', () => { loai = n.dataset.loai; loc.forEach((x) => x.setAttribute('aria-pressed', x === n)); ve(); }));
  goiY.addEventListener('click', (e) => { const n = e.target.closest('button'); if (n) { o.value = n.textContent; ve(); o.focus(); } });
  hop.addEventListener('click', (e) => { if (e.target === hop || e.target.closest('.dong')) hop.close(); });
})();
