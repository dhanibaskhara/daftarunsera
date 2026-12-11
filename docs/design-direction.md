# Arahan desain Daftar UNSERA

Referensi visual utama: [situs resmi UNSERA](https://unsera.ac.id/). Cocokkan palet dan nuansa dari tampilan resmi; jangan tetapkan kode warna sebelum dicek. Buat landing page satu halaman yang terasa lebih premium, modern, dan bersih tanpa menyalin layout mentah. Font: **Plus Jakarta Sans** untuk judul, isi, navigasi, dan tombol.

Prioritaskan HP: satu tombol utama **Daftar Sekarang**, pilihan S1/S2/RPL mudah dibandingkan, dan biaya pendaftaran, syarat, tahapan, serta kontak dapat ditemukan cepat. Label **Klaim Voucher** harus berbeda dari alur pendaftaran resmi. Pertahankan identitas dan favicon asli UNSERA. Informasi promo/tanggal/biaya/akreditasi dicek sebelum rilis; jangan ubah tautan tujuan atau domain saat membuat preview.

Pembagian: Chat Project merancang dan membuat draf HTML5; Mrs. Dot menyiapkan arsip media dan memeriksa alur/QA. Publikasi produksi tetap menunggu persetujuan Bang Dhani.

## GA4 untuk migrasi

Gunakan kembali properti **UNSERA (358653486)**. Windsor memverifikasi hostname `daftarunsera.id` mengirim 119 views dalam rentang last_30d saat dicek 11 Des 2026. ID numerik properti bukan Measurement ID. Ambil dan cocokkan ID `G-…` dari web stream resmi dan tag situs lama sebelum implementasi. Pertahankan satu jalur pengiriman (GTM yang dipakai sekarang atau satu Google tag, bukan keduanya). Matikan tracking produksi di preview, hormati pilihan consent, dan jangan kirim isi formulir, nomor telepon, email atau parameter URL berisi data pendaftar. Uji Realtime dan pastikan tidak ada page_view ganda sebelum/ketika cutover sesuai persetujuan. Jangan buat properti baru atau ubah tag situs live saat tahap desain.
