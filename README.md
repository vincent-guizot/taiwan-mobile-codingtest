# orbit. — Shopping Cart

Halaman katalog HP, tablet, dan gadget dengan React, TypeScript, dan Zustand. Dibuat untuk technical test shopping cart Taiwan Mobile. Folder awal tidak berisi kode frontend, sehingga implementasi dibuat sebagai aplikasi baru.

## Menjalankan aplikasi

Gunakan Node.js **22.12+ atau 24 LTS** dan npm.

```bash
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya **http://127.0.0.1:5173**.

```bash
npm run build       # TypeScript strict check + production build ke dist/
npm run preview     # Menjalankan hasil production build
npm test            # Unit/regression tests
npm run test:e2e    # Pengujian Chrome desktop dan emulasi ponsel
npm run format:check
```

Pengujian E2E memakai Google Chrome yang terpasang di komputer. Jika menggunakan Chromium milik Playwright, hapus `channel: 'chrome'` dari `playwright.config.ts`, lalu jalankan `npx playwright install chromium`. Emulasi ponsel menggunakan Chromium, bukan perangkat iOS sungguhan.

## Fitur

- Enam produk demo dalam kategori **HP, Tablet, Gadget**.
- Pencarian tanpa membedakan huruf besar/kecil, mendukung beberapa kata, dan dapat digabungkan dengan filter kategori.
- Pengurutan berdasarkan pilihan katalog, harga, atau nama; empty state dengan tombol reset.
- Notifikasi setelah menambah produk; dapat ditutup dan otomatis hilang.
- Satu baris per produk di keranjang. Menambah produk yang sama menaikkan jumlahnya.
- Total kuantitas menghitung **semua unit**, bukan jumlah jenis produk.
- Tombol +/− dan input langsung untuk jumlah multi-digit. Tekan Enter atau pindahkan fokus untuk menerapkan input.
- Kuantitas harus berupa bilangan bulat dari 1 sampai stok produk. Input tidak valid dikembalikan ke nilai sebelumnya dengan notifikasi.
- Dialog konfirmasi sebelum menghapus seluruh jumlah suatu produk atau menyelesaikan checkout. Batal dan Escape mempertahankan keranjang.
- Checkout simulasi menampilkan ringkasan dan total. Keranjang hanya dikosongkan setelah konfirmasi, kemudian ringkasan selesai ditampilkan.
- Keranjang tersimpan di `localStorage`; produk tidak dikenal dan kuantitas tidak valid disaring saat pemulihan.
- Sidebar keranjang di desktop, drawer dan ringkasan mengambang di ponsel.
- Native dialog dengan focus trap, fokus awal pada tombol batal, label aksesibel, skip link, dan dukungan reduced motion.

## Struktur dan keputusan arsitektur

```text
src/
  components/      # Katalog, kartu produk, keranjang, dialog, notifikasi, layout
  data/            # Katalog demo dan lookup produk
  hooks/           # useCart, useProductSearch, useNotifications, useMediaQuery
  lib/             # Perhitungan/validasi keranjang dan format mata uang
  stores/          # Zustand cart store + persistence
  styles/          # Base tokens, layout, katalog, keranjang, overlay
  types.ts         # Kontrak Product, CartItems, CartSummary
tests/             # Pengujian browser alur belanja
```

**State global** hanya menyimpan ID produk dan jumlah melalui Zustand. Produk, harga, subtotal, ongkir, total, dan total unit diturunkan dari katalog agar tidak ada duplikasi nilai yang dapat tidak sinkron. Query pencarian dan dialog merupakan state lokal React. Notifikasi memakai Context dan custom hook.

**Perbaikan kuantitas berulang:** setiap mutasi keranjang menggunakan `set((state) => ...)` agar membaca state terbaru. Pembaruan tidak bergantung pada nilai lama dari render atau mutasi objek secara langsung. Input jumlah memakai draft string agar pengguna bisa mengetik `10` atau `12` tanpa pembaruan parsial yang mengganggu pengetikan.

**Perhitungan uang** memakai angka bulat rupiah dan ditampilkan dengan `Intl.NumberFormat`. Ongkir simulasi Rp25.000; gratis untuk subtotal minimal Rp5.000.000. Keranjang kosong tidak dikenai ongkir. Batas stok dipakai oleh tombol tambah, tombol kuantitas, input, dan validasi data tersimpan.

**CSS** dipisahkan per area UI dengan design token bersama. Grid adaptif menjaga katalog dan sidebar tetap terpisah, lalu beralih ke drawer di bawah 1120 px. Gambar dihosting lokal, dimuat secara lazy untuk kartu produk, dan diprioritaskan untuk hero.

## Verifikasi

Unit test menguji akumulasi penambahan, perubahan jumlah multi-digit, total semua unit, perhitungan harga/ongkir, batas stok, data tersimpan tidak valid, pemulihan, penghapusan, dan pengosongan keranjang. E2E menjalankan alur pencarian, penambahan, perubahan kuantitas, reload, batal/hapus, dan batal/konfirmasi checkout pada desktop dan ponsel. Screenshot katalog dihasilkan ke `test-results/` saat E2E dijalankan.

Catatan penggunaan AI dan keputusan implementasi tersedia di [AI_USAGE.md](./AI_USAGE.md).

## Batas simulasi dan aset

Nama, harga, dan stok adalah data contoh. Foto adalah ilustrasi; tidak menunjukkan SKU atau spesifikasi produk sungguhan. Checkout tidak mengirim pesanan, meminta informasi pribadi, atau memproses pembayaran. Tidak ada backend.

Foto ilustrasi berasal dari [Unsplash](https://unsplash.com). Sumber foto spesifik dan skrip pengunduhan ulang berada di [`scripts/download-assets.mjs`](./scripts/download-assets.mjs). Aset sudah disertakan di `public/images/`, sehingga koneksi ke Unsplash tidak diperlukan saat menjalankan aplikasi. Ikon memakai [Lucide](https://lucide.dev).

Referensi implementasi: [React state management](https://react.dev/learn/managing-state), [Zustand persistence](https://zustand.docs.pmnd.rs/reference/middlewares/persist), dan [Vite](https://vite.dev/guide/).
