# Portofolio Pribadi — Thafhan Rizqan Hasya Fauzani

Website portofolio statis berbahasa Indonesia yang dirancang dengan tema gelap (*dark mode*) sebagai default, efek *glassmorphism*, toggle tema gelap/terang, animasi scroll (AOS), serta demonstrasi interaktif berbasis Chart.js.

## Struktur Proyek

```text
Portofolio/
├── index.html                 # Struktur halaman utama semantik
├── css/
│   └── style.css              # Gaya visual, variabel CSS tema gelap/terang, responsif
├── js/
│   ├── data.js                # Data proyek & simulasi demo (mudah diperbarui)
│   └── main.js                # Logika interaksi (typing effect, filter, modal, Chart.js, form)
├── assets/
│   ├── favicon.svg            # Ikon tab browser
│   ├── profile-placeholder.svg# TODO: Ganti dengan foto profil asli
│   ├── project-movie.svg      # TODO: Ganti dengan gambar proyek TMDB Pipeline
│   ├── project-accident.svg   # TODO: Ganti dengan gambar proyek Dasbor Kecelakaan
│   └── project-ulk1.svg       # TODO: Ganti dengan gambar proyek GSO-SVM ULK1
└── README.md
```

## Cara Menjalankan di Lokal

Karena proyek ini menggunakan HTML5, CSS3, dan JavaScript vanilla tanpa proses *build*, Anda dapat langsung menjalankannya dengan server statis lokal:

1. **Menggunakan VS Code Live Server**:
   - Buka folder `Portofolio` di VS Code, klik kanan pada `index.html`, lalu pilih **Open with Live Server**.
2. **Atau menggunakan Node.js / Python di terminal**:
   ```bash
   npx serve .
   ```
   atau
   ```bash
   python -m http.server 8000
   ```
   Kemudian buka `http://localhost:8000` (atau port yang ditampilkan) di browser.

## Cara Deploy ke Vercel

1. Unggah folder proyek ini ke repositori GitHub Anda (atau deploy langsung via Vercel CLI).
2. Buka [vercel.com](https://vercel.com), klik **Add New Project**, lalu impor repositori tersebut.
3. Pada pengaturan proyek:
   - **Framework Preset**: `Other` (Static Site)
   - **Build Command**: *(kosongkan)*
   - **Output Directory**: `.` *(atau kosongkan karena `index.html` berada di root)*
4. Klik **Deploy**. Dalam beberapa detik, website portofolio Anda siap diakses secara online.

## Daftar TODO Sebelum Publikasi

- [ ] **File CV PDF**: Simpan file CV Anda sebagai `assets/cv.pdf` agar tombol **Unduh CV** berfungsi langsung.
- [ ] **Foto Profil**: Ganti `assets/profile-placeholder.svg` pada `index.html` dengan foto profesional Anda (misalnya `assets/profile.jpg`).
- [ ] **Tautan GitHub**: Perbarui `https://github.com/username-github-anda` di bagian Hero, Kontak (`index.html`), dan masing-masing proyek (`js/data.js`).
- [ ] **Gambar & Link Demo Proyek**: Ganti gambar SVG placeholder pada `assets/` dan perbarui `demoUrl` di `js/data.js`.
- [ ] **Open Graph & Kredensial**: Tambahkan `og:image` pada `index.html` setelah deploy, serta ID kredensial sertifikat / DOI IEEE jika ingin ditampilkan.
