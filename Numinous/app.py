"""
app.py — Khusus Interface & Integrasi Web Streamlit untuk NUMINOUS.
Menghubungkan tampilan antarmuka Streamlit dengan kode dasar struktur data & algoritma di algorithms.py.
"""

from datetime import datetime
from pathlib import Path

import pandas as pd
import streamlit as st

from algorithms import (
    THRESHOLD,
    cari,
    make_tree,
    prepare_books_dataframe,
    prepare_zodiac_dictionary,
    rekomendasi,
    search_zodiac,
)
from editorial_data import (
    EMOTION_HUE_MAP,
    NUMINOUS_EMBLEM_SVG,
    ZODIAC_GLYPHS_SVG,
    ZODIAC_HUE_MAP,
    assign_cover_styles,
    get_background_assets,
    get_cat_mascot_asset,
    get_particle_cloud_assets,
    get_zodiac_image_asset,
    serialize_book,
)

# ---------------------------------------------------------------------------
# Konfigurasi Halaman & Konstanta (Khusus Interface Streamlit)
# ---------------------------------------------------------------------------
st.set_page_config(
    page_title="NUMINOUS",
    page_icon="✦",
    layout="wide",
    initial_sidebar_state="collapsed",
)

BASE_DIR = Path(__file__).parent
PAGES_SLIDER_MAX = 1200

ZODIAC_NAMES = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
]

# Ordered Left (Melancholy) -> Center (Neutral Start) -> Right (Happy -> Intense/Angry)
EMOTION_ORDER = [
    "Kesepian",
    "Sedih",
    "Kecewa",
    "Lelah",
    "Bosan",
    "Bahagia",
    "Cemas",
    "Marah",
]

HARI_ID = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
BULAN_ID = [
    "",
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
]


# ---------------------------------------------------------------------------
# Pemuat Data & Indeks BST (Khusus Interface Streamlit)
# ---------------------------------------------------------------------------
@st.cache_data(show_spinner=False)
def load_all_data():
    books_df = prepare_books_dataframe(BASE_DIR / "data" / "global_book_market_intelligence_2026.csv")
    zodiac_df, zodiac_dict = prepare_zodiac_dictionary(
        BASE_DIR / "recommendation_references" / "rekomendasi_buku_per_zodiak.xlsx"
    )
    xl = pd.ExcelFile(
        BASE_DIR / "recommendation_references" / "emotion_recommendation_bookdict_data.xlsx"
    )
    emosi_df = xl.parse("Emosi").dropna(subset=["Kode"]).copy()
    kutipan_df = xl.parse("Kutipan").dropna(subset=["Emosi", "Kutipan Motivasi"]).copy()
    aturan_emosi_df = xl.parse("Rekomendasi Buku").dropna(subset=["Emosi", "Genre"]).copy()
    return books_df, zodiac_df, zodiac_dict, emosi_df, kutipan_df, aturan_emosi_df


@st.cache_resource(show_spinner=False)
def build_bst_indexes(_books_df):
    title_tree = make_tree(_books_df, "title", "_judul_n")
    author_tree = make_tree(_books_df, "primary_author", "_author_n")
    return title_tree, author_tree


def get_daily_zodiac(dt: datetime) -> str:
    m, d = dt.month, dt.day
    if (m == 3 and d >= 21) or (m == 4 and d <= 19):
        return "Aries"
    if (m == 4 and d >= 20) or (m == 5 and d <= 20):
        return "Taurus"
    if (m == 5 and d >= 21) or (m == 6 and d <= 20):
        return "Gemini"
    if (m == 6 and d >= 21) or (m == 7 and d <= 22):
        return "Cancer"
    if (m == 7 and d >= 23) or (m == 8 and d <= 22):
        return "Leo"
    if (m == 8 and d >= 23) or (m == 9 and d <= 22):
        return "Virgo"
    if (m == 9 and d >= 23) or (m == 10 and d <= 22):
        return "Libra"
    if (m == 10 and d >= 23) or (m == 11 and d <= 21):
        return "Scorpio"
    if (m == 11 and d >= 22) or (m == 12 and d <= 21):
        return "Sagittarius"
    if (m == 12 and d >= 22) or (m == 1 and d <= 19):
        return "Capricorn"
    if (m == 1 and d >= 20) or (m == 2 and d <= 18):
        return "Aquarius"
    return "Pisces"


def format_tanggal_id(dt: datetime) -> str:
    return f"{HARI_ID[dt.weekday()]}, {dt.day} {BULAN_ID[dt.month]} {dt.year}"


