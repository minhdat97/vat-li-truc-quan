// Bảy lớp, bảy màu cầu vồng (6 đỏ … 12 tím), mỗi lớp một hình vẽ nét tính từ đúng định luật của lớp đó.
export const MAU = { 6: '#ff8370', 7: '#ffa552', 8: '#ffc42e', 9: '#74d69f', 10: '#6cc8f3', 11: '#9db0ff', 12: '#cba4fb' };
const g = (n) => +n.toFixed(1), tron = (x, y, r, k = '') => `<circle cx="${g(x)}" cy="${g(y)}" r="${g(r)}"${k}/>`, dac = ' fill="currentColor" stroke="none"', trang = ' fill="#fff" stroke="none"';
const VE = {
  // Các pha Mặt Trăng (nhìn từ bán cầu Bắc): phần sáng tính theo góc pha
  6: () => [45, 90, 135, 180, 225, 270, 315].map((p, i) => { const x = 28 + i * 44, y = 118 - 46 * Math.sin(Math.PI * (i + 1) / 8), r = 17, c = Math.cos(p * Math.PI / 180), tang = p < 180;
    const v = p === 180 ? tron(x, y, r - 1.5, trang) : `<path${trang} d="M${x} ${g(y - r + 1.5)}A${r - 1.5} ${r - 1.5} 0 0 ${tang ? 1 : 0} ${x} ${g(y + r - 1.5)}A${g(Math.abs(c) * (r - 1.5))} ${r - 1.5} 0 0 ${(c > 0) === tang ? 0 : 1} ${x} ${g(y - r + 1.5)}Z"/>`; return tron(x, y, r, dac) + v; }).join(''),
  // Sóng âm: các lớp không khí nén, dãn; vị trí x + A·sin(kx)
  7: () => Array.from({ length: 41 }, (_, i) => { const x = i * 8, u = x + 11 * Math.sin(2 * Math.PI * x / 106.7); return `<path d="M${g(u)} 44V148"/>`; }).join(''),
  // Đòn bẩy cân bằng: 1 quả × 2 đoạn = 2 quả × 1 đoạn
  8: () => { const o = 178, d = 62, y = 78, qua = (x, n) => `<path d="M${x} ${y}V${y + 22}"/>` + Array.from({ length: n }, (_, i) => `<rect x="${x - 13}" y="${y + 22 + i * 21}" width="26" height="18" rx="3"${dac}/>`).join('');
    return `<path d="M${o - 2.45 * d} ${y}H${o + 1.6 * d}" stroke-width="7"/>${[-2, -1, 1].map((k) => `<path d="M${o + k * d} ${y - 9}V${y - 16}"/>`).join('')}${qua(o - 2 * d, 1)}${qua(o + d, 2)}<path d="M${o} ${y + 4}L${o - 24} 150H${o + 24}Z"${dac}/><path d="M${o - 44} 150H${o + 44}"/>`; },
  // Thấu kính hội tụ: chùm song song gặp nhau ở tiêu điểm rồi loe ra
  9: () => { const x = 118, f = 104, y = 96; return `<path d="M${x} 26C${x + 22} 60 ${x + 22} 132 ${x} 166C${x - 22} 132 ${x - 22} 60 ${x} 26Z" fill="#fff" fill-opacity=".55"/>` + [-48, -32, -16, 0, 16, 32, 48].map((h) => `<path d="M0 ${y + h}H${x}L320 ${g(y + h - h * (320 - x) / f)}"/>`).join('') + tron(x + f, y, 5, dac); },
  // Ném xiên: ảnh chụp cách đều thời gian
  10: () => { const n = 14; return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [24 + 272 * t, 156 - 512 * t * (1 - t)]; }).map(([x, y], i, c) => tron(x, y, 6.5, i === 5 ? dac : i < 5 ? ' fill="currentColor" fill-opacity=".25"' : '')).join('') + '<path d="M0 163H320"/>'; },
  // Đường sức của hai điện tích trái dấu, lần theo từng bước nhỏ
  11: () => { const q = [[104, 96, 1], [216, 96, -1]], E = (x, y) => q.reduce(([a, b], [u, w, s]) => { const dx = x - u, dy = y - w, r = Math.hypot(dx, dy) ** 3; return [a + s * dx / r, b + s * dy / r]; }, [0, 0]); let s = '';
    for (let k = 0; k < 14; k++) { const a = (k + .5) * 2 * Math.PI / 14; let x = 104 + 13 * Math.cos(a), y = 96 + 13 * Math.sin(a), p = `M${g(x)} ${g(y)}`; for (let i = 1; i < 900; i++) { const [u, w] = E(x, y), m = Math.hypot(u, w); x += u / m; y += w / m; if (i % 7 === 0) p += `L${g(x)} ${g(y)}`; if (Math.hypot(x - 216, y - 96) < 13 || Math.hypot(x - 160, y - 96) > 420) break; } s += `<path d="${p}"/>`; if (Math.hypot(x - 216, y - 96) >= 14) s += `<path transform="matrix(-1 0 0 1 320 0)" d="${p}"/>`; }
    return s + tron(104, 96, 13, dac) + tron(216, 96, 13, ' fill="#fff"') + `<path d="M98 96H110M104 90V102" stroke="#fff"/><path d="M210 96H222"/>`; },
  // Từ trường quanh dòng điện thẳng hướng về phía người xem: vòng thưa dần theo 1/r, mũi tên theo quy tắc nắm tay phải (ngược chiều kim đồng hồ)
  12: () => { const x = 160, y = 96, R = [21, 34, 55, 88]; return R.map((r) => tron(x, y, r)).join('') + [[55, 20], [55, 140], [55, 260], [88, 80], [88, 152], [88, 224], [88, 296], [88, 8]].map(([r, d]) => { const a = -d * Math.PI / 180; return `<g transform="translate(${g(x + r * Math.cos(a))} ${g(y + r * Math.sin(a))}) rotate(${g(-d - 90)})"><path d="M-8 -7.5L9 0L-8 7.5Z"${dac}/></g>`; }).join('') + tron(x, y, 9, ' fill="#fff"') + tron(x, y, 3.2, dac); },
};
export const hoaTiet = (lop) => `<svg class="hoa hoa-${lop}" viewBox="0 0 320 192" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${VE[lop]()}</svg>`;
