"""
editorial_data.py — Khusus Interface Streamlit (Palet Cover, Ilustrasi Fine-Line, dan Aset Visual).
"""

import base64
import hashlib
import io
import math
import re
import unicodedata
from pathlib import Path
from typing import Any

from PIL import Image


EDITORIAL_PALETTES = [
    {"id": 1, "name": "Bone & Cherry", "bg": "#F4F1EA", "ink": "#1A1A1A", "accent": "#6B0F1A", "is_light": True},
    {"id": 2, "name": "Midnight Ink", "bg": "#0B1D33", "ink": "#ECF0F5", "accent": "#E5C17B", "is_light": False},
    {"id": 3, "name": "Espresso Parchment", "bg": "#372719", "ink": "#F4EAD5", "accent": "#EA8223", "is_light": False},
    {"id": 4, "name": "Noir Terracotta", "bg": "#1C1F26", "ink": "#F7F4EF", "accent": "#D96B52", "is_light": False},
    {"id": 5, "name": "Forest & Ochre", "bg": "#1B3B2B", "ink": "#F5EFE6", "accent": "#E2A83E", "is_light": False},
    {"id": 6, "name": "Dusty Plum", "bg": "#3D233D", "ink": "#F9F5F0", "accent": "#E091A9", "is_light": False},
    {"id": 7, "name": "Swiss Vermilion", "bg": "#C83E2B", "ink": "#FAF7F2", "accent": "#181818", "is_light": False},
    {"id": 8, "name": "Slate & Ice", "bg": "#263244", "ink": "#F0F4F8", "accent": "#8AB4D8", "is_light": False},
    {"id": 9, "name": "Warm Sand", "bg": "#E5D8C5", "ink": "#231F20", "accent": "#8C4A27", "is_light": True},
    {"id": 10, "name": "Deep Burgundy", "bg": "#4A121D", "ink": "#F7EFE5", "accent": "#D4AF37", "is_light": False},
    {"id": 11, "name": "Mustard & Charcoal", "bg": "#E6A82E", "ink": "#161616", "accent": "#5A3912", "is_light": True},
    {"id": 12, "name": "Botanical Sage", "bg": "#4A5D4E", "ink": "#F6F4EE", "accent": "#D6C3A5", "is_light": False},
    {"id": 13, "name": "Cobalt Modernist", "bg": "#163B70", "ink": "#FFFFFF", "accent": "#F2B84B", "is_light": False},
    {"id": 14, "name": "Charcoal & Coral", "bg": "#1F2024", "ink": "#F4F4F2", "accent": "#EC4E4E", "is_light": False},
    {"id": 15, "name": "Cream & Leather", "bg": "#F8F4EC", "ink": "#3A2318", "accent": "#9E5A3C", "is_light": True},
    {"id": 16, "name": "Petrol Teal", "bg": "#0F3D42", "ink": "#EEF5F4", "accent": "#E39E54", "is_light": False},
    {"id": 17, "name": "Olive & Ivory", "bg": "#3C4228", "ink": "#F5F2E8", "accent": "#C78246", "is_light": False},
    {"id": 18, "name": "Dusk Indigo", "bg": "#262F47", "ink": "#ECEFF4", "accent": "#E1897A", "is_light": False},
    {"id": 19, "name": "Terracotta Clay", "bg": "#A64B35", "ink": "#FAF4EC", "accent": "#241915", "is_light": False},
    {"id": 20, "name": "Pale Lilac Press", "bg": "#E4DCEB", "ink": "#1F1829", "accent": "#6E4899", "is_light": True},
    {"id": 21, "name": "Espresso Noir", "bg": "#14110F", "ink": "#EDE6DC", "accent": "#C89B54", "is_light": False},
    {"id": 22, "name": "Seafoam & Navy", "bg": "#2B6E63", "ink": "#F5F7F4", "accent": "#0B2239", "is_light": False},
    {"id": 23, "name": "Rust & Cream", "bg": "#8A3324", "ink": "#FBF6EE", "accent": "#E0B063", "is_light": False},
    {"id": 24, "name": "Graphite & Mint", "bg": "#282C34", "ink": "#F2F6F5", "accent": "#74B49B", "is_light": False},
]

COVER_ARCHETYPES = ["classic", "swiss", "literary", "monolith"]

