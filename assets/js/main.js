// CP02 v0.3: local-only QA. Shared legacy Jotform destination; no submissions. No tracking libraries, network, storage, or PII.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#')) return;
  event.preventDefault();
  window.alert('Draf QA — tautan eksternal belum aktif. Tujuan: ' + href);
});
