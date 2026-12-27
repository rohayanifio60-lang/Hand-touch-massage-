# HandTouch Massage & Spa

Website resmi **HandTouch Massage & Spa** — layanan pijat dan spa **khusus panggilan (outcall)** dengan terapis profesional untuk **pria dan wanita**, buka **24 jam**. Pemesanan dilakukan langsung melalui WhatsApp resmi tanpa menampilkan daftar harga.

**WhatsApp Resmi:** `0818-0942-7819` (`https://wa.me/6281809427819`)

---

## Layanan yang Tersedia

1. **Body Massage** — Pijat relaksasi seluruh tubuh dengan minyak aromaterapi hangat.
2. **Massage Lulur** — Perpaduan pijat tubuh dan scrub tradisional Nusantara.
3. **Massage Totok Wajah** — Penekanan titik akupresur wajah, pelipis, dan leher.
4. **Deep Tissue Massage** — Pijat bertekanan terfokus untuk mengurai otot kaku.
5. **Swedish Massage** — Usapan panjang berirama lembut untuk relaksasi mendalam.

---

## Fitur Utama

- **Tanpa Tampilan Harga:** Seluruh layanan mengarah langsung ke WhatsApp resmi dengan pesan otomatis yang rapi.
- **Tombol WhatsApp Mengambang Resmi:** Menggunakan ikon resmi WhatsApp di pojok kanan bawah (posisi aman di atas navigasi bawah pada perangkat seluler).
- **Navigasi Bawah Bergaya Aplikasi Android:** Khusus layar ponsel (`md:hidden`), tersedia menu bawah bergaya Material 3 (`Beranda`, `Layanan`, `Keunggulan`, `Pesan`) agar nyaman digunakan satu tangan.
- **Formulir Pesan Cepat & Detail Layanan:** Mendukung pemilihan layanan, preferensi terapis (**Bebas / Terapis Wanita / Terapis Pria**), validasi data, dan pratinjau pesan sebelum membuka WhatsApp.
- **Ikon Premium & Bebas Ikon Bintang AI:** Menggunakan ikon resmi WhatsApp, logo botani geometris sederhana, dan ikon `lucide-react` bernuansa wellness/editorial.
- **Siap GitHub Pages:** Konfigurasi Vite sudah menggunakan `base: './'` dengan ES module asset import sehingga gambar tetap tampil sempurna di subdomain maupun subpath repository GitHub Pages (`https://<username>.github.io/<repo>/`).

---

## Menjalankan di Komputer Lokal

Pastikan **Node.js 20+** sudah terpasang.

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Jalankan build produksi
npm run build

# 4. Pratinjau hasil build
npm run preview
```

---

## Menjalankan Unit Test

```bash
npx --yes tsx --test src/utils/whatsapp.test.ts
```

---

## Mengubah Nomor WhatsApp atau Informasi Layanan

Seluruh konfigurasi utama terpusat di dua file:

- `src/data/spaData.ts` — Nomor WhatsApp (`displayPhone` & `rawPhone`), nama layanan, deskripsi, tahapan sesi, keunggulan, dan FAQ.
- `src/utils/whatsapp.ts` — Format pesan WhatsApp otomatis dan normalisasi nomor telepon Indonesia.

---

## Deploy Otomatis ke GitHub Pages

Repository ini sudah dilengkapi workflow **GitHub Actions** di `.github/workflows/deploy.yml`.

1. Push repository ini ke branch `main` di GitHub.
2. Buka **Settings → Pages** pada repository GitHub Anda.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow akan otomatis menjalankan `npm ci`, `npm run build`, dan mempublikasikan folder `dist/` ke GitHub Pages.
5. Setelah selesai, website langsung aktif sempurna di URL GitHub Pages Anda.
