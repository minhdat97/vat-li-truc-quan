// Logo: hai vị trí biên của một sóng dừng trên dây. Bụng sóng ở giữa cùng hạt trên dây thành con mắt.
const G = (n) => +n.toFixed(2);
// Nửa sóng y = yc - s·A·sin(π(x-x0)/L), nối mượt bằng Bézier (tiếp tuyến lấy từ đạo hàm).
function duong(xa, xb, x0, L, A, s, yc, n = 12) {
  const f = (x) => yc - s * A * Math.sin(Math.PI * (x - x0) / L), d = (x) => -s * A * Math.PI / L * Math.cos(Math.PI * (x - x0) / L);
  const h = (xb - xa) / n; let p = `M${G(xa)} ${G(f(xa))}`;
  for (let i = 0; i < n; i++) { const a = xa + i * h, b = a + h; p += `C${G(a + h / 3)} ${G(f(a) + d(a) * h / 3)} ${G(b - h / 3)} ${G(f(b) - d(b) * h / 3)} ${G(b)} ${G(f(b))}`; }
  return p;
}
export const MUC = '#17263a', XANH = '#1f3b7d', VANG = '#ffc42e';
export function net({ w = 64, x0 = 9, L = 46, A = 18, day = 4.5, hat = 8, mau = MUC, hatMau = mau, dau = 6 } = {}) {
  const c = 32, x1 = -dau, x2 = w + dau;
  return `<g fill="none" stroke="${mau}" stroke-width="${day}"><path d="${duong(x1, x2, x0, L, A, 1, c)}"/><path d="${duong(x1, x2, x0, L, A, -1, c)}"/></g><circle cx="${x0 + L / 2}" cy="${c}" r="${hat}" fill="${hatMau}"/>`;
}
export const oVuong = (o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><clipPath id="o"><rect width="64" height="64" rx="${o.bo ?? 14}"/></clipPath><g clip-path="url(#o)"><rect width="64" height="64" fill="${XANH}"/>${net({ mau: '#fff', hatMau: VANG, ...o })}</g></svg>`;
