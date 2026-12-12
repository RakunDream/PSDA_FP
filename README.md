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

## Fungsionalitas Utama & Struktur Data / Algoritma di Tiap Section

### 1. Beranda (*Hero*) & *Search Bar* Global (*Live Autocomplete*)
- **Manfaat untuk pengguna:** Mempercepat pencarian sejak pengguna baru mulai mengetik — cukup tulis beberapa huruf awal judul buku atau nama penulis, daftar saran langsung muncul otomatis tanpa harus mengetik lengkap.
- **Struktur Data & Algoritma yang Bekerja:**
  - **Normalisasi Teks** (`normalisasi` di `algorithms.py`) — membersihkan huruf kapital, aksen, dan tanda baca.
  - **Sorting & Balanced Binary Search Tree (BST)** (`make_tree`, `build_balanced` di `algorithms.py`) — mengurutkan data unik lalu membangun dua pohon BST seimbang (`title_tree` dan `author_tree`) dengan pendekatan *Divide & Conquer*.
  - **In-Order Traversal + Range Pruning pada BST** (`prefix_search`, `rekomendasi` di `algorithms.py`) — menelusuri hanya cabang BST yang sesuai awalan kata kunci.
  - **Hash Table / Hash Set** (`seen = set()` di `app.py#get_autocomplete_suggestions`) — mencegah duplikasi saran judul/penulis dalam $O(1)$.
  - **Fuzzy Search & Sorting** (`cari` di `algorithms.py`) — dijalankan saat pengguna menekan Enter untuk langsung menuju hasil pencarian di bagian Koleksi.

### 2. Hari Ini (*Daily Zodiac Spotlight*)
- **Manfaat untuk pengguna:** Membantu pembaca yang belum tahu mau baca apa hari ini dengan langsung menampilkan zodiak aktif sesuai tanggal sistem beserta 1 buku sorotan utama dan 4 buku pendamping.
- **Struktur Data & Algoritma yang Bekerja:**
  - **Hash Table Zodiak (Fungsi Hash Modulo)** (`hash_zodiac(m=26)`, `create_zodiac_dictionary`, `search_zodiac` di `algorithms.py`) — mencari metadata zodiak aktif dalam kompleksitas **$O(1)$**.
  - **Hash Map / Dictionary** (`ZODIAC_GLYPHS_SVG`, `ZODIAC_HUE_MAP` di `editorial_data.py`) — memetakan nama zodiak ke ikon SVG dan warna galaksi dalam $O(1)$.
  - **Filtering & Sorting** (`_select_zodiac_books` di `app.py`) — menyaring buku sesuai halaman minimal, genre zodiak, dan penulis rujukan, lalu mengurutkan (*sorting*) dari `rating_score` dan `rating_count` tertinggi.
  - **Hashing (`SHA-256`) & Hash Set** (`assign_cover_styles`, `pick_cover_motif` di `editorial_data.py`) — memetakan kata kunci judul (`tokens = set(...)`) ke 36 motif *fine-line art* dan memilih palet warna tanpa tabrakan dengan buku bersebelahan (`forbidden_palettes`, `forbidden_motifs`).
  - **Hash Map Frontend** (`registry = new Map()` di `scripts.js`) — menyimpan data buku tiap cover untuk membuka *modal* detail buku dalam $O(1)$.

### 3. Zodiak (*Interactive Zodiac Wheel*)
- **Manfaat untuk pengguna:** Mempermudah pengguna mengeksplorasi rekomendasi bacaan yang selaras dengan karakter 12 zodiak cukup dengan memutar roda zodiak secara interaktif.
- **Struktur Data & Algoritma yang Bekerja:**
  - **Hash Table Zodiak (Fungsi Hash Modulo)** (`hash_zodiac(m=26)`, `create_zodiac_dictionary`, `search_zodiac` di `algorithms.py`) — lookup metadata ke-12 zodiak dalam **$O(1)$**.
  - **Hash Map / Dictionary** (`ZODIAC_GLYPHS_SVG`, `ZODIAC_HUE_MAP` di `editorial_data.py`) — mengambil ikon simbol zodiak dan pergeseran warna galaksi dalam $O(1)$.
  - **Filtering & Sorting** (`_select_zodiac_books` di `app.py`) — menyaring dan mengurutkan 5 buku terbaik per zodiak berdasarkan `rating_score` dan `rating_count` tertinggi.
  - **Hashing (`SHA-256`) & Hash Set** (`assign_cover_styles`, `pick_cover_motif` di `editorial_data.py`) — menentukan gaya palet dan ilustrasi *fine-line* cover sesuai judul tanpa pengulangan tetangga.
  - **Hash Map Frontend** (`registry = new Map()` di `scripts.js`) — menampilkan detail buku instan saat cover diklik.

