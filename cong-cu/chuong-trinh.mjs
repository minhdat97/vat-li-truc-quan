// Khung cấp – lớp – chủ đề, theo Chương trình 2018: phần vật lí của Khoa học tự nhiên 6–9 và môn Vật lí 10–12.
// Bài gắn vào đây bằng `o: ['8/ap-suat', …]` trong noi-dung.mjs; chỗ ghi đầu tiên là chỗ chính.
// `chuyenDe: 1` là chuyên đề học tập, chỉ hiện khi đã có bài.
const cd = (ma, ten, them = {}) => ({ ma, ten, ...them });
export const CAP = [
  { cap: 2, ten: 'Cấp 2', mon: 'Phần vật lí của môn Khoa học tự nhiên', lop: [
    { lop: 6, chuDe: [cd('phep-do', 'Các phép đo'), cd('luc', 'Lực'), cd('nang-luong', 'Năng lượng'), cd('bau-troi', 'Trái Đất và bầu trời')] },
    { lop: 7, chuDe: [cd('toc-do', 'Tốc độ'), cd('am-thanh', 'Âm thanh'), cd('anh-sang', 'Ánh sáng'), cd('tu', 'Từ')] },
    { lop: 8, chuDe: [cd('ap-suat', 'Khối lượng riêng và áp suất'), cd('lam-quay', 'Tác dụng làm quay của lực'), cd('dien', 'Điện'), cd('nhiet', 'Nhiệt')] },
    { lop: 9, chuDe: [cd('nang-luong-co-hoc', 'Năng lượng cơ học'), cd('anh-sang', 'Ánh sáng'), cd('dien', 'Điện'), cd('dien-tu', 'Điện từ'), cd('nang-luong-cuoc-song', 'Năng lượng với cuộc sống')] },
  ] },
  { cap: 3, ten: 'Cấp 3', mon: 'Môn Vật lí', lop: [
    { lop: 10, chuDe: [cd('dong-hoc', 'Động học'), cd('dong-luc-hoc', 'Động lực học'), cd('cong-nang-luong', 'Công, năng lượng, công suất'), cd('dong-luong', 'Động lượng'), cd('chuyen-dong-tron', 'Chuyển động tròn'), cd('bien-dang', 'Biến dạng của vật rắn')] },
    { lop: 11, chuDe: [cd('dao-dong', 'Dao động'), cd('song', 'Sóng'), cd('dien-truong', 'Điện trường'), cd('mach-dien', 'Dòng điện, mạch điện'), cd('truong-hap-dan', 'Chuyên đề: Trường hấp dẫn', { chuyenDe: 1 })] },
    { lop: 12, chuDe: [cd('nhiet', 'Vật lí nhiệt'), cd('khi-li-tuong', 'Khí lí tưởng'), cd('tu-truong', 'Từ trường'), cd('hat-nhan', 'Vật lí hạt nhân'), cd('xoay-chieu', 'Chuyên đề: Dòng điện xoay chiều', { chuyenDe: 1 }), cd('y-hoc', 'Chuyên đề: Vật lí trong chẩn đoán y học', { chuyenDe: 1 }), cd('luong-tu', 'Chuyên đề: Vật lí lượng tử', { chuyenDe: 1 })] },
  ] },
];
// Xếp bài vào khung; báo lỗi nếu bài chưa có chỗ hoặc ghi sai mã.
export function xepBai(thiNghiem, video) {
  const bai = [...thiNghiem.map((b) => ({ ...b, loai: 'thi-nghiem' })), ...video.map((b) => ({ ...b, loai: 'video' }))];
  const cac = CAP.flatMap((c) => c.lop.map((l) => ({ ...l, cap: c.cap, mon: c.mon, chuDe: l.chuDe.map((d) => ({ ...d, bai: bai.filter((b) => b.o.includes(`${l.lop}/${d.ma}`)) })) })));
  const co = new Set(cac.flatMap((l) => l.chuDe.map((d) => `${l.lop}/${d.ma}`)));
  for (const b of bai) { if (!b.o?.length) throw new Error(`${b.ma}: chưa ghi thuộc lớp, chủ đề nào`); for (const o of b.o) if (!co.has(o)) throw new Error(`${b.ma}: không có chủ đề "${o}"`); }
  for (const l of cac) { l.chuDe = l.chuDe.filter((d) => d.bai.length || !d.chuyenDe); l.bai = [...new Set(l.chuDe.flatMap((d) => d.bai))]; }
  return cac;
}
