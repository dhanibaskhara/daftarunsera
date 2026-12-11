# CP02: SEO sebelum cutover

- Tujuh rute inti: beranda, blog, dan lima artikel dengan path lama yang sama. Tidak butuh redirect untuk URL yang tidak berubah. Draf artikel direkonsiliasi: topik jurusan bukan salinan cara daftar; voucher lama tidak ditampilkan sebagai promo aktif. Naskah asli tetap di archive/blog.
- Kandidat dan preview harus tetap noindex. Rilis produksi kelak perlu menghapus noindex dan blok robots sementara hanya pada domain resmi, mengisi canonical mandiri berdasarkan peta di bawah, dan menyajikan sitemap produksi (template docs/CP02-production-sitemap.xml, jangan dipublikasi di preview). Buat 301 satu-ke-satu jika path memang berubah. Jangan alihkan semua 404 ke beranda.
- Sebelum rilis, cek Google Search Console untuk URL dengan klik/tautan masuk, verifikasi /category/berita/ dan /author/unsera/ dari sitemap WordPress, lalu tentukan KEEP, redirect yang valid, atau 404 yang disengaja. Verifikasi juga URL gambar lama yang masih mengundang trafik. Jangan matikan WordPress/sitemap live sebelum rencana rilis disetujui.
- Setelah rilis: cek robots, canonical dan 200/301 per URL, submit sitemap dan gunakan URL Inspection. Tidak ada janji hasil crawling atau ranking.

## Peta canonical produksi

- https://daftarunsera.id/
- https://daftarunsera.id/blog/
- https://daftarunsera.id/daftar-jurusan-universitas-serang-raya-unsera-2026-akreditasi-prospek-kerja-dan-biaya/
- https://daftarunsera.id/cara-daftar-kuliah-di-universitas-serang-raya-unsera-panduan-lengkap-pmb-2026/
- https://daftarunsera.id/biaya-kuliah-universitas-serang-raya-unsera-2026-terbaru-semua-fakultas/
- https://daftarunsera.id/pmb-unsera-2026-jadwal-syarat-pendaftaran-biaya-kuliah-dan-cara-daftar/
- https://daftarunsera.id/voucher-potongan-biaya-kuliah-unsera-rp2-500-000-cara-klaim-dan-syarat-lengkap/

## Sumber primer

- https://unsera.ac.id/fakultas-dan-prodi/
- https://pmb.unsera.ac.id/
- https://info-pmb.unsera.ac.id/biaya-perkuliahan/
- https://info-pmb.unsera.ac.id/
