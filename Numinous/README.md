# Numinous — Editorial Cosmic Book Discovery

Aplikasi penemuan dan kurasi buku berbasis **Streamlit** dengan tema kosmik editorial yang menggabungkan struktur data dan algoritma inti (*Levenshtein Fuzzy Search*, *Balanced Binary Search Tree*, dan *Hash Table*) untuk pencarian cepat, *autocomplete*, kurasi buku harian & zodiak, serta penjelajah suasana hati interaktif.

## Fitur Utama
- **Pencarian Buku & Live Autocomplete:** Menggunakan *Balanced Binary Search Tree (BST)* untuk saran judul/penulis secara langsung dan *Levenshtein Distance* untuk pencarian toleran typo.
- **Sorotan Harian & Roda Zodiak:** Pencarian metadata zodiak dalam $O(1)$ menggunakan *Hash Table* (`hash_zodiac`), dilengkapi roda zodiak interaktif dan rekomendasi buku.
- **Penjelajah Suasana Hati (*How is your day?*):** Halaman khusus dengan slider *Liquid Glass* dari titik tengah, maskot kucing dengan ekspresi mulut reaktif, kutipan motivasi, dan rekomendasi bacaan pilihan (*Take a look at this book*).
- **Cover Buku Fine-Line Minimalis:** Ilustrasi vektor garis halus yang otomatis menyesuaikan judul buku.

## Struktur Folder
- `app.py` — Aplikasi utama Streamlit
- `algorithms.py` — Implementasi algoritma & struktur data inti (Normalisasi, Levenshtein, Balanced BST, Hash Table)
- `editorial_data.py` — Palet editorial, pemetaan ilustrasi cover, dan pemuat aset
- `styles.css` & `scripts.js` — Tampilan antarmuka dan interaksi halaman
- `data/` — Dataset buku, aturan emosi, dan rekomendasi zodiak
- `assets/` — Latar belakang, partikel galaksi, maskot kucing, dan emblem zodiak
- `requirements.txt` — Daftar dependensi Python untuk instalasi lokal maupun Streamlit Community Cloud

## Menjalankan Secara Lokal
```bash
pip install -r requirements.txt
python -m streamlit run app.py
```

## Deploy ke Streamlit Community Cloud
1. Upload seluruh isi folder `Numinous` ini ke repository GitHub publik Anda.
2. Buka [share.streamlit.io](https://share.streamlit.io), pilih repository Anda, branch `main`, dan main file `app.py`.
3. Klik **Deploy**.
