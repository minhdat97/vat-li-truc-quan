// Lời thoại chạy theo video; bấm một câu để tới đúng đoạn đó. Ẩn/hiện được, máy nhớ lựa chọn cho mọi video.
(() => {
  const v = document.querySelector('video'), cuon = document.querySelector('.loi-cuon'), nut = [...cuon.querySelectorAll('button')], moc = nut.map((b) => +b.dataset.t);
  let i = -1;
  nut.forEach((b) => b.addEventListener('click', () => { v.currentTime = +b.dataset.t + 0.01; v.play(); }));
  const theo = () => {
    let k = -1; while (k + 1 < moc.length && moc[k + 1] <= v.currentTime) k++;
    if (k === i) return; nut[i]?.removeAttribute('aria-current'); i = k; if (k < 0) return;
    nut[k].setAttribute('aria-current', 'true'); cuon.scrollTop = nut[k].offsetTop - cuon.clientHeight / 2 + nut[k].offsetHeight / 2;
  };
  const rap = document.querySelector('.rap'), an = document.getElementById('an-loi'), hien = document.getElementById('hien-loi');
  const dat = (tat) => { rap.classList.toggle('kin', tat); hien.hidden = !tat; i = -1; cuon.querySelector('[aria-current]')?.removeAttribute('aria-current'); theo(); };
  const nho = (tat) => { try { localStorage.setItem('an-loi-thoai', tat ? '1' : ''); } catch { /* trình duyệt chặn lưu thì thôi */ } };
  an.addEventListener('click', () => { dat(true); nho(true); hien.focus({ preventScroll: true }); });
  hien.addEventListener('click', () => { dat(false); nho(false); an.focus({ preventScroll: true }); });
  try { if (localStorage.getItem('an-loi-thoai')) dat(true); } catch { /* như trên */ }
  v.addEventListener('pointerdown', () => v.classList.add('chuot')); addEventListener('keydown', () => v.classList.remove('chuot'));   // viền chọn chỉ dành cho người dùng bàn phím
  v.addEventListener('timeupdate', theo); v.addEventListener('seeked', theo);
})();