# ---------------------------------------------------------------------------
# Penyusun Data Tampilan Zodiak & Suasana Hati (Khusus Interface Streamlit)
# ---------------------------------------------------------------------------
def _select_zodiac_books(books_df: pd.DataFrame, z_info: dict, limit: int = 5) -> list[dict]:
    genres = [g.strip().lower() for g in str(z_info.get("Genre", "")).split(",") if g.strip()]
    author_hint = str(z_info.get("Author", "")).strip().lower()
    min_pages = float(z_info.get("Minimal Halaman") or 0)
    z_name = str(z_info.get("Zodiak", ""))

    pool = books_df.copy()
    if min_pages > 0:
        sized = pool[pool["pages"].fillna(0) >= min_pages]
        if len(sized) >= limit:
            pool = sized

    if genres:
        genre_mask = pool["genre"].astype(str).str.lower().isin(genres)
        matched_genre = pool[genre_mask]
        if len(matched_genre) >= limit:
            pool = matched_genre

    author_picks = pd.DataFrame()
    if author_hint:
        author_mask = pool["primary_author"].astype(str).str.lower().str.contains(author_hint, na=False, regex=False)
        author_picks = pool[author_mask].sort_values(
            by=["rating_score", "rating_count"], ascending=[False, False], na_position="last"
        )

    rest = pool.drop(index=author_picks.index, errors="ignore").sort_values(
        by=["rating_score", "rating_count"], ascending=[False, False], na_position="last"
    )
    combined = pd.concat([author_picks.head(1), rest.head(limit * 3)]).drop_duplicates(subset=["title"]).head(limit)

    note = f"Selaras dengan karakter {z_name}: {z_info.get('Deskripsi', '')}"
    serialized = [serialize_book(row, int(idx), context_note=note) for idx, row in combined.iterrows()]
    return assign_cover_styles(serialized, columns=4)


@st.cache_data(show_spinner=False)
def build_static_editorial_payload(_books_df, _zodiac_dict, _emosi_df, _kutipan_df, _aturan_emosi_df):
    zodiacs_payload = []
    for z_name in ZODIAC_NAMES:
        z_info = search_zodiac(z_name, _zodiac_dict) or {
            "Zodiak": z_name,
            "Tanggal": "",
            "Deskripsi": "",
            "Genre": "",
            "Author": "",
            "Minimal Halaman": 0,
        }
        zodiacs_payload.append(
            {
                "name": z_info["Zodiak"],
                "dates": str(z_info["Tanggal"]),
                "description": str(z_info["Deskripsi"]),
                "svg": ZODIAC_GLYPHS_SVG.get(z_name, ""),
                "hue": ZODIAC_HUE_MAP.get(z_name, 0),
                "books": _select_zodiac_books(_books_df, z_info, limit=5),
            }
        )

    emotions_payload = []
    for emo_name in EMOTION_ORDER:
        e_rows = _emosi_df[_emosi_df["Emosi"].astype(str).str.lower() == emo_name.lower()]
        e_row = e_rows.iloc[0] if not e_rows.empty else None
        color = str(e_row["Warna Saran"]) if e_row is not None else "#DFC07F"
        hint = str(e_row["Kapan Dipilih Pengguna"]) if e_row is not None else ""

        q_rows = _kutipan_df[_kutipan_df["Emosi"].astype(str).str.lower() == emo_name.lower()]
        quotes = [str(q).strip() for q in q_rows["Kutipan Motivasi"].tolist() if str(q).strip()]

        rules = _aturan_emosi_df[
            _aturan_emosi_df["Emosi"].astype(str).str.lower() == emo_name.lower()
        ].sort_values(by="Prioritas")

        picked_frames = []
        seen_titles = set()
        for _, rule in rules.iterrows():
            r_genre = str(rule.get("Genre", "")).strip().lower()
            p_min = float(rule.get("Halaman Minimal") or 0)
            p_max = float(rule.get("Halaman Maksimal") or 10000)
            r_author = str(rule.get("Author Contoh", "")).strip().lower()
            r_reason = str(rule.get("Alasan", "")).strip()

            sub = _books_df[_books_df["genre"].astype(str).str.lower() == r_genre]
            sized = sub[(sub["pages"].fillna(0) >= p_min) & (sub["pages"].fillna(0) <= p_max)]
            if not sized.empty:
                sub = sized

            if r_author:
                auth_hit = sub[sub["primary_author"].astype(str).str.lower().str.contains(r_author, na=False, regex=False)]
                if not auth_hit.empty:
                    sub = pd.concat([auth_hit, sub]).drop_duplicates(subset=["title"])

            sub = sub.sort_values(
                by=["rating_score", "rating_count"], ascending=[False, False], na_position="last"
            )
            for idx, brow in sub.iterrows():
                t_key = str(brow.get("title", "")).strip().lower()
                if t_key in seen_titles:
                    continue
                seen_titles.add(t_key)
                picked_frames.append((idx, brow, r_reason))
                if len(picked_frames) >= 4:
                    break
            if len(picked_frames) >= 4:
                break

        serialized_emo = [
            serialize_book(brow, int(idx), context_note=reason or f"Dipilih untuk suasana hati {emo_name}.")
            for idx, brow, reason in picked_frames
        ]
        emotions_payload.append(
            {
                "name": emo_name,
                "color": color,
                "hue": EMOTION_HUE_MAP.get(emo_name, 0),
                "hint": hint,
                "quotes": quotes or ["Ambil jeda sejenak dan biarkan halaman berikutnya menemanimu."],
                "books": assign_cover_styles(serialized_emo, columns=4),
            }
        )

    genres = sorted(_books_df["genre"].dropna().astype(str).str.strip().unique().tolist())
    return {
        "zodiacs": zodiacs_payload,
        "emotions": emotions_payload,
        "genres": genres,
        "emblem_svg": NUMINOUS_EMBLEM_SVG,
        "cat_mascot": get_cat_mascot_asset(BASE_DIR),
        "backgrounds": get_background_assets(BASE_DIR),
        "particle_clouds": get_particle_cloud_assets(BASE_DIR),
    }


