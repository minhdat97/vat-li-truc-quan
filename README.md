# Vật lí trực quan

Thí nghiệm ảo và video về vật lí, khoa học cho học sinh cấp 2 và cấp 3: https://vatly.trolygiaovien.id.vn/

- **Thí nghiệm** (`thi-nghiem/`): lực từ lên dây dẫn (3D), hạt điện trong từ trường (3D), nổi hay chìm, mạch điện, thấu kính hội tụ, con lắc lò xo, từ trường của dòng điện (3D), giao thoa ánh sáng. Mỗi bài là một tệp HTML chạy được không cần mạng.
- **Video** (`video/`): Electron bò chậm sao động cơ quay được, Vì sao cực quang ở gần hai cực, Vì sao tàu thép nổi được, Vì sao cầu vồng cong, Vòng tròn ẩn trong lò xo, Vệ tinh đang rơi. Có lời đọc, phụ đề, lời thoại bấm được và câu hỏi kèm lời giải.

## Thêm bài

1. Thêm một mục vào `cong-cu/noi-dung.mjs` (`cap` là cấp học để lọc ở trang chủ: `'2'`, `'3'` hoặc `'2 3'`). Ảnh đại diện để ở `anh/<mã bài>.jpg`, video và phụ đề ở `video/<mã bài>.mp4` và `.srt` (Cloudflare Pages giới hạn 25 MB mỗi tệp).
2. Chạy `node cong-cu/dung-trang.mjs`.
3. Đẩy lên nhánh `main`, trang tự cập nhật.

Không sửa tay các tệp `index.html`, `404.html`, `.vtt`, `sitemap.xml`: bộ dựng sẽ ghi đè.

Bản cũ "Vật lý bằng giấy" (sáu bài thí nghiệm giấy và sáu phim ngắn) nằm ở tag `ban-giay-23-12-2026`.
