# Vật lí trực quan

Thí nghiệm ảo và video về vật lí, khoa học cho học sinh cấp 2 và cấp 3: https://vatly.trolygiaovien.id.vn/

Trang chủ là mục lục Cấp → Lớp → Chủ đề (khung ở `cong-cu/chuong-trinh.mjs`, theo Chương trình 2018). Mỗi lớp có một trang `lop-6/` … `lop-12/`.

- **Thí nghiệm** (`thi-nghiem/`): mỗi bài là một tệp HTML chạy được không cần mạng.
- **Hướng dẫn cho giáo viên** (`giao-vien/`): mục tiêu, tiến trình và đáp án của từng thí nghiệm, mở từ trang của mỗi lớp. Sinh từ `index.md` của bài (`cong-cu/huong-dan.mjs`), không cho máy tìm kiếm ghi nhận.
- **Video** (`video/`): có lời đọc, phụ đề, lời thoại bấm được và câu hỏi kèm lời giải.

## Thêm bài

1. Thêm một mục vào `cong-cu/noi-dung.mjs` (`o` là danh sách lớp/chủ đề, ví dụ `['9/dien', '11/mach-dien']`, chỗ chính ghi trước; `ghi` là chú thích riêng cho một lớp; `ngay` để bài hiện ở mục Mới thêm). Ảnh đại diện để ở `anh/<mã bài>.jpg`, video và phụ đề ở `video/<mã bài>.mp4` và `.srt` (Cloudflare Pages giới hạn 25 MB mỗi tệp).
2. Chạy `node cong-cu/dung-trang.mjs`.
3. Đẩy lên nhánh `main`, trang tự cập nhật.

Không sửa tay các tệp `index.html`, `404.html`, `.vtt`, `sitemap.xml`: bộ dựng sẽ ghi đè.

Bản cũ "Vật lý bằng giấy" (sáu bài thí nghiệm giấy và sáu phim ngắn) nằm ở tag `ban-giay-23-12-2026`.
