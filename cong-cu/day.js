// Sợi dây hai đầu cố định: giải phương trình sóng bằng sai phân (c·dt = dx nên sóng truyền đúng dạng),
// thêm cản nhỏ theo vận tốc và theo độ cong để dây lặng dần về bụng sóng cơ bản.
// Lời mời đứng ngay trên dây, từng chữ nhấp nhô theo sóng; hạt tròn làm dấu chấm câu.
(() => {
  const o = document.querySelector('.day'), cv = o.querySelector('canvas'), g = cv.getContext('2d'), hat = o.querySelector('.hat');
  const N = 240, Y0 = 110, loi = o.querySelector('.loi-day'), it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let u = new Float64Array(N + 1), v = new Float64Array(N + 1), w = 1, h = 1, keo = null, chay = 0, truoc = 0, du = 0;
  const CAU = { moi: 'Kéo thử đi', giu: 'Rồi thả ra', hoi: 'Kéo mạnh hơn, rung nhanh hơn?', dap: 'Không, nhịp vẫn y như cũ' };
  let HAT = 0.5, hx = 0.5, lan = 0, chu = [], dai = 0, coChu = 20, phong = false, hen = 0;   // hx: chỗ hạt đang đứng; lan: số lần người xem đã thả dây
  const kieuChu = () => { g.font = `600 ${coChu}px BVP, system-ui, sans-serif`; };
  function noi(c) {
    kieuChu(); const k = Array.from(c); let t = ''; chu = k.map((z) => { const x = g.measureText(t).width; t += z; return { z, x, r: g.measureText(t).width - x }; }); dai = g.measureText(c).width;
    if (loi.textContent !== c) loi.textContent = c;
  }
  const buoc = () => {
    const m = new Float64Array(N + 1);
    for (let i = 1; i < N; i++) { const ut = u[i] - v[i]; m[i] = u[i] + ut * 0.9985 + 0.985 * (u[i - 1] - 2 * u[i] + u[i + 1]) + 0.006 * ((u[i - 1] - v[i - 1]) - 2 * ut + (u[i + 1] - v[i + 1])); }
    v = u; u = m;
  };
  const cao = (x) => { const s = Math.max(0, Math.min(1, x / w)) * N, i = Math.min(N - 1, s | 0); return u[i] + (u[i + 1] - u[i]) * (s - i); };
  function ve() {
    g.clearRect(0, 0, w, h); g.beginPath(); g.moveTo(-9, Y0);
    for (let i = 0; i <= N; i++) g.lineTo(i / N * w, Y0 + u[i]);
    g.lineTo(w + 9, Y0); g.lineTo(w + 9, -9); g.lineTo(-9, -9); g.closePath(); g.fillStyle = '#1f3b7d'; g.fill();
    g.beginPath(); for (let i = 0; i <= N; i++) g.lineTo(i / N * w, Y0 + u[i]); g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = '#ffc42e'; g.stroke();
    if (phong) {
      kieuChu(); g.fillStyle = '#ffffff'; const dau = HAT * w - 34 - dai;
      for (const { z, x, r } of chu) {
        const m = dau + x + r / 2, gan = Math.max(0, 1 - Math.abs(m - hx * w) / 44), len = 11 + 16 * gan * gan * (3 - 2 * gan);   // gần hạt thì nhảy lên né hạt
        g.save(); g.translate(m, Y0 + cao(m)); g.rotate(Math.atan((cao(m + 13) - cao(m - 13)) / 26)); g.fillText(z, -r / 2, -len); g.restore();
      }
    }
    const x = hx * w; hat.style.transform = `translate(${x}px,${Y0 + cao(x)}px)`;
  }
  function dat(px, y) { const p = Math.max(0.08, Math.min(0.92, px)), d = Math.max(-62, Math.min(80, y)); for (let i = 0; i <= N; i++) { const s = i / N; u[i] = d * (s < p ? s / p : (1 - s) / (1 - p)); } v.set(u); return p; }
  function vong(t) {
    du += Math.min(50, t - truoc); truoc = t;
    while (du > 2) { buoc(); du -= 2; }                       // 500 bước mỗi giây: sóng đi hết dây trong khoảng 0,5 s
    let E = 0; for (let i = 0; i <= N; i++) E = Math.max(E, Math.abs(u[i]), 8 * Math.abs(u[i] - v[i]));
    if (E < 0.3) { u.fill(0); v.fill(0); chay = 0; hx = HAT; ve(); return; }
    hx += (HAT - hx) * 0.16; ve(); chay = requestAnimationFrame(vong);
  }
  const tha = () => { cancelAnimationFrame(chay); du = 0; truoc = performance.now(); chay = requestAnimationFrame(vong); };
  const dung = () => { cancelAnimationFrame(chay); chay = 0; };
  const keoToi = (e) => { const r = o.getBoundingClientRect(); hx = dat((e.clientX - r.left) / w, e.clientY - r.top - Y0); ve(); };
  const buong = () => { clearTimeout(hen); lan++; noi(lan > 1 ? CAU.giu : CAU.hoi); if (lan > 1) hen = setTimeout(() => { noi(CAU.dap); ve(); }, 1300); tha(); };   // lần sau: để người xem nhìn dây rung rồi mới trả lời
  const bat = (e, el) => { dung(); clearTimeout(hen); keo = true; noi(CAU.giu); el.setPointerCapture(e.pointerId); keoToi(e); e.preventDefault(); };
  hat.addEventListener('pointerdown', (e) => bat(e, hat));
  cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && Math.abs(e.offsetY - Y0 - cao(e.offsetX)) < 34) bat(e, cv); });
  cv.addEventListener('pointermove', (e) => { if (!keo) cv.style.cursor = e.pointerType === 'mouse' && Math.abs(e.offsetY - Y0 - cao(e.offsetX)) < 34 ? 'grab' : ''; });
  for (const el of [hat, cv]) { el.addEventListener('pointermove', (e) => keo && keoToi(e)); for (const s of ['pointerup', 'pointercancel']) el.addEventListener(s, () => { if (keo) { keo = null; buong(); } }); }
  hat.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dung(); hx = dat(HAT, 60); buong(); } });
  const co = () => { const r = o.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    coChu = Math.max(17, Math.min(24, w / 48)); kieuChu(); const rong = Math.max(...Object.values(CAU).map((c) => g.measureText(c).width));
    HAT = Math.min(0.92, Math.max(0.5, (rong + 34 + 18) / w)); if (!keo) hx = HAT; noi(loi.textContent); ve(); };   // màn hẹp: hạt lùi sang phải cho đủ chỗ câu dài nhất
  addEventListener('resize', co); co(); document.fonts.load('600 20px BVP', Object.values(CAU).join('')).catch(() => {}).then(() => { phong = true; co(); }); o.classList.add('san');
  if (!it) setTimeout(() => { if (!keo && !chay) { dat(0.22, 46); tha(); } }, 500);   // gảy một lần lúc mở trang
  window.__day = { nang: () => Math.max(...u.map(Math.abs)), dat, buoc, ve, lay: () => u };
})();
