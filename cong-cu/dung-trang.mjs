// Dựng toàn bộ trang từ noi-dung.mjs: node cong-cu/dung-trang.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { TRANG, THI_NGHIEM, VIDEO, NOI_BAT } from './noi-dung.mjs'; import { CAP, xepBai } from './chuong-trinh.mjs'; import { net, oVuong, MUC, XANH, VANG } from './logo.mjs'; import { MAU, hoaTiet } from './hoa-tiet.mjs'; import { huongDan } from './huong-dan.mjs'; import { TU_KHOA } from './tim-kiem.mjs'; import qrcode from './qrcode.cjs';
const CC = path.dirname(fileURLToPath(import.meta.url)), GOC = path.join(CC, '..');
const NGUON = process.env.MO_PHONG || path.join(GOC, '../mo-phong');
const doc = (f) => fs.readFileSync(path.join(CC, f), 'utf8');
const ghi = (f, s) => { const p = path.join(GOC, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const h = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const MB = (f) => { const b = fs.statSync(path.join(GOC, f)).size / 1e6; return (b < 10 ? b.toFixed(1) : b.toFixed(0)).replace('.', ',') + ' MB'; };
const phut = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
// thư góp ý: tiêu đề điền sẵn tên bài
const thu = (bai) => `<a href="mailto:${TRANG.thu}?subject=${encodeURIComponent('Góp ý' + (bai ? ': ' + bai : ` trang ${TRANG.ten}`))}">${TRANG.thu}</a> <button type="button" class="chep" data-chep="${TRANG.thu}">Chép địa chỉ</button>`;
const kinh = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12.9 12.9L18 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
// mã QR dạng SVG, mức sửa lỗi M, chừa lề 4 ô như chuẩn
const maQR = (url) => { const q = qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let k = x; while (k + 1 < n && q.isDark(y, k + 1)) k++; d += `M${x + 4} ${y + 4}h${k - x + 1}v1H${x + 4}z`; x = k; } return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}"/></svg>\n`; };
const nhan = (sang) => `<svg viewBox="0 14 64 36" aria-hidden="true">${net({ day: 4, ...(sang ? { mau: '#fff', hatMau: VANG } : {}) })}</svg>`;
// số và đơn vị đi liền nhau, không bị tách sang hai dòng
const lien = (x) => typeof x === 'string' ? x.replace(/(\d) (?=\d{3}(?!\d)|(?:N|kg|g|cm|m|km|mm|nm|s|ms|J|kJ|W|V|A|K|T|Ω|Hz|kPa|Pa|°C|%|lần|tấn|năm|phút|vòng)(?!\p{L}))/gu, '$1\u00a0') : x.map(lien);
for (const b of [...THI_NGHIEM, ...VIDEO]) for (const k of ['hoi', 'lam', 'moTa', 'cauHoi']) if (b[k]) b[k] = lien(b[k]);
const LOP = xepBai(THI_NGHIEM, VIDEO), choCua = (b) => { const [l, d] = b.o[0].split('/'), lop = LOP.find((x) => x.lop === +l); return { lop, chuDe: lop.chuDe.find((x) => x.ma === d) }; };
const dem = (bai) => { const t = bai.filter((b) => b.loai === 'thi-nghiem').length, v = bai.length - t; return [t && `${t}\u00a0thí\u00a0nghiệm`, v && `${v}\u00a0video`].filter(Boolean).join(', ') || 'Chưa có bài'; };
const dauTrang = ({ ten, moTa, duong, anh = '/anh/chia-se.png', them = '', lop }) => `<title>${h(ten)}</title>
<meta name="description" content="${h(moTa)}">
<link rel="canonical" href="${TRANG.goc}${duong}">
<link rel="icon" href="/favicon.ico?v=3" sizes="48x48">
<link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">
<meta name="theme-color" content="${MAU[lop] || XANH}">
<meta property="og:site_name" content="${TRANG.ten}">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${h(ten)}">
<meta property="og:description" content="${h(moTa)}">
<meta property="og:url" content="${TRANG.goc}${duong}">
<meta property="og:image" content="${TRANG.goc}${anh}">
<meta name="author" content="${TRANG.ten}, ${TRANG.goc}">
<meta name="twitter:card" content="summary_large_image">${them}`;
const chonLop = (dang) => `<nav class="cac-lop" aria-label="Chọn lớp"><b aria-hidden="true">Lớp</b>${CAP.map((c) => `<span role="group" aria-label="${c.ten}">${c.lop.map(({ lop }) => `<a href="/lop-${lop}/" aria-label="Lớp ${lop}" style="--mau:${MAU[lop]}"${lop === dang ? ' aria-current="true"' : ''}>${lop}</a>`).join('')}</span>`).join('')}</nav>`;
const khung = (o, than, js = '') => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${dauTrang(o)}
<link rel="preload" href="/phong/be-vietnam-pro-vietnamese-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${doc('kieu.css')}</style>
</head>
<body${o.lop ? ` style="--mau:${MAU[o.lop]}"` : ' class="chung"'}>
<div class="dau"><div class="khung">
  <a class="hieu" href="/">${nhan(!o.lop)}${TRANG.ten}</a>
  <button type="button" class="nut-tim" data-tim>${kinh}<span>Tìm<i> bài</i></span></button>
  <a class="gv-dau" href="/giao-vien/"${o.duong === '/giao-vien/' ? ' aria-current="page"' : ''}>Giáo viên</a>
  ${chonLop(o.lop)}
</div></div>
<dialog class="tim" aria-label="Tìm bài"><form role="search"><label class="tim-o">${kinh}<input type="search" placeholder="Ví dụ: ma sát" aria-label="Tìm thí nghiệm, video" autocomplete="off" enterkeyhint="search"></label><button type="button" class="dong">Đóng</button></form>
  <div class="tim-loc" role="group" aria-label="Loại bài">${[['', 'Tất cả'], ['thi-nghiem', 'Thí nghiệm'], ['video', 'Video']].map(([m, t]) => `<button type="button" data-loai="${m}" aria-pressed="${!m}">${t}</button>`).join('')}</div>
  <p class="tim-bao" role="status"></p><ul class="tim-kq"></ul><p class="tim-goi">Hay tìm: ${['ma sát', 'áp suất', 'thấu kính', 'mạch điện', 'dao động', 'từ trường'].map((t) => `<button type="button">${t}</button>`).join(' ')}</p></dialog>
${than}
<footer class="cuoi"><div class="khung">
  <p class="gop-y">Báo lỗi, góp ý: ${thu(o.bai)}</p>
  <p>© ${TRANG.ten}. ${TRANG.dieuKien}</p>
  <p>Mỗi thí nghiệm là một tệp duy nhất. Tải về máy là dùng được trong lớp không có mạng.</p>
  <p>Giọng đọc trong video do máy tạo bằng <a href="https://github.com/pnnbao97/VieNeu-TTS">VieNeu-TTS</a>. Hình ảnh dựng bằng Manim, p5.js và three.js. <a href="/giay-phep.txt">Giấy phép các thư viện</a></p>
</div></footer>
<script>${doc('tim.js')}${doc('gop-y.js')}${js}</script>
</body>
</html>
`;

// — Xem tiếp: video và thí nghiệm nối nhau bằng lienQuan, rồi bài chọn tay ở `xem` (cho bài đứng một mình trong chủ đề), rồi tới bài cùng chủ đề
const HET = LOP.flatMap((l) => l.bai).filter((b, i, a) => a.findIndex((x) => x.ma === b.ma) === i);
const xemTiep = (b, n) => { const noi = HET.filter((x) => x.lienQuan === b.ma || b.lienQuan === x.ma), cung = LOP.flatMap((l) => l.chuDe).filter((d) => d.bai.some((x) => x.ma === b.ma)).flatMap((d) => d.bai).filter((x) => x.ma !== b.ma); return [...new Map([...noi, ...(b.xem || []).map((ma) => ({ ma })), ...cung.filter((x) => x.loai !== b.loai), ...cung].map((x) => [x.ma, HET.find((y) => y.ma === x.ma)])).values()].slice(0, n); };

// — Thí nghiệm: chép tệp đã đóng gói, gắn thêm thẻ mô tả và lối về trang chủ
const kieuVe = `<style>.cuoi-bai{margin-top:auto;border-top:1px solid #d3dbe1;padding-top:12px;display:grid;gap:5px;font-size:15px;line-height:1.5}.cuoi-bai p{margin:0;padding-left:73px}.cuoi-bai b{float:left;margin-left:-73px;font-weight:600}.cuoi-bai a{color:#1f5fbf}.cuoi-bai .chep{font:inherit;font-size:14px;min-height:0;padding:0 6px}.cuoi-bai .ban-quyen{padding:0;font-size:13px;line-height:1.45;color:#55657a}.cuoi-bai .ban-quyen a{color:inherit}@media print{.cuoi-bai{display:none}}.ve-nha{display:flex;align-self:center;color:inherit;border-radius:5px;background:${XANH};padding:6px 7px;margin:0 -20px 8px 0}.ve-nha svg{width:40px;height:22px}.ve-nha:hover{outline:2px solid ${MUC}}</style>`;
for (const t of THI_NGHIEM) {
  let s = fs.readFileSync(path.join(NGUON, t.nguon), 'utf8');
  const thay = (tu, den) => { if (s.split(tu).length !== 2) throw new Error(`${t.nguon}: không thấy đúng một chỗ "${tu}"`); s = s.replace(tu, () => den); };
  s = s.replace(/<title>[^<]*<\/title>/, () => dauTrang({ ten: `${t.ten}: thí nghiệm ảo`, moTa: `${t.hoi} ${t.lam}`, duong: `/thi-nghiem/${t.ma}/`, anh: `/anh/${t.ma}.jpg`, them: kieuVe }));
  thay('<header>\n', `<header>\n  <a class="ve-nha" href="${TRANG.goc}/" aria-label="Về trang ${TRANG.ten}" title="Về trang ${TRANG.ten}">${nhan(1)}</a>\n`);
  const { lop } = choCua({ ...t, loai: 'thi-nghiem' }), tiep = xemTiep({ ...t, loai: 'thi-nghiem' }, 2);
  thay('</aside>', `  <div class="cuoi-bai"><p><b>Xem tiếp</b> ${tiep.map((b) => `<a href="${TRANG.goc}/${b.loai}/${b.ma}/">${b.ten}</a>${b.loai === 'video' ? ` (video ${phut(b.giay)})` : ''}`).join('<br>')}<br><a href="${TRANG.goc}/lop-${lop.lop}/">Tất cả bài lớp ${lop.lop}</a></p>
    <p><b>Góp ý</b> ${thu(t.ten).replace('Chép địa chỉ', 'Chép')}</p>
    <p class="ban-quyen">© ${TRANG.ten}, <a href="${TRANG.goc}/">${TRANG.goc.replace('https://', '')}</a>. ${TRANG.dieuKien}</p></div>
  </aside>`);
  const cat = s.lastIndexOf('</body>'); s = `${s.slice(0, cat)}<script>${doc('gop-y.js')}</script>\n${s.slice(cat)}`;
  ghi(`thi-nghiem/${t.ma}/index.html`, s);
}

// — Hướng dẫn giáo viên: lấy từ index.md của bài (tìm theo tên tệp mà dong-goi.js tạo ra). Có đáp án nên không cho máy tìm kiếm lập chỉ mục
const THU_MUC = Object.fromEntries(fs.readdirSync(NGUON).filter((d) => fs.existsSync(path.join(NGUON, d, 'dong-goi.js'))).map((d) => [/'\.\.', '([^']+\.html)'/.exec(fs.readFileSync(path.join(NGUON, d, 'dong-goi.js'), 'utf8'))[1], d]));
for (const t of THI_NGHIEM) {
  const { lop, chuDe } = choCua({ ...t, loai: 'thi-nghiem' });
  ghi(`giao-vien/${t.ma}/index.html`, khung({ ten: `Hướng dẫn giáo viên: ${t.ten}`, moTa: `Gợi ý tiến trình, số liệu và đáp án của thí nghiệm ảo ${t.ten}.`, duong: `/giao-vien/${t.ma}/`, anh: `/anh/${t.ma}.jpg`, lop: lop.lop, bai: `hướng dẫn giáo viên ${t.ten}`, them: '\n<meta name="robots" content="noindex">' }, `<main class="khung xem gv">
  <header>
    <img class="qr" src="/qr/${t.ma}.svg" width="132" height="132" alt="Mã QR mở thí nghiệm ${t.ten}">
    <p class="duong"><a href="/giao-vien/">Giáo viên</a> <span aria-hidden="true">/</span> <a href="/giao-vien/#lop-${lop.lop}">Lớp ${lop.lop}</a></p>
    <h1>${t.ten}</h1>
    <p class="hoi">Hướng dẫn cho giáo viên, có đáp án.</p>
  </header>
  <div class="duoi"><a href="/thi-nghiem/${t.ma}/">Mở thí nghiệm</a><button class="nut-loi" onclick="print()">In trang này</button></div>
  <article>${lien(huongDan(fs.readFileSync(path.join(NGUON, THU_MUC[t.nguon], 'index.md'), 'utf8')))}</article>
</main>`));
}

const loaiBai = (b) => (b.loai === 'video' ? `Video ${phut(b.giay)}` : 'Thí nghiệm');

// — Video: phụ đề và lời thoại lấy từ .srt
const giay = (s) => { const [a, b, c] = s.replace(',', '.').split(':'); return a * 3600 + b * 60 + +c; };
for (const v of VIDEO) {
  const srt = fs.readFileSync(path.join(GOC, `video/${v.ma}.srt`), 'utf8').replace(/\r/g, '').trim();
  const dong = srt.split(/\n\n+/).map((k) => { const [, t, ...c] = k.split('\n'), [a, b] = t.split(' --> '); return { a, b, chu: c.join(' ') }; });
  ghi(`video/${v.ma}.vtt`, 'WEBVTT\n\n' + dong.map((d) => `${d.a.replace(',', '.')} --> ${d.b.replace(',', '.')}\n${d.chu}`).join('\n\n') + '\n');
  const tn = THI_NGHIEM.find((t) => t.ma === v.lienQuan), mp4 = `video/${v.ma}.mp4`, { lop, chuDe } = choCua(v), cung = xemTiep({ ...v, loai: 'video' }, 4);
  ghi(`video/${v.ma}/index.html`, khung({ ten: `${v.ten}: video vật lí`, moTa: `${v.hoi} ${v.moTa}`, duong: `/video/${v.ma}/`, anh: `/anh/${v.ma}.jpg`, lop: lop.lop, bai: `video ${v.ten}` }, `<main class="khung xem">
  <header>
    <p class="duong"><a href="/lop-${lop.lop}/">Lớp ${lop.lop}</a> <span aria-hidden="true">/</span> <a href="/lop-${lop.lop}/#${chuDe.ma}">${chuDe.ten}</a></p>
    <h1>${v.ten}</h1>
    <p class="hoi">${v.hoi}</p>
  </header>
  <div class="rap">
    <video controls playsinline preload="metadata" poster="/anh/${v.ma}.jpg" width="1920" height="1080">
      <source src="/${mp4}" type="video/mp4">
      <track kind="subtitles" srclang="vi" label="Tiếng Việt" src="/video/${v.ma}.vtt">
    </video>
    <section class="loi" aria-label="Lời thoại"><div class="loi-dau"><h2>Lời thoại</h2><button class="nut-loi" id="an-loi" aria-label="Ẩn lời thoại">Ẩn</button></div><div class="loi-cuon">${dong.map((d) => `<button data-t="${giay(d.a)}">${h(d.chu)}</button>`).join('')}</div></section>
  </div>
  <div class="duoi"><button class="nut-loi" id="hien-loi" hidden>Hiện lời thoại</button><a href="/${mp4}" download="${h(v.ten)}.mp4">Tải video (${MB(mp4)})</a>${tn ? `<a href="/thi-nghiem/${tn.ma}/">Làm thí nghiệm: ${tn.ten}</a>` : ''}</div>
  <section class="sau"><h2>Xem xong, thử trả lời</h2><ul>${v.cauHoi.map(([q, a]) => `
    <li><p>${q}</p><details><summary>Xem lời giải</summary><p>${a}</p></details></li>`).join('')}
  </ul></section>${cung.length ? `
  <section class="cung"><h2>Xem tiếp</h2><ul>${cung.map((b) => `<li><a href="/${b.loai}/${b.ma}/"><img src="/anh/${b.ma}.jpg" width="1280" height="720" alt="" loading="lazy"><span>${b.ten}</span></a><p class="phu">${loaiBai(b)}</p></li>`).join('')}</ul></section>` : ''}
</main>`, doc('xem.js')));
}

// — Thẻ bài, dùng ở trang lớp và mục Mới thêm. lop = 0: ngoài trang lớp, thẻ ghi thêm bài thuộc lớp nào
const the = (b, lop, som) => { const v = b.loai === 'video', url = `/${b.loai}/${b.ma}/`, ghiChu = b.ghi?.[lop], chinh = +b.o[0].split('/')[0]; return `<li class="bai ${b.loai}"${lop ? '' : ` style="--mau:${MAU[chinh]}"`}>
      <a class="anh" href="${url}" tabindex="-1" aria-hidden="true"><img src="/anh/${b.ma}.jpg" width="1280" height="720" alt="${h(b.alt)}"${som ? '' : ' loading="lazy"'}><span class="nhan">${v ? `<svg viewBox="0 0 13 15" aria-hidden="true"><path d="M0 0L13 7.5L0 15Z" fill="${MUC}"/></svg>${phut(b.giay)}` : 'Làm thử'}</span></a>
      <div><p class="loai">${lop ? '' : `<a class="lop-nho" href="/lop-${chinh}/">Lớp ${chinh}</a> `}${v ? 'Video' : 'Thí nghiệm'}${ghiChu ? `, ${ghiChu}` : ''}</p><h3><a href="${url}">${b.ten}</a></h3><p class="hoi">${b.hoi}</p>${v || !lop ? '' : `<p class="phu">${b.lam}</p>
      <p class="phu tai"><a href="${url}" download="${h(b.ten)}.html">Tải về dùng không cần mạng (${MB(`thi-nghiem/${b.ma}/index.html`)})</a></p>
      <p class="phu tai"><a href="/giao-vien/${b.ma}/">Hướng dẫn cho giáo viên</a></p>`}</div></li>`; };

// — Trang từng lớp: mỗi chủ đề một mục, theo thứ tự chương trình
const cot = (n) => (n === 1 ? 'c1' : n === 2 || n === 4 ? 'c2' : 'c3');
for (const l of LOP) {
  const co = l.chuDe.filter((d) => d.bai.length), chua = l.chuDe.filter((d) => !d.bai.length), ten = `Vật lí lớp ${l.lop}`;
  ghi(`lop-${l.lop}/index.html`, khung({ ten: `${ten}: thí nghiệm ảo và video theo chủ đề`, moTa: `${ten} theo từng chủ đề: ${l.chuDe.map((d) => d.ten).join('; ')}.`, duong: `/lop-${l.lop}/`, lop: l.lop, them: l.bai.length ? '' : '\n<meta name="robots" content="noindex">' }, `<header class="bang"><div class="khung">
  <div><h1>Lớp <b>${l.lop}</b></h1><p>${l.mon}. ${dem(l.bai)}.</p></div>
  ${hoaTiet(l.lop)}
</div></header>
${co.length ? `<nav class="muc-luc" aria-label="Chủ đề lớp ${l.lop}"><ul class="khung">${co.map((d) => `<li><a href="#${d.ma}">${d.ten}</a></li>`).join('')}</ul></nav>` : ''}
<main class="khung cac-muc">${co.map((d, i) => `
  <section class="muc" id="${d.ma}"><h2>${d.ten}</h2><ul class="luoi ${cot(d.bai.length)}">${d.bai.map((b, k) => the(b, l.lop, !i && k < 2)).join('\n')}</ul></section>`).join('')}
  ${chua.length ? `<section class="muc sap"><h2>Sẽ bổ sung</h2><ul>${chua.map((d) => `<li>${d.ten}</li>`).join('')}</ul></section>` : ''}
</main>`, doc('lop.js')));
}

// — Trang chủ: mục lục Cấp → Lớp → Chủ đề, rồi các bài mới
const moi = [...VIDEO.map((b) => ({ ...b, loai: 'video' })), ...THI_NGHIEM.map((b) => ({ ...b, loai: 'thi-nghiem' }))].sort((a, b) => (b.ngay || '').localeCompare(a.ngay || '')).slice(0, 6);
const o = (l) => `<li class="hang" style="--mau:${MAU[l.lop]}">
      ${hoaTiet(l.lop)}
      <h3><a href="/lop-${l.lop}/"><span>Lớp</span> ${l.lop}</a></h3><p>${dem(l.bai)}</p>
      <ul>${l.chuDe.filter((d) => d.bai.length).map((d) => `<li><a href="/lop-${l.lop}/#${d.ma}">${d.ten.replace(/lượng riêng|làm quay|vật rắn|áp suất/g, (c) => c.replace(' ', '&nbsp;'))}</a></li>`).join('')}</ul></li>`; // chủ đề chưa có bài chỉ hiện ở cuối trang lớp
const noiBat = NOI_BAT.map((ma) => { const b = HET.find((x) => x.ma === ma); if (!b) throw new Error(`NOI_BAT: không có bài "${ma}"`); return b; });
ghi('index.html', khung({ ten: `${TRANG.ten}: thí nghiệm ảo và video cho cấp 2, cấp 3`, moTa: TRANG.moTa, duong: '/' }, `<div class="mo"><div class="khung">
  <h1><span>Đoán trước.</span> <span>Làm thử.</span> <span>Rồi xem vì sao.</span></h1>
  <p>${TRANG.moTa.replace(/cấp (\d)/g, 'cấp&nbsp;$1')}</p>
  <button type="button" class="o-tim" data-tim>${kinh}<span>Tìm thí nghiệm, video…</span></button>
</div></div>
<div class="day"><canvas aria-hidden="true"></canvas><button class="hat" aria-label="Gảy sợi dây"></button><p class="loi-day" aria-live="polite">Kéo thử đi</p></div>
<main class="khung">
  <section class="muc thu"><h2>Thử ngay một bài</h2><ul class="luoi c3">
    ${noiBat.map((b) => the(b, 0, true)).join('\n    ')}
  </ul></section>${CAP.map((c) => `
  <section class="cap" id="cap-${c.cap}"><header><h2>${c.ten}</h2><p>${c.mon}</p></header><ol>
    ${LOP.filter((l) => l.cap === c.cap).map(o).join('\n    ')}
  </ol></section>`).join('')}
  <section class="muc moi"><h2>Mới thêm</h2><ul class="luoi c3">
    ${moi.map((b) => the(b, 0)).join('\n    ')}
  </ul></section>
</main>`, doc('day.js')));
ghi('404.html', khung({ ten: `Không có trang này: ${TRANG.ten}`, moTa: TRANG.moTa, duong: '/', }, `<main class="khung xem"><header><h1>Không có trang này</h1><p class="hoi">Có thể bài đã được thay bằng bài khác. Các thí nghiệm và video đang có đều nằm ở <a href="/">trang chủ</a>.</p></header></main>`).replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"'));

// — Trang giáo viên: mọi bài theo lớp, mỗi bài có tờ hướng dẫn, tệp tải về, mã QR
const urlBai = (b) => `${TRANG.goc}/${b.loai}/${b.ma}/`;
for (const b of HET) ghi(`qr/${b.ma}.svg`, maQR(urlBai(b)));
const hangGv = (b) => { const v = b.loai === 'video', tep = v ? `video/${b.ma}.mp4` : `thi-nghiem/${b.ma}/index.html`; return `<li><img src="/anh/${b.ma}.jpg" width="1280" height="720" alt="" loading="lazy"><div><h3><a href="/${b.loai}/${b.ma}/">${b.ten}</a></h3><p class="phu">${loaiBai(b)}</p></div><p class="viec">${v ? '' : `<a href="/giao-vien/${b.ma}/">Hướng dẫn</a>`}<a href="/${v ? tep : `thi-nghiem/${b.ma}/`}" download="${h(b.ten)}.${v ? 'mp4' : 'html'}">Tải về (${MB(tep)})</a><button type="button" class="nut-loi" data-qr="${b.ma}" data-ten="${h(b.ten)}" data-url="${urlBai(b).replace('https://', '')}">Mã QR</button></p></li>`; };
ghi('giao-vien/index.html', khung({ ten: `Dành cho giáo viên: ${TRANG.ten}`, moTa: 'Tờ hướng dẫn, tệp tải về và mã QR của từng thí nghiệm ảo, video vật lí, xếp theo lớp.', duong: '/giao-vien/' }, `<main class="khung xem gvs">
  <header><h1>Dành cho giáo viên</h1><p class="hoi">Mỗi thí nghiệm có một tờ hướng dẫn: mục tiêu, tiến trình, số liệu và đáp án.</p>
  <ul class="cach"><li><b>Cả lớp cùng làm.</b> Chiếu mã QR lên bảng, học sinh quét là mở được bài trên điện thoại.</li><li><b>Lớp không có mạng.</b> Tải bài về máy trước. Mỗi thí nghiệm là một tệp, mở bằng trình duyệt.</li></ul></header>
</main>
<nav class="muc-luc" aria-label="Chọn lớp trong trang"><ul class="khung">${LOP.map((l) => `<li><a href="#lop-${l.lop}" style="--mau:${MAU[l.lop]}">Lớp ${l.lop}</a></li>`).join('')}</ul></nav>
<main class="khung cac-muc gvs">${LOP.map((l) => `
  <section class="muc" id="lop-${l.lop}" style="--mau:${MAU[l.lop]}"><h2>Lớp ${l.lop}</h2><ul class="ds-gv">${l.bai.map(hangGv).join('\n    ')}</ul></section>`).join('')}
</main>
<dialog class="hop-qr" aria-label="Mã QR"><h2></h2><img width="600" height="600" alt=""><p></p><button type="button" class="nut-loi">Đóng</button></dialog>`, doc('lop.js') + doc('giao-vien.js')).replace('<main class="khung cac-muc gvs">', '<div class="khung cac-muc gvs">').replace('</main>\n<dialog class="hop-qr"', '</div>\n<dialog class="hop-qr"'));

// — Dữ liệu cho ô tìm bài
for (const b of HET) if (!TU_KHOA[b.ma]) throw new Error(`${b.ma}: chưa có từ khoá trong tim-kiem.mjs`);
ghi('tim.json', JSON.stringify(HET.map((b) => ({ ma: b.ma, loai: b.loai, ten: b.ten, hoi: b.hoi, ta: b.lam || b.moTa, lop: b.o.map((o) => +o.split('/')[0]), chuDe: LOP.flatMap((l) => l.chuDe).filter((d) => d.bai.some((x) => x.ma === b.ma)).map((d) => d.ten).join(', '), tu: TU_KHOA[b.ma] }))));

const duong = ['/', '/giao-vien/', ...LOP.filter((l) => l.bai.length).map((l) => `/lop-${l.lop}/`), ...THI_NGHIEM.map((t) => `/thi-nghiem/${t.ma}/`), ...VIDEO.map((v) => `/video/${v.ma}/`)];
ghi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${duong.map((d) => `  <url><loc>${TRANG.goc}${d}</loc></url>`).join('\n')}\n</urlset>\n`);
ghi('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${TRANG.goc}/sitemap.xml\n`);
ghi('favicon.svg', oVuong({ bo: 13 }) + '\n');
console.log('Đã dựng', duong.length, 'trang');
