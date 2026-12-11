# Arahan desain Daftar UNSERA

Referensi visual utama: [situs resmi UNSERA](https://unsera.ac.id/). Cocokkan palet dan nuansa dari tampilan resmi; jangan tetapkan kode warna sebelum dicek. Buat landing page satu halaman yang terasa lebih premium, modern, dan bersih tanpa menyalin layout mentah. Font: **Plus Jakarta Sans** untuk judul, isi, navigasi, dan tombol.

Prioritaskan HP: satu tombol utama untuk formulir minat, pilihan S1/S2/RPL mudah dibandingkan, dan biaya pendaftaran, syarat, tahapan, serta kontak dapat ditemukan cepat. Label **Klaim Voucher** harus berbeda dari alur pendaftaran resmi. Pertahankan identitas dan favicon asli UNSERA. Informasi promo/tanggal/biaya/akreditasi dicek sebelum rilis; jangan ubah tautan tujuan atau domain saat membuat preview.

Pembagian: Chat Project merancang dan membuat draf HTML5; Mrs. Dot menyiapkan arsip media dan memeriksa alur/QA. Publikasi produksi tetap menunggu persetujuan Bang Dhani.

## GA4 untuk migrasi

Gunakan kembali properti **UNSERA (358653486)**. Windsor memverifikasi hostname `daftarunsera.id` mengirim 119 views dalam rentang last_30d saat dicek 11 Des 2026. ID numerik properti bukan Measurement ID. Ambil dan cocokkan ID `G-…` dari web stream resmi dan tag situs lama sebelum implementasi. Pertahankan satu jalur pengiriman (GTM yang dipakai sekarang atau satu Google tag, bukan keduanya). Matikan tracking produksi di preview, hormati pilihan consent, dan jangan kirim isi formulir, nomor telepon, email atau parameter URL berisi data pendaftar. Uji Realtime dan pastikan tidak ada page_view ganda sebelum/ketika cutover sesuai persetujuan. Jangan buat properti baru atau ubah tag situs live saat tahap desain.

## Tujuan iklan: lead calon mahasiswa baru

Landing page ini adalah pintu masuk kampanye ads, bukan portal registrasi PMB. Tujuan utamanya **lead calon mahasiswa yang berhasil submit form minat**, bukan sekadar klik CTA. Gunakan satu CTA konversi yang konsisten, misalnya **“Isi Form Minat”**; jelaskan apa yang terjadi setelah mengisi dan bedakan dari pendaftaran resmi serta klaim voucher. Jangan memberi jaminan diterima, menampilkan kelangkaan, atau mengiklankan biaya/promo tanpa konfirmasi. Prioritaskan hero dengan manfaat konkret, pilihan S1/S2/RPL, biaya dan syarat ringkas, bukti resmi serta form cepat di HP. Tautan blog boleh tersedia, tetapi sekunder bagi pengunjung iklan. Jaga parameter atribusi kampanye yang aman; verifikasi submit dari Jotform lebih dulu sebelum menamai konversi penjualan/lead. Jika belum ada sinyal submit yang valid, laporkan outbound click terpisah, jangan menyebutnya lead. Jangan kirim PII formulir ke GA4.

## Tampilan form Jotform

Setelah desain landing page disetujui, siapkan versi review form Klaim Voucher UNSERA (form 262082798783069) dengan logo, palet, Plus Jakarta Sans bila didukung, tombol, jarak, label, dan tampilan HP selaras dengan landing page. Uji label, kontras, fokus keyboard serta tampilan kesalahan tanpa mengirim respons ke form live. Jaga form dan tautan lama tetap berjalan: jangan mengubah field, alur, notifikasi, routing, respons, atau memublikasikan perubahan sebelum draf direview. Usulan form minat singkat untuk ads adalah keputusan terpisah, bukan perubahan otomatis ke form voucher.

## Ilustrasi dan animasi

Pakai ilustrasi sebagai pelengkap, bukan pengganti foto kampus asli. Gunakan palet resmi dan pertahankan satu CTA utama untuk form minat.

- **Vanta.js:** satu background dekoratif halus di area hero desktop. Hero dan CTA tampil dulu dengan background statis; aktifkan Vanta secara tertunda setelah konten utama siap. Di HP, mode pengurangan gerak, hemat data bila terdeteksi, atau tanpa dukungan WebGL, tetap gunakan background statis. Jangan mengganggu kontras, scroll atau klik.
- **Rough Notation:** satu aksen garis bawah pada frasa manfaat utama. Jalan sekali, tanpa menggeser layout atau menyembunyikan teks. Gunakan penekanan CSS statis sebagai fallback.
- **Lottie:** satu ilustrasi kecil bertema alur minat/pendaftaran, dimuat saat mendekati viewport dan diputar sekali. Simpan aset lokal yang lisensinya jelas, sediakan fallback statis. Jangan taruh animasi berat di atas lipatan layar atau jadikan animasi sebagai bukti submit.

QA: ukuran HP 320–390 px dan desktop, navigasi keyboard, `prefers-reduced-motion`, gagal WebGL/JS, cek CTA tetap terbaca dan bisa dipakai, serta bandingkan performa dengan versi statis. Jika animasi memperlambat akses ke CTA, fallback statis tetap jadi default. Hanya di branch desain/preview; tidak mengubah situs live, DNS, form, atau analytics.