# Prioritized semantic keyword rules mapping book titles -> minimalist fine-line art motifs.
# Exact whole-word tokens (and safe prefix roots ending with "*") are matched in order of specificity.
TITLE_MOTIF_RULES: list[tuple[str, tuple[str, ...]]] = [
    ("fish_whale", (
        "shark", "sharks", "whale", "whales", "leviathan", "dolphin", "fish",
        "kraken", "octopus", "mermaid", "marine", "aquatic", "coral",
    )),
    ("lighthouse_beam", (
        "lighthouse", "beacon", "harbor", "harbour", "shore", "coast", "coastal",
        "peninsula", "bay", "pier", "port",
    )),
    ("cat_line", (
        "cat", "cats", "kitten", "kittens", "feline", "tiger", "lion", "lioness",
        "wolf", "wolves", "fox", "foxes", "hound", "dog", "dogs", "panther",
        "leopard", "jaguar", "beast", "creature", "pet", "pets", "animal", "animals",
    )),
    ("butterfly_wings", (
        "butterfly", "butterflies", "moth", "moths", "cocoon", "metamorphosis",
        "dragonfly", "wing", "wings", "flutter", "fragile", "transform", "transformation",
    )),
    ("woman_botanical", (
        "well woman", "wildflower", "wild seed", "botanical", "blossom", "bloom",
        "blooming", "wellness", "graceful", "serene", "garden of", "spring",
        "meadow", "flora", "herbal", "vine", "ivy", "willow",
    )),
    ("single_rose", (
        "rose", "roses", "flower", "flowers", "petal", "petals", "lily", "lotus",
        "garden", "gardens", "seed", "seeds", "orchid", "tulip", "daisy", "thorn",
        "thorns", "bouquet", "daisy", "iris", "jasmine", "violet",
    )),
    ("crowned_silhouette", (
        "queen", "queens", "king", "kings", "crown", "crowned", "throne", "royal",
        "royalty", "monarch", "emperor", "empress", "prince", "princess", "dynasty",
        "kingdom", "palace", "reign", "sovereign", "czar", "tsar", "pharaoh",
        "duke", "duchess", "baron", "earl", "lord", "imperial",
    )),
    ("woman_profile", (
        "woman", "women", "lady", "ladies", "girl", "girls", "wife", "wives",
        "bride", "brides", "sister", "sisters", "daughter", "daughters", "mother",
        "mothers", "goddess", "maiden", "heroine", "beauty", "beautiful", "mistress",
        "widow", "witch", "witches", "anne", "boleyn", "jane", "emma", "elizabeth",
        "cleopatra", "mary", "virginia", "frida", "charlotte", "victoria", "juliet",
        "helen", "claire", "clara", "sofia", "sophia", "elena", "anna", "catherine",
        "margaret", "eleanor", "eve", "alice", "aurora", "diana", "luna", "she", "her",
    )),
    ("couple_embrace", (
        "love", "loved", "lover", "lovers", "loving", "heart", "hearts", "kiss",
        "kisses", "desire", "desires", "passion", "wedding", "marriage", "marry",
        "married", "romancing", "romantic", "affair", "embrace", "beloved",
        "darling", "sweetheart", "seduct*", "scandal", "temptation", "devotion",
        "all i ever want", "forever", "yours", "intimate", "intimacy", "date",
        "dating", "crush", "valentine", "soulmate", "vow", "vows",
    )),
    ("dagger_rose", (
        "pain", "blood", "bloody", "sword", "swords", "blade", "blades", "knife",
        "dagger", "war", "wars", "warfare", "battle", "battles", "sniper",
        "soldier", "soldiers", "warrior", "warriors", "weapon", "weapons",
        "revenge", "vengeance", "scar", "scars", "murder", "murders", "murderer",
        "killer", "kill", "killing", "assassin", "gun", "shot", "duel", "fight",
        "fighting", "conflict", "violence", "violent", "wrath", "fury", "rage",
        "wound", "wounds", "trigger", "warning",
    )),
    ("raven_flight", (
        "raven", "ravens", "crow", "crows", "bird", "birds", "swan", "eagle",
        "owl", "sparrow", "nightingale", "falcon", "hawk", "dove", "terror",
        "fear", "fears", "dead", "death", "deaths", "grave", "graves", "ghost",
        "ghosts", "haunt*", "dark", "darkness", "gothic", "black", "macabre",
        "lucifer", "devil", "demon", "demons", "hell", "curse", "cursed", "omen",
        "sinister", "wicked", "evil", "horror", "nightmare", "corpse", "skull",
    )),
    ("rocket_trail", (
        "station", "rocket", "rockets", "astronaut", "armstrong", "spaceship",
        "starship", "flight", "pilot", "android", "robot", "robots", "cyber*",
        "machine", "machines", "circuit", "quantum", "atomic", "breakaway",
        "shuttle", "launch", "apollo", "mars", "colony", "mech*", "silicon",
    )),
    ("solar_orbit", (
        "solar", "planet", "planets", "planetary", "space", "cosmos", "cosmic",
        "galaxy", "galaxies", "universe", "orbit", "orbital", "star", "stars",
        "stellar", "nebula", "venus", "jupiter", "saturn", "astronomy", "earth",
        "world", "worlds", "asimov", "beyond", "infinity", "tomorrow", "future",
        "futur*", "alien", "aliens", "extraterrestrial", "nova", "supernova",
        "comet", "meteor", "eclipse", "celestial", "heaven", "heavens",
    )),
    ("crescent_moon_face", (
        "moon", "moons", "lunar", "night", "nights", "midnight", "twilight",
        "dusk", "evening", "sleep", "sleeping", "slumber", "nocturne", "crescent",
        "shadow", "shadows", "dream", "dreams", "dreaming", "dreamer", "insomnia",
        "quiet", "silence", "silent", "stillness", "solitude", "lonely", "alone",
    )),
    ("magnifying_clue", (
        "detective", "detectives", "case", "cases", "clue", "clues", "crime",
        "crimes", "criminal", "thief", "thieves", "ladro", "robber", "suspect",
        "suspicion", "investigat*", "sherlock", "poirot", "enigma", "riddle",
        "riddles", "puzzle", "puzzles", "sleuth", "inspector", "alibi", "forensic",
        "homicide", "heist", "fraud", "theft",
    )),
    ("vintage_key", (
        "key", "keys", "lock", "locked", "door", "doors", "gate", "gates",
        "chamber", "vault", "code", "codes", "cipher", "crypt*", "unlock",
        "confession", "confessions", "forbidden", "sealed", "chest", "cabinet",
        "passage", "threshold", "escape",
    )),
    ("keyhole_eye", (
        "secret", "secrets", "spy", "spies", "espionage", "hidden", "hide",
        "hiding", "unseen", "invisible", "watch", "watcher", "witness", "eye",
        "eyes", "gaze", "vision", "surveillance", "conspiracy", "mysterious",
        "mystery", "mysteries", "intrigue", "covert", "undercover", "vanish*",
        "disappear*", "missing", "stranger", "unknown",
    )),
    ("ocean_waves", (
        "sea", "seas", "ocean", "oceans", "wave", "waves", "water", "waters",
        "river", "rivers", "lake", "tide", "tides", "sand", "sands", "areia",
        "ship", "ships", "boat", "sail", "sailing", "sailor", "captain", "capitaes",
        "blue", "deep", "depth", "depths", "pressure", "island", "islands",
        "beach", "voyage", "maritime", "island", "drown*", "flood", "stream",
    )),
    ("storm_wind", (
        "wind", "winds", "storm", "storms", "stormy", "tempest", "thunder",
        "lightning", "rain", "rains", "cloud", "clouds", "sky", "skies",
        "weather", "hurricane", "cyclone", "gale", "breeze", "air", "smoke",
        "mist", "fog", "breath", "breathe", "breathing", "whisper", "whispers",
    )),
    ("mountain_sun", (
        "mountain", "mountains", "peak", "peaks", "summit", "hill", "hills",
        "valley", "forest", "forests", "woods", "wood", "tree", "trees",
        "overstory", "wild", "wilderness", "land", "lands", "path", "paths",
        "road", "roads", "trail", "trails", "journey", "journeys", "travel",
        "wander*", "frontier", "desert", "canyon", "hothouse", "nature", "natural",
        "mountain", "alpine", "horizon", "sunrise", "dawn",
    )),
    ("constellation_hand", (
        "magic", "magical", "enchant*", "pagan", "spell", "spells", "wizard",
        "sorcer*", "destiny", "fate", "fortune", "miracle", "miracles", "wish",
        "wishes", "zodiac", "mystic*", "tarot", "oracle", "alchemy", "fantasy",
        "fairy", "fairies", "elf", "elves", "angel", "angels", "wonder", "wonders",
        "prophecy", "myth", "myths", "mythology", "sacred", "divine", "spirit*",
    )),
    ("labyrinth_spiral", (
        "mirror", "mirrors", "labyrinth", "maze", "aleph", "infinite", "paradox",
        "reflection", "reflections", "illusion", "illusions", "echo", "echoes",
        "spiral", "loop", "portal", "dimension", "dimensions", "fractal",
        "impossible", "strange", "uncanny", "surreal", "mirror", "double", "twin",
    )),
    ("hourglass_flow", (
        "time", "times", "century", "centuries", "year", "years", "age", "ages",
        "ancient", "past", "yesterday", "moment", "moments", "clock", "hour",
        "hours", "era", "epoch", "eternity", "eternal", "hundred", "thousand",
        "chronicle", "chronicles", "memory", "memories", "remember*", "nostalgia",
        "history", "historical", "legacy", "generation", "generations",
    )),
    ("mind_bloom", (
        "mind", "minds", "psychology", "psychological", "philosophy", "imagination",
        "imagine", "thought", "thoughts", "thinking", "think", "brain", "mental",
        "anxiety", "depression", "therapy", "therapist", "limitation", "limits",
        "understanding", "understand", "wisdom", "consciousness", "conscious",
        "meditat*", "mindful*", "stress", "habit", "habits", "reason", "logic",
        "intellect", "genius", "idea", "ideas", "cognitive", "emotional", "emotion",
        "feelings", "feeling", "mood", "ego", "self", "inner", "awareness",
    )),
    ("reaching_hands", (
        "help", "helping", "support", "healing", "heal", "care", "caring",
        "overcoming", "overcome", "coping", "cope", "grief", "trauma", "survive",
        "survival", "survivor", "ourselves", "together", "friend", "friends",
        "friendship", "family", "families", "community", "peer", "group", "groups",
        "touch", "hold", "holding", "trust", "kindness", "compassion", "peace",
        "hope", "hopeful", "forgive*", "recovery", "recover", "comfort", "ally",
        "bond", "connect*", "relationship", "relationships", "dealing", "difficult",
    )),
    ("mother_child", (
        "child", "children", "childhood", "baby", "babies", "kid", "kids", "boy",
        "boys", "youth", "young", "school", "schools", "teen", "teens",
        "adolescent", "adolescents", "parent", "parents", "parental", "orphan",
        "play", "toy", "toys", "doll", "cradle", "grow", "growing", "nursery",
        "classroom", "student", "students", "son", "sons", "boxcar", "indaba",
    )),
    ("dancer_figure", (
        "dance", "dancer", "dancing", "music", "musical", "song", "songs",
        "melody", "symphony", "piano", "violin", "guitar", "rhythm", "opera",
        "ballet", "jazz", "sing", "singing", "voice", "voices", "grace", "joy",
        "joyful", "happy", "happiness", "celebrat*", "free", "freedom", "liberty",
        "soar", "leap", "motion", "movement", "alive", "vibrant",
    )),
    ("house_roof", (
        "house", "houses", "home", "homes", "housing", "room", "rooms", "window",
        "windows", "cottage", "manor", "castle", "castles", "villa", "village",
        "town", "street", "streets", "bridge", "tower", "towers", "shelter",
        "cabin", "domestic", "hall", "attic", "garden", "estate", "mansion",
        "inn", "hotel", "apartment", "neighborhood", "roof",
    )),
    ("classical_arch", (
        "empire", "empires", "roman", "rome", "greece", "greek", "egypt",
        "egyptian", "india", "indian", "palestine", "china", "chinese", "japan",
        "japanese", "europe", "european", "america", "american", "england",
        "english", "britain", "british", "france", "french", "paris", "london",
        "city", "cities", "temple", "ruins", "monument", "civilization",
        "heritage", "architecture", "republic", "nation", "nations", "colonial",
        "painting", "renaissance", "medieval", "classical", "antiquity", "tsonga",
    )),
    ("compass_rose", (
        "map", "maps", "atlas", "compass", "discover", "discovery", "rediscovery",
        "explor*", "expedition", "north", "south", "east", "west", "global",
        "globe", "border", "borders", "odyssey", "quest", "lost", "found",
        "route", "direction", "navigate", "navigation", "passage", "pilgrim*",
    )),
    ("scales_balance", (
        "justice", "law", "laws", "legal", "court", "trial", "judge", "truth",
        "politic*", "power", "powerful", "money", "rich", "wealth", "wealthy",
        "finance", "financial", "market", "markets", "business", "econom*",
        "trade", "gold", "golden", "capital", "boss", "agenda", "buffet",
        "buffett", "social", "society", "ethics", "rights", "constitution",
        "success", "successful", "leader", "leadership", "management", "work",
        "career", "strategy", "invest*", "millionaire", "billionaire",
    )),
    ("mask_theater", (
        "drama", "dramatic", "theater", "theatre", "film", "films", "cinema",
        "movie", "movies", "stage", "actor", "actress", "mask", "masks",
        "disguise", "comedy", "tragedy", "funhouse", "carnival", "circus",
        "clown", "show", "spotlight", "fame", "famous", "celebrity", "play",
        "plays", "perform*", "masquerade", "persona", "role",
    )),
    ("lantern_flame", (
        "fire", "fires", "flame", "flames", "candle", "candles", "lantern",
        "light", "lights", "glow", "glowing", "spark", "sparks", "burn",
        "burning", "ash", "ashes", "phoenix", "ember", "embers", "hearth",
        "warm", "warmth", "christmas", "winter", "snow", "holiday", "sun",
        "sunlight", "radiance", "bright", "shine", "shining", "torch", "lamp",
    )),
    ("open_book_birds", (
        "book", "books", "literature", "literary", "poetry", "poem", "poems",
        "verse", "reading", "read", "reader", "novel", "novels", "anthology",
        "prose", "essay", "essays", "word", "words", "language", "library",
        "chapter", "page", "pages", "fiction", "fictions", "stories", "story",
        "tale", "tales", "craft", "analyze", "education", "study", "knowledge",
        "bible", "scripture", "volume", "collection",
    )),
    ("feather_quill", (
        "diary", "diaries", "journal", "journals", "letter", "letters", "memoir",
        "memoirs", "writing", "write", "writer", "writers", "author", "authors",
        "script", "pen", "ink", "note", "notes", "autobiography", "biography",
        "biographies", "portrait", "portraits", "sketch", "sketches", "correspondence",
    )),
    ("man_profile", (
        "man", "men", "father", "fathers", "brother", "brothers", "gentleman",
        "mr", "sir", "hero", "heroes", "legend", "messi", "lincoln", "washington",
        "carver", "hitler", "napoleon", "churchill", "einstein", "darwin",
        "mozart", "shakespeare", "bosie", "john", "james", "charles", "henry",
        "william", "george", "david", "robert", "thomas", "richard", "michael",
        "edward", "alexander", "arthur", "benjamin", "franklin", "martin",
        "oscar", "wilde", "tesla", "galileo", "gandhi", "mandela", "obama",
    )),
]

