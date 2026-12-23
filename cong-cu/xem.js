// Lời thoại chạy theo video; bấm một câu để tới đúng đoạn đó.
(() => {
  const v = document.querySelector('video'), cuon = document.querySelector('.loi-cuon'), nut = [...cuon.querySelectorAll('button')], moc = nut.map((b) => +b.dataset.t);
  let i = -1;
  nut.forEach((b) => b.addEventListener('click', () => { v.currentTime = +b.dataset.t + 0.01; v.play(); }));
  const theo = () => {
    let k = -1; while (k + 1 < moc.length && moc[k + 1] <= v.currentTime) k++;
    if (k === i) return; nut[i]?.removeAttribute('aria-current'); i = k; if (k < 0) return;
    nut[k].setAttribute('aria-current', 'true'); cuon.scrollTop = nut[k].offsetTop - cuon.clientHeight / 2 + nut[k].offsetHeight / 2;
  };
  v.addEventListener('timeupdate', theo); v.addEventListener('seeked', theo);
})();
