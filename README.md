# NUMINOUS — Web Aplikasi Penemuan & Kurasi Buku

**NUMINOUS** adalah aplikasi web berbasis **Streamlit** yang dirancang untuk **membantu dan mempermudah pembaca menemukan buku yang tepat** dari lebih dari **14.800 judul buku** — cepat, personal, dan tanpa ribet.

---

## Tujuan & Manfaat bagi Pengguna

- **Tidak perlu hafal ejaan persis:** Salah ketik (*typo*) pada judul atau nama penulis tetap menemukan buku yang dicari.
- **Tidak perlu bingung mau baca apa:** Rekomendasi langsung tersedia berdasarkan hari ini, karakter zodiak, hingga suasana hati yang sedang dirasakan.
- **Hemat waktu memilih:** Ribuan katalog mudah disaring sesuai genre favorit, rating pembaca, dan ketebalan halaman.
- **Keputusan baca dalam 1 klik:** Klik cover mana saja untuk melihat ringkasan lengkap buku (rating, jumlah halaman & kategori ketebalan, tahun terbit, penerbit, bahasa, dan alasan rekomendasi).

---

## Fungsionalitas Utama di Tiap Section

### 1. Beranda (*Hero*) & *Live Autocomplete*
- **Manfaat:** Cukup ketik beberapa huruf awal, saran judul dan penulis langsung muncul agar pencarian jauh lebih cepat.
- **Dicari berdasarkan:** awalan **judul buku** dan **nama penulis** (*prefix*).
- **Algoritma & Struktur Data:** Normalisasi teks (`normalisasi`), **Balanced Binary Search Tree (BST)** (`make_tree`, `build_balanced`, `prefix_search`, `rekomendasi`), **Sorting**, dan **Hash Set** (`seen`) untuk mencegah saran ganda.

### 2. Hari Ini (*Daily Zodiac Spotlight*)
- **Manfaat:** Langsung memberi inspirasi bacaan harian (1 buku sorotan utama + 4 pendamping) tanpa perlu mencari manual.
- **Rekomendasi dicari berdasarkan:** **tanggal hari ini** → mendeteksi **zodiak aktif** → menyaring buku berdasarkan **genre**, **penulis rujukan**, dan **halaman minimal** zodiak tersebut, lalu memilih yang **rating & jumlah penilainya tertinggi**.
- **Algoritma & Struktur Data:** **Hash Table Zodiak** berbasis fungsi hash modulo (`hash_zodiac(m=26)`, `search_zodiac` — $O(1)$), **Hash Map** (`ZODIAC_GLYPHS_SVG`, `ZODIAC_HUE_MAP`), **Filtering & Sorting**, **Hashing `SHA-256` + Hash Set** untuk desain & motif cover, serta **Hash Map** (`new Map()`) untuk detail buku.

### 3. Zodiak (*Interactive Zodiac Wheel*)
- **Manfaat:** Memudahkan pengguna menjelajahi bacaan sesuai karakter 12 zodiak cukup dengan memutar roda zodiak.
- **Rekomendasi dicari berdasarkan:** **zodiak yang dipilih** → mencocokkan aturan **genre**, **penulis rujukan**, dan **halaman minimal** → menampilkan 5 buku dengan **rating & jumlah penilai tertinggi**.
- **Algoritma & Struktur Data:** **Hash Table Zodiak** (`hash_zodiac(m=26)`, `search_zodiac` — $O(1)$), **Hash Map** ikon & warna galaksi, **Filtering & Sorting**, **Hashing `SHA-256` + Hash Set** untuk cover buku, serta **Hash Map** (`new Map()`) untuk detail buku.

### 4. Halaman Suasana Hati — *How is your day?* (*Take a look at this book*)
- **Manfaat:** Membantu pengguna menemukan bacaan yang selaras dengan perasaannya (`Kesepian`, `Sedih`, `Kecewa`, `Lelah`, `Bosan`, `Bahagia`, `Cemas`, `Marah`) melalui slider *Liquid Glass* dari titik tengah, ekspresi mulut maskot kucing yang berubah otomatis, dan kutipan motivasi.
- **Rekomendasi dicari berdasarkan:** **emosi yang dipilih** → mengikuti urutan **prioritas aturan** berdasarkan **genre**, **rentang halaman (minimal–maksimal)**, dan **penulis contoh** → dipilih 4 buku unik dengan **rating & jumlah penilai tertinggi**.
- **Algoritma & Struktur Data:** **Hash Set** (`seen_titles = set()`) untuk deduplikasi buku $O(1)$, **Hash Table / Dictionary** (`EMOTION_HUE_MAP` & `CAT_MOUTH_EXPRESSIONS`) untuk warna galaksi dan ekspresi mulut kucing $O(1)$, **Sorting** prioritas & rating, **Linear Search** titik terdekat pada slider (`getNearestEmotionIndex`), **Hashing `SHA-256` + Hash Set** untuk cover, serta **Hash Map** (`new Map()`) untuk detail buku.

