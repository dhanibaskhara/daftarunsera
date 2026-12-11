// CP02 v0.2: local-only QA. No tracking libraries, network, storage, or PII.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#')) return;
  // Verified contact destinations are the only external links enabled in preview.
  if (href === 'https://wa.me/6287788902251' || href === 'mailto:info@unsera.ac.id') return;
  event.preventDefault();
  window.alert('Draf QA — tautan eksternal belum aktif. Tujuan: ' + href);
});
document.getElementById('demo-next')?.addEventListener('click', () => {
  const chosen = document.querySelector('input[name="demo-program"]:checked');
  document.getElementById('demo-status').textContent = chosen
    ? 'Simulasi berhasil mencapai langkah buka form. Bukan submit lead; tidak ada data yang dikirim.'
    : 'Pilih jenjang terlebih dahulu untuk melanjutkan simulasi.';
});