GENRE_MOTIF_POOLS: dict[str, list[str]] = {
    "romance": [
        "woman_profile", "couple_embrace", "woman_botanical",
        "single_rose", "crescent_moon_face", "butterfly_wings", "dancer_figure",
    ],
    "fiction": [
        "woman_profile", "open_book_birds", "labyrinth_spiral",
        "woman_botanical", "crescent_moon_face", "dancer_figure", "lantern_flame",
    ],
    "mystery": [
        "keyhole_eye", "magnifying_clue", "vintage_key",
        "raven_flight", "lighthouse_beam", "mask_theater", "crescent_moon_face",
    ],
    "science fiction": [
        "solar_orbit", "rocket_trail", "labyrinth_spiral",
        "constellation_hand", "crescent_moon_face", "compass_rose",
    ],
    "history": [
        "classical_arch", "hourglass_flow", "compass_rose",
        "crowned_silhouette", "scales_balance", "feather_quill",
    ],
    "biography": [
        "woman_profile", "man_profile", "feather_quill",
        "hourglass_flow", "crowned_silhouette", "mind_bloom",
    ],
    "self-help": [
        "woman_botanical", "mind_bloom", "reaching_hands",
        "butterfly_wings", "mountain_sun", "lantern_flame",
    ],
    "children": [
        "mother_child", "butterfly_wings", "cat_line",
        "constellation_hand", "house_roof", "open_book_birds",
    ],
}

