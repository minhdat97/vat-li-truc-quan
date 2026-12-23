// Sợi dây hai đầu cố định: giải phương trình sóng bằng sai phân (c·dt = dx nên sóng truyền đúng dạng),
// thêm cản nhỏ theo vận tốc và theo độ cong để dây lặng dần về bụng sóng cơ bản.
(() => {
  const o = document.querySelector('.day'), cv = o.querySelector('canvas'), g = cv.getContext('2d'), hat = o.querySelector('.hat');
  const N = 240, Y0 = 110, HAT = 0.5, it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let u = new Float64Array(N + 1), v = new Float64Array(N + 1), w = 1, h = 1, keo = null, chay = 0, truoc = 0, du = 0;
  const buoc = () => {
    const m = new Float64Array(N + 1);
    for (let i = 1; i < N; i++) { const ut = u[i] - v[i]; m[i] = u[i] + ut * 0.9985 + 0.985 * (u[i - 1] - 2 * u[i] + u[i + 1]) + 0.006 * ((u[i - 1] - v[i - 1]) - 2 * ut + (u[i + 1] - v[i + 1])); }
    v = u; u = m;
  };
  const cao = (x) => { const s = Math.max(0, Math.min(1, x / w)) * N, i = Math.min(N - 1, s | 0); return u[i] + (u[i + 1] - u[i]) * (s - i); };
  function ve() {
    g.clearRect(0, 0, w, h); g.beginPath(); g.moveTo(-9, Y0);
    for (let i = 0; i <= N; i++) g.lineTo(i / N * w, Y0 + u[i]);
    g.lineTo(w + 9, Y0); g.lineTo(w + 9, -9); g.lineTo(-9, -9); g.closePath(); g.fillStyle = '#ffc42e'; g.fill();
    g.beginPath(); for (let i = 0; i <= N; i++) g.lineTo(i / N * w, Y0 + u[i]); g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = '#17263a'; g.stroke();
    const x = (keo ? keo.x : HAT) * w; hat.style.transform = `translate(${x}px,${Y0 + cao(x)}px)`;
  }
  function dat(px, y) { const p = Math.max(0.08, Math.min(0.92, px)), d = Math.max(-80, Math.min(80, y)); for (let i = 0; i <= N; i++) { const s = i / N; u[i] = d * (s < p ? s / p : (1 - s) / (1 - p)); } v.set(u); return p; }
  function vong(t) {
    du += Math.min(50, t - truoc); truoc = t;
    while (du > 2) { buoc(); du -= 2; }                       // 500 bước mỗi giây: sóng đi hết dây trong khoảng 0,5 s
    let E = 0; for (let i = 0; i <= N; i++) E = Math.max(E, Math.abs(u[i]), 8 * Math.abs(u[i] - v[i]));
    if (E < 0.3) { u.fill(0); v.fill(0); chay = 0; ve(); return; }
    ve(); chay = requestAnimationFrame(vong);
  }
  const tha = () => { cancelAnimationFrame(chay); du = 0; truoc = performance.now(); chay = requestAnimationFrame(vong); };
  const dung = () => { cancelAnimationFrame(chay); chay = 0; };
  const keoToi = (e) => { const r = o.getBoundingClientRect(); keo.x = dat((e.clientX - r.left) / w, e.clientY - r.top - Y0); ve(); };
  const bat = (e, el) => { dung(); keo = { x: HAT }; el.setPointerCapture(e.pointerId); keoToi(e); e.preventDefault(); };
  hat.addEventListener('pointerdown', (e) => { bat(e, hat); hat.focus({ preventScroll: true }); });
  cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && Math.abs(e.offsetY - Y0 - cao(e.offsetX)) < 34) bat(e, cv); });
  cv.addEventListener('pointermove', (e) => { if (!keo) cv.style.cursor = e.pointerType === 'mouse' && Math.abs(e.offsetY - Y0 - cao(e.offsetX)) < 34 ? 'grab' : ''; });
  for (const el of [hat, cv]) { el.addEventListener('pointermove', (e) => keo && keoToi(e)); for (const s of ['pointerup', 'pointercancel']) el.addEventListener(s, () => { if (keo) { keo = null; tha(); } }); }
  hat.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dung(); dat(HAT, 60); tha(); } });
  const co = () => { const r = o.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); ve(); };
  addEventListener('resize', co); co(); o.classList.add('san');
  if (!it) setTimeout(() => { if (!keo && !chay) { dat(0.22, 46); tha(); } }, 500);   // gảy một lần lúc mở trang
  window.__day = { nang: () => Math.max(...u.map(Math.abs)), dat, buoc, ve, lay: () => u };
})();