### 5. Koleksi (*Catalog Search, Multi-Filter & Book Detail*)
- **Manfaat:** Mempermudah eksplorasi seluruh katalog 14.800+ buku secara fleksibel sesuai kebutuhan dan waktu luang pembaca.
- **Dicari & disaring berdasarkan:**
  - **Kata kunci:** **judul buku** atau **nama penulis** (tetap cocok meski *typo*).
  - **Filter tambahan:** **multi-genre**, **rating minimum**, dan **rentang jumlah halaman** (*dual-range slider*).
  - **Fitur Urutkan (*Multi-Select Sorting*):** dropdown multi-pilih untuk **Judul**, **Halaman**, dan **Rating** dengan pengaturan arah **Ascending (`↑ Asc`) / Descending (`↓ Desc`)** pada masing-masing pilihan sesuai urutan prioritas.
- **Algoritma & Struktur Data:** Normalisasi & **Levenshtein Fuzzy Search (*Dynamic Programming*)** (`levenshtein`, `sim`, `skor_manual`, `THRESHOLD = 70`), **Pencarian Linear + Sorting** (`cari`), **Balanced BST** (*autocomplete*), **Filtering & Sorting**, **Hashing `SHA-256` + Hash Set** untuk cover grid 5 kolom, serta **Hash Map** (`new Map()`) untuk *pop-up* detail buku.

---

## Struktur Proyek

| File / Folder | Peran |
| --- | --- |
| `algorithms.py` | **Kode Dasar Struktur Data & Algoritma (Dirancang Sendiri):** Normalisasi, Levenshtein *Fuzzy Search*, *Sorting*, *Balanced BST*, dan *Hash Table* Zodiak. |
| `app.py` | **Interface & Integrasi Streamlit:** Menghubungkan antarmuka Streamlit dengan algoritma di `algorithms.py`, *caching*, filter katalog, dan alur data. |
| `editorial_data.py` | **Pendukung Interface Streamlit:** Serialisasi buku, palet & ilustrasi *fine-line* cover sesuai judul, dan pemuat aset. |
| `styles.css` & `scripts.js` | **Tampilan & Interaksi Frontend:** Layout, animasi *scroll*, roda zodiak, slider *Liquid Glass*, ekspresi maskot kucing, dan *modal* detail buku. |
| `data/` | Dataset utama katalog 14.800+ buku (`global_book_market_intelligence_2026.csv`). |
| `recommendation_references/` | Folder acuan aturan rekomendasi: zodiak (`rekomendasi_buku_per_zodiak.xlsx`) dan emosi & kutipan (`emotion_recommendation_bookdict_data.xlsx`). |
| `assets/` | Aset visual web (latar belakang, partikel galaksi, maskot kucing, dan 12 emblem zodiak berformat `.webp`). |
| `requirements.txt` | Dependensi Python untuk menjalankan aplikasi lokal maupun di Streamlit Community Cloud. |

---

## Cara Menjalankan Program

### Prasyarat
- **Python 3.10 atau lebih baru** (disarankan memiliki `pip` aktif).
- Pastikan folder `data/`, `recommendation_references/`, dan `assets/` berada di direktori yang sama dengan `app.py`.

### Langkah Menjalankan Secara Lokal
1. **Unduh atau *clone* repository** ini ke komputer Anda, lalu buka terminal / Command Prompt (CMD) dan masuk ke folder proyek:
   ```bash
   cd path/ke/folder/Numinous
   ```
2. **Instal seluruh library yang dibutuhkan** (`streamlit>=1.51.0`, `pandas`, `openpyxl`, `pillow`):
   ```bash
   pip install -r requirements.txt
   ```
3. **Jalankan aplikasi Streamlit:**
   ```bash
   python -m streamlit run app.py
   ```
4. **Buka di browser:** Aplikasi akan otomatis terbuka pada alamat `http://localhost:8501`.
5. **Menghentikan program:** Kembali ke jendela terminal/CMD lalu tekan `Ctrl + C`.