# ---------------------------------------------------------------------------
# Integrasi Pencarian & Filter untuk Interface Streamlit (Memanggil algorithms.py)
# ---------------------------------------------------------------------------
@st.cache_data(show_spinner=False)
def execute_book_search(
    _books_df: pd.DataFrame,
    query: str,
    genres_tuple: tuple[str, ...],
    min_rating: float,
    pages_min: int,
    pages_max: int,
    sort_rules_tuple: tuple[tuple[str, str], ...] = (),
) -> tuple[list[int], int]:
    pool = _books_df

    if genres_tuple:
        pool = pool[pool["genre"].isin(genres_tuple)]

    if min_rating > 0:
        pool = pool[pool["rating_score"].notna() & (pool["rating_score"] >= float(min_rating))]

    if pages_min > 0 or pages_max < PAGES_SLIDER_MAX:
        pool = pool[pool["pages"].notna() & (pool["pages"] >= int(pages_min))]
        if pages_max < PAGES_SLIDER_MAX:
            pool = pool[pool["pages"] <= int(pages_max)]

    q_clean = (query or "").strip()
    if q_clean:
        hasil, total = cari(pool, q_clean, batas=THRESHOLD, jumlah=None)
        ordered_indices = [int(idx) for _, idx in hasil]
        if not sort_rules_tuple or not ordered_indices:
            return ordered_indices, int(total)
        pool = pool.loc[ordered_indices]

    if not sort_rules_tuple:
        sorted_pool = pool.sort_values(
            by=["rating_score", "rating_count"], ascending=[False, False], na_position="last"
        )
        ordered_indices = [int(idx) for idx in sorted_pool.index.tolist()]
        return ordered_indices, len(ordered_indices)

    work = pool.copy()
    sort_cols: list[str] = []
    sort_asc: list[bool] = []
    for field, direction in sort_rules_tuple:
        is_asc = direction != "desc"
        if field == "title":
            work["_sort_title"] = work["_judul_n"].replace("", pd.NA)
            sort_cols.append("_sort_title")
            sort_asc.append(is_asc)
        elif field == "pages":
            work["_sort_pages"] = work["pages"].where(work["pages"] > 0)
            sort_cols.append("_sort_pages")
            sort_asc.append(is_asc)
        elif field == "rating":
            work["_sort_rating"] = work["rating_score"].where(work["rating_score"] > 0)
            sort_cols.append("_sort_rating")
            sort_asc.append(is_asc)

    sorted_pool = work.sort_values(by=sort_cols, ascending=sort_asc, na_position="last")
    ordered_indices = [int(idx) for idx in sorted_pool.index.tolist()]
    return ordered_indices, len(ordered_indices)


def get_autocomplete_suggestions(query: str, title_tree, author_tree) -> list[dict]:
    q = (query or "").strip()
    if not q:
        return []
    raw = rekomendasi(q, title_tree, author_tree, limit=5)
    seen = set()
    items = []
    for kind, val, _ in raw:
        label = "Judul" if kind == "judul" else "Penulis"
        dedup_key = (label, val.lower())
        if dedup_key in seen:
            continue
        seen.add(dedup_key)
        items.append({"kind": label, "value": val})
        if len(items) >= 8:
            break
    return items


# ---------------------------------------------------------------------------
# Registrasi Komponen & Entry Point (Khusus Interface Streamlit)
# ---------------------------------------------------------------------------
CSS_TEXT = (BASE_DIR / "styles.css").read_text(encoding="utf-8") if (BASE_DIR / "styles.css").exists() else ""
JS_TEXT = (BASE_DIR / "scripts.js").read_text(encoding="utf-8") if (BASE_DIR / "scripts.js").exists() else ""

