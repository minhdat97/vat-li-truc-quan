// Toàn bộ nội dung của trang. Thêm bài: thêm một mục ở đây rồi chạy node cong-cu/dung-trang.mjs
export const TRANG = {
  goc: 'https://vatly.trolygiaovien.id.vn', ten: 'Vật lí trực quan',
  moTa: 'Thí nghiệm ảo và video về vật lí, khoa học cho học sinh cấp 2 và cấp 3. Mở là dùng, không cần tài khoản.',
};
export const THI_NGHIEM = [
  { ma: 'con-lac-lo-xo', nguon: 'Con lắc lò xo.html', ten: 'Con lắc lò xo', lop: 'Lớp 11',
    hoi: 'Kéo vật ra xa gấp đôi, nó có về chậm hơn không?',
    lam: 'Đo chu kì khi đổi biên độ, khối lượng, độ cứng và cả nơi làm thí nghiệm. Rồi dùng lò xo để cân một vật và tìm g của hành tinh lạ.',
    alt: 'Vật nặng treo dưới lò xo, bên cạnh là băng giấy ghi đường hình sin' },
  { ma: 'tu-truong-dong-dien', nguon: 'Từ trường của dòng điện.html', ten: 'Từ trường của dòng điện', lop: 'Lớp 12, phần Khám phá dùng được cho lớp 7',
    hoi: 'Đóng mạch điện, vì sao kim nam châm quay?',
    lam: 'Không gian 3D xoay được. Xem đường sức quanh dây thẳng, vòng dây, ống dây, đo từ trường rồi tìm sợi dây giấu trong tường.',
    alt: 'Dây dẫn thẳng xuyên qua bàn, các kim nam châm xếp thành vòng quanh dây' },
  { ma: 'giao-thoa-anh-sang', nguon: 'Giao thoa ánh sáng.html', ten: 'Giao thoa ánh sáng', lop: 'Lớp 11',
    hoi: 'Bớt đi một nguồn sáng, vì sao chỗ tối lại sáng lên?',
    lam: 'Hai khe, một màn, một thước kẹp. Đo khoảng vân, tìm bước sóng của đèn laser lạ và chiết suất của chất lỏng lạ.',
    alt: 'Sóng từ hai khe chồng lên nhau, trên màn hiện các vân sáng tối' },
];
export const VIDEO = [
  { ma: 'vong-tron-an-trong-lo-xo', ten: 'Vòng tròn ẩn trong lò xo', lop: 'Lớp 11', giay: 270, anh: 186,
    hoi: 'Hai lò xo giống hệt nhau, một bên kéo xa gấp đôi. Thả cùng lúc, bên nào về trước?',
    moTa: 'Từ cái bóng của một điểm quay tròn đều đến công thức chu kì con lắc lò xo, chứng minh từng bước.',
    alt: 'Hai điểm cùng quay trên hai vòng tròn, bóng của chúng trùng với hai con lắc lò xo',
    lienQuan: 'con-lac-lo-xo',
    cauHoi: [
      ['Ở vị trí nào vật chuyển động nhanh nhất? Ở đó gia tốc bằng bao nhiêu?', 'Ở vị trí cân bằng. Tại đó x = 0 nên a = −ω²x = 0. Ra tới biên thì ngược lại: vận tốc bằng 0, gia tốc có độ lớn cực đại ω²A.'],
      ['Vẫn lò xo đó, muốn chu kì dài gấp đôi thì khối lượng phải thay đổi thế nào?', 'Tăng gấp 4 lần. Chu kì T = 2π√(m/k) tỉ lệ với căn bậc hai của khối lượng.'],
      ['Vật 0,4 kg, lò xo 40 N/m, kéo ra 4 cm rồi thả nhẹ. Tốc độ lớn nhất của vật là bao nhiêu?', 'ω = √(40/0,4) = 10 rad/s, nên v lớn nhất = ωA = 10 × 4 = 40 cm/s.'],
    ] },
  { ma: 've-tinh-dang-roi', ten: 'Vệ tinh đang rơi', lop: 'Lớp 10', giay: 256, anh: 72,
    hoi: 'Ở độ cao 400 km, trọng lực vẫn còn gần 90% so với mặt đất. Vậy vì sao trạm vũ trụ không rơi xuống?',
    moTa: 'Khẩu pháo tưởng tượng của Newton, cách tính tốc độ 7,9 km/s và lí do phi hành gia lơ lửng.',
    alt: 'Khẩu pháo trên đỉnh núi bắn các viên đạn đi xa dần, viên cuối bay vòng quanh Trái Đất',
    cauHoi: [
      ['Nếu trọng lực đột nhiên biến mất, trạm vũ trụ sẽ chuyển động thế nào?', 'Bay thẳng đều theo tiếp tuyến của quỹ đạo tại điểm đó, vì không còn lực nào đổi hướng vận tốc của nó.'],
      ['Một trạm vũ trụ nặng gấp đôi ở cùng độ cao thì có phải bay nhanh hơn không?', 'Không. Từ g = v²/r suy ra v = √(gr), trong đó không có khối lượng.'],
      ['Tính tốc độ và chu kì của trạm ở độ cao 400 km, biết ở đó g = 8,7 m/s² và bán kính Trái Đất là 6370 km.', 'r = 6370 + 400 = 6770 km. v = √(8,7 × 6 770 000) ≈ 7 670 m/s ≈ 7,7 km/s. T = 2πr/v ≈ 5 540 s ≈ 92 phút.'],
    ] },
];
