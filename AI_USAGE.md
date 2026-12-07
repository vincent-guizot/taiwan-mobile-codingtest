# Catatan penggunaan AI

AI coding assistant (Codex/ChatGPT) digunakan untuk menerjemahkan brief menjadi implementasi, menulis komponen dan pengujian, menjalankan pemeriksaan, serta meninjau screenshot hasil browser.

## Instruksi dan konteks yang digunakan

1. Brief awal menetapkan lima fitur: dialog checkout/hapus, notifikasi tambah, total kuantitas, pencarian produk, dan perbaikan pembaruan jumlah berulang.
2. Kriteria evaluasi menekankan framework, pemisahan komponen, state management, custom hooks, CSS yang terorganisasi, kualitas logika, dan verifikasi hasil.
3. Klarifikasi pengguna mempersempit katalog menjadi HP, gadget, dan tablet, dengan checkout simulasi.
4. Pengguna meminta agar ForgeGuard tidak digunakan. Implementasi dan verifikasi dilanjutkan tanpa workflow atau CLI ForgeGuard.
5. Pengguna meminta remote Git `origin` diarahkan ke repository `vincent-guizot/taiwan-mobile-codingtest`.

## Keputusan yang dihasilkan

- React + TypeScript + Vite untuk komponen fungsional dan pemeriksaan kontrak data.
- Zustand untuk state keranjang lintas komponen dan penyimpanan lokal.
- Functional state updates untuk mencegah kehilangan perubahan saat klik berulang.
- Pemisahan state input sementara dari jumlah tersimpan untuk mendukung pengeditan multi-digit.
- Satu fungsi perhitungan untuk total unit, subtotal, ongkir, dan total checkout.
- Native `<dialog>` untuk modal dengan dukungan keyboard; fokus awal diberikan setelah `showModal()` agar tetap benar dalam React StrictMode.
- Katalog lokal dengan data demo yang dinyatakan secara eksplisit; tidak mengarang integrasi pembayaran atau backend.

## Pemeriksaan dan koreksi

- Pemeriksaan TypeScript dan production build melalui `npm run build`.
- Regression test melalui `npm test`, termasuk sepuluh penambahan berurutan dan input jumlah 12.
- Pengujian Chrome melalui `npm run test:e2e` pada viewport desktop dan emulasi ponsel.
- Pengujian awal menemukan fokus tombol batal belum berpindah setelah dialog dibuka; fokus diperbaiki dan pengujian diulang.
- Pemeriksaan gambar disesuaikan agar gambar lazy-loaded benar-benar dimuat sebelum validasi dan screenshot.
- Screenshot desktop dan ponsel diperiksa untuk memastikan tata letak katalog, gambar, dan keranjang sesuai.

AI menghasilkan implementasi dan usulan pemeriksaan; perilaku diverifikasi dengan build dan test yang dapat dijalankan ulang. Batas yang belum dicakup: pengujian perangkat fisik, browser selain Chrome, serta backend/pembayaran yang memang tidak termasuk cakupan tugas.
