# CP02 — QA kandidat Work

Basis redesign/cp02-mobile-first 2b01a5e. Cabang kandidat work/cp02-ui-polish untuk pengujian lokal. Preview publik sebelumnya menggunakan branch preview/cp02-pages.

## Jalankan secara lokal

```sh
git clone --single-branch --branch work/cp02-ui-polish https://github.com/dhanibaskhara/daftarunsera.git
cd daftarunsera
git rev-parse HEAD
python3 -m http.server 8080 --bind 127.0.0.1
```

Buka http://127.0.0.1:8080/. Gunakan lebar 320, 390, dan 1440 px. Jika menerima patch, checkout commit basis 2b01a5e di branch baru, lalu jalankan `git am CP02-UI-Polish.patch` sebelum menjalankan server.

## Skenario

1. Klik Isi Form Minat di header, hero, biaya, penutup, dan sticky HP. Masing-masing menuju bagian minat. Di HP, cek bagian paling bawah footer serta fokus keyboard agar seluruh target berada di atas CTA sticky. Sticky muncul setelah CTA hero keluar dari layar dan tetap terlihat ketika memegang fokus.
2. Coba Jotform dengan pilihan studi kosong dan setelah memilih. Gunakan Tab, Space, dan panah untuk radio S1/S2/RPL. Indikator dan tanda centang mengikuti pilihan. Hitung naik di bagian program berakhir pada 3, angka yang tersedia langsung bagi pembaca layar.
3. Klik Isi Form Minat dalam bagian minat, Klaim Voucher, dan portal PMB. Dialog QA menampilkan tujuan masing-masing. Dua tombol formulir memakai `https://form.jotform.com/262082798783069` tanpa query atau prefill. Portal PMB menggunakan `https://pmb.unsera.ac.id/`. Cek Escape dan fokus kembali. Uji juga dengan JavaScript mati. Tautan form menuju catatan QA lokal. WhatsApp dan email merupakan tautan aktif, verifikasi tujuan tanpa mengirim pesan.
4. Di Network, cek font lokal Plus Jakarta Sans, logo dan favicon UNSERA. Cek sprite SVG lokal, label navigasi, ikon kontak dan chevron FAQ. Aset motion dimuat dari repo setelah konten awal. Cek nol request ke Jotform, GA4, GTM, atau pixel. Tidak ada UI penerimaan lead. Keberhasilan submit belum diverifikasi.
5. Ulangi dengan reduced motion dan JavaScript mati. Cek garis bawah dan ilustrasi statis, count tetap 3, dan CTA tetap bekerja. Uji FAQ lewat keyboard serta overflow dengan menu, FAQ terbuka, dan dialog QA.
6. Cek tarif panduan untuk S1 non-konversi dan S2/konversi. RPL masih perlu konfirmasi karena portal dan halaman program RPL berbeda. Bukti kampus mengarah ke dokumentasi UNSERA. Foto kampanye lama tetap di arsip sumber dan tidak dirender.

## Aset gerak

Rough Notation 0.5.1 dan Lottie Web Light 5.13.0 berasal dari rilis npm dan menyertakan lisensi MIT masing-masing di `assets/js/vendor/`. Animasi `assets/motion/pmb-steps.json` adalah ilustrasi geometris orisinal tanpa foto, aset pihak ketiga, atau data pendaftar. Lottie dimuat saat ilustrasi mendekati viewport. Vanta tidak ditambahkan karena render WebGL berulang dan biaya runtime untuk dekorasi hero. Sampel Vanta Dots dan Three.js berjumlah sekitar 626 KB sebelum kompresi. Hero memakai gradien CSS.

## Pemeriksaan sebelum rilis

Verifikasi izin foto kampus, tarif/periode (terutama RPL), otorisasi kontak kampanye, ketentuan voucher/privasi, bukti submit valid Jotform, dan GTM/GA4 consent serta stream match. Rekonsiliasi konten dan URL blog sesuai inventaris. Uji kandidat oleh Mrs. Dot dan tunggu persetujuan Owner sebelum publikasi.