DEFAULT_MOTIF_POOL: list[str] = [
    "woman_profile", "woman_botanical", "open_book_birds",
    "crescent_moon_face", "constellation_hand", "single_rose",
    "butterfly_wings", "lantern_flame",
]


def _normalize_title_for_motif(text: str) -> tuple[str, set[str]]:
    raw = unicodedata.normalize("NFKD", str(text or ""))
    ascii_text = raw.encode("ascii", "ignore").decode("ascii").lower()
    cleaned = re.sub(r"[^a-z0-9\s]", " ", ascii_text)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    tokens = set(cleaned.split()) if cleaned else set()
    return cleaned, tokens


def pick_cover_motif(
    title: str,
    genre: str,
    digest: bytes,
    forbidden: set[str] | None = None,
) -> str:
    """Match a book's title to a bespoke minimalist fine-line art motif."""
    cleaned, tokens = _normalize_title_for_motif(title)
    forbidden_set = forbidden or set()

    matched: list[str] = []
    for motif_key, keywords in TITLE_MOTIF_RULES:
        hit = False
        for kw in keywords:
            if " " in kw:
                if kw in cleaned:
                    hit = True
                    break
            elif kw.endswith("*"):
                prefix = kw[:-1]
                if any(tok.startswith(prefix) for tok in tokens):
                    hit = True
                    break
            else:
                if kw in tokens:
                    hit = True
                    break
        if hit:
            matched.append(motif_key)

    if matched:
        for m in matched:
            if m not in forbidden_set:
                return m
        return matched[0]

    g_key = str(genre or "").strip().lower()
    pool = GENRE_MOTIF_POOLS.get(g_key, DEFAULT_MOTIF_POOL)
    start_idx = int.from_bytes(digest[8:12], "big") % len(pool)
    for offset in range(len(pool)):
        cand = pool[(start_idx + offset) % len(pool)]
        if cand not in forbidden_set:
            return cand
    return pool[start_idx]


