// Chép địa chỉ góp ý: máy ở trường thường không có ứng dụng thư.
document.querySelectorAll('[data-chep]').forEach((n) => n.addEventListener('click', async () => {
  let duoc = false; try { await navigator.clipboard.writeText(n.dataset.chep); duoc = true; } catch { const t = document.createElement('textarea'); t.value = n.dataset.chep; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); try { duoc = document.execCommand('copy'); } catch { /* máy chặn thì thôi */ } t.remove(); }
  const cu = n.dataset.cu ??= n.textContent; n.textContent = duoc ? 'Đã chép' : 'Không chép được'; clearTimeout(n.hen); n.hen = setTimeout(() => { n.textContent = cu; }, 2500);
}));