### 4. Halaman Suasana Hati — *How is your day?* (*Take a look at this book*)
- **Manfaat untuk pengguna:** Mempermudah pengguna menemukan bacaan yang cocok menemani kondisi emosional mereka saat itu (`Kesepian`, `Sedih`, `Kecewa`, `Lelah`, `Bosan`, `Bahagia`, `Cemas`, `Marah`) melalui slider *Liquid Glass* dari titik tengah, ekspresi mulut maskot kucing yang berubah sesuai emosi, kutipan motivasi otomatis, dan rekomendasi buku pada bagian ***Take a look at this book***.
- **Struktur Data & Algoritma yang Bekerja:**
  - **Hash Table / Hash Set (`seen_titles = set()` di `app.py`)** — memastikan 4 buku rekomendasi pada tiap emosi tidak pernah duplikat dalam kompleksitas **$O(1)$**.
  - **Hash Table / Dictionary (`EMOTION_HUE_MAP` di `editorial_data.py` & `CAT_MOUTH_EXPRESSIONS` di `scripts.js`)** — memetakan nama emosi langsung ke warna *hue* galaksi dan bentuk SVG ekspresi mulut kucing dalam **$O(1)$**. *(Catatan: berbeda dari bagian Zodiak yang memakai fungsi hash modulo kustom `hash_zodiac()`, bagian ini memakai struktur hash table `dict`/`set` bawaan Python & objek pemetaan JS.)*
  - **Sorting** (`build_static_editorial_payload` di `app.py`) — mengurutkan aturan rekomendasi emosi berdasarkan kolom `Prioritas`, lalu mengurutkan kandidat buku dari `rating_score` dan `rating_count` tertinggi.
  - **Linear Search & Pemetaan Titik Spektrum** (`getNearestEmotionIndex` di `scripts.js`) — mendeteksi emosi terdekat saat pengguna menggeser slider *Liquid Glass* dari tengah ke kiri atau kanan.
  - **Hashing (`SHA-256`) & Hash Set** (`assign_cover_styles`, `pick_cover_motif` di `editorial_data.py`) — menentukan palet warna dan ilustrasi *fine-line* tiap cover buku di *Take a look at this book*.
  - **Hash Map Frontend** (`registry = new Map()` di `scripts.js`) — membuka *modal* detail buku dalam $O(1)$ saat kartu diklik.

### 5. Koleksi (*Catalog Search, Multi-Filter & Book Detail Modal*)
- **Manfaat untuk pengguna:** Mempermudah pencarian dan penyaringan seluruh 14.800+ buku tanpa takut salah ketik, sekaligus menyaring berdasarkan **multi-genre**, **rating minimum**, dan **rentang jumlah halaman** (*dual-range slider*). Klik cover mana saja untuk melihat ringkasan lengkap buku (rating, ketebalan `Ringan`/`Sedang`/`Tebal`, tahun terbit, penerbit, bahasa, dan alasan rekomendasi).
- **Struktur Data & Algoritma yang Bekerja:**
  - **Normalisasi & Fuzzy Search — Levenshtein Distance (*Dynamic Programming*)** (`normalisasi`, `levenshtein`, `sim`, `skor_manual` dengan *length pruning* & `THRESHOLD = 70` di `algorithms.py`) — menemukan judul/penulis yang mirip meski terdapat *typo*.
  - **Pencarian Linear + Sorting Hasil** (`cari` di `algorithms.py`) — mengumpulkan seluruh buku yang lolos ambang kemiripan lalu mengurutkan (*sorting*) dari skor kemiripan tertinggi ke terendah.
  - **Balanced BST (Autocomplete)** (`make_tree`, `prefix_search`, `rekomendasi` di `algorithms.py`) — tetap terhubung dengan *search bar* yang mendarat di bagian Koleksi.
  - **Filtering Multi-Kriteria & Sorting** (`execute_book_search` di `app.py`) — menyaring berdasarkan genre, rating, dan halaman; saat tanpa kata kunci, katalog diurutkan (*sorting*) dari `rating_score` dan `rating_count` tertinggi.
  - **Hashing (`SHA-256`) & Hash Set** (`assign_cover_styles`, `pick_cover_motif` di `editorial_data.py`) — mengatur distribusi warna, tipografi, dan motif *fine-line* cover agar tidak bentrok secara horizontal maupun vertikal pada grid 5 kolom.
  - **Hash Map Frontend** (`registry = new Map()` di `scripts.js`) — menyimpan referensi buku per kartu untuk membuka *pop-up modal* detail dalam $O(1)$.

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