def _is_nan(val: Any) -> bool:
    if val is None:
        return True
    try:
        return isinstance(val, float) and math.isnan(val)
    except Exception:
        return False


def _clean_str(val: Any, fallback: str = "") -> str:
    if _is_nan(val):
        return fallback
    s = str(val).strip()
    return s if s and s.lower() != "nan" else fallback


def classify_length(pages: Any) -> str | None:
    """Categorize page count into intuitive Indonesian reading-length tiers."""
    if _is_nan(pages):
        return None
    try:
        p = float(pages)
    except (TypeError, ValueError):
        return None
    if p <= 0:
        return None
    if p < 200:
        return "Ringan"
    if p <= 400:
        return "Sedang"
    return "Tebal"


def serialize_book(row: Any, book_idx: int, context_note: str | None = None) -> dict:
    """Convert a DataFrame row into a strictly JSON-safe dict (no NaN/Infinity)."""
    title = _clean_str(row.get("title"), "Tanpa Judul")
    author = _clean_str(row.get("primary_author"), "Penulis Tidak Diketahui")
    genre = _clean_str(row.get("genre"), "Umum")
    publisher = _clean_str(row.get("primary_publisher"), "Penerbit Independen")
    language = _clean_str(row.get("primary_language"), "—").upper()

    pages = None
    raw_pages = row.get("pages")
    if not _is_nan(raw_pages):
        try:
            p_int = int(round(float(raw_pages)))
            if p_int > 0:
                pages = p_int
        except (TypeError, ValueError):
            pages = None

    rating = None
    raw_rating = row.get("rating_score")
    if not _is_nan(raw_rating):
        try:
            r_float = float(raw_rating)
            if r_float > 0:
                rating = round(r_float, 1)
        except (TypeError, ValueError):
            rating = None

    rating_count = None
    raw_rc = row.get("rating_count")
    if not _is_nan(raw_rc):
        try:
            rc_int = int(round(float(raw_rc)))
            if rc_int > 0:
                rating_count = rc_int
        except (TypeError, ValueError):
            rating_count = None

    year = None
    raw_year = row.get("first_publish_year")
    if not _is_nan(raw_year):
        try:
            y_int = int(round(float(raw_year)))
            if 1000 <= y_int <= 2030:
                year = y_int
        except (TypeError, ValueError):
            year = None

    return {
        "id": int(book_idx),
        "title": title,
        "author": author,
        "genre": genre,
        "pages": pages,
        "length_label": classify_length(pages),
        "rating": rating,
        "rating_count": rating_count,
        "year": year,
        "publisher": publisher,
        "language": language,
        "context_note": _clean_str(context_note, "") or None,
    }


