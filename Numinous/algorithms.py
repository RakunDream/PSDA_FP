"""
algorithms.py — Kode Dasar Struktur Data & Algoritma (Dirancang Sendiri).
Mencakup:
1. Normalisasi & Fuzzy Search (Levenshtein Distance + Sorting Timsort)
2. Balanced Binary Search Tree (BST) untuk Prefix Search / Autocomplete
3. Hash Table (Hash Modulo) untuk Pencarian Zodiak O(1)
"""

import re
import unicodedata
import pandas as pd

THRESHOLD = 70
TOP_N = 10


# === 1. NORMALISASI TEKS ===
def normalisasi(teks):
    """Normalize text: lowercase, strip accents, remove punctuation, collapse spaces."""
    if not isinstance(teks, str):
        return ""
    teks = unicodedata.normalize("NFKD", teks.lower())
    teks = "".join(c for c in teks if not unicodedata.combining(c))
    teks = re.sub(r"[^\w\s]|_", " ", teks)
    return re.sub(r"\s+", " ", teks).strip()


# === 2. FUZZY SEARCH — LEVENSHTEIN DISTANCE (DYNAMIC PROGRAMMING) ===
def levenshtein(a, b):
    """Compute Levenshtein edit distance between strings a and b."""
    if len(a) < len(b):
        a, b = b, a
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(
                min(
                    prev[j] + 1,
                    cur[j - 1] + 1,
                    prev[j - 1] + (ca != cb),
                )
            )
        prev = cur
    return prev[-1]


def sim(a, b, batas=0):
    """Compute percentage similarity (0-100) using Levenshtein distance with length pruning."""
    panjang = max(len(a), len(b))
    if panjang == 0:
        return 0
    if (1 - abs(len(a) - len(b)) / panjang) * 100 < batas:
        return 0
    return (1 - levenshtein(a, b) / panjang) * 100


def skor_manual(keyword, teks, batas=0):
    """Score similarity between keyword and text (exact token, substring, or n-gram Levenshtein)."""
    if not keyword or not teks:
        return 0
    if f" {keyword} " in f" {teks} ":
        return 100
    if keyword in teks:
        return 90

    kata = teks.split()
    n = len(keyword.split())
    skor = sim(keyword, teks, batas)
    for i in range(max(1, len(kata) - n + 1)):
        skor = max(skor, sim(keyword, " ".join(kata[i : i + n]), batas))
    return skor


# === 3. PENCARIAN LINEAR + SORTING HASIL (TIMSORT) ===
def cari(df, keyword, batas=THRESHOLD, jumlah=TOP_N, idx=None):
    """Search books by title or author using skor_manual and return sorted (score, index) pairs."""
    target_df = df if idx is None else df.loc[idx]
    keyword = normalisasi(keyword)
    hasil = []
    for i, judul, author in zip(
        target_df.index, target_df["_judul_n"], target_df["_author_n"]
    ):
        skor = max(
            skor_manual(keyword, judul, batas),
            skor_manual(keyword, author, batas),
        )
        if skor >= batas:
            hasil.append((skor, i))

    # Sorting: Timsort (list.sort bawaan Python), urutan skor tertinggi ke terendah
    hasil.sort(key=lambda x: x[0], reverse=True)
    hasil_akhir = hasil if jumlah is None else hasil[:jumlah]
    return hasil_akhir, len(hasil)


# === 4. BALANCED BINARY SEARCH TREE (BST) — PREFIX SEARCH / AUTOCOMPLETE ===
class Node:
    """Binary Search Tree node storing normalized key, display value, and row indices."""

    def __init__(self, key, value, indices):
        self.key = key
        self.value = value
        self.indices = indices
        self.left = None
        self.right = None


def build_balanced(items, lo, hi):
    """Build a height-balanced BST recursively from sorted (key, (value, indices)) items."""
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    key, (value, indices) = items[mid]
    node = Node(key, value, indices)
    node.left = build_balanced(items, lo, mid - 1)
    node.right = build_balanced(items, mid + 1, hi)
    return node


