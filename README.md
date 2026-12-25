# Vật lí trực quan

Thí nghiệm ảo và video về vật lí, khoa học cho học sinh cấp 2 và cấp 3: https://vatly.trolygiaovien.id.vn/

Trang chủ là mục lục Cấp → Lớp → Chủ đề (khung ở `cong-cu/chuong-trinh.mjs`, theo Chương trình 2018). Mỗi lớp có một trang `lop-6/` … `lop-12/`.

- **Thí nghiệm** (`thi-nghiem/`): mỗi bài là một tệp HTML chạy được không cần mạng.
- **Trang giáo viên** (`giao-vien/`): mọi bài xếp theo lớp, có tờ hướng dẫn (mục tiêu, tiến trình, đáp án), tệp tải về và mã QR (`qr/`). Sinh từ `index.md` của bài (`cong-cu/huong-dan.mjs`), không cho máy tìm kiếm ghi nhận.
- **Video** (`video/`): có lời đọc, phụ đề, lời thoại bấm được và câu hỏi kèm lời giải.

## Thêm bài

1. Thêm một mục vào `cong-cu/noi-dung.mjs` (`o` là danh sách lớp/chủ đề, ví dụ `['9/dien', '11/mach-dien']`, chỗ chính ghi trước; `ghi` là chú thích riêng cho một lớp; `ngay` để bài hiện ở mục Mới thêm). Ảnh đại diện để ở `anh/<mã bài>.jpg`, video và phụ đề ở `video/<mã bài>.mp4` và `.srt` (Cloudflare Pages giới hạn 25 MB mỗi tệp).
2. Thêm từ khoá của bài vào `cong-cu/tim-kiem.mjs` (ô tìm bài dùng, thiếu thì bộ dựng báo lỗi). Video có thí nghiệm đi kèm thì ghi `lienQuan`, mục Xem tiếp ở cả hai bài lấy từ đó. Thí nghiệm đứng một mình trong chủ đề thì ghi `xem: ['mã bài', …]`, nếu không mục đó bị trống.
3. Chạy `node cong-cu/dung-trang.mjs`.
4. Đẩy lên nhánh `main`, trang tự cập nhật.

Ba bài dưới banner trang chủ chọn ở `NOI_BAT`, địa chỉ nhận góp ý ở `TRANG.thu` (đều trong `noi-dung.mjs`). Màu chung của trang là xanh mực (`XANH` trong `logo.mjs`, `--dam` trong `kieu.css`), không trùng màu lớp nào.

Không sửa tay các tệp `index.html`, `404.html`, `.vtt`, `sitemap.xml`, `tim.json`, `qr/`: bộ dựng sẽ ghi đè.

Bản cũ "Vật lý bằng giấy" (sáu bài thí nghiệm giấy và sáu phim ngắn) nằm ở tag `ban-giay-23-12-2026`.