def assign_cover_styles(books: list[dict], columns: int = 5) -> list[dict]:
    """
    Assign one of 24 editorial palettes and 4 typography archetypes to each book.
    Guarantees no adjacent horizontal (up to previous 4) or vertical (previous `columns`)
    neighbors share the same palette, and no consecutive books share the same archetype.
    """
    placed: list[dict] = []
    n_palettes = len(EDITORIAL_PALETTES)
    n_arch = len(COVER_ARCHETYPES)

    for book in books:
        item = dict(book)
        seed_str = f"{item.get('title', '')}::{item.get('author', '')}".encode("utf-8")
        digest = hashlib.sha256(seed_str).digest()
        p_idx = int.from_bytes(digest[:4], "big") % n_palettes
        a_idx = int.from_bytes(digest[4:8], "big") % n_arch

        forbidden_palettes = {b["palette"]["id"] for b in placed[-min(4, len(placed)):]} if placed else set()
        if len(placed) >= columns:
            forbidden_palettes.add(placed[-columns]["palette"]["id"])

        for _ in range(n_palettes):
            candidate = EDITORIAL_PALETTES[p_idx]
            if candidate["id"] not in forbidden_palettes:
                break
            p_idx = (p_idx + 1) % n_palettes

        if placed and COVER_ARCHETYPES[a_idx] == placed[-1]["archetype"]:
            a_idx = (a_idx + 1) % n_arch

        forbidden_motifs: set[str] = set()
        if placed:
            forbidden_motifs.add(placed[-1].get("cover_motif", ""))
        if len(placed) >= columns:
            forbidden_motifs.add(placed[-columns].get("cover_motif", ""))

        motif = pick_cover_motif(
            item.get("title", ""),
            item.get("genre", ""),
            digest,
            forbidden=forbidden_motifs,
        )

        item["palette"] = EDITORIAL_PALETTES[p_idx]
        item["archetype"] = COVER_ARCHETYPES[a_idx]
        item["cover_motif"] = motif
        item["cover_flip"] = bool(digest[12] & 1) and motif not in {
            "magnifying_clue", "feather_quill", "compass_rose", "scales_balance",
        }
        placed.append(item)

    return placed


