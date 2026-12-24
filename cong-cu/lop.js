// Thanh chủ đề: tô mục đang đọc và kéo nó vào tầm nhìn khi thanh phải cuộn ngang
(() => {
  const nav = document.querySelector('.muc-luc'); if (!nav) return;
  const a = [...nav.querySelectorAll('a')], muc = a.map((x) => document.getElementById(x.hash.slice(1))), ul = nav.firstElementChild; let cu = -1;
  function xem() {
    const y = nav.getBoundingClientRect().bottom + 90; let i = 0; muc.forEach((m, k) => { if (m.getBoundingClientRect().top <= y) i = k; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2 && muc.at(-1).getBoundingClientRect().top < innerHeight * .6) i = muc.length - 1;
    if (i === cu) return; if (cu >= 0) a[cu].removeAttribute('aria-current'); a[cu = i].setAttribute('aria-current', 'true');
    ul.scrollTo({ left: a[i].offsetLeft - (ul.clientWidth - a[i].offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  addEventListener('scroll', xem, { passive: true }); addEventListener('resize', xem); xem();
})();