numinous_component = st.components.v2.component(
    "numinous_editorial_app",
    html="<div id='numinous-root'></div>",
    js=JS_TEXT,
    isolate_styles=False,
)


def main():
    if CSS_TEXT:
        st.markdown(f"<style>{CSS_TEXT}</style>", unsafe_allow_html=True)

    books_df, _, zodiac_dict, emosi_df, kutipan_df, aturan_emosi_df = load_all_data()
    title_tree, author_tree = build_bst_indexes(books_df)
    static_payload = build_static_editorial_payload(
        books_df, zodiac_dict, emosi_df, kutipan_df, aturan_emosi_df
    )

    now = datetime.now()
    daily_zodiac = get_daily_zodiac(now)
    today_label = format_tanggal_id(now)

    prev_state = st.session_state.get("numinous_main") or {}
    ac_state = prev_state.get("ac_query") or {"q": "", "seq": 0}
    search_state = prev_state.get("search_state") or {
        "query": "",
        "genres": [],
        "min_rating": 0,
        "pages_min": 0,
        "pages_max": PAGES_SLIDER_MAX,
        "sort_rules": [],
        "limit": 10,
        "seq": 0,
    }

    ac_items = get_autocomplete_suggestions(ac_state.get("q", ""), title_tree, author_tree)

    s_query = str(search_state.get("query") or "")
    s_genres = tuple(sorted(str(g) for g in (search_state.get("genres") or [])))
    s_rating = float(search_state.get("min_rating") or 0)
    s_pmin = max(0, int(search_state.get("pages_min") or 0))
    s_pmax = min(PAGES_SLIDER_MAX, int(search_state.get("pages_max") if search_state.get("pages_max") is not None else PAGES_SLIDER_MAX))
    if s_pmin > s_pmax:
        s_pmin, s_pmax = s_pmax, s_pmin

    raw_sort_rules = search_state.get("sort_rules") or []
    clean_sort_rules: list[tuple[str, str]] = []
    seen_sort_fields: set[str] = set()
    for rule in raw_sort_rules:
        if not isinstance(rule, dict):
            continue
        fld = str(rule.get("field") or "").strip().lower()
        if fld not in {"title", "pages", "rating"} or fld in seen_sort_fields:
            continue
        seen_sort_fields.add(fld)
        dr = "desc" if str(rule.get("dir") or "asc").strip().lower() == "desc" else "asc"
        clean_sort_rules.append((fld, dr))
    s_sort_rules = tuple(clean_sort_rules)
    s_limit = max(10, int(search_state.get("limit") or 10))

    matched_indices, total_matches = execute_book_search(
        books_df, s_query, s_genres, s_rating, s_pmin, s_pmax, s_sort_rules
    )
    visible_indices = matched_indices[:s_limit]
    visible_books = [
        serialize_book(books_df.loc[idx], int(idx)) for idx in visible_indices
    ]
    styled_search_books = assign_cover_styles(visible_books, columns=5)

    payload = {
        **static_payload,
        "daily_zodiac": daily_zodiac,
        "daily_zodiac_image": get_zodiac_image_asset(BASE_DIR, daily_zodiac),
        "today_label": today_label,
        "today_parts": {
            "dd": f"{now.day:02d}",
            "mm": f"{now.month:02d}",
            "yyyy": f"{now.year}",
        },
        "ac_seq": int(ac_state.get("seq") or 0),
        "autocomplete": ac_items,
        "search_seq": int(search_state.get("seq") or 0),
        "search": {
            "query": s_query,
            "genres": list(s_genres),
            "min_rating": s_rating,
            "pages_min": s_pmin,
            "pages_max": s_pmax,
            "pages_slider_max": PAGES_SLIDER_MAX,
            "sort_rules": [{"field": f, "dir": d} for f, d in s_sort_rules],
            "limit": s_limit,
            "total": total_matches,
            "has_more": len(matched_indices) > s_limit,
            "books": styled_search_books,
        },
    }

    numinous_component(
        key="numinous_main",
        data=payload,
        default={
            "ac_query": {"q": "", "seq": 0},
            "search_state": {
                "query": "",
                "genres": [],
                "min_rating": 0,
                "pages_min": 0,
                "pages_max": PAGES_SLIDER_MAX,
                "sort_rules": [],
                "limit": 10,
                "seq": 0,
            },
        },
        width="stretch",
        height="content",
        on_ac_query_change=lambda: None,
        on_search_state_change=lambda: None,
    )


if __name__ == "__main__":
    main()
