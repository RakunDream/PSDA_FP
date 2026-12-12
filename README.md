# NUMINOUS — Web Aplikasi Penemuan & Kurasi Buku

**NUMINOUS** adalah aplikasi web berbasis **Streamlit** yang dirancang untuk **membantu dan mempermudah orang dalam menemukan buku bacaan yang tepat** dari lebih dari **14.800 judul buku** — cepat, personal, dan tanpa ribet.

---

## Mengapa NUMINOUS Dibuat? (Tujuan & Manfaat bagi Pengguna)

Memilih buku dari ribuan pilihan sering membuat pembaca bingung, kehabisan waktu, atau menyerah duluan karena tidak hafal judul persisnya. **NUMINOUS** hadir untuk mempermudah seluruh proses tersebut:

- **Tidak perlu hafal ejaan persis:** Salah ketik (*typo*) pada judul atau nama penulis tetap menemukan buku yang dimaksud.
- **Tidak perlu bingung mau baca apa hari ini:** Tersedia rekomendasi otomatis sesuai hari, karakter zodiak, hingga suasana hati yang sedang dirasakan.
- **Hemat waktu memilih:** Ribuan katalog bisa langsung dipersempit berdasarkan genre favorit, rating pembaca, dan ketebalan buku sesuai waktu luang pengguna.
- **Keputusan lebih cepat:** Seluruh informasi penting buku (rating, jumlah halaman, kategori ketebalan, penerbit, tahun terbit, hingga alasan rekomendasi) bisa langsung dilihat dalam satu klik.

---

## Fungsionalitas Utama (Bagaimana Web Ini Mempermudah Pengguna)

### 1. Cari Buku Tanpa Takut Salah Ketik (*Fuzzy Search*)
- **Manfaat untuk pengguna:** Mempermudah pencarian ketika pengguna hanya ingat sebagian judul, salah mengeja nama penulis asing, atau mengetik tanpa tanda baca/aksen.
- **Dukungan algoritma (`algorithms.py`):** Teks dinormalisasi (`normalisasi`), diukur kemiripannya dengan **Levenshtein Distance (*Dynamic Programming*)** (`levenshtein`, `sim`, `skor_manual`, `THRESHOLD = 70`), lalu hasil terbaik diurutkan (*sorting*) dari skor tertinggi ke terendah di `cari`.

### 2. Saran Judul & Penulis Muncul Seketika (*Live Autocomplete*)
- **Manfaat untuk pengguna:** Mempercepat pencarian tanpa harus mengetik judul panjang sampai selesai — cukup ketik beberapa huruf awal, daftar buku dan penulis yang cocok langsung muncul untuk dipilih.
- **Dukungan struktur data (`algorithms.py`):** Judul dan penulis diindeks ke dalam **Balanced Binary Search Tree (BST)** (`make_tree`, `build_balanced`), kemudian dicari secara cepat melalui *In-Order Traversal* dengan *Range Pruning* (`prefix_search`, `rekomendasi`).

### 3. Rekomendasi Instan Harian & Sesuai Karakter Zodiak (*Hari Ini & Zodiak*)
- **Manfaat untuk pengguna:** Membantu pengguna yang ingin langsung mendapat inspirasi bacaan tanpa harus mencari manual — mulai dari **buku sorotan hari ini** otomatis sesuai tanggal, hingga **roda 12 zodiak** yang merekomendasikan bacaan sesuai karakter, genre, penulis rujukan, dan ketebalan minimal.
- **Dukungan struktur data (`algorithms.py`):** Metadata zodiak disimpan dalam **Hash Table** berbasis fungsi hash modulo (`hash_zodiac`, `create_zodiac_dictionary`) sehingga pencarian data zodiak berlangsung seketika dalam **$O(1)$** (`search_zodiac`).

### 4. Temukan Bacaan yang Mengerti Perasaan (*How is your day?*)
- **Manfaat untuk pengguna:** Mempermudah pengguna memilih bacaan yang cocok menemani kondisi emosional mereka saat itu — baik saat sedang senang, bosan, lelah, kecewa, sedih, kesepian, cemas, maupun marah.
- **Cara penggunaan:** Klik tombol **`How is your day?`** di bar atas untuk masuk ke halaman suasana hati khusus, geser slider *Liquid Glass* dari titik tengah ke kiri (sedih/sunyi) atau ke kanan (senang hingga marah), lihat respons maskot kucing & kutipan motivasi penyemangat, lalu jelajahi rekomendasi buku pada bagian ***Take a look at this book***.

### 5. Saring Katalog Sesuai Selera & Waktu Luang (*Koleksi & Detail Buku*)
- **Manfaat untuk pengguna:** Mempermudah penyaringan ribuan buku sekaligus berdasarkan:
  - **Multi-Genre** (bisa menggabungkan beberapa genre favorit),
  - **Rating Minimum** (memastikan kualitas bacaan, misal 4.0+ atau 4.5+),
  - **Rentang Jumlah Halaman** (mudah memilih buku tipis untuk bacaan singkat atau buku tebal untuk bacaan mendalam),
  - **Ringkasan Detail Buku (1 Klik):** Cukup klik cover buku mana saja untuk melihat rating, ketebalan (`Ringan` / `Sedang` / `Tebal`), tahun terbit, penerbit, bahasa, dan alasan rekomendasi tanpa berpindah halaman.

---

## Struktur Proyek

| File / Folder | Peran |
| --- | --- |
| `algorithms.py` | **Kode Dasar Struktur Data & Algoritma (Dirancang Sendiri):** Normalisasi, Levenshtein *Fuzzy Search*, *Sorting*, *Balanced BST*, dan *Hash Table* Zodiak. |
| `app.py` | **Interface & Integrasi Streamlit:** Menghubungkan tampilan web Streamlit dengan algoritma di `algorithms.py`, mengelola *caching*, filter katalog, dan alur data. |
| `editorial_data.py` | **Pendukung Interface Streamlit:** Serialisasi buku, palet warna & ilustrasi *fine-line* cover otomatis sesuai judul, serta pemuat aset. |
| `styles.css` & `scripts.js` | **Tampilan & Interaksi Frontend:** Antarmuka halaman, animasi *scroll*, roda zodiak, slider *Liquid Glass*, ekspresi maskot kucing, dan *pop-up* detail buku. |
| `data/` | Dataset katalog buku (`global_book_market_intelligence_2026.csv`), data zodiak (`rekomendasi_buku_per_zodiak.xlsx`), serta data emosi & kutipan (`bookdict_data.xlsx`). |
| `assets/` | Aset visual web (latar belakang, partikel galaksi, maskot kucing, dan 12 emblem zodiak). |
| `requirements.txt` | Dependensi Python untuk menjalankan aplikasi secara lokal maupun di Streamlit Community Cloud. |

---

## Menjalankan Aplikasi

```bash
pip install -r requirements.txt
python -m streamlit run app.py
```