NUMINOUS_EMBLEM_SVG = """
<svg viewBox="0 0 120 120" width="84" height="84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="60" cy="60" rx="42" ry="18" transform="rotate(-26 60 60)" stroke="rgba(244,241,234,0.45)" stroke-width="1.2"/>
  <path d="M60 12 L66 54 L108 60 L66 66 L60 108 L54 66 L12 60 L54 54 Z" stroke="#DFC07F" stroke-width="1.4" fill="rgba(223,192,127,0.08)"/>
  <path d="M60 32 L63 57 L88 60 L63 63 L60 88 L57 63 L32 60 L57 57 Z" stroke="#F4F1EA" stroke-width="1" fill="none"/>
  <circle cx="95" cy="40" r="2.2" fill="#DFC07F"/>
  <circle cx="25" cy="80" r="1.8" fill="#F4F1EA"/>
</svg>
""".strip()


ZODIAC_GLYPHS_SVG = {
    "Aries": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 40V20c0-7-5-12-10-12s-7 4-4 8"/><path d="M24 20c0-7 5-12 10-12s7 4 4 8"/></svg>""",
    "Taurus": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="28" r="10"/><path d="M12 10c0 6 5 9 12 9s12-3 12-9"/></svg>""",
    "Gemini": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 11c8 3 16 3 24 0"/><path d="M12 37c8-3 16-3 24 0"/><line x1="18" y1="13" x2="18" y2="35"/><line x1="30" y1="13" x2="30" y2="35"/></svg>""",
    "Cancer": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="15" cy="18" r="5"/><path d="M15 13c11-3 19 0 23 6"/><circle cx="33" cy="30" r="5"/><path d="M33 35c-11 3-19 0-23-6"/></svg>""",
    "Leo": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="28" r="5"/><path d="M18 24c0-10 6-14 11-12s6 8 2 14c-3 5-2 10 3 11 3 1 5-1 5-4"/></svg>""",
    "Virgo": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 12v22"/><path d="M11 18c4-6 9-6 9 0v16"/><path d="M20 18c4-6 9-6 9 0v18c0 4 4 5 7 2"/><path d="M29 22c5-4 10 0 8 7-2 5-8 8-14 10"/></svg>""",
    "Libra": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="10" y1="35" x2="38" y2="35"/><path d="M10 28h7a7 7 0 1 1 14 0h7"/></svg>""",
    "Scorpio": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13v20"/><path d="M10 18c4-5 9-5 9 0v15"/><path d="M19 18c4-5 9-5 9 0v15c0 4 3 6 7 4l4-4"/><polyline points="35,33 39,33 39,37"/></svg>""",
    "Sagittarius": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="36" x2="36" y2="12"/><polyline points="24,12 36,12 36,24"/><line x1="14" y1="24" x2="24" y2="34"/></svg>""",
    "Capricorn": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13l7 21 7-16c2-5 9-4 9 2 0 7-4 13 1 16 4 2 7-2 5-6-2-3-7-2-8 2"/></svg>""",
    "Aquarius": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9,19 15,14 21,19 27,14 33,19 39,14"/><polyline points="9,31 15,26 21,31 27,26 33,31 39,26"/></svg>""",
    "Pisces": """<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M13 10c6 8 6 20 0 28"/><path d="M35 10c-6 8-6 20 0 28"/><line x1="10" y1="24" x2="38" y2="24"/></svg>""",
}


ZODIAC_HUE_MAP = {
    "Aries": 0,
    "Taurus": 32,
    "Gemini": 62,
    "Cancer": 94,
    "Leo": 126,
    "Virgo": 158,
    "Libra": 190,
    "Scorpio": 222,
    "Sagittarius": 254,
    "Capricorn": 284,
    "Aquarius": 312,
    "Pisces": 338,
}

EMOTION_HUE_MAP = {
    "Bahagia": 175,
    "Bosan": 270,
    "Lelah": 20,
    "Kesepian": 345,
    "Cemas": 58,
    "Kecewa": 155,
    "Sedih": 12,
    "Marah": 132,
}


def _encode_webp_data_uri(
    path: Path, max_dim: int | None = None, quality: int = 82
) -> str | None:
    """Read a WebP file and return a base64 data URI, optionally resizing in memory."""
    if not path.exists():
        return None
    if max_dim is None:
        b64 = base64.b64encode(path.read_bytes()).decode("ascii")
        return f"data:image/webp;base64,{b64}"

    with Image.open(path) as img:
        img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        img.save(buf, format="WEBP", quality=quality, method=4)
        b64 = base64.b64encode(buf.getvalue()).decode("ascii")
        return f"data:image/webp;base64,{b64}"


