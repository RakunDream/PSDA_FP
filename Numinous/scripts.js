/* scripts.js — Khusus Interaksi Frontend & Animasi Interface Streamlit NUMINOUS */

const ESC_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function esc(val) {
  return String(val ?? "").replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function getScrollContainers() {
  return [
    document.querySelector("section.stMain"),
    document.querySelector("section.main"),
    document.querySelector('[data-testid="stAppViewContainer"]'),
    document.querySelector('[data-testid="stMain"]'),
    document.scrollingElement,
    document.documentElement,
    document.body,
  ].filter(Boolean);
}

function getScrollTop() {
  if (window.scrollY > 0) return window.scrollY;
  if (window.pageYOffset > 0) return window.pageYOffset;
  for (const el of getScrollContainers()) {
    if (el.scrollTop > 0) return el.scrollTop;
  }
  const root = document.getElementById("numinous-root");
  let cur = root ? root.parentElement : null;
  while (cur) {
    if (cur.scrollTop > 0) return cur.scrollTop;
    cur = cur.parentElement;
  }
  return 0;
}

function getPrimaryScrollTarget() {
  const scrollable = (el) => {
    if (!el || el.scrollHeight <= el.clientHeight + 10) return false;
    if (el === document.scrollingElement) return true;
    const oy = window.getComputedStyle(el).overflowY;
    return oy === "auto" || oy === "scroll" || oy === "overlay";
  };
  for (const el of getScrollContainers()) {
    if (scrollable(el)) return el;
  }
  const root = document.getElementById("numinous-root");
  let cur = root ? root.parentElement : null;
  while (cur) {
    if (scrollable(cur)) return cur;
    cur = cur.parentElement;
  }
  for (const el of getScrollContainers()) {
    if (el.scrollHeight > el.clientHeight + 10) return el;
  }
  return window;
}

function scrollToY(destY, behavior = "smooth") {
  const target = getPrimaryScrollTarget();
  const y = Math.max(0, destY);
  if (target === window) {
    window.scrollTo({ top: y, behavior });
  } else {
    target.scrollTo({ top: y, behavior });
  }
}

function scrollToElement(targetEl) {
  if (!targetEl) return;
  const headerOffset = 76;
  const rect = targetEl.getBoundingClientRect();
  const dest = Math.max(0, getScrollTop() + rect.top - headerOffset);
  scrollToY(dest, "smooth");
}

// ---------------------------------------------------------------------------
// Minimalist Fine-Line Editorial Book Cover Illustrations (36 Bespoke Motifs)
// Continuous organic monoline SVG art matched to each book's title.
// ---------------------------------------------------------------------------
const COVER_LINE_ART_SVGS = {
  // 1. Serene upward-tilted woman profile with flowing wavy hair & hoop earring
  woman_profile: `
    <path d="M58 14 C72 16 79 25 81 36 C84 41 90 45 91 49 C91 52 86 54 86 56 C89 58 92 60 91 63 C89 65 86 65 84 65 C89 67 91 69 90 72 C88 75 84 76 81 76 C75 76 69 76 65 73 C61 70 59 64 60 57"/>
    <path d="M84 65 C81 65 79 65 77 65"/>
    <path d="M67 45 C71 42 77 41 81 42"/>
    <path d="M68 52 C72 54 77 53 80 51"/>
    <path d="M71 53 L70 55 M74 53.5 L74 56 M77 53 L78 55"/>
    <path d="M77 76 C74 84 72 91 69 97"/>
    <path d="M51 89 C60 85 73 89 81 98 C86 104 89 109 94 112"/>
    <path d="M61 15 C53 10 40 16 33 27 C24 40 22 57 31 66 C39 74 52 67 57 52 C61 40 64 26 63 16"/>
    <path d="M65 18 C64 31 58 47 47 56 C38 64 26 67 24 77 C22 86 31 94 40 100 C49 106 56 111 53 116"/>
    <path d="M58 16 C49 23 44 37 35 45 C26 53 20 63 26 73 C32 82 47 83 56 91 C63 97 64 106 59 113"/>
    <path d="M35 69 C26 72 22 81 28 89 C33 96 42 99 44 107"/>
    <path class="art-accent" d="M55 62 C52 64 51 70 54 74 C57 77 61 75 61 70 C61 65 58 62 55 62 Z"/>
    <path d="M57 62 C61 63 63 68 61 74 C59 79 53 82 48 87"/>
  `,

  // 2. Woman's serene profile blooming seamlessly into botanical leaves
  woman_botanical: `
    <path d="M55 20 C67 21 75 29 77 40 C80 45 85 49 86 52 C86 55 82 57 82 59 C85 61 87 63 85 66 C83 68 80 68 78 68 C82 70 84 72 82 75 C80 78 75 78 71 78 C64 78 58 75 56 67"/>
    <path d="M64 49 C68 47 73 46 76 47"/>
    <path d="M65 55 C69 57 73 56 76 54"/>
    <path d="M72 78 C69 86 67 94 64 102"/>
    <path d="M46 95 C56 91 70 95 79 106"/>
    <path d="M56 20 C46 19 37 28 34 40 C31 54 36 72 44 88 C49 97 52 104 51 112"/>
    <path d="M44 88 C39 75 38 60 44 46 C49 35 55 27 59 19"/>
    <path class="art-accent" d="M34 42 C24 38 19 30 23 23 C29 22 36 29 36 39"/>
    <path d="M35 60 C23 59 17 53 20 46 C27 45 34 50 36 59"/>
    <path d="M40 76 C29 77 23 73 25 66 C32 64 38 68 41 75"/>
    <path class="art-accent" d="M48 22 C44 13 48 8 54 11 C56 15 54 19 50 22"/>
  `,

  // 3. Two continuous-line profiles in a tender forehead-to-forehead embrace
  couple_embrace: `
    <path d="M24 34 C33 24 48 24 55 34 C58 38 59 44 61 48 C63 51 66 53 65 56 C63 58 60 58 61 61 C63 63 63 65 61 67 C59 69 55 69 53 73 C51 78 51 85 48 92"/>
    <path d="M46 47 C50 49 54 48 56 46"/>
    <path d="M96 34 C87 24 72 24 65 34 C62 38 61 44 59 48 C57 51 54 53 55 56 C57 58 60 58 59 61 C57 63 57 65 59 67 C61 69 65 69 67 73 C69 78 69 85 72 92"/>
    <path d="M74 47 C70 49 66 48 64 46"/>
    <path d="M27 32 C20 43 22 61 31 74 C38 84 48 92 60 95 C72 92 82 84 89 74 C98 61 100 43 93 32"/>
    <path d="M22 106 C33 93 48 89 60 95 C72 89 87 93 98 106"/>
    <path class="art-accent" d="M60 20 C60 15 65 13 67 16 C69 19 65 23 60 27 C55 23 51 19 53 16 C55 13 60 15 60 20 Z"/>
  `,

  // 4. Contemplative male profile in refined minimal single-line contours
  man_profile: `
    <path d="M46 20 C59 17 73 22 77 34 C79 39 79 44 82 49 C85 53 88 57 86 60 C84 62 81 62 81 65 C83 67 84 69 82 71 C80 73 78 73 79 76 C80 79 77 83 71 84 C65 85 59 83 55 79"/>
    <path d="M65 44 C70 42 75 42 78 44"/>
    <path d="M67 50 C71 51 75 50 77 49"/>
    <path d="M51 52 C47 52 46 57 48 62 C50 66 53 67 55 64"/>
    <path d="M47 20 C37 23 32 33 34 44 C36 53 41 62 47 71 C51 77 52 84 49 92"/>
    <path d="M40 27 C49 23 60 24 68 29"/>
    <path d="M71 84 C71 91 72 97 75 102"/>
    <path d="M26 108 C35 97 46 92 56 92 C66 92 78 96 90 107"/>
    <path class="art-accent" d="M50 92 L62 103 L74 94"/>
  `,

  // 5. Regal continuous-line profile wearing a slender minimalist crown
  crowned_silhouette: `
    <path class="art-accent" d="M36 33 L42 18 L54 27 L62 14 L70 27 L80 19 L82 34 C68 31 50 31 36 33 Z"/>
    <path d="M54 34 C66 34 75 40 77 50 C80 55 84 58 84 61 C84 64 80 65 80 67 C83 69 84 71 82 74 C79 76 76 76 74 76 C77 78 78 81 75 83 C71 85 65 84 60 81"/>
    <path d="M65 55 C69 54 73 54 76 55"/>
    <path d="M66 61 C70 62 73 61 75 60"/>
    <path d="M52 34 C41 37 35 48 36 60 C37 72 45 81 54 88"/>
    <path d="M69 84 C68 91 67 97 65 103"/>
    <path d="M30 108 C42 97 56 94 70 97 C80 99 87 104 92 109"/>
    <path d="M42 42 C34 52 32 69 40 83"/>
  `,

  // 6. Two delicate fine-line hands reaching softly toward each other
  reaching_hands: `
    <path d="M14 78 C27 72 39 66 50 61 C54 59 58 58 60 60 C61 62 57 65 52 67"/>
    <path d="M46 63 C52 57 59 54 62 56 C63 58 60 61 54 64"/>
    <path d="M42 66 C48 65 54 67 55 70 C55 72 49 74 42 74 C33 75 24 80 14 88"/>
    <path d="M106 42 C93 48 81 54 70 59 C66 61 62 62 60 60 C59 58 63 55 68 53"/>
    <path d="M74 57 C68 63 61 66 58 64 C57 62 60 59 66 56"/>
    <path d="M78 54 C72 55 66 53 65 50 C65 48 71 46 78 46 C87 45 96 40 106 32"/>
    <path class="art-accent" d="M60 44 L61.5 49 L66.5 50.5 L61.5 52 L60 57 L58.5 52 L53.5 50.5 L58.5 49 Z"/>
    <path d="M44 43 C49 38 56 36 63 37"/>
    <path d="M57 83 C64 84 71 82 76 77"/>
  `,

  // 7. Fluid continuous-line dancing figure curving gracefully upward
  dancer_figure: `
    <path d="M62 24 C67 24 70 28 69 33 C68 38 63 40 59 38 C55 36 55 30 58 26"/>
    <path d="M30 46 C42 36 54 38 61 45 C68 52 78 44 88 28"/>
    <path d="M61 45 C56 54 53 64 58 72 C64 81 74 88 86 96"/>
    <path d="M58 72 C48 77 38 86 30 98 C44 98 59 95 76 89"/>
    <path d="M56 76 C53 89 48 101 44 111"/>
    <path d="M64 80 C68 92 74 102 80 110"/>
    <path class="art-accent" d="M24 62 C34 52 46 53 56 61 C69 70 84 68 96 54"/>
  `,

  // 8. Tender minimalist silhouette of mother & child nestled together
  mother_child: `
    <path d="M56 20 C67 20 75 28 74 39 C73 47 68 53 63 57"/>
    <path d="M56 20 C44 21 34 32 32 47 C30 65 36 86 48 104"/>
    <path d="M42 34 C45 45 50 54 59 59 C68 64 76 72 78 84 C80 94 74 103 62 106"/>
    <path d="M59 42 C63 44 67 43 69 41"/>
    <path d="M69 57 C76 56 82 61 81 68 C80 74 74 77 68 75 C63 73 62 66 65 61"/>
    <path d="M72 66 C74 67 77 67 78 65"/>
    <path d="M63 75 C57 81 56 91 61 98 C66 104 76 104 84 98 C89 94 91 86 87 79"/>
    <path class="art-accent" d="M84 36 L85.5 40.5 L90 42 L85.5 43.5 L84 48 L82.5 43.5 L78 42 L82.5 40.5 Z"/>
  `,

  // 9. Flowing crescent moon cradling a serene profile & suspended star
  crescent_moon_face: `
    <path d="M73 18 C50 18 32 36 32 60 C32 84 50 102 73 102 C82 102 90 98 96 92 C82 95 66 89 58 76 C56 72 56 68 58 65 C55 63 54 60 56 58 C53 55 51 52 54 48 C58 43 60 36 64 29 C68 23 74 19 80 18 C78 18 75 18 73 18 Z"/>
    <path d="M45 51 C48 53 52 52 54 50"/>
    <path d="M58 64 C61 65 64 64 66 62"/>
    <path class="art-accent" d="M84 36 L84 54"/>
    <path class="art-accent" d="M84 54 L86 60 L92 62 L86 64 L84 70 L82 64 L76 62 L82 60 Z"/>
    <path d="M24 38 C26 32 30 27 35 23"/>
  `,

  // 10. Minimalist solar disk & tilted cosmic orbital rings
  solar_orbit: `
    <circle cx="60" cy="60" r="18"/>
    <path d="M18 76 C14 63 32 45 58 37 C84 29 104 34 106 46 C108 58 90 76 64 84 C38 92 20 87 18 76 Z"/>
    <path d="M30 34 C38 25 56 32 72 48 C88 64 96 82 88 90 C80 98 62 90 46 74 C30 58 22 42 30 34 Z"/>
    <circle class="art-accent" cx="95" cy="39" r="4"/>
    <circle cx="28" cy="81" r="2.8"/>
    <path class="art-accent" d="M60 16 L60 25 M60 95 L60 104 M16 60 L23 60 M97 60 L104 60"/>
  `,

  // 11. Delicate upturned hand cradling a glowing star & crescent
  constellation_hand: `
    <path d="M20 82 C30 78 40 77 50 81 C60 85 72 86 84 82 C92 79 98 74 102 68 C97 68 91 71 84 74 C76 77 67 77 59 74 C67 73 75 70 81 65 C75 64 67 66 59 68 C49 71 39 70 28 73"/>
    <path d="M20 93 C35 90 50 93 66 95 C79 96 90 91 98 83"/>
    <path class="art-accent" d="M61 24 L63.5 34 L73 36.5 L63.5 39 L61 49 L58.5 39 L49 36.5 L58.5 34 Z"/>
    <path d="M40 44 C36 46 34 51 37 55 C40 59 45 59 48 56 C44 56 41 53 41 49 C41 47 42 45 43 44"/>
    <path d="M82 32 C84 32 85 33 85 35 C85 37 84 38 82 38 C80 38 79 37 79 35"/>
    <path d="M36 30 L37.2 33.5 L40.5 34.7 L37.2 35.9 L36 39.2 L34.8 35.9 L31.5 34.7 L34.8 33.5 Z"/>
  `,

  // 12. Sleek minimalist spacecraft ascending along a sweeping spiral arc
  rocket_trail: `
    <path d="M22 100 C36 96 46 84 56 68 C66 52 75 34 86 20"/>
    <path d="M86 20 C75 23 64 31 58 43 L68 53 C80 47 88 36 86 20 Z"/>
    <path d="M58 43 L46 47 L54 55"/>
    <path d="M68 53 L64 65 L56 57"/>
    <circle class="art-accent" cx="72" cy="36" r="4"/>
    <path d="M52 57 C42 69 36 82 36 96"/>
    <path d="M20 82 C36 86 58 88 78 78 C95 70 104 54 100 40"/>
    <path class="art-accent" d="M32 30 L33.5 34.5 L38 36 L33.5 37.5 L32 42 L30.5 37.5 L26 36 L30.5 34.5 Z"/>
  `,

  // 13. Enigmatic fine-line eye & keyhole with delicate lash sweep
  keyhole_eye: `
    <path d="M16 58 C30 37 46 31 60 31 C74 31 90 37 104 58 C90 77 74 83 60 83 C46 83 30 77 16 58 Z"/>
    <path d="M22 44 C36 27 52 22 68 23 C81 24 92 29 101 38"/>
    <circle cx="60" cy="57" r="15"/>
    <path class="art-accent" d="M60 49 C63.5 49 65.5 51.5 65.5 54.5 C65.5 56.8 64 58.6 62 59.4 L63.8 68 L56.2 68 L58 59.4 C56 58.6 54.5 56.8 54.5 54.5 C54.5 51.5 56.5 49 60 49 Z"/>
    <path d="M60 89 C60 95 62 99 60 103 C58 99 60 95 60 89 Z"/>
    <path d="M32 76 L29 82 M45 81 L43 88 M75 81 L77 88 M88 76 L91 82"/>
  `,

  // 14. Graceful single-line raven/bird in poetic mid-flight
  raven_flight: `
    <path d="M16 50 C31 32 50 32 61 52 C70 34 88 26 105 34 C92 43 81 51 74 62"/>
    <path d="M24 58 C38 47 50 47 59 58 C65 65 73 72 82 76 C70 78 60 77 51 73"/>
    <path d="M51 73 C41 81 30 90 22 100 C36 93 48 86 58 78"/>
    <path d="M61 52 C65 55 70 57 76 58 L83 56 L77 61 C72 64 67 65 62 63"/>
    <path class="art-accent" d="M36 22 C44 20 51 23 55 29"/>
    <path d="M84 86 C90 82 96 81 102 83"/>
  `,

  // 15. Minimalist magnifying glass flowing into a winding clue trail
  magnifying_clue: `
    <circle cx="52" cy="48" r="24"/>
    <path d="M40 38 C46 32 56 31 63 36"/>
    <path d="M70 65 L92 87 C96 91 93 97 87 95 C77 92 67 86 56 91 C44 96 34 103 22 99"/>
    <path class="art-accent" d="M52 38 C56 38 59 41 59 45 C59 49 52 50 52 55"/>
    <circle class="art-accent" cx="52" cy="60" r="1.3"/>
    <path d="M26 78 C31 76 35 78 38 82"/>
  `,

  // 16. Slender minimalist vintage key drawn with trefoil bow loops
  vintage_key: `
    <path d="M60 44 C51 44 45 38 45 31 C45 24 51 19 57 22 C55 15 65 15 63 22 C69 19 75 24 75 31 C75 38 69 44 60 44 Z"/>
    <circle class="art-accent" cx="60" cy="31" r="5"/>
    <path d="M60 44 L60 102"/>
    <path d="M54 52 C58 51 62 51 66 52"/>
    <path d="M60 80 L76 80 C79 80 79 85 76 85 L68 85 L68 92 L75 92 C78 92 78 97 74 97 L60 97"/>
    <path d="M40 62 C44 57 48 56 52 59"/>
    <path d="M80 62 C76 57 72 56 68 59"/>
  `,

  // 17. Minimalist slender blade entwined with a continuous rose stem
  dagger_rose: `
    <path d="M60 16 L67 68 L60 76 L53 68 Z"/>
    <path d="M60 22 L60 72"/>
    <path d="M44 74 C52 72 68 72 76 74"/>
    <path d="M60 74 L60 101"/>
    <circle cx="60" cy="104" r="3"/>
    <path class="art-accent" d="M36 86 C45 78 52 67 60 56 C68 45 75 36 82 28"/>
    <path class="art-accent" d="M82 28 C86 24 91 27 89 32 C87 36 81 36 80 31 C79 27 84 23 88 26"/>
    <path d="M49 68 C40 66 36 60 40 55 C45 55 50 59 51 65"/>
    <path d="M69 46 C78 46 83 50 80 56 C74 56 70 53 68 48"/>
  `,

  // 18. Coastal lighthouse with sweeping light beams and gentle waves
  lighthouse_beam: `
    <path d="M51 94 L55 44 L65 44 L69 94"/>
    <path d="M52 44 L68 44 L66 32 L54 32 Z"/>
    <path d="M51 32 C55 24 65 24 69 32"/>
    <path d="M60 25 L60 20"/>
    <path d="M54 62 L66 62 M53 76 L67 76"/>
    <path class="art-accent" d="M68 38 L104 26 M68 39 L104 45 M52 38 L16 28 M52 39 L18 46"/>
    <path d="M18 96 C32 90 46 92 60 95 C74 98 88 96 102 91"/>
    <path d="M26 104 C41 99 56 101 70 104 C82 106 91 104 98 100"/>
  `,

  // 19. Flowing continuous-line ocean wave ribbons & distant crescent
  ocean_waves: `
    <path d="M16 74 C28 56 48 52 57 62 C62 68 58 76 51 74 C45 72 46 64 52 63"/>
    <path d="M16 84 C34 74 52 78 68 68 C80 61 92 61 104 70"/>
    <path d="M20 94 C38 86 58 92 76 84 C88 79 97 80 104 84"/>
    <path d="M30 103 C48 97 66 101 86 95"/>
    <path class="art-accent" d="M84 24 C76 26 73 34 77 40 C81 46 89 47 95 43 C87 43 82 37 82 31 C82 28 83 26 84 24 Z"/>
    <path d="M34 38 C38 34 42 35 45 38 C48 35 52 34 56 38"/>
  `,

  // 20. Sweeping continuous-line wind spirals with drifting leaves
  storm_wind: `
    <path d="M16 54 C36 52 58 44 74 34 C84 28 94 31 94 39 C94 46 86 49 81 45 C77 42 79 36 84 37"/>
    <path d="M18 70 C42 68 66 64 88 58 C98 55 104 61 101 68 C98 74 90 75 87 70"/>
    <path d="M26 84 C46 82 64 85 78 92 C85 95 86 102 80 104 C75 105 72 101 75 97"/>
    <path class="art-accent" d="M38 35 C45 27 54 26 57 32 C52 38 44 39 38 35 Z"/>
    <path d="M40 96 C46 90 54 89 57 94 C52 99 45 100 40 96 Z"/>
    <path d="M28 42 L25 47 M94 82 L91 88"/>
  `,

  // 21. Serene single-line mountain ridges with rising sun & valley river
  mountain_sun: `
    <path d="M16 86 L44 44 L62 72 L78 52 L104 86"/>
    <path d="M44 44 C48 52 50 58 46 64"/>
    <path d="M78 52 C80 58 83 62 88 66"/>
    <path class="art-accent" d="M52 36 C54 27 64 23 72 28 C78 32 80 40 76 47"/>
    <path d="M18 92 C42 90 78 90 102 92"/>
    <path d="M62 72 C55 81 48 87 56 93 C64 99 58 105 48 109"/>
  `,

  // 22. Iconic continuous one-line blooming rose on a curving stem
  single_rose: `
    <path d="M60 44 C56 41 56 35 61 34 C66 33 69 38 66 44 C63 50 53 50 50 43 C47 35 53 26 62 25 C72 24 79 33 76 44 C73 54 62 60 51 57 C42 54 39 44 43 35"/>
    <path d="M58 58 C57 73 59 89 55 108"/>
    <path class="art-accent" d="M58 76 C45 73 38 66 41 59 C50 59 57 65 58 74"/>
    <path d="M58 88 C70 84 78 78 75 71 C66 71 60 77 58 86"/>
    <path d="M48 22 C54 18 65 18 72 22"/>
  `,

  // 23. Delicate asymmetrical minimalist butterfly in airy continuous lines
  butterfly_wings: `
    <path d="M60 44 C59 58 59 74 60 88"/>
    <path d="M60 44 C56 35 50 29 44 27 M60 44 C64 35 70 29 76 27"/>
    <path d="M59 50 C44 30 20 30 22 49 C24 62 39 66 57 62"/>
    <path d="M58 64 C39 67 28 79 34 90 C40 99 54 91 59 74"/>
    <path d="M61 50 C76 30 100 30 98 49 C96 62 81 66 63 62"/>
    <path d="M62 64 C81 67 92 79 86 90 C80 99 66 91 61 74"/>
    <path class="art-accent" d="M34 48 C39 45 45 48 46 53 M86 48 C81 45 75 48 74 53"/>
  `,

  // 24. Minimalist continuous-line seated cat with long sweeping tail
  cat_line: `
    <path d="M46 46 L42 26 L55 37 C60 35 66 35 71 37 L84 26 L80 46 C84 53 84 62 78 67 C71 73 55 73 48 67 C42 62 42 53 46 46 Z"/>
    <path d="M53 53 C55 55 58 55 60 53 M66 53 C68 55 71 55 73 53"/>
    <path d="M61 59 L63 61 L65 59"/>
    <path d="M48 67 C41 77 39 91 45 100 C51 106 66 106 75 100 C82 95 83 84 78 74"/>
    <path class="art-accent" d="M77 98 C90 98 99 88 97 76 C95 67 88 65 86 71"/>
    <path d="M35 56 L45 57 M35 61 L45 61 M81 57 L91 56 M81 61 L91 61"/>
  `,

  // 25. Fluid single-line whale/shark gliding over a minimalist wave curl
  fish_whale: `
    <path d="M22 66 C34 42 62 34 86 44 C94 47 98 53 95 58 C88 66 72 68 56 66 C42 65 30 68 20 76"/>
    <path d="M22 66 C16 58 14 50 18 44 C22 50 26 55 31 58"/>
    <path d="M56 41 L64 26 C67 33 67 39 66 42"/>
    <path d="M66 66 C62 74 56 79 50 81 C54 75 56 70 56 66"/>
    <circle cx="83" cy="51" r="1.4"/>
    <path class="art-accent" d="M20 88 C36 80 54 84 70 80 C84 76 96 78 104 84"/>
    <path d="M32 96 C48 91 66 94 84 90"/>
  `,

  // 26. Minimalist open book whose sweeping pages lift into soaring birds
  open_book_birds: `
    <path d="M18 82 C32 76 47 77 60 86 C73 77 88 76 102 82"/>
    <path d="M22 88 C35 83 48 84 60 92 C72 84 85 83 98 88"/>
    <path d="M18 82 L22 62 C36 58 50 61 60 72 C70 61 84 58 98 62 L102 82"/>
    <path d="M60 72 L60 92"/>
    <path class="art-accent" d="M40 44 C46 36 54 37 58 44 C62 37 70 36 76 44"/>
    <path d="M62 28 C67 22 73 22 76 28 C79 22 85 22 90 28"/>
    <path d="M28 32 C32 28 37 28 40 32 C43 28 48 28 52 32"/>
  `,

  // 27. Elegant continuous-line hourglass with flowing ribbon of sand
  hourglass_flow: `
    <path d="M36 22 L84 22 M36 98 L84 98"/>
    <path d="M42 22 C42 42 54 52 60 60 C66 68 78 78 78 98"/>
    <path d="M78 22 C78 42 66 52 60 60 C54 68 42 78 42 98"/>
    <path class="art-accent" d="M49 40 C55 43 65 43 71 40"/>
    <path class="art-accent" d="M60 54 L60 84"/>
    <path d="M48 92 C54 84 66 84 72 92"/>
    <path d="M28 56 C24 58 24 62 28 64 M92 56 C96 58 96 62 92 64"/>
  `,

  // 28. Serene side-profile head opening into blooming botanical curves
  mind_bloom: `
    <path d="M46 42 C42 52 44 63 50 71 C53 75 54 81 51 88 L49 98"/>
    <path d="M75 46 C77 52 81 56 82 59 C82 62 78 63 78 65 C81 67 82 69 80 72 C78 74 75 74 74 74 C76 76 77 79 74 81 C70 83 64 82 60 79"/>
    <path d="M65 57 C68 58 72 57 74 55"/>
    <path d="M69 82 C68 89 69 95 72 101"/>
    <path d="M34 106 C44 98 56 95 68 97 C76 98 83 101 88 106"/>
    <path class="art-accent" d="M58 46 C55 34 45 25 36 22 C43 18 54 22 59 33 C62 21 71 15 80 18 C75 27 67 35 63 45"/>
    <path d="M49 44 C39 40 31 35 28 28 C37 28 45 33 50 41"/>
    <path d="M68 44 C78 39 87 34 90 27 C81 27 73 33 68 41"/>
  `,

  // 29. Graceful fine-line quill feather trailing into an ink flourish
  feather_quill: `
    <path d="M88 18 C72 22 56 36 46 54 C39 67 35 80 32 94"/>
    <path d="M88 18 C87 35 76 52 60 63 C50 70 41 74 35 76"/>
    <path d="M88 18 C71 38 52 60 32 94"/>
    <path d="M54 44 L64 46 M46 56 L58 58 M66 32 L75 34"/>
    <path class="art-accent" d="M32 94 C44 90 56 97 68 95 C79 93 88 86 96 90 C100 92 98 98 92 97"/>
  `,

  // 30. Hypnotic minimalist continuous spiral & infinite mirror loop
  labyrinth_spiral: `
    <path d="M60 60 C60 55 66 54 68 59 C71 66 63 73 55 71 C45 68 42 55 48 46 C55 36 71 35 79 45 C89 57 86 76 72 85 C56 95 34 89 27 72 C19 52 30 29 51 22 C73 15 96 29 100 52"/>
    <path class="art-accent" d="M36 96 C46 89 54 95 60 100 C66 105 74 105 84 96 C74 89 66 95 60 100 C54 105 46 105 36 96 Z"/>
  `,

  // 31. Refined minimalist classical archway & fluted columns
  classical_arch: `
    <path d="M24 98 L96 98"/>
    <path d="M34 98 L34 52 C34 34 46 22 60 22 C74 22 86 34 86 52 L86 98"/>
    <path d="M43 98 L43 54 C43 41 51 32 60 32 C69 32 77 41 77 54 L77 98"/>
    <path d="M29 52 L45 52 M75 52 L91 52"/>
    <path d="M38 58 L38 92 M82 58 L82 92"/>
    <path class="art-accent" d="M60 44 C56 46 55 51 58 55 C61 58 66 57 68 53 C63 54 60 50 60 44 Z"/>
    <path d="M51 98 C54 88 57 80 60 72 C63 80 66 88 69 98"/>
  `,

  // 32. Delicate fine-line cottage silhouette with curling chimney smoke
  house_roof: `
    <path d="M22 62 L60 32 L98 62"/>
    <path d="M32 54 L32 96 L88 96 L88 54"/>
    <path d="M52 96 L52 72 C52 67 56 64 60 64 C64 64 68 67 68 72 L68 96"/>
    <path d="M74 43 L74 28 L82 28 L82 49"/>
    <path class="art-accent" d="M78 24 C78 18 85 18 86 13 C87 9 82 7 79 10"/>
    <circle cx="60" cy="48" r="5"/>
    <path d="M16 96 C38 96 82 96 104 96"/>
  `,

  // 33. Airy minimalist compass rose & slender astrolabe ring
  compass_rose: `
    <circle cx="60" cy="60" r="36"/>
    <path d="M60 14 L65 54 L104 60 L65 66 L60 106 L55 66 L16 60 L55 54 Z"/>
    <path class="art-accent" d="M38 38 L56 56 M82 38 L64 56 M38 82 L56 64 M82 82 L64 64"/>
    <circle class="art-accent" cx="60" cy="60" r="4"/>
  `,

  // 34. Graceful minimalist balance scales in fine continuous lines
  scales_balance: `
    <path d="M60 22 L60 96"/>
    <path d="M40 96 C48 93 72 93 80 96"/>
    <path d="M26 38 C40 34 52 33 60 30 C68 33 80 34 94 38"/>
    <path d="M32 37 L22 68 M32 37 L42 68"/>
    <path d="M18 68 C24 76 40 76 46 68 Z"/>
    <path d="M88 37 L78 68 M88 37 L98 68"/>
    <path d="M74 68 C80 76 96 76 102 68 Z"/>
    <circle class="art-accent" cx="60" cy="20" r="3.5"/>
  `,

  // 35. Expressive editorial fine-line profile mask with ribbon curve
  mask_theater: `
    <path d="M32 34 C44 26 76 26 88 34 C91 55 83 78 60 92 C37 78 29 55 32 34 Z"/>
    <path d="M42 50 C46 46 52 46 55 50 C52 53 46 53 42 50 Z"/>
    <path d="M65 50 C68 46 74 46 78 50 C74 53 68 53 65 50 Z"/>
    <path d="M60 44 C60 54 62 60 59 64"/>
    <path d="M51 73 C56 77 64 77 69 73"/>
    <path class="art-accent" d="M31 46 C22 48 17 55 21 63 C25 70 19 78 16 84"/>
    <path class="art-accent" d="M89 46 C98 48 103 55 99 63 C95 70 101 78 104 84"/>
  `,

  // 36. Delicate hanging minimalist lantern with glowing fine-line flame
  lantern_flame: `
    <path d="M60 14 L60 26"/>
    <path d="M46 28 C52 24 68 24 74 28"/>
    <path d="M42 36 C44 30 52 28 60 28 C68 28 76 30 78 36 L82 78 C82 86 73 92 60 92 C47 92 38 86 38 78 Z"/>
    <path d="M44 92 C51 98 69 98 76 92"/>
    <path class="art-accent" d="M60 46 C66 55 68 64 60 72 C52 64 54 55 60 46 Z"/>
    <path class="art-accent" d="M60 57 C62 61 62 65 60 68 C58 65 58 61 60 57 Z"/>
    <path d="M24 58 L31 58 M89 58 L96 58 M28 42 L34 45 M92 42 L86 45"/>
  `,
};

function getCoverLineArtSVG(book) {
  const motif = (book && book.cover_motif && COVER_LINE_ART_SVGS[book.cover_motif])
    ? book.cover_motif
    : "woman_profile";
  const paths = COVER_LINE_ART_SVGS[motif];
  const flipClass = book && book.cover_flip ? " is-flipped" : "";
  return `
    <svg class="cover-line-art${flipClass}"
         viewBox="0 0 120 120"
         fill="none"
         stroke="currentColor"
         stroke-width="1.45"
         stroke-linecap="round"
         stroke-linejoin="round"
         xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true">
      ${paths}
    </svg>
  `;
}

function renderBookCoverHTML(book, registry, extraClass = "") {
  if (!book) return "";
  const key = `b_${book.id}_${Math.random().toString(36).slice(2, 7)}`;
  registry.set(key, book);

  const pal = book.palette || { bg: "#1C1F26", ink: "#F4F1EA", accent: "#DFC07F" };
  const arch = book.archetype || "classic";
  const style = `--cov-bg:${pal.bg};--cov-ink:${pal.ink};--cov-accent:${pal.accent};`;

  return `
    <button type="button"
            class="book-cover arch-${esc(arch)} ${esc(extraClass)}"
            style="${style}"
            data-book-key="${key}"
            aria-label="Lihat detail buku ${esc(book.title)} oleh ${esc(book.author)}">
      <div class="cover-inner">
        <div class="cover-top-band">
          <div class="cover-accent-rule"></div>
          <h4 class="cover-title">${esc(book.title)}</h4>
        </div>
        <div class="cover-art-stage" aria-hidden="true">
          ${getCoverLineArtSVG(book)}
        </div>
        <div class="cover-bottom-band">
          <p class="cover-author">${esc(book.author)}</p>
        </div>
      </div>
    </button>
  `;
}

// ---------------------------------------------------------------------------
// Split Engine: Enlarged Soft Diagonal Galaxy (#numinous-galaxy)
//             + High-Density Unblurred Starfield (#numinous-stars)
// ---------------------------------------------------------------------------
function initGalaxySystem(galaxyCanvas, starCanvas, cloudUris) {
  const gCtx = galaxyCanvas.getContext("2d");
  const sCtx = starCanvas.getContext("2d");
  const sprites = [];
  (cloudUris || []).forEach((uri) => {
    const img = new Image();
    img.src = uri;
    sprites.push(img);
  });

  const clouds = [];
  const stars = [];
  const CLOUD_COUNT = 210;
  const STAR_COUNT = 420;
  const ARMS = 3;

  let seed = 42019;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let i = 0; i < CLOUD_COUNT; i++) {
    const isCore = i < 24;
    const arm = i % ARMS;
    const rNorm = isCore ? Math.pow(rand(), 1.25) * 0.24 : 0.14 + Math.pow(rand(), 0.76) * 0.86;
    const armOffset = (arm * Math.PI * 2) / ARMS;
    const spiralTwist = rNorm * 3.1;
    const scatter = (rand() - 0.5) * (isCore ? 2.1 : 0.46 + rNorm * 0.36);

    clouds.push({
      rNorm,
      baseAngle: armOffset + spiralTwist + scatter,
      speed: 0.42 + rand() * 1.22,
      size: isCore ? 155 + rand() * 105 : 85 + (1 - rNorm * 0.48) * 120 + rand() * 52,
      alpha: isCore ? 0.06 + rand() * 0.05 : 0.045 + (1 - rNorm) * 0.05,
      spriteIdx: i % Math.max(1, sprites.length),
      selfRot: rand() * Math.PI * 2,
      selfSpin: (rand() - 0.5) * 0.00022,
    });
  }

  for (let i = 0; i < STAR_COUNT; i++) {
    const layer = i % 3;
    const hasHalo = i % 12 === 0;
    stars.push({
      x: rand(),
      y: rand(),
      r: hasHalo ? 2.0 + rand() * 0.7 : layer === 0 ? 0.7 : layer === 1 ? 1.15 : 1.65,
      speed: layer === 0 ? 0.07 : layer === 1 ? 0.18 : 0.34,
      alpha: hasHalo ? 0.72 + rand() * 0.25 : 0.28 + rand() * 0.60,
      phase: rand() * Math.PI * 2,
      warm: hasHalo || i % 4 === 0,
      hasHalo,
    });
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Galaxy canvas is oversized by +80px so CSS blur(12px) never clips at edges
    galaxyCanvas.width = Math.floor((w + 80) * dpr);
    galaxyCanvas.height = Math.floor((h + 80) * dpr);
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    starCanvas.width = Math.floor(w * dpr);
    starCanvas.height = Math.floor(h * dpr);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();

  function draw(nowMs, scrollTop, scrollProgress14, approachSec5) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // 1. High-density unblurred starfield with multi-layer upward parallax
    sCtx.clearRect(0, 0, w, h);
    const tSec = nowMs * 0.0012;
    const starParallaxBoost = scrollTop + approachSec5 * h * 0.36;

    for (const s of stars) {
      const yPos = (((s.y * h - starParallaxBoost * s.speed) % h) + h) % h;
      const xPos = s.x * w;
      const twinkle = 0.65 + 0.35 * Math.sin(tSec + s.phase);
      const a = s.alpha * twinkle;

      if (s.hasHalo) {
        const grad = sCtx.createRadialGradient(xPos, yPos, 0, xPos, yPos, s.r * 3.6);
        grad.addColorStop(0, `rgba(255, 244, 214, ${a.toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(223, 192, 127, ${(a * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "rgba(223, 192, 127, 0)");
        sCtx.fillStyle = grad;
        sCtx.beginPath();
        sCtx.arc(xPos, yPos, s.r * 3.6, 0, Math.PI * 2);
        sCtx.fill();
      } else {
        sCtx.globalAlpha = a;
        sCtx.fillStyle = s.warm ? "#E8C988" : "#F4F1EA";
        sCtx.fillRect(xPos, yPos, s.r, s.r);
      }
    }
    sCtx.globalAlpha = 1;

    // 2. Enlarged soft diagonal spiral galaxy (screen composite + CSS blur prevents blown-out white)
    gCtx.clearRect(0, 0, w + 80, h + 80);

    // Offset by +40px to match inset: -40px on #numinous-galaxy
    // Horizontal Left (18%) -> Center (50%) -> Right (82%); Vertical parallax rises approaching Section 5
    const cx = 40 + w * (0.18 + 0.64 * scrollProgress14);
    const cy = 40 + h * (0.50 - 0.06 * scrollProgress14 - approachSec5 * 0.44);
    const maxRadius = Math.max(w, h) * 0.84;
    const ovalY = 0.34;
    const tiltRad = -0.48; // ~-27.5 deg sweeping diagonal orientation matching reference
    const cosTilt = Math.cos(tiltRad);
    const sinTilt = Math.sin(tiltRad);

    const scrollRot = scrollProgress14 * Math.PI * 1.55;
    const timeDrift = nowMs * 0.00014;

    gCtx.save();
    gCtx.globalCompositeOperation = "screen";

    for (const c of clouds) {
      const img = sprites[c.spriteIdx];
      if (!img || !img.complete || img.naturalWidth === 0) continue;

      const angle = c.baseAngle + (scrollRot + timeDrift) * c.speed;
      const dist = c.rNorm * maxRadius;
      const ex = Math.cos(angle) * dist;
      const ey = Math.sin(angle) * dist * ovalY;

      const px = cx + ex * cosTilt - ey * sinTilt;
      const py = cy + ex * sinTilt + ey * cosTilt;

      if (px < -c.size || px > w + 80 + c.size || py < -c.size || py > h + 80 + c.size) {
        continue;
      }

      const depthScale = 0.86 + 0.24 * (ey / (maxRadius * ovalY + 1));
      const drawSize = c.size * depthScale;

      gCtx.save();
      gCtx.globalAlpha = c.alpha;
      gCtx.translate(px, py);
      gCtx.rotate(c.selfRot + nowMs * c.selfSpin);
      gCtx.drawImage(img, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
      gCtx.restore();
    }

    gCtx.restore();
    gCtx.globalAlpha = 1;
  }

  return { resize, draw };
}

export default function (component) {
  const { data, parentElement, setStateValue } = component;
  if (!parentElement || !data) return;

  // Persistent mount across Streamlit reruns
  if (parentElement.__numinous) {
    const st = parentElement.__numinous;
    st.setStateValue = setStateValue;
    st.data = data;

    if (data.ac_seq !== st.lastAcSeq) {
      st.lastAcSeq = data.ac_seq;
      st.renderAutocomplete(data.autocomplete || []);
    }
    if (data.search_seq !== st.lastSearchSeq) {
      st.lastSearchSeq = data.search_seq;
      st.searchLoading = false;
      st.renderSearchResults(data.search || {});
    }
    return;
  }

  const sData = data.search || {};
  const pagesSliderMax = sData.pages_slider_max || 1200;

  const initialEmotions = data.emotions || [];
  const defaultCenterMoodIdx = (() => {
    const bosanIdx = initialEmotions.findIndex((e) => String(e.name || "").toLowerCase() === "bosan");
    if (bosanIdx >= 0) return bosanIdx;
    return Math.floor(initialEmotions.length / 2);
  })();

  const st = {
    data,
    setStateValue,
    registry: new Map(),
    acSeq: data.ac_seq || 0,
    lastAcSeq: data.ac_seq || 0,
    searchSeq: data.search_seq || 0,
    lastSearchSeq: data.search_seq || 0,
    acTimer: null,
    pagesTimer: null,
    acHighlight: -1,
    acItems: [],
    wheelIndex: Math.max(0, (data.zodiacs || []).findIndex((z) => z.name === data.daily_zodiac)),
    wheelAngle: 0,
    targetAngle: 0,
    wheelAcc: 0,
    activePage: "main",
    moodCenterIdx: defaultCenterMoodIdx,
    moodIndex: defaultCenterMoodIdx,
    sliderPct: 50,
    sliderDragging: false,
    quoteIndices: new Array(initialEmotions.length).fill(0),
    quoteTimer: null,
    quoteFadeTimer: null,
    quotePaused: false,
    targetHue: 0,
    currentHue: 0,
    targetBrightness: 0.95,
    currentBrightness: 0.95,
    smoothScrollTop: getScrollTop(),
    pagesSliderMax,
    searchState: {
      query: sData.query || "",
      genres: sData.genres || [],
      min_rating: sData.min_rating || 0,
      pages_min: sData.pages_min || 0,
      pages_max: sData.pages_max !== undefined ? sData.pages_max : pagesSliderMax,
      sort_rules: Array.isArray(sData.sort_rules) ? sData.sort_rules.map((r) => ({ field: r.field, dir: r.dir })) : [],
      limit: sData.limit || 10,
    },
    searchLoading: false,
    destroyed: false,
  };

  st.wheelAngle = -st.wheelIndex * 30;
  st.targetAngle = st.wheelAngle;

  const CAT_MOUTH_EXPRESSIONS = {
    bahagia: `
      <path d="M50 64.2 L50 66.5" stroke="#1A336D" stroke-width="1.35"/>
      <path d="M45.8 68.7 Q50 75.4 54.2 68.7 Q50 67.3 45.8 68.7 Z" fill="#F08FA6" stroke="#1A336D" stroke-width="1.25"/>
      <path d="M41.5 67.2 Q45.6 71.8 50 66.8 Q54.4 71.8 58.5 67.2" fill="none" stroke="#1A336D" stroke-width="1.5"/>
    `,
    bosan: `
      <path d="M42.8 69.2 Q50 68.7 57.2 68.9" fill="none" stroke="#1A336D" stroke-width="1.5"/>
    `,
    lelah: `
      <path d="M50 64.3 L50 66.3" stroke="#1A336D" stroke-width="1.25"/>
      <ellipse cx="50" cy="70.1" rx="3.4" ry="2.7" fill="#D98CA3" stroke="#1A336D" stroke-width="1.4"/>
      <path d="M47.6 69.3 Q50 68.3 52.4 69.3" fill="none" stroke="#1A336D" stroke-width="0.9" opacity="0.55"/>
    `,
    kesepian: `
      <path d="M45.0 70.6 Q50 66.9 55.0 70.6" fill="none" stroke="#1A336D" stroke-width="1.45"/>
    `,
    cemas: `
      <path d="M41.4 69.5 Q44.2 66.5 47.1 69.5 Q50 72.5 52.9 69.5 Q55.8 66.5 58.6 69.5" fill="none" stroke="#1A336D" stroke-width="1.48"/>
    `,
    kecewa: `
      <path d="M50 64.3 L50 66.9" stroke="#1A336D" stroke-width="1.25"/>
      <path d="M42.4 71.4 Q49.6 65.4 57.6 70.4" fill="none" stroke="#1A336D" stroke-width="1.5"/>
    `,
    sedih: `
      <path d="M41.8 72.0 Q46.0 66.2 50 67.6 Q54.0 66.2 58.2 72.0" fill="none" stroke="#1A336D" stroke-width="1.5"/>
      <path d="M47.4 72.6 Q50 71.1 52.6 72.6" fill="none" stroke="#1A336D" stroke-width="1.15" opacity="0.78"/>
    `,
    marah: `
      <path d="M41.6 71.8 Q50 64.5 58.4 71.8 Q50 74.6 41.6 71.8 Z" fill="#D95E78" stroke="#1A336D" stroke-width="1.45"/>
      <path d="M44.9 68.7 L46.1 71.1 L47.4 68.1 Z" fill="#F7FAFF" stroke="#1A336D" stroke-width="0.7"/>
      <path d="M52.6 68.1 L53.9 71.1 L55.1 68.7 Z" fill="#F7FAFF" stroke="#1A336D" stroke-width="0.7"/>
    `,
  };

  function getCatMouthMarkup(emotionName) {
    const key = String(emotionName || "bahagia").trim().toLowerCase();
    return CAT_MOUTH_EXPRESSIONS[key] || CAT_MOUTH_EXPRESSIONS.bahagia;
  }

  const catAsset = data.cat_mascot || { type: "svg", svg: "" };
  const initialEmotionName = (initialEmotions[defaultCenterMoodIdx] && initialEmotions[defaultCenterMoodIdx].name) || "Bosan";
  const catHTML =
    catAsset.type === "image"
      ? `<div class="cat-mascot-stage" id="cat-mascot-el" data-mood="${esc(initialEmotionName.toLowerCase())}">
           <img class="cat-mascot-img" src="${esc(catAsset.src)}" alt="Maskot Kucing NUMINOUS" />
           <svg class="cat-mouth-overlay" id="cat-mouth-overlay" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             ${getCatMouthMarkup(initialEmotionName)}
           </svg>
         </div>`
      : `<div class="cat-mascot-img" id="cat-mascot-el">${catAsset.svg}</div>`;

  const genresList = data.genres || [];
  const genreChecksHTML = genresList
    .map(
      (g) => `
      <label class="genre-check-row">
        <input type="checkbox" class="genre-checkbox" value="${esc(g)}" />
        <span>${esc(g)}</span>
      </label>`
    )
    .join("");

  const bg1Uri = (data.backgrounds && data.backgrounds.bg1) || "";
  const bg2Uri = (data.backgrounds && data.backgrounds.bg2) || "";

  parentElement.innerHTML = `
    <div id="numinous-shell">
      <div id="bg-layer-1" aria-hidden="true" style="${bg1Uri ? `background-image:url('${bg1Uri}')` : ""}"></div>
      <div id="bg-layer-2" aria-hidden="true" style="${bg2Uri ? `background-image:url('${bg2Uri}')` : ""}"></div>
      <canvas id="numinous-galaxy" aria-hidden="true"></canvas>
      <canvas id="numinous-stars" aria-hidden="true"></canvas>

      <div id="numinous-header-bar" aria-hidden="true"></div>

      <button type="button" id="emott-cta-btn" title="How is your day? — pilih suasana hatimu" aria-label="How is your day?">
        <span class="cta-sparkle cta-s1" aria-hidden="true">✦</span>
        <span class="cta-sparkle cta-s2" aria-hidden="true">✧</span>
        <span class="cta-sparkle cta-s3" aria-hidden="true">✦</span>
        <span class="cta-sparkle cta-s4" aria-hidden="true">✧</span>
        <span class="cta-sparkle cta-s5" aria-hidden="true">✦</span>
        <span class="emott-cta-emblem" aria-hidden="true">${data.emblem_svg || ""}</span>
        <span class="emott-cta-text">How is your day?</span>
      </button>

      <nav id="top-nav" aria-label="Navigasi Halaman">
        <button type="button" class="nav-link is-active" data-nav-target="section-hero">Beranda</button>
        <button type="button" class="nav-link" data-nav-target="section-daily">Hari Ini</button>
        <button type="button" class="nav-link" data-nav-target="section-zodiac">Zodiak</button>
        <button type="button" class="nav-link" data-nav-target="section-search">Koleksi</button>
      </nav>

      <h1 id="morph-brand" title="Kembali ke atas">
        <span class="brand-glint brand-glint-1" aria-hidden="true">✦</span>
        <span class="morph-brand-word">Numinous</span>
        <span class="brand-glint brand-glint-2" aria-hidden="true">✦</span>
      </h1>

      <div id="morph-search-wrap" role="search">
        <div class="search-box-frame">
          <span class="search-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="11" cy="11" r="7.5"></circle>
              <line x1="16.5" y1="16.5" x2="21" y2="21"></line>
            </svg>
          </span>
          <input id="numinous-search-input"
                 type="text"
                 autocomplete="off"
                 spellcheck="false"
                 placeholder="Cari judul buku atau nama penulis..."
                 aria-label="Cari judul buku atau nama penulis" />
          <button id="search-clear-btn" type="button" aria-label="Bersihkan pencarian">&times;</button>
        </div>
        <div id="ac-dropdown" role="listbox" aria-label="Saran pencarian"></div>
      </div>

      <!-- SECTION 1: EDITORIAL HERO -->
      <section id="section-hero" class="num-section">
        <div class="hero-emblem">${data.emblem_svg || ""}</div>
        <div id="hero-brand-anchor" aria-hidden="true"></div>
        <p class="hero-definition">
          <strong>Numinous</strong> — rasa takjub yang tenang di hadapan sesuatu yang lebih luas dari diri kita.
          Kurasi buku lintas zodiak, suasana hati, dan katalog bacaan pilihan.
        </p>
        <div id="hero-search-anchor" aria-hidden="true"></div>
        <div class="hero-scroll-cue" aria-hidden="true">
          <span>Gulir</span>
          <span class="hero-scroll-arrow">
            <svg width="16" height="30" viewBox="0 0 16 30" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
              <line x1="8" y1="1" x2="8" y2="27"></line>
              <polyline points="3,22 8,28 13,22"></polyline>
            </svg>
          </span>
        </div>
      </section>

      <!-- SECTION 2: DAILY ZODIAC SPOTLIGHT (Monumental DD/MM/YYYY + Zodiac + Single Featured Cover) -->
      <section id="section-daily" class="num-section">
        <div class="section-inner" id="daily-mount"></div>
      </section>

      <!-- SECTION 3: HALF-CIRCLE SCROLLABLE ZODIAC WHEEL (SVG Glyphs only) -->
      <section id="section-zodiac" class="num-section">
        <div class="zodiac-stage">
          <div class="wheel-column">
            <div id="zodiac-wheel-hit" aria-label="Roda Zodiak — gulir untuk memutar">
              <div class="wheel-ring-outer"></div>
              <div class="wheel-ring-inner"></div>
              <div class="wheel-pointer" aria-hidden="true">
                <span class="wheel-pointer-bar"></span>
                <span class="wheel-pointer-dot"></span>
              </div>
              <div id="zodiac-wheel-rotor"></div>
            </div>
          </div>
          <div class="zodiac-detail-panel" id="zodiac-detail-mount"></div>
        </div>
      </section>

      <!-- DEDICATED MOOD PAGE (Accessed exclusively via "How is your day?") -->
      <section id="section-emotion" class="num-section emott-page-view">
        <div class="section-inner">
          <div class="emott-page-topbar">
            <button type="button" class="emott-back-btn" id="emott-back-btn">&larr; Kembali ke Beranda</button>
          </div>
          <p class="emott-subtitle">Geser dari tengah ke kiri saat hati sedang berat atau sedih, ke kanan saat senang, atau hingga ujung saat perasaan sedang memuncak.</p>

          <div class="emotion-slider-panel" id="emotion-slider-panel">
            <div class="emotion-spectrum-head">
              <span class="spectrum-pole">Sunyi &middot; Sedih</span>
              <span class="active-mood-tag" id="emotion-active-label">${esc(initialEmotionName)}</span>
              <span class="spectrum-pole">Senang &middot; Marah</span>
            </div>
            <div class="liquid-slider"
                 id="liquid-slider"
                 role="slider"
                 tabindex="0"
                 aria-label="Spektrum suasana hati"
                 aria-valuemin="0"
                 aria-valuemax="${Math.max(0, initialEmotions.length - 1)}"
                 aria-valuenow="${defaultCenterMoodIdx}">
              <div class="liquid-track">
                <div class="liquid-center-tick" aria-hidden="true"></div>
                <div class="liquid-fill" id="liquid-fill"></div>
                <div class="liquid-stop-dots" id="liquid-stop-dots" aria-hidden="true"></div>
              </div>
              <div class="liquid-thumb" id="liquid-thumb" aria-hidden="true">
                <span class="liquid-thumb-refract"></span>
                <span class="liquid-thumb-specular"></span>
                <span class="liquid-thumb-rim"></span>
              </div>
            </div>
            <div class="emotion-stops" id="emotion-stops-mount"></div>
          </div>

          <div class="emotion-companion-row">
            <div class="cat-slot" id="cat-mascot-slot">${catHTML}</div>
            <div class="speech-bubble-editorial" id="emotion-bubble">
              <p class="quote-text" id="emotion-quote-text"></p>
            </div>
          </div>

          <div class="sub-row-header">
            <h3 class="sub-row-title" id="emotion-books-heading">Take a look at this book</h3>
          </div>
          <div class="cover-grid-4" id="emotion-books-mount"></div>
        </div>
      </section>

      <!-- SECTION 5: EKSPLORASI KATALOG (BG 2 Parallax + Black Fade, Search Anchor, Filters) -->
      <section id="section-search" class="num-section">
        <div class="section-inner">
          <div class="catalog-header-center">
            <h2 class="section-heading">Temukan Bacaan Berikutnya</h2>
          </div>

          <div id="catalog-search-anchor" aria-hidden="true"></div>

          <div class="filter-panel">
            <div class="filter-row">
              <span class="filter-label">Genre</span>
              <div class="genre-control-group">
                <div class="genre-dropdown-wrap" id="genre-dropdown-wrap">
                  <button type="button" class="genre-dropdown-btn" id="genre-dropdown-btn" aria-expanded="false">
                    <span id="genre-btn-label">Pilih Genre</span>
                    <span>&#9662;</span>
                  </button>
                  <div class="genre-dropdown-menu" id="genre-dropdown-menu">
                    ${genreChecksHTML}
                  </div>
                </div>
                <div class="selected-genres-list" id="selected-genres-list"></div>
              </div>
            </div>

            <div class="filter-row">
              <span class="filter-label">Rating</span>
              <div class="filter-chips" id="filter-rating-chips">
                <button type="button" class="filter-chip is-active" data-filter-rating="0">Semua</button>
                <button type="button" class="filter-chip" data-filter-rating="3.5">3.5+</button>
                <button type="button" class="filter-chip" data-filter-rating="4.0">4.0+</button>
                <button type="button" class="filter-chip" data-filter-rating="4.5">4.5+</button>
              </div>
            </div>

            <div class="filter-row">
              <span class="filter-label">Panjang Bacaan</span>
              <div class="pages-slider-group">
                <div class="dual-range-wrap" id="pages-dual-wrap">
                  <div class="dual-range-track">
                    <div class="dual-range-fill" id="pages-range-fill"></div>
                  </div>
                  <input id="pages-min-range" type="range" min="0" max="${pagesSliderMax}" step="20" value="0" aria-label="Halaman minimal" />
                  <input id="pages-max-range" type="range" min="0" max="${pagesSliderMax}" step="20" value="${pagesSliderMax}" aria-label="Halaman maksimal" />
                </div>
                <span class="pages-range-label" id="pages-range-label">Semua halaman</span>
              </div>
            </div>

            <div class="filter-row">
              <span class="filter-label">Urutkan</span>
              <div class="genre-control-group">
                <div class="genre-dropdown-wrap" id="sort-dropdown-wrap">
                  <button type="button" class="genre-dropdown-btn" id="sort-dropdown-btn" aria-expanded="false">
                    <span id="sort-btn-label">Pilih Urutan</span>
                    <span>&#9662;</span>
                  </button>
                  <div class="genre-dropdown-menu sort-dropdown-menu" id="sort-dropdown-menu">
                    <div class="sort-option-row" data-sort-row="title">
                      <label class="sort-check-label">
                        <input type="checkbox" class="sort-checkbox" value="title" />
                        <span>Judul</span>
                      </label>
                      <div class="sort-dir-group">
                        <button type="button" class="sort-dir-btn is-active" data-sort-field="title" data-sort-dir="asc" title="A ke Z">&uarr; Asc</button>
                        <button type="button" class="sort-dir-btn" data-sort-field="title" data-sort-dir="desc" title="Z ke A">&darr; Desc</button>
                      </div>
                    </div>
                    <div class="sort-option-row" data-sort-row="pages">
                      <label class="sort-check-label">
                        <input type="checkbox" class="sort-checkbox" value="pages" />
                        <span>Halaman</span>
                      </label>
                      <div class="sort-dir-group">
                        <button type="button" class="sort-dir-btn is-active" data-sort-field="pages" data-sort-dir="asc" title="Terpendek ke Terpanjang">&uarr; Asc</button>
                        <button type="button" class="sort-dir-btn" data-sort-field="pages" data-sort-dir="desc" title="Terpanjang ke Terpendek">&darr; Desc</button>
                      </div>
                    </div>
                    <div class="sort-option-row" data-sort-row="rating">
                      <label class="sort-check-label">
                        <input type="checkbox" class="sort-checkbox" value="rating" />
                        <span>Rating</span>
                      </label>
                      <div class="sort-dir-group">
                        <button type="button" class="sort-dir-btn" data-sort-field="rating" data-sort-dir="asc" title="Terendah ke Tertinggi">&uarr; Asc</button>
                        <button type="button" class="sort-dir-btn is-active" data-sort-field="rating" data-sort-dir="desc" title="Tertinggi ke Terendah">&darr; Desc</button>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="selected-genres-list" id="selected-sort-list"></div>
              </div>
            </div>
          </div>

          <div class="search-status-bar" id="search-meta"></div>
          <div id="search-results-mount"></div>
        </div>
      </section>

      <!-- BOOK DETAIL POP-UP MODAL -->
      <div id="book-modal" role="dialog" aria-modal="true" aria-labelledby="modal-book-title">
        <div class="modal-dialog">
          <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Tutup detail buku">&times;</button>
          <div class="modal-cover-preview" id="modal-cover-slot"></div>
          <div id="modal-info-slot"></div>
        </div>
      </div>
    </div>
  `;

  // DOM References
  const shellEl = parentElement.querySelector("#numinous-shell");
  const bgLayer1 = parentElement.querySelector("#bg-layer-1");
  const bgLayer2 = parentElement.querySelector("#bg-layer-2");
  const galaxyCanvas = parentElement.querySelector("#numinous-galaxy");
  const starCanvas = parentElement.querySelector("#numinous-stars");
  const headerBar = parentElement.querySelector("#numinous-header-bar");
  const topNav = parentElement.querySelector("#top-nav");
  const emottCtaBtn = parentElement.querySelector("#emott-cta-btn");
  const emottBackBtn = parentElement.querySelector("#emott-back-btn");
  const morphBrand = parentElement.querySelector("#morph-brand");
  const morphSearch = parentElement.querySelector("#morph-search-wrap");
  const heroBrandAnchor = parentElement.querySelector("#hero-brand-anchor");
  const heroSearchAnchor = parentElement.querySelector("#hero-search-anchor");
  const catalogSearchAnchor = parentElement.querySelector("#catalog-search-anchor");
  const searchInput = parentElement.querySelector("#numinous-search-input");
  const clearBtn = parentElement.querySelector("#search-clear-btn");
  const acDropdown = parentElement.querySelector("#ac-dropdown");
  const dailyMount = parentElement.querySelector("#daily-mount");
  const wheelRotor = parentElement.querySelector("#zodiac-wheel-rotor");
  const wheelHit = parentElement.querySelector("#zodiac-wheel-hit");
  const zodiacDetailMount = parentElement.querySelector("#zodiac-detail-mount");
  const emotionSliderPanel = parentElement.querySelector("#emotion-slider-panel");
  const liquidSlider = parentElement.querySelector("#liquid-slider");
  const liquidFill = parentElement.querySelector("#liquid-fill");
  const liquidThumb = parentElement.querySelector("#liquid-thumb");
  const liquidStopDots = parentElement.querySelector("#liquid-stop-dots");
  const emotionStopsMount = parentElement.querySelector("#emotion-stops-mount");
  const emotionActiveLabel = parentElement.querySelector("#emotion-active-label");
  const emotionQuoteText = parentElement.querySelector("#emotion-quote-text");
  const emotionBooksMount = parentElement.querySelector("#emotion-books-mount");
  const emotionBubble = parentElement.querySelector("#emotion-bubble");
  const genreWrap = parentElement.querySelector("#genre-dropdown-wrap");
  const genreBtn = parentElement.querySelector("#genre-dropdown-btn");
  const genreBtnLabel = parentElement.querySelector("#genre-btn-label");
  const genreMenu = parentElement.querySelector("#genre-dropdown-menu");
  const selectedGenresList = parentElement.querySelector("#selected-genres-list");
  const sortWrap = parentElement.querySelector("#sort-dropdown-wrap");
  const sortBtn = parentElement.querySelector("#sort-dropdown-btn");
  const sortBtnLabel = parentElement.querySelector("#sort-btn-label");
  const sortMenu = parentElement.querySelector("#sort-dropdown-menu");
  const selectedSortList = parentElement.querySelector("#selected-sort-list");
  const pagesMinRange = parentElement.querySelector("#pages-min-range");
  const pagesMaxRange = parentElement.querySelector("#pages-max-range");
  const pagesRangeFill = parentElement.querySelector("#pages-range-fill");
  const pagesRangeLabel = parentElement.querySelector("#pages-range-label");
  const searchMeta = parentElement.querySelector("#search-meta");
  const searchResultsMount = parentElement.querySelector("#search-results-mount");
  const bookModal = parentElement.querySelector("#book-modal");
  const modalCoverSlot = parentElement.querySelector("#modal-cover-slot");
  const modalInfoSlot = parentElement.querySelector("#modal-info-slot");

  // -------------------------------------------------------------------------
  // Section 2: Daily Zodiac Spotlight (Monumental DD/MM/YYYY + Zodiac + Cover Only)
  // -------------------------------------------------------------------------
  function renderDailySection() {
    const zodiacs = st.data.zodiacs || [];
    const daily = zodiacs.find((z) => z.name === st.data.daily_zodiac) || zodiacs[0];
    if (!daily) return;

    const books = daily.books || [];
    const featured = books[0];
    const companions = books.slice(1, 5);
    const zImg = st.data.daily_zodiac_image;
    const parts = st.data.today_parts || { dd: "11", mm: "12", yyyy: "2026" };

    const logoVisual = zImg && zImg.src
      ? `<div class="daily-zodiac-circle">
           <img src="${esc(zImg.src)}" alt="Logo Zodiak ${esc(daily.name)}" style="filter: hue-rotate(${Number(zImg.hue || 0)}deg) saturate(1.14);" />
         </div>`
      : `<div class="daily-glyph-box">${daily.svg || ""}</div>`;

    dailyMount.innerHTML = `
      <div class="daily-spread">
        <div class="daily-editorial-left">
          <div class="daily-date-monolith" aria-label="${esc(st.data.today_label)}">
            <span class="date-dd">${esc(parts.dd)}</span>
            <span class="date-mm">${esc(parts.mm)}</span>
            <span class="date-yyyy">${esc(parts.yyyy)}</span>
          </div>

          <div class="daily-zodiac-column">
            <h2 class="daily-zodiac-name">${esc(daily.name)}</h2>
            <div class="daily-zodiac-dates">${esc(daily.dates)}</div>
            ${logoVisual}
            <p class="daily-zodiac-desc">${esc(daily.description)}</p>
          </div>
        </div>

        <div class="daily-featured-only">
          <h3 class="daily-featured-heading">Rekomendasi Utama</h3>
          ${
            featured
              ? `<div class="daily-featured-cover-slot">${renderBookCoverHTML(featured, st.registry)}</div>`
              : ""
          }
        </div>
      </div>

      <h3 class="daily-sub-heading">Rekomendasi Lain untuk ${esc(daily.name)}</h3>
      <div class="cover-grid-4">
        ${companions.map((b) => renderBookCoverHTML(b, st.registry)).join("")}
      </div>
    `;
  }

  // -------------------------------------------------------------------------
  // Section 3: Half-Circle Scrollable Zodiac Wheel (SVG Glyphs + Galaxy Hue)
  // -------------------------------------------------------------------------
  function buildWheelNodes() {
    const zodiacs = st.data.zodiacs || [];
    wheelRotor.innerHTML = zodiacs
      .map(
        (z, idx) => `
      <button type="button" class="wheel-node" data-z-idx="${idx}" aria-label="Pilih zodiak ${esc(z.name)}">
        <span class="wheel-node-pill">
          ${z.svg || ""}
          <span>${esc(z.name)}</span>
        </span>
      </button>
    `
      )
      .join("");

    wheelRotor.querySelectorAll(".wheel-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-z-idx"));
        snapToZodiacIndex(idx, true);
      });
    });
  }

  function snapToZodiacIndex(idx, updateGalaxyHue = true) {
    const zodiacs = st.data.zodiacs || [];
    const total = zodiacs.length || 12;
    const normIdx = ((idx % total) + total) % total;
    const desired = -normIdx * 30;
    let diff = desired - st.targetAngle;
    while (diff > 180) diff -= 360;
    while (diff < -180) diff += 360;
    st.targetAngle += diff;

    if (normIdx !== st.wheelIndex) {
      st.wheelIndex = normIdx;
      renderZodiacDetail();
    }
    if (updateGalaxyHue && zodiacs[normIdx]) {
      st.targetHue = Number(zodiacs[normIdx].hue || 0);
    }
  }

  function updateWheelTransforms() {
    const nodes = wheelRotor.querySelectorAll(".wheel-node");
    const radius = window.innerWidth <= 1100 ? 205 : 235;
    nodes.forEach((node, idx) => {
      const deg = idx * 30 + st.wheelAngle;
      const rad = (deg * Math.PI) / 180;
      const x = Math.cos(rad) * radius;
      const y = Math.sin(rad) * radius;
      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      node.classList.toggle("is-selected", idx === st.wheelIndex);
      node.style.opacity = x < -45 ? "0.15" : "1";
      node.style.pointerEvents = x < -45 ? "none" : "auto";
    });
  }

  function renderZodiacDetail() {
    const zodiacs = st.data.zodiacs || [];
    const z = zodiacs[st.wheelIndex] || zodiacs[0];
    if (!z) return;
    const books = (z.books || []).slice(0, 4);

    zodiacDetailMount.innerHTML = `
      <div class="zodiac-detail-header">
        <div>
          <h2 class="zodiac-detail-title">${esc(z.name)}</h2>
        </div>
        <div class="zodiac-detail-dates">${esc(z.dates)}</div>
      </div>
      <p class="zodiac-detail-desc">${esc(z.description)}</p>
      <div class="cover-grid-4">
        ${books.map((b) => renderBookCoverHTML(b, st.registry)).join("")}
      </div>
    `;
  }

  // -------------------------------------------------------------------------
  // Section 4: E-motion Mood Explorer (Wobble + Auto-Rotating Quotes + Hue)
  // -------------------------------------------------------------------------
  function triggerCatWobble() {
    const el = parentElement.querySelector("#cat-mascot-el");
    if (!el) return;
    el.classList.remove("is-wobbling");
    void el.offsetWidth;
    el.classList.add("is-wobbling");
  }

  function startQuoteAutoRotation() {
    if (st.quoteTimer) clearInterval(st.quoteTimer);
    st.quoteTimer = setInterval(() => {
      if (st.destroyed || st.quotePaused) return;
      const emotions = st.data.emotions || [];
      const em = emotions[st.moodIndex];
      if (!em || !em.quotes || em.quotes.length <= 1) return;

      emotionQuoteText.classList.add("is-fading");
      if (st.quoteFadeTimer) clearTimeout(st.quoteFadeTimer);
      st.quoteFadeTimer = setTimeout(() => {
        st.quoteIndices[st.moodIndex] = (st.quoteIndices[st.moodIndex] + 1) % em.quotes.length;
        emotionQuoteText.textContent = `“${em.quotes[st.quoteIndices[st.moodIndex]]}”`;
        emotionQuoteText.classList.remove("is-fading");
      }, 450);
    }, 7500);
  }

  function getEmotionStopPercent(idx) {
    const emotions = st.data.emotions || [];
    const n = emotions.length;
    if (n <= 1) return 50;
    const c = clamp(st.moodCenterIdx, 0, n - 1);
    if (idx === c) return 50;
    if (idx < c) {
      return c > 0 ? (idx / c) * 50 : 0;
    }
    const rightSpan = n - 1 - c;
    return rightSpan > 0 ? 50 + ((idx - c) / rightSpan) * 50 : 100;
  }

  function getNearestEmotionIndex(pct) {
    const emotions = st.data.emotions || [];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < emotions.length; i++) {
      const d = Math.abs(getEmotionStopPercent(i) - pct);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function updateLiquidSliderVisual(pct, stretchX = 1, stretchY = 1) {
    const p = clamp(pct, 0, 100);
    st.sliderPct = p;
    const emotions = st.data.emotions || [];
    const em = emotions[st.moodIndex] || emotions[0];
    const moodColor = (em && em.color) || "#DFC07F";

    if (emotionSliderPanel) {
      emotionSliderPanel.style.setProperty("--mood-accent", moodColor);
    }

    if (liquidFill) {
      const start = Math.min(50, p);
      const width = Math.abs(p - 50);
      liquidFill.style.left = `${start.toFixed(2)}%`;
      liquidFill.style.width = `${width.toFixed(2)}%`;
      liquidFill.classList.toggle("is-left", p < 49.5);
      liquidFill.classList.toggle("is-right", p > 50.5);
    }

    if (liquidThumb) {
      liquidThumb.style.left = `${p.toFixed(2)}%`;
      liquidThumb.style.setProperty("--liq-sx", stretchX.toFixed(3));
      liquidThumb.style.setProperty("--liq-sy", stretchY.toFixed(3));
    }

    if (liquidSlider && em) {
      liquidSlider.setAttribute("aria-valuenow", String(st.moodIndex));
      liquidSlider.setAttribute("aria-valuetext", em.name);
    }
  }

  function renderEmotionStops() {
    const emotions = st.data.emotions || [];
    emotionStopsMount.innerHTML = emotions
      .map((em, idx) => {
        const pct = getEmotionStopPercent(idx);
        const isCenter = idx === st.moodCenterIdx;
        return `
      <button type="button"
              class="emotion-stop-btn ${idx === st.moodIndex ? "is-active" : ""} ${isCenter ? "is-center-stop" : ""}"
              style="left:${pct.toFixed(2)}%"
              data-mood-idx="${idx}">
        ${esc(em.name)}
      </button>
    `;
      })
      .join("");

    if (liquidStopDots) {
      liquidStopDots.innerHTML = emotions
        .map((_, idx) => {
          const pct = getEmotionStopPercent(idx);
          const isCenter = idx === st.moodCenterIdx;
          return `<span class="liquid-dot ${isCenter ? "is-center-dot" : ""}" style="left:${pct.toFixed(2)}%"></span>`;
        })
        .join("");
    }

    emotionStopsMount.querySelectorAll(".emotion-stop-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.moodIndex = Number(btn.getAttribute("data-mood-idx"));
        if (liquidSlider) liquidSlider.classList.remove("is-dragging");
        updateLiquidSliderVisual(getEmotionStopPercent(st.moodIndex), 1, 1);
        renderEmotionActive(true);
      });
    });
  }

  function updateCatExpression(emotionName, animate = false) {
    const stage = parentElement.querySelector("#cat-mascot-el");
    const key = String(emotionName || "bahagia").trim().toLowerCase();
    if (stage) {
      stage.setAttribute("data-mood", key);
    }
    const overlay = parentElement.querySelector("#cat-mouth-overlay");
    if (overlay) {
      overlay.innerHTML = getCatMouthMarkup(key);
      if (animate) {
        overlay.classList.remove("is-changing");
        void overlay.offsetWidth;
        overlay.classList.add("is-changing");
      }
      return;
    }
    const fallbackMouth = parentElement.querySelector("#cat-mascot-svg .cat-mouth");
    if (fallbackMouth) {
      const fallbackPaths = {
        bahagia: "M78 110 Q84 117 90 111 Q96 117 102 110",
        bosan: "M82 113 L98 113",
        lelah: "M86 113 Q90 118 94 113 Q90 109 86 113",
        kesepian: "M84 115 Q90 110 96 115",
        cemas: "M80 113 Q83 110 86 113 Q90 116 94 113 Q97 110 100 113",
        kecewa: "M81 116 Q90 109 99 115",
        sedih: "M80 117 Q85 110 90 112 Q95 110 100 117",
        marah: "M80 116 Q90 108 100 116",
      };
      fallbackMouth.setAttribute("d", fallbackPaths[key] || fallbackPaths.bahagia);
    }
  }

  function renderEmotionActive(interactive = false) {
    const emotions = st.data.emotions || [];
    const em = emotions[st.moodIndex] || emotions[0];
    if (!em) return;

    emotionActiveLabel.textContent = em.name;
    emotionActiveLabel.style.color = em.color || "#DFC07F";
    updateCatExpression(em.name, interactive);

    const quotes = em.quotes || ["Setiap perasaan punya ruangnya masing-masing."];
    const qIdx = st.quoteIndices[st.moodIndex] % quotes.length;
    emotionQuoteText.classList.remove("is-fading");
    emotionQuoteText.textContent = `“${quotes[qIdx]}”`;

    emotionStopsMount.querySelectorAll(".emotion-stop-btn").forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === st.moodIndex);
    });

    const books = (em.books || []).slice(0, 4);
    emotionBooksMount.innerHTML = books.map((b) => renderBookCoverHTML(b, st.registry)).join("");

    if (!st.sliderDragging) {
      updateLiquidSliderVisual(getEmotionStopPercent(st.moodIndex), 1, 1);
    }

    if (interactive) {
      triggerCatWobble();
      st.targetHue = Number(em.hue || 0);
      startQuoteAutoRotation();
    }
  }

  // -------------------------------------------------------------------------
  // Section 5 & Autocomplete Rendering
  // -------------------------------------------------------------------------
  st.renderAutocomplete = function (items) {
    st.acItems = items || [];
    st.acHighlight = -1;
    const rawVal = searchInput.value.trim();
    if (!rawVal || st.acItems.length === 0) {
      acDropdown.innerHTML = "";
      acDropdown.classList.remove("is-open");
      return;
    }

    acDropdown.innerHTML = st.acItems
      .map(
        (it, idx) => `
      <button type="button" class="ac-item" data-ac-idx="${idx}" role="option">
        <span class="ac-text">${esc(it.value)}</span>
        <span class="ac-kind">${esc(it.kind)}</span>
      </button>
    `
      )
      .join("");
    acDropdown.classList.add("is-open");

    acDropdown.querySelectorAll(".ac-item").forEach((btn) => {
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const idx = Number(btn.getAttribute("data-ac-idx"));
        const picked = st.acItems[idx];
        if (picked) {
          searchInput.value = picked.value;
          clearBtn.classList.add("is-visible");
          submitSearch(picked.value, true);
        }
      });
    });
  };

  function renderSkeletons() {
    // Silent update: keep current UI steady without dark loading placeholders
  }

  st.renderSearchResults = function (payload) {
    const books = payload.books || [];
    const total = payload.total || 0;
    const q = payload.query || "";
    const hasMore = Boolean(payload.has_more);

    const qText = q
      ? `Menampilkan <strong>${books.length}</strong> dari <strong>${total}</strong> buku untuk “${esc(q)}”`
      : `Menampilkan <strong>${books.length}</strong> dari <strong>${total}</strong> buku pilihan katalog`;

    const hasActiveFilter =
      q ||
      st.searchState.genres.length > 0 ||
      st.searchState.min_rating > 0 ||
      st.searchState.pages_min > 0 ||
      st.searchState.pages_max < st.pagesSliderMax ||
      (st.searchState.sort_rules && st.searchState.sort_rules.length > 0);

    searchMeta.innerHTML = `
      <div class="search-count-text">${qText}</div>
      ${hasActiveFilter ? `<button type="button" class="editorial-btn" id="reset-filters-btn">Atur Ulang Filter</button>` : ""}
    `;

    const resetBtn = searchMeta.querySelector("#reset-filters-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

    if (books.length === 0) {
      searchResultsMount.innerHTML = `
        <div class="empty-state-box">
          <h3 class="empty-state-title">Belum Ada Buku yang Cocok</h3>
          <p class="empty-state-desc">Coba gunakan kata kunci yang lebih singkat atau longgarkan pilihan filter di atas.</p>
          <button type="button" class="editorial-btn is-primary" id="empty-reset-btn">Tampilkan Semua Koleksi</button>
        </div>
      `;
      const emptyBtn = searchResultsMount.querySelector("#empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetAllFilters);
      return;
    }

    searchResultsMount.innerHTML = `
      <div class="cover-grid-5">
        ${books.map((b) => renderBookCoverHTML(b, st.registry)).join("")}
      </div>
      ${
        hasMore
          ? `<div class="load-more-wrap">
               <button type="button" class="editorial-btn is-primary" id="load-more-btn">Muat Lebih Banyak</button>
             </div>`
          : ""
      }
    `;

    const loadMoreBtn = searchResultsMount.querySelector("#load-more-btn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        st.searchState.limit += 10;
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = "Memuat...";
        pushSearchState();
      });
    }
  };

  function pushSearchState() {
    st.searchSeq += 1;
    st.setStateValue("search_state", {
      query: st.searchState.query,
      genres: [...st.searchState.genres],
      min_rating: st.searchState.min_rating,
      pages_min: st.searchState.pages_min,
      pages_max: st.searchState.pages_max,
      sort_rules: (st.searchState.sort_rules || []).map((r) => ({ field: r.field, dir: r.dir })),
      limit: st.searchState.limit,
      seq: st.searchSeq,
    });
  }

  function submitSearch(queryText, shouldScroll = true) {
    st.searchState.query = (queryText || "").trim();
    st.searchState.limit = 10;
    acDropdown.classList.remove("is-open");
    st.searchLoading = true;
    renderSkeletons();
    pushSearchState();
    if (shouldScroll) {
      if (st.activePage !== "main") {
        switchPage("main", "section-search");
      } else {
        scrollToElement(parentElement.querySelector("#section-search"));
      }
    }
  }

  function syncFilterUI() {
    // 1. Genre dropdown checkboxes & removable tags
    const selected = st.searchState.genres;
    genreBtnLabel.textContent = selected.length > 0 ? `${selected.length} Genre Dipilih` : "Pilih Genre";
    genreMenu.querySelectorAll(".genre-checkbox").forEach((cb) => {
      cb.checked = selected.includes(cb.value);
    });
    selectedGenresList.innerHTML = selected
      .map(
        (g) => `
      <span class="selected-genre-tag">
        <span>${esc(g)}</span>
        <button type="button" data-remove-genre="${esc(g)}" aria-label="Hapus ${esc(g)}">&times;</button>
      </span>
    `
      )
      .join("");

    // 2. Rating chips
    parentElement.querySelectorAll("[data-filter-rating]").forEach((btn) => {
      const r = Number(btn.getAttribute("data-filter-rating"));
      btn.classList.toggle("is-active", r === st.searchState.min_rating);
    });

    // 2b. Multi-select Urutkan dropdown + Asc/Desc tags
    const SORT_META = {
      title: { label: "Judul", defaultDir: "asc", ascText: "Asc (A-Z)", descText: "Desc (Z-A)" },
      pages: { label: "Halaman", defaultDir: "asc", ascText: "Asc", descText: "Desc" },
      rating: { label: "Rating", defaultDir: "desc", ascText: "Asc", descText: "Desc" },
    };
    const sortRules = st.searchState.sort_rules || [];
    const ruleMap = new Map(sortRules.map((r) => [r.field, r.dir]));
    if (sortBtnLabel) {
      sortBtnLabel.textContent =
        sortRules.length > 0 ? `${sortRules.length} Urutan Dipilih` : "Pilih Urutan";
    }
    if (sortMenu) {
      sortMenu.querySelectorAll(".sort-checkbox").forEach((cb) => {
        cb.checked = ruleMap.has(cb.value);
      });
      sortMenu.querySelectorAll(".sort-dir-btn").forEach((btn) => {
        const fld = btn.getAttribute("data-sort-field");
        const dr = btn.getAttribute("data-sort-dir");
        const activeDir = ruleMap.get(fld) || (SORT_META[fld] && SORT_META[fld].defaultDir) || "asc";
        btn.classList.toggle("is-active", dr === activeDir);
      });
    }
    if (selectedSortList) {
      selectedSortList.innerHTML = sortRules
        .map((r, i) => {
          const meta = SORT_META[r.field] || { label: r.field, ascText: "Asc", descText: "Desc" };
          const dirLabel = r.dir === "desc" ? `↓ ${meta.descText}` : `↑ ${meta.ascText}`;
          return `
        <span class="selected-genre-tag selected-sort-tag">
          <span>${i + 1}. ${esc(meta.label)}</span>
          <button type="button" class="sort-tag-dir-btn" data-toggle-sort-dir="${esc(r.field)}" title="Ubah Ascending / Descending">${dirLabel}</button>
          <button type="button" data-remove-sort="${esc(r.field)}" aria-label="Hapus urutan ${esc(meta.label)}">&times;</button>
        </span>
      `;
        })
        .join("");
    }

    // 3. Dual pages slider fill & label
    const pMin = st.searchState.pages_min;
    const pMax = st.searchState.pages_max;
    const maxLim = st.pagesSliderMax;
    pagesMinRange.value = String(pMin);
    pagesMaxRange.value = String(pMax);

    const leftPct = (pMin / maxLim) * 100;
    const rightPct = (pMax / maxLim) * 100;
    pagesRangeFill.style.left = `${leftPct}%`;
    pagesRangeFill.style.width = `${Math.max(0, rightPct - leftPct)}%`;

    if (pMin === 0 && pMax >= maxLim) {
      pagesRangeLabel.textContent = "Semua halaman";
    } else if (pMax >= maxLim) {
      pagesRangeLabel.textContent = `${pMin} – ${maxLim}+ halaman`;
    } else {
      pagesRangeLabel.textContent = `${pMin} – ${pMax} halaman`;
    }
  }

  function resetAllFilters() {
    searchInput.value = "";
    clearBtn.classList.remove("is-visible");
    acDropdown.classList.remove("is-open");
    genreMenu.classList.remove("is-open");
    if (sortMenu) sortMenu.classList.remove("is-open");
    st.searchState = {
      query: "",
      genres: [],
      min_rating: 0,
      pages_min: 0,
      pages_max: st.pagesSliderMax,
      sort_rules: [],
      limit: 10,
    };
    syncFilterUI();
    renderSkeletons();
    pushSearchState();
  }

  // -------------------------------------------------------------------------
  // Book Detail Modal
  // -------------------------------------------------------------------------
  function openBookModal(book) {
    if (!book) return;
    modalCoverSlot.innerHTML = renderBookCoverHTML(book, st.registry);
    const ratingStr = book.rating ? `${book.rating} / 5.0` : "Belum ada rating";
    const pagesStr = book.pages
      ? `${book.pages} halaman${book.length_label ? ` (${book.length_label})` : ""}`
      : "Tidak tercatat";
    const yearStr = book.year ? String(book.year) : "—";

    modalInfoSlot.innerHTML = `
      <div class="modal-genre">${esc(book.genre)}</div>
      <h3 class="modal-title" id="modal-book-title">${esc(book.title)}</h3>
      <p class="modal-author">oleh ${esc(book.author)}</p>
      ${book.context_note ? `<div class="modal-note">${esc(book.context_note)}</div>` : ""}
      <div class="modal-meta-grid">
        <div>
          <div class="modal-meta-label">Rating Pembaca</div>
          <div class="modal-meta-value">${esc(ratingStr)}</div>
        </div>
        <div>
          <div class="modal-meta-label">Ketebalan</div>
          <div class="modal-meta-value">${esc(pagesStr)}</div>
        </div>
        <div>
          <div class="modal-meta-label">Tahun Terbit Awal</div>
          <div class="modal-meta-value">${esc(yearStr)}</div>
        </div>
        <div>
          <div class="modal-meta-label">Penerbit</div>
          <div class="modal-meta-value">${esc(book.publisher)}</div>
        </div>
        <div>
          <div class="modal-meta-label">Bahasa Utama</div>
          <div class="modal-meta-value">${esc(book.language)}</div>
        </div>
      </div>
    `;
    bookModal.classList.add("is-open");
  }

  function closeBookModal() {
    bookModal.classList.remove("is-open");
  }

  // -------------------------------------------------------------------------
  // Event Bindings
  // -------------------------------------------------------------------------
  parentElement.addEventListener("click", (e) => {
    const coverBtn = e.target.closest(".book-cover[data-book-key]");
    if (coverBtn && !coverBtn.closest("#book-modal")) {
      const key = coverBtn.getAttribute("data-book-key");
      const book = st.registry.get(key);
      if (book) openBookModal(book);
    }
  });

  // Hover over any book cover makes galaxy glow softly brighter
  parentElement.addEventListener("mouseover", (e) => {
    if (e.target.closest(".book-cover")) {
      st.targetBrightness = 1.28;
    }
  });
  parentElement.addEventListener("mouseout", (e) => {
    const fromCover = e.target.closest(".book-cover");
    if (fromCover && (!e.relatedTarget || !fromCover.contains(e.relatedTarget))) {
      if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest(".book-cover")) {
        st.targetBrightness = 0.95;
      }
    }
  });

  parentElement.querySelector("#modal-close-btn").addEventListener("click", closeBookModal);
  bookModal.addEventListener("click", (e) => {
    if (e.target === bookModal) closeBookModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBookModal();
      acDropdown.classList.remove("is-open");
      genreMenu.classList.remove("is-open");
      genreBtn.setAttribute("aria-expanded", "false");
      if (sortMenu) sortMenu.classList.remove("is-open");
      if (sortBtn) sortBtn.setAttribute("aria-expanded", "false");
    }
  });

  function switchPage(pageName, targetSectionId = null) {
    const next = pageName === "emott" ? "emott" : "main";
    const changed = st.activePage !== next;
    st.activePage = next;

    if (shellEl) {
      shellEl.classList.toggle("is-emott-page", next === "emott");
    }
    if (emottCtaBtn) {
      emottCtaBtn.classList.toggle("is-active", next === "emott");
    }

    if (next === "emott") {
      acDropdown.classList.remove("is-open");
      scrollToY(0, "auto");
      st.smoothScrollTop = 0;
      renderEmotionActive(true);
      return;
    }

    if (changed) {
      scrollToY(0, "auto");
      st.smoothScrollTop = 0;
      const activeZodiac = (st.data.zodiacs || [])[st.wheelIndex];
      st.targetHue = activeZodiac ? Number(activeZodiac.hue || 0) : 0;
      requestAnimationFrame(() => {
        measureLayoutAnchors();
        if (targetSectionId) {
          scrollToElement(parentElement.querySelector(`#${targetSectionId}`));
        }
      });
    } else if (targetSectionId) {
      scrollToElement(parentElement.querySelector(`#${targetSectionId}`));
    }
  }

  parentElement.querySelectorAll("[data-nav-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-nav-target");
      switchPage("main", targetId);
    });
  });

  parentElement.querySelectorAll("[data-page-target='emott']").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPage("emott");
    });
  });

  if (emottCtaBtn) {
    emottCtaBtn.addEventListener("click", () => {
      switchPage("emott");
    });
  }

  if (emottBackBtn) {
    emottBackBtn.addEventListener("click", () => {
      switchPage("main", "section-hero");
    });
  }

  morphBrand.addEventListener("click", () => {
    switchPage("main", "section-hero");
  });

  // Forward wheel / trackpad scroll over fixed overlays (Numinous title, search bar, header)
  [morphBrand, morphSearch, headerBar, topNav, emottCtaBtn].filter(Boolean).forEach((el) => {
    el.addEventListener(
      "wheel",
      (e) => {
        if (e.target && e.target.closest && e.target.closest("#ac-dropdown.is-open")) return;
        if (Math.abs(e.deltaY) < 0.01) return;
        e.preventDefault();
        const dy =
          e.deltaMode === 1
            ? e.deltaY * 32
            : e.deltaMode === 2
              ? e.deltaY * window.innerHeight
              : e.deltaY;
        const target = getPrimaryScrollTarget();
        if (target === window) {
          window.scrollBy(0, dy);
        } else {
          target.scrollTop += dy;
        }
      },
      { passive: false }
    );
  });

  // Live Autocomplete Search Input
  searchInput.addEventListener("input", () => {
    const val = searchInput.value;
    clearBtn.classList.toggle("is-visible", val.length > 0);
    if (st.acTimer) clearTimeout(st.acTimer);

    if (!val.trim()) {
      acDropdown.innerHTML = "";
      acDropdown.classList.remove("is-open");
      return;
    }

    st.acTimer = setTimeout(() => {
      st.acSeq += 1;
      st.setStateValue("ac_query", { q: val, seq: st.acSeq });
    }, 110);
  });

  searchInput.addEventListener("keydown", (e) => {
    const items = acDropdown.querySelectorAll(".ac-item");
    if (e.key === "ArrowDown" && items.length > 0) {
      e.preventDefault();
      st.acHighlight = (st.acHighlight + 1) % items.length;
      items.forEach((el, i) => el.classList.toggle("is-highlighted", i === st.acHighlight));
    } else if (e.key === "ArrowUp" && items.length > 0) {
      e.preventDefault();
      st.acHighlight = (st.acHighlight - 1 + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle("is-highlighted", i === st.acHighlight));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (st.acHighlight >= 0 && st.acItems[st.acHighlight]) {
        const picked = st.acItems[st.acHighlight].value;
        searchInput.value = picked;
        clearBtn.classList.add("is-visible");
        submitSearch(picked, true);
      } else {
        submitSearch(searchInput.value, true);
      }
    }
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearBtn.classList.remove("is-visible");
    acDropdown.classList.remove("is-open");
    searchInput.focus();
    if (st.searchState.query) {
      st.searchState.query = "";
      st.searchState.limit = 10;
      pushSearchState();
    }
  });

  document.addEventListener("click", (e) => {
    if (!morphSearch.contains(e.target)) {
      acDropdown.classList.remove("is-open");
    }
    if (!genreWrap.contains(e.target)) {
      genreMenu.classList.remove("is-open");
      genreBtn.setAttribute("aria-expanded", "false");
    }
    if (sortWrap && !sortWrap.contains(e.target)) {
      sortMenu.classList.remove("is-open");
      sortBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Section 3: Zodiac Wheel Scroll + Step Buttons
  wheelHit.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      st.wheelAcc += e.deltaY;
      if (Math.abs(st.wheelAcc) >= 34) {
        const step = st.wheelAcc > 0 ? 1 : -1;
        st.wheelAcc = 0;
        snapToZodiacIndex(st.wheelIndex + step, true);
      }
    },
    { passive: false }
  );

  // Dedicated Mood Page: iOS-Inspired Liquid Glass Center-Origin Slider + Quote Hover Pause
  if (liquidSlider) {
    let lastClientX = 0;
    let lastMoveTime = 0;
    let relaxTimer = null;

    function pctFromClientX(clientX) {
      const rect = liquidSlider.getBoundingClientRect();
      if (rect.width <= 0) return 50;
      return clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    }

    function applyPointerDrag(clientX, isInitial = false) {
      const pct = pctFromClientX(clientX);
      const now = performance.now();
      let sx = 1;
      let sy = 1;
      if (!isInitial && lastMoveTime > 0) {
        const dt = Math.max(8, now - lastMoveTime);
        const speed = Math.abs(clientX - lastClientX) / dt;
        const boost = clamp(speed * 0.14, 0, 0.24);
        sx = 1 + boost;
        sy = 1 - boost * 0.42;
      }
      lastClientX = clientX;
      lastMoveTime = now;

      const nextIdx = getNearestEmotionIndex(pct);
      const idxChanged = nextIdx !== st.moodIndex;
      st.moodIndex = nextIdx;
      updateLiquidSliderVisual(pct, sx, sy);

      if (idxChanged) {
        renderEmotionActive(true);
      }

      if (relaxTimer) clearTimeout(relaxTimer);
      relaxTimer = setTimeout(() => {
        if (st.sliderDragging) {
          updateLiquidSliderVisual(st.sliderPct, 1, 1);
        }
      }, 95);
    }

    liquidSlider.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      st.sliderDragging = true;
      liquidSlider.classList.add("is-dragging");
      if (liquidSlider.setPointerCapture) {
        try { liquidSlider.setPointerCapture(e.pointerId); } catch (_) {}
      }
      lastMoveTime = performance.now();
      lastClientX = e.clientX;
      applyPointerDrag(e.clientX, true);
    });

    liquidSlider.addEventListener("pointermove", (e) => {
      if (!st.sliderDragging) return;
      applyPointerDrag(e.clientX, false);
    });

    function finishDrag(e) {
      if (!st.sliderDragging) return;
      st.sliderDragging = false;
      liquidSlider.classList.remove("is-dragging");
      if (relaxTimer) clearTimeout(relaxTimer);
      if (e && liquidSlider.releasePointerCapture) {
        try { liquidSlider.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      const snappedPct = getEmotionStopPercent(st.moodIndex);
      updateLiquidSliderVisual(snappedPct, 1, 1);
    }

    liquidSlider.addEventListener("pointerup", finishDrag);
    liquidSlider.addEventListener("pointercancel", finishDrag);

    liquidSlider.addEventListener("keydown", (e) => {
      const count = (st.data.emotions || []).length;
      if (count <= 0) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        st.moodIndex = Math.max(0, st.moodIndex - 1);
        updateLiquidSliderVisual(getEmotionStopPercent(st.moodIndex), 1, 1);
        renderEmotionActive(true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        st.moodIndex = Math.min(count - 1, st.moodIndex + 1);
        updateLiquidSliderVisual(getEmotionStopPercent(st.moodIndex), 1, 1);
        renderEmotionActive(true);
      }
    });
  }

  emotionBubble.addEventListener("mouseenter", () => {
    st.quotePaused = true;
  });
  emotionBubble.addEventListener("mouseleave", () => {
    st.quotePaused = false;
  });

  // Section 5: Genre Checkbox Dropdown
  genreBtn.addEventListener("click", () => {
    const open = genreMenu.classList.toggle("is-open");
    genreBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  genreMenu.addEventListener("change", (e) => {
    const cb = e.target.closest(".genre-checkbox");
    if (!cb) return;
    const val = cb.value;
    const idx = st.searchState.genres.indexOf(val);
    if (cb.checked && idx < 0) st.searchState.genres.push(val);
    if (!cb.checked && idx >= 0) st.searchState.genres.splice(idx, 1);
    st.searchState.limit = 10;
    syncFilterUI();
    renderSkeletons();
    pushSearchState();
  });

  selectedGenresList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-genre]");
    if (!btn) return;
    const g = btn.getAttribute("data-remove-genre");
    st.searchState.genres = st.searchState.genres.filter((item) => item !== g);
    st.searchState.limit = 10;
    syncFilterUI();
    renderSkeletons();
    pushSearchState();
  });

  // Section 5: Rating Chips
  parentElement.querySelectorAll("[data-filter-rating]").forEach((btn) => {
    btn.addEventListener("click", () => {
      st.searchState.min_rating = Number(btn.getAttribute("data-filter-rating"));
      st.searchState.limit = 10;
      syncFilterUI();
      renderSkeletons();
      pushSearchState();
    });
  });

  // Section 5: Multi-Select Urutkan Dropdown (Judul, Halaman, Rating + Asc/Desc)
  const SORT_DEFAULT_DIRS = { title: "asc", pages: "asc", rating: "desc" };
  if (sortBtn && sortMenu) {
    sortBtn.addEventListener("click", () => {
      const open = sortMenu.classList.toggle("is-open");
      sortBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    sortMenu.addEventListener("change", (e) => {
      const cb = e.target.closest(".sort-checkbox");
      if (!cb) return;
      const fld = cb.value;
      const idx = st.searchState.sort_rules.findIndex((r) => r.field === fld);
      if (cb.checked && idx < 0) {
        st.searchState.sort_rules.push({ field: fld, dir: SORT_DEFAULT_DIRS[fld] || "asc" });
      } else if (!cb.checked && idx >= 0) {
        st.searchState.sort_rules.splice(idx, 1);
      }
      st.searchState.limit = 10;
      syncFilterUI();
      pushSearchState();
    });

    sortMenu.addEventListener("click", (e) => {
      const dirBtn = e.target.closest(".sort-dir-btn");
      if (!dirBtn) return;
      const fld = dirBtn.getAttribute("data-sort-field");
      const dr = dirBtn.getAttribute("data-sort-dir");
      const existing = st.searchState.sort_rules.find((r) => r.field === fld);
      if (existing) {
        existing.dir = dr;
      } else {
        st.searchState.sort_rules.push({ field: fld, dir: dr });
      }
      st.searchState.limit = 10;
      syncFilterUI();
      pushSearchState();
    });
  }

  if (selectedSortList) {
    selectedSortList.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-sort-dir]");
      if (toggleBtn) {
        const fld = toggleBtn.getAttribute("data-toggle-sort-dir");
        const rule = st.searchState.sort_rules.find((r) => r.field === fld);
        if (rule) {
          rule.dir = rule.dir === "desc" ? "asc" : "desc";
          st.searchState.limit = 10;
          syncFilterUI();
          pushSearchState();
        }
        return;
      }
      const remBtn = e.target.closest("[data-remove-sort]");
      if (remBtn) {
        const fld = remBtn.getAttribute("data-remove-sort");
        st.searchState.sort_rules = st.searchState.sort_rules.filter((r) => r.field !== fld);
        st.searchState.limit = 10;
        syncFilterUI();
        pushSearchState();
      }
    });
  }

  // Section 5: Dual Pages Min/Max Slider
  function handlePagesSliderInput() {
    let pMin = Number(pagesMinRange.value);
    let pMax = Number(pagesMaxRange.value);
    if (pMin > pMax) {
      if (this === pagesMinRange) pMin = pMax;
      else pMax = pMin;
    }
    st.searchState.pages_min = pMin;
    st.searchState.pages_max = pMax;
    st.searchState.limit = 10;
    syncFilterUI();

    if (st.pagesTimer) clearTimeout(st.pagesTimer);
    st.pagesTimer = setTimeout(() => {
      renderSkeletons();
      pushSearchState();
    }, 180);
  }
  pagesMinRange.addEventListener("input", handlePagesSliderInput);
  pagesMaxRange.addEventListener("input", handlePagesSliderInput);

  // -------------------------------------------------------------------------
  // Section References for Active Nav Highlighting (Main Scroll Page Only)
  // -------------------------------------------------------------------------
  const sections = [
    "section-hero",
    "section-daily",
    "section-zodiac",
    "section-search",
  ].map((id) => parentElement.querySelector(`#${id}`));

  // -------------------------------------------------------------------------
  // Main Animation Loop: Galaxy, BG Parallax + Black Fade, Phase-Locked Search
  // -------------------------------------------------------------------------
  const galaxy = initGalaxySystem(galaxyCanvas, starCanvas, data.particle_clouds || []);

  function measureLayoutAnchors() {
    if (st.activePage !== "main") return;
    const s = getScrollTop();
    const bRect = heroBrandAnchor.getBoundingClientRect();
    const sRect = heroSearchAnchor.getBoundingClientRect();
    const catRect = catalogSearchAnchor.getBoundingClientRect();
    const secSearchRect = sections[3] ? sections[3].getBoundingClientRect() : null;
    const secZodiacRect = sections[2] ? sections[2].getBoundingClientRect() : null;
    const brandRawH = morphBrand.offsetHeight || 84;

    st.heroBrandDocY = s + bRect.top + (bRect.height - brandRawH) / 2;
    st.heroSearchDocY = s + sRect.top;
    st.catalogSearchDocY = s + catRect.top;
    st.catalogSearchDocX = catRect.left;
    st.catalogSearchW = catRect.width;
    st.secSearchDocTop = secSearchRect ? s + secSearchRect.top : s + window.innerHeight * 3;
    st.secZodiacDocTop = secZodiacRect ? s + secZodiacRect.top : s + window.innerHeight * 2;
  }

  measureLayoutAnchors();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!st.destroyed) measureLayoutAnchors();
    });
  }

  function updateFrame(nowMs) {
    if (st.destroyed) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isEmott = st.activePage === "emott";
    const rawScrollTop = getScrollTop();
    st.smoothScrollTop += (rawScrollTop - st.smoothScrollTop) * 0.16;
    const sTop = Math.abs(rawScrollTop - st.smoothScrollTop) < 0.4 ? rawScrollTop : st.smoothScrollTop;

    // 1. Top-Edge-Triggered Title Morph: scrolls straight up naturally with Hero until
    // it reaches the top of the viewport ("mentok di atas"), then smoothly glides & shrinks into top-left header.
    const brandRawW = morphBrand.offsetWidth || 420;
    const brandRawH = morphBrand.offsetHeight || 120;
    const heroBrandX = (vw - brandRawW) / 2;
    const targetScale = vw <= 640 ? 0.34 : 0.30;
    const targetBrandX = vw <= 640 ? 22 : 38;
    const targetBrandY = (72 - brandRawH * targetScale) / 2;

    const brandPinTopY = 12;
    const brandStickScroll = Math.max(40, st.heroBrandDocY - brandPinTopY);
    const brandMorphDur = clamp(vh * 0.28, 170, 260);
    const brandRaw = isEmott ? 1 : clamp((sTop - brandStickScroll) / brandMorphDur, 0, 1);
    const tBrand = easeInOutCubic(brandRaw);

    const naturalBrandY = st.heroBrandDocY - sTop;
    const brandAnchorY = Math.max(brandPinTopY, naturalBrandY);

    const curBrandX = heroBrandX + (targetBrandX - heroBrandX) * tBrand;
    const curBrandY = brandAnchorY + (targetBrandY - brandAnchorY) * tBrand;
    const curBrandScale = 1 + (targetScale - 1) * tBrand;

    morphBrand.style.transform = `translate3d(${curBrandX.toFixed(1)}px, ${curBrandY.toFixed(1)}px, 0) scale(${curBrandScale.toFixed(4)})`;

    // 2. Top-Edge-Triggered Search Bar: scrolls straight up centered until it hits headerSearchY ("mentok di atas"),
    // then smoothly narrows & glides next to docked Numinous in the top-left header.
    const dockedBrandRight = targetBrandX + brandRawW * targetScale;
    const heroSearchW = Math.min(540, vw - 48);
    const headerSearchW = vw <= 820 ? Math.max(180, vw - 190) : Math.min(290, Math.max(195, vw * 0.20));
    const headerSearchX = vw <= 820 ? vw - headerSearchW - 18 : Math.max(210, Math.round(dockedBrandRight + 24));
    const headerSearchY = 12;

    const searchStickScroll = Math.max(brandStickScroll + 32, st.heroSearchDocY - headerSearchY);
    const searchMorphDur = clamp(vh * 0.24, 150, 230);
    const searchRaw = isEmott ? 1 : clamp((sTop - searchStickScroll) / searchMorphDur, 0, 1);
    const stage12T = easeInOutCubic(searchRaw);

    const naturalSearchY = st.heroSearchDocY - sTop;
    const searchAnchorY = Math.max(headerSearchY, naturalSearchY);

    const stage12W = heroSearchW + (headerSearchW - heroSearchW) * stage12T;
    const stage12X = ((vw - heroSearchW) / 2) + (headerSearchX - (vw - heroSearchW) / 2) * stage12T;
    const stage12Y = searchAnchorY + (headerSearchY - searchAnchorY) * stage12T;

    let finalSearchW = stage12W;
    let finalSearchX = stage12X;
    let finalSearchY = stage12Y;

    // Live doc-locked coordinates for Catalog search slot (main page only)
    if (!isEmott) {
      const catLiveTop = st.catalogSearchDocY - sTop;
      const catLiveLeft = st.catalogSearchDocX;
      const landTriggerY = vh * 0.85;
      const landRaw = clamp((landTriggerY - catLiveTop) / Math.max(260, vh * 0.56), 0, 1);
      const landT = easeInOutCubic(landRaw);

      if (landT > 0.001) {
        const catW = st.catalogSearchW || Math.min(640, vw - 48);
        finalSearchW = stage12W + (catW - stage12W) * landT;
        finalSearchX = stage12X + (catLiveLeft - stage12X) * landT;
        finalSearchY = stage12Y + (catLiveTop - stage12Y) * landT;
      }
    }

    morphSearch.style.width = `${finalSearchW.toFixed(1)}px`;
    morphSearch.style.transform = `translate3d(${finalSearchX.toFixed(1)}px, ${finalSearchY.toFixed(1)}px, 0)`;

    const barAlpha = isEmott ? 1 : clamp(brandRaw * 0.55 + searchRaw * 0.45, 0, 1);
    headerBar.style.opacity = barAlpha.toFixed(3);
    headerBar.classList.toggle("is-solid", barAlpha > 0.5);

    // 2b. Sparkling "How is your day?" CTA centered in the gap between docked search bar & top-nav
    if (emottCtaBtn && topNav) {
      const navLeft = topNav.getBoundingClientRect().left;
      const gapLeft = headerSearchX + headerSearchW;
      const gapWidth = navLeft - gapLeft;
      const canShowCta = vw > 760 && gapWidth >= 145;
      const ctaAlpha = canShowCta ? (isEmott ? 1 : clamp((searchRaw - 0.35) / 0.65, 0, 1)) : 0;

      if (canShowCta) {
        const ctaCenterX = gapLeft + gapWidth / 2;
        emottCtaBtn.style.left = `${ctaCenterX.toFixed(1)}px`;
      }
      emottCtaBtn.style.opacity = ctaAlpha.toFixed(3);
      emottCtaBtn.classList.toggle("is-visible", ctaAlpha > 0.35);
    }

    // 3. Active Nav Link Highlight
    if (isEmott) {
      parentElement.querySelectorAll("[data-nav-target]").forEach((btn) => {
        btn.classList.remove("is-active");
      });
    } else {
      let activeId = "section-hero";
      for (const sec of sections) {
        if (sec && sec.getBoundingClientRect().top <= vh * 0.38) {
          activeId = sec.id;
        }
      }
      parentElement.querySelectorAll("[data-nav-target]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-nav-target") === activeId);
      });
    }

    // 4. Deep Parallax & BG 1 -> BG 2 -> Solid Black Fade
    let scrollProgress14 = 0.42;
    let bg2EnterAlpha = 0;
    let approachSec5 = 0;
    let bg2DepthFade = 1;
    let sec5Depth = 0;

    if (!isEmott) {
      scrollProgress14 = clamp(sTop / Math.max(vh, st.secZodiacDocTop || vh * 2), 0, 1);
      const secSearchViewportTop = st.secSearchDocTop - sTop;
      bg2EnterAlpha = clamp(1 - (secSearchViewportTop - vh * 0.12) / (vh * 0.72), 0, 1);
      approachSec5 = clamp((vh * 1.1 - secSearchViewportTop) / (vh * 0.9), 0, 1);
      sec5Depth = Math.max(0, sTop - st.secSearchDocTop);
      bg2DepthFade = clamp(1 - sec5Depth / (vh * 1.05), 0, 1);
    }

    // BG 1 moves upward continuously with parallax and fades out entering Catalog
    bgLayer1.style.transform = `translate3d(0, ${(-sTop * 0.14).toFixed(1)}px, 0)`;
    bgLayer1.style.opacity = (1 - bg2EnterAlpha).toFixed(3);

    // BG 2 fades in entering Catalog, moves upward with parallax, then fades out to solid black (#050608)
    bgLayer2.style.transform = `translate3d(0, ${(-sec5Depth * 0.20).toFixed(1)}px, 0)`;
    bgLayer2.style.opacity = (bg2EnterAlpha * bg2DepthFade).toFixed(3);

    const cosmicAlpha = 1 - bg2EnterAlpha;
    galaxyCanvas.style.opacity = cosmicAlpha.toFixed(3);
    starCanvas.style.opacity = cosmicAlpha.toFixed(3);

    // Smooth circular hue lerp + soft CSS blur(12px) + hover brightness lerp
    const hueDiff = ((st.targetHue - st.currentHue + 540) % 360) - 180;
    if (Math.abs(hueDiff) > 0.1) {
      st.currentHue = (st.currentHue + hueDiff * 0.032 + 360) % 360;
    }
    st.currentBrightness += (st.targetBrightness - st.currentBrightness) * 0.08;
    galaxyCanvas.style.filter = `blur(12px) hue-rotate(${st.currentHue.toFixed(1)}deg) saturate(1.14) brightness(${st.currentBrightness.toFixed(3)})`;

    if (cosmicAlpha > 0.01) {
      galaxy.draw(nowMs, sTop, scrollProgress14, approachSec5);
    }

    // 5. Zodiac Wheel Smooth Angular Inertia
    const angleDelta = st.targetAngle - st.wheelAngle;
    if (Math.abs(angleDelta) > 0.05) {
      st.wheelAngle += angleDelta * 0.16;
      updateWheelTransforms();
    }

    st.rafId = requestAnimationFrame(updateFrame);
  }

  function onResize() {
    galaxy.resize();
    measureLayoutAnchors();
  }
  window.addEventListener("resize", onResize);

  // Initial Hydrate
  renderDailySection();
  buildWheelNodes();
  updateWheelTransforms();
  renderZodiacDetail();
  renderEmotionStops();
  renderEmotionActive(false);
  startQuoteAutoRotation();
  syncFilterUI();
  st.renderSearchResults(data.search || {});

  updateFrame(performance.now());
  st.rafId = requestAnimationFrame(updateFrame);
  parentElement.__numinous = st;

  return () => {
    if (!parentElement.isConnected) {
      st.destroyed = true;
      if (st.rafId) cancelAnimationFrame(st.rafId);
      if (st.quoteTimer) clearInterval(st.quoteTimer);
      if (st.quoteFadeTimer) clearTimeout(st.quoteFadeTimer);
      window.removeEventListener("resize", onResize);
    }
  };
}
