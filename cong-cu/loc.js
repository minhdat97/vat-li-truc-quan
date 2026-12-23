// Lọc theo cấp học; giữ lựa chọn trong địa chỉ (?cap=2) để gửi link đúng phần.
(() => {
  const o = document.querySelector('.loc'), nut = [...o.querySelectorAll('button')], bai = [...document.querySelectorAll('.bai')];
  const loc = (c) => { nut.forEach((b) => b.setAttribute('aria-pressed', b.dataset.loc === c)); bai.forEach((b) => { b.hidden = !!c && !b.dataset.cap.split(' ').includes(c); });
    document.querySelectorAll('.luoi').forEach((l) => { const h = [...l.children].filter((b) => !b.hidden); if (l.closest('#thi-nghiem')) h.forEach((b, i) => b.classList.toggle('rong', !i)); }); };
  nut.forEach((b) => b.addEventListener('click', () => { loc(b.dataset.loc); history.replaceState(null, '', b.dataset.loc ? '?cap=' + b.dataset.loc : location.pathname); }));
  const c = new URLSearchParams(location.search).get('cap'); o.hidden = false; loc(['2', '3'].includes(c) ? c : '');
})();