def get_background_assets(base_dir: Path) -> dict:
    """Return Background_1.webp (Sections 1-4) and Background_2.webp (Section 5) data URIs."""
    assets_dir = base_dir / "assets"
    return {
        "bg1": _encode_webp_data_uri(assets_dir / "Background_1.webp"),
        "bg2": _encode_webp_data_uri(assets_dir / "Background_2.webp"),
    }


def get_particle_cloud_assets(base_dir: Path) -> list[str]:
    """Return 256x256 RGBA WebP data URIs for Particle_1..4.webp for smooth 60 FPS canvas rendering."""
    cloud_dir = base_dir / "assets" / "Particle Cloud"
    uris = []
    for name in ["Particle_1.webp", "Particle_2.webp", "Particle_3.webp", "Particle_4.webp"]:
        uri = _encode_webp_data_uri(cloud_dir / name, max_dim=256, quality=80)
        if uri:
            uris.append(uri)
    return uris


def get_zodiac_image_asset(base_dir: Path, zodiac_name: str) -> dict | None:
    """
    Case-insensitively locate the .webp emblem for `zodiac_name` inside `assets/Gambar Zodiac`
    and return a resized 420px WebP data URI paired with its unique hue angle.
    """
    z_dir = base_dir / "assets" / "Gambar Zodiac"
    if not z_dir.exists():
        return None
    target_stem = zodiac_name.strip().lower()
    matched_path = None
    for candidate in z_dir.iterdir():
        if candidate.is_file() and candidate.suffix.lower() == ".webp":
            if candidate.stem.lower() == target_stem:
                matched_path = candidate
                break
    if matched_path is None:
        return None
    src = _encode_webp_data_uri(matched_path, max_dim=420, quality=84)
    if not src:
        return None
    return {"src": src, "hue": ZODIAC_HUE_MAP.get(zodiac_name, 0)}


def get_cat_mascot_asset(base_dir: Path) -> dict:
    """
    Load custom WebP/PNG mascot from `assets/cat_mascot.webp` (or .png).
    Falls back to a crisp editorial SVG placeholder if no raster asset exists.
    """
    webp_path = base_dir / "assets" / "cat_mascot.webp"
    if webp_path.exists():
        src = _encode_webp_data_uri(webp_path, max_dim=420, quality=86)
        if src:
            return {"type": "image", "src": src}

    png_path = base_dir / "assets" / "cat_mascot.png"
    if png_path.exists():
        b64 = base64.b64encode(png_path.read_bytes()).decode("ascii")
        return {"type": "image", "src": f"data:image/png;base64,{b64}"}

    svg = """
    <svg id="cat-mascot-svg" viewBox="0 0 180 165" width="168" height="154" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maskot kucing Numinous">
      <!-- Editorial cat silhouette (ready to swap with assets/cat_mascot.png) -->
      <path d="M34 62 L24 18 L66 42 C74 39 82 38 90 38 C98 38 106 39 114 42 L156 18 L146 62 C156 76 159 95 154 114 C147 137 124 148 90 148 C56 148 33 137 26 114 C21 95 24 76 34 62 Z"
            fill="#F4F1EA" stroke="#DFC07F" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Inner ears -->
      <path d="M38 56 L32 29 L58 45 Z" fill="#E6D8C2"/>
      <path d="M142 56 L148 29 L122 45 Z" fill="#E6D8C2"/>
      <!-- Forehead tabby marks -->
      <line x1="90" y1="44" x2="90" y2="57" stroke="#8C8375" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="46" x2="82" y2="56" stroke="#8C8375" stroke-width="2" stroke-linecap="round"/>
      <line x1="100" y1="46" x2="98" y2="56" stroke="#8C8375" stroke-width="2" stroke-linecap="round"/>
      <!-- Eyes (updated dynamically by JS mood state) -->
      <g class="cat-eyes" fill="#171A24" stroke="#171A24" stroke-width="2.4" stroke-linecap="round">
        <circle class="eye-left" cx="63" cy="92" r="5.5"/>
        <circle class="eye-right" cx="117" cy="92" r="5.5"/>
      </g>
      <!-- Nose & Mouth -->
      <polygon points="86,102 94,102 90,107" fill="#D98A82"/>
      <path class="cat-mouth" d="M82 112 Q90 118 98 112" stroke="#171A24" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Whiskers -->
      <line x1="20" y1="94" x2="42" y2="98" stroke="#9A9183" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="18" y1="106" x2="41" y2="105" stroke="#9A9183" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="160" y1="94" x2="138" y2="98" stroke="#9A9183" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="162" y1="106" x2="139" y2="105" stroke="#9A9183" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
    """.strip()
    return {"type": "svg", "svg": svg}
