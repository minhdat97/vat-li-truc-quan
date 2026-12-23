// Dựng toàn bộ trang từ noi-dung.mjs: node cong-cu/dung-trang.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { TRANG, THI_NGHIEM, VIDEO } from './noi-dung.mjs'; import { net, oVuong, MUC } from './logo.mjs';
const CC = path.dirname(fileURLToPath(import.meta.url)), GOC = path.join(CC, '..');
const NGUON = process.env.MO_PHONG || path.join(GOC, '../mo-phong');
const doc = (f) => fs.readFileSync(path.join(CC, f), 'utf8');
const ghi = (f, s) => { const p = path.join(GOC, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const h = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const MB = (f) => { const b = fs.statSync(path.join(GOC, f)).size / 1e6; return (b < 10 ? b.toFixed(1) : b.toFixed(0)).replace('.', ',') + ' MB'; };
const phut = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const nhan = (extra = '') => `<svg viewBox="0 14 64 36" aria-hidden="true"${extra}>${net({ day: 4 })}</svg>`;
const dauTrang = ({ ten, moTa, duong, anh = '/anh/chia-se.png', them = '' }) => `<title>${h(ten)}</title>
<meta name="description" content="${h(moTa)}">
<link rel="canonical" href="${TRANG.goc}${duong}">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<meta name="theme-color" content="#ffc42e">
<meta property="og:site_name" content="${TRANG.ten}">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${h(ten)}">
<meta property="og:description" content="${h(moTa)}">
<meta property="og:url" content="${TRANG.goc}${duong}">
<meta property="og:image" content="${TRANG.goc}${anh}">
<meta name="twitter:card" content="summary_large_image">${them}`;
const khung = (o, than, js = '') => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${dauTrang(o)}
<link rel="preload" href="/phong/be-vietnam-pro-vietnamese-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${doc('kieu.css')}</style>
</head>
<body>
<div class="dau"><div class="khung">
  <a class="hieu" href="/">${nhan()}${TRANG.ten}</a>
  <nav aria-label="Các phần"><a href="/#thi-nghiem">Thí nghiệm</a><a href="/#video">Video</a></nav>
</div></div>
${than}
<footer class="cuoi"><div class="khung">
  <p>Mỗi thí nghiệm là một tệp duy nhất. Tải về máy là dùng được trong lớp không có mạng.</p>
  <p>Giọng đọc trong video do máy tạo bằng <a href="https://github.com/pnnbao97/VieNeu-TTS">VieNeu-TTS</a>. Hình ảnh dựng bằng Manim, p5.js và three.js. <a href="/giay-phep.txt">Giấy phép các thư viện</a></p>
</div></footer>
${js && `<script>${js}</script>`}
</body>
</html>
`;

// — Thí nghiệm: chép tệp đã đóng gói, gắn thêm thẻ mô tả và lối về trang chủ
const kieuVe = `<style>.ve-nha{display:flex;align-self:center;color:inherit;border-radius:5px;background:#ffc42e;padding:6px 7px;margin:0 -20px 8px 0}.ve-nha svg{width:40px;height:22px}.ve-nha:hover{outline:2px solid ${MUC}}</style>`;
for (const t of THI_NGHIEM) {
  let s = fs.readFileSync(path.join(NGUON, t.nguon), 'utf8');
  const thay = (tu, den) => { if (s.split(tu).length !== 2) throw new Error(`${t.nguon}: không thấy đúng một chỗ "${tu}"`); s = s.replace(tu, () => den); };
  s = s.replace(/<title>[^<]*<\/title>/, () => dauTrang({ ten: `${t.ten}: thí nghiệm ảo`, moTa: `${t.hoi} ${t.lam}`, duong: `/thi-nghiem/${t.ma}/`, anh: `/anh/${t.ma}.jpg`, them: kieuVe }));
  thay('<header>\n', `<header>\n  <a class="ve-nha" href="${TRANG.goc}/" aria-label="Về trang ${TRANG.ten}" title="Về trang ${TRANG.ten}">${nhan()}</a>\n`);
  ghi(`thi-nghiem/${t.ma}/index.html`, s);
}

// — Video: phụ đề và lời thoại lấy từ .srt
const giay = (s) => { const [a, b, c] = s.replace(',', '.').split(':'); return a * 3600 + b * 60 + +c; };
for (const v of VIDEO) {
  const srt = fs.readFileSync(path.join(GOC, `video/${v.ma}.srt`), 'utf8').replace(/\r/g, '').trim();
  const dong = srt.split(/\n\n+/).map((k) => { const [, t, ...c] = k.split('\n'), [a, b] = t.split(' --> '); return { a, b, chu: c.join(' ') }; });
  ghi(`video/${v.ma}.vtt`, 'WEBVTT\n\n' + dong.map((d) => `${d.a.replace(',', '.')} --> ${d.b.replace(',', '.')}\n${d.chu}`).join('\n\n') + '\n');
  const tn = THI_NGHIEM.find((t) => t.ma === v.lienQuan), mp4 = `video/${v.ma}.mp4`;
  ghi(`video/${v.ma}/index.html`, khung({ ten: `${v.ten}: video vật lí`, moTa: `${v.hoi} ${v.moTa}`, duong: `/video/${v.ma}/`, anh: `/anh/${v.ma}.jpg` }, `<main class="khung xem">
  <header>
    <p class="phu">Video ${v.lop.toLowerCase()}</p>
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
  </ul></section>
</main>`, doc('xem.js')));
}

// — Trang chủ
const anhBai = (href, ma, alt, cao, som, them = '') => `<a class="anh" href="${href}" tabindex="-1" aria-hidden="true"><img src="/anh/${ma}.jpg" width="1280" height="${cao}" alt="${h(alt)}"${som ? '' : ' loading="lazy"'}>${them}</a>`;
const baiTN = (t, i) => `<li class="bai${i ? '' : ' rong'}" data-cap="${t.cap}">${anhBai(`/thi-nghiem/${t.ma}/`, t.ma, t.alt, 711, !i)}
      <div><h3><a href="/thi-nghiem/${t.ma}/">${t.ten}</a></h3><p class="phu">${t.lop}</p><p class="hoi">${t.hoi}</p><p class="phu">${t.lam}</p>
      <p class="phu tai"><a href="/thi-nghiem/${t.ma}/" download="${h(t.ten)}.html">Tải về dùng không cần mạng (${MB(`thi-nghiem/${t.ma}/index.html`)})</a></p></div></li>`;
const baiV = (v) => `<li class="bai video" data-cap="${v.cap}">${anhBai(`/video/${v.ma}/`, v.ma, v.alt, 720, false, `<span class="phat"><svg viewBox="0 0 13 15" aria-hidden="true"><path d="M0 0L13 7.5L0 15Z" fill="${MUC}"/></svg>${phut(v.giay)}</span>`)}
      <div><h3><a href="/video/${v.ma}/">${v.ten}</a></h3><p class="phu">${v.lop}</p><p class="hoi">${v.hoi}</p></div></li>`;
ghi('index.html', khung({ ten: `${TRANG.ten}: thí nghiệm ảo và video cho cấp 2, cấp 3`, moTa: TRANG.moTa, duong: '/' }, `<div class="mo"><div class="khung">
  <h1><span>Đoán trước.</span> <span>Làm thử.</span> <span>Rồi xem vì sao.</span></h1>
  <p>${TRANG.moTa.replace(/cấp (\d)/g, 'cấp&nbsp;$1')}</p>
</div></div>
<div class="day"><canvas aria-hidden="true"></canvas><button class="hat" aria-label="Gảy sợi dây"></button><p class="loi-day" aria-live="polite">Kéo thử đi</p></div>
<main class="khung">
  <div class="loc" role="group" aria-label="Chọn cấp học" hidden><button data-loc="" aria-pressed="true">Tất cả</button><button data-loc="2" aria-pressed="false">Cấp 2</button><button data-loc="3" aria-pressed="false">Cấp 3</button></div>
  <section class="muc" id="thi-nghiem"><h2>Thí nghiệm</h2><ul class="luoi">
    ${THI_NGHIEM.map(baiTN).join('\n    ')}
  </ul></section>
  <section class="muc" id="video"><h2>Video</h2><ul class="luoi">
    ${VIDEO.map(baiV).join('\n    ')}
  </ul></section>
</main>`, doc('day.js') + doc('loc.js')));
ghi('404.html', khung({ ten: `Không có trang này: ${TRANG.ten}`, moTa: TRANG.moTa, duong: '/', }, `<main class="khung xem"><header><h1>Không có trang này</h1><p class="hoi">Có thể bài đã được thay bằng bài khác. Các thí nghiệm và video đang có đều nằm ở <a href="/">trang chủ</a>.</p></header></main>`).replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"'));

const duong = ['/', ...THI_NGHIEM.map((t) => `/thi-nghiem/${t.ma}/`), ...VIDEO.map((v) => `/video/${v.ma}/`)];
ghi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${duong.map((d) => `  <url><loc>${TRANG.goc}${d}</loc></url>`).join('\n')}\n</urlset>\n`);
ghi('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${TRANG.goc}/sitemap.xml\n`);
ghi('favicon.svg', oVuong({ bo: 13 }) + '\n');
console.log('Đã dựng', duong.length, 'trang');
