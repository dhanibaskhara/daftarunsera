// Draf CP02: navigasi dan FAQ memakai HTML native, tanpa JavaScript wajib.
// Tidak ada tracking, data collection, cookies, atau pengiriman formulir.
// QA mode: cegah navigasi keluar agar reviewer tidak tidak sengaja mengirim data.
// Tautan tetap terlihat pada href untuk audit tujuan; gunakan copy link untuk review manual.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#')) return;
  event.preventDefault();
  window.alert('Draf review — tautan eksternal belum diaktifkan untuk penggunaan publik. Tujuan: ' + href);
});