def make_tree(df, kolom_asli, kolom_norm):
    """Create a balanced BST from DataFrame columns."""
    data = {}
    for i, asli, key in zip(df.index, df[kolom_asli], df[kolom_norm]):
        if not key:
            continue
        if key not in data:
            data[key] = (str(asli).strip(), [])
        data[key][1].append(i)
    # Sorting: Timsort (sorted) sebelum membangun Balanced BST (Divide & Conquer)
    items = sorted(data.items())
    return build_balanced(items, 0, len(items) - 1)


# Pencarian Prefix pada BST (In-Order Traversal dengan Range Pruning)
def prefix_search(node, prefix, upper, out, limit):
    """In-order BST range traversal to collect up to `limit` nodes starting with `prefix`."""
    if node is None or len(out) >= limit:
        return
    if prefix <= node.key:
        prefix_search(node.left, prefix, upper, out, limit)
    if node.key.startswith(prefix) and len(out) < limit:
        out.append(node)
    if node.key < upper:
        prefix_search(node.right, prefix, upper, out, limit)


def rekomendasi(keyword, title_tree, author_tree, limit=5):
    """Return prefix autocomplete suggestions from title_tree and author_tree."""
    kw = normalisasi(keyword)
    if not kw:
        return []
    upper = kw + "\uffff"

    t, a = [], []
    prefix_search(title_tree, kw, upper, t, limit)
    prefix_search(author_tree, kw, upper, a, limit)

    return [("judul", n.value, n.indices) for n in t] + [
        ("author", n.value, n.indices) for n in a
    ]


# === 5. HASH TABLE (HASH MODULO) — PENCARIAN ZODIAK O(1) ===
def hash_zodiac(zodiac, m=26):
    """Compute hash value for a zodiac name using ASCII sum modulo m."""
    zodiac = str(zodiac).strip().lower()
    k = 0
    for character in zodiac:
        k += ord(character)
    hash_value = k % m
    return hash_value


def create_zodiac_dictionary(data):
    """Build a hash-indexed dictionary of zodiac metadata from a DataFrame."""
    zodiac_dictionary = {}
    for _, row in data.iterrows():
        hashed_zodiac = row["Zodiak_Hash"]
        zodiac_dictionary[hashed_zodiac] = {
            "Zodiak": row["Zodiak"],
            "Tanggal": row["Tanggal"],
            "Deskripsi": row["Deskripsi"],
            "Genre": row["Genre"],
            "Author": row["Author"],
            "Minimal Halaman": row["Minimal Halaman"],
        }
    return zodiac_dictionary


def search_zodiac(target_zodiac, zodiac_dictionary):
    """Lookup zodiac metadata in O(1) using hash_zodiac."""
    target_hash = hash_zodiac(target_zodiac)
    result = zodiac_dictionary.get(target_hash)
    return result


# === 6. PEMUAT DATASET (PENGHUBUNG KE INTERFACE STREAMLIT) ===
def prepare_books_dataframe(csv_path="data/global_book_market_intelligence_2026.csv"):
    """Load book dataset and add normalized columns for search and BST indexing."""
    df = pd.read_csv(csv_path)
    df["_judul_n"] = df["title"].map(normalisasi)
    df["_author_n"] = df["primary_author"].map(normalisasi)
    return df


def prepare_zodiac_dictionary(xlsx_path="data/rekomendasi_buku_per_zodiak.xlsx"):
    """Load zodiac Excel sheet, drop note rows, hash zodiacs, and build hash dictionary."""
    zdf = pd.read_excel(xlsx_path)
    zdf = zdf.dropna(subset=["Zodiak", "Tanggal"]).copy()
    zdf["Zodiak"] = zdf["Zodiak"].astype(str).str.strip()
    zdf["Zodiak_Hash"] = zdf["Zodiak"].apply(hash_zodiac)
    return zdf, create_zodiac_dictionary(zdf)
