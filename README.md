# NAGOMI — Ruang Tinggal dengan Sentuhan Jepang

NAGOMI adalah demo website promosi kost dan hunian dengan inspirasi desain Jepang modern. Proyek ini dibuat untuk latihan dan eksplorasi UI/UX menggunakan HTML, CSS, dan JavaScript murni.

**Dibuat oleh Nugra21 Ludang Prasetyo Nugroho**

- [nugra21.web.app](https://nugra21.web.app)
- [nugra21.pages.dev](https://nugra21.pages.dev)

## Repository dan demo

- **Repository:** [NAGOMI di GitHub](https://github.com/Nugraa21/NAGOMI---Ruang-Tinggal-dengan-Sentuhan-Jepang)
- **Live preview:** [Buka website](https://nugraa21.github.io/NAGOMI---Ruang-Tinggal-dengan-Sentuhan-Jepang/)

Clone repository:

```bash
git clone https://github.com/Nugraa21/NAGOMI---Ruang-Tinggal-dengan-Sentuhan-Jepang.git
cd NAGOMI---Ruang-Tinggal-dengan-Sentuhan-Jepang
```

> **Catatan:** Ini hanya prototype antarmuka. Informasi kamar, harga, lokasi, statistik, ketersediaan, dan cerita penghuni adalah konten contoh, bukan penawaran hunian sungguhan.

## Pratinjau

![Pratinjau halaman NAGOMI](assets/img/nagomi-preview.png)

## Fitur

- Tata letak responsif dengan navigasi desktop dan menu mobile.
- Pencarian kamar berdasarkan nama atau lokasi, serta filter tipe kost.
- Tombol favorit dan dialog untuk melihat detail kamar.
- Animasi saat bagian halaman muncul; animasi reveal dinonaktifkan jika pengunjung memilih `prefers-reduced-motion`.
- Palet warna hangat, motif sakura, tipografi Jepang, dan ikon SVG.

Interaksi berjalan di browser menggunakan data statis. Tidak ada backend, API, database, autentikasi, pemesanan, atau pembayaran. Tombol ajakan dan kontak hanya berpindah ke bagian halaman; tidak mengirim pesan. Favorit tidak disimpan setelah halaman dimuat ulang.

## Teknologi

- HTML5
- CSS3
- JavaScript tanpa framework untuk website utama
- React dan Vite untuk versi alternatif di folder `react/`
- Node.js built-in HTTP server untuk menjalankan website utama
- SVG untuk ikon dan ilustrasi
- Google Fonts dan foto Unsplash yang dimuat secara daring

## Menjalankan secara lokal

**Dengan VS Code:** buka folder proyek, lalu jalankan `index.html` menggunakan ekstensi Live Server.

**Dengan Python:** buka terminal di folder proyek dan jalankan:

```bash
python -m http.server 8000
```

Kemudian kunjungi <http://localhost:8000>.

Untuk menjalankan server Node.js yang disertakan:

```bash
node server/index.js
```

Kemudian kunjungi <http://localhost:8080>. Server hanya menyajikan halaman utama dan folder `assets`.

### Versi React

Versi React adalah alternatif terpisah; website HTML/CSS/JavaScript di root tetap menjadi versi utama.

```bash
cd react
npm install
npm run dev
```

Vite akan menampilkan alamat lokalnya di terminal. Untuk membuat build produksi:

```bash
npm run build
```

Hasil build tersedia di `react/dist/`.

### Menjalankan dengan Docker

Dari folder root proyek, jalankan:

```bash
docker build -t nagomi .
docker run --rm -p 8080:8080 nagomi
```

Lalu buka <http://localhost:8080>. Dockerfile menjalankan website utama menggunakan server Node.js; versi React tetap berada terpisah di folder `react/`.

Untuk website utama, tidak diperlukan proses build atau instalasi package. Koneksi internet diperlukan untuk memuat font Google Fonts dan foto Unsplash.

## Struktur proyek

```text
.
├── index.html
├── README.md
├── LICENSE
├── Dockerfile
├── .dockerignore
├── .gitignore
├── assets/
│   ├── code/
│   │   └── index.js
│   ├── img/
│   │   ├── nagomi-preview.png
│   │   └── ... ikon dan ilustrasi SVG
│   └── styles/
│       └── index.css
├── server/
│   └── index.js
└── react/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── styles.css
        └── data/
            └── rooms.js
```

## Lisensi dan hak cipta

Kode proyek dan aset orisinal yang dibuat khusus untuk NAGOMI dilisensikan dengan **MIT License**. Kamu bebas menggunakan, menyalin, mengubah, dan membagikannya, termasuk untuk proyek komersial, selama menyertakan pemberitahuan hak cipta dan salinan lisensi. Lihat file [LICENSE](LICENSE).

Hak cipta kode dan aset orisinal: **© 2026 Nugra21 Ludang Prasetyo Nugroho**.

Lisensi MIT **tidak mencakup materi pihak ketiga**:

- Foto interior dimuat dari Unsplash dan tetap tunduk pada [Unsplash License](https://unsplash.com/license) serta hak fotografer masing-masing. Lisensi Unsplash memberi izin penggunaan yang luas, tetapi bukan berarti foto menjadi domain publik atau dilisensikan dengan MIT. Periksa ketentuan Unsplash sebelum menggunakan atau menyebarkan foto secara terpisah.
- Screenshot `assets/img/nagomi-preview.png` menampilkan salah satu foto tersebut, jadi pengecualian foto pihak ketiga juga berlaku untuk screenshot.
- Font dimuat dari Google Fonts dan mengikuti lisensi masing-masing keluarga font.

## Sumber gambar

Foto interior pada halaman dimuat langsung dari Unsplash, bukan disimpan sebagai file lokal. Tautan sumber yang digunakan:

- [Foto hero](https://images.unsplash.com/photo-1616486338812-3dadae4b4ace)
- [Foto filosofi](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0)
- [Foto kamar Sora](https://images.unsplash.com/photo-1616594039964-ae9021a400a0)
- [Foto kamar Hinoki](https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a)
- [Foto kamar Akari](https://images.unsplash.com/photo-1617104678098-de229db51175)

Foto-foto tersebut digunakan melalui URL di `index.html`, `assets/code/index.js`, dan versi React di `react/src/App.jsx` serta `react/src/data/rooms.js`. Tautan dicantumkan agar sumbernya mudah diperiksa.

## GitHub Pages

Demo website utama dipublikasikan di [GitHub Pages](https://nugraa21.github.io/NAGOMI---Ruang-Tinggal-dengan-Sentuhan-Jepang/). Versi React dapat dibangun secara terpisah dari folder `react/`; build Vite menggunakan path relatif agar dapat ditempatkan di subfolder.

