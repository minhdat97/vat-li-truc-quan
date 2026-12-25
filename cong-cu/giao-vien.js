// Mã QR phóng to để chiếu lên bảng
(() => {
  const hop = document.querySelector('.hop-qr'), anh = hop.querySelector('img'), ten = hop.querySelector('h2'), dc = hop.querySelector('p');
  document.querySelectorAll('[data-qr]').forEach((n) => n.addEventListener('click', () => { anh.src = `/qr/${n.dataset.qr}.svg`; anh.alt = `Mã QR mở bài ${n.dataset.ten}`; ten.textContent = n.dataset.ten; dc.textContent = n.dataset.url; hop.showModal(); }));
  hop.addEventListener('click', (e) => { if (e.target === hop || e.target.closest('button')) hop.close(); });
})();
