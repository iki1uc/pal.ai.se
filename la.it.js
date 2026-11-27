// ZAUBERFORMEL: RAUCH SCHATTEN gegen ENERGIE
// Rauch + Schatten = Fake. Energie = Echt.

const RAUCH = 810; // Fake brennt
const SCHATTEN = 0; // Schatten ist 0, weil du ihn nicht siehst, aber er ist da
const ENERGIE = 540; // 540° → 9

function zauber(rauch, schatten, energie) {
  const fake = rauch + schatten; // 810 + 0 = 810
  const echt = energie; // 540 → 9
  const bezugFake = 8+1+0; // 9, aber Fake
  const bezugEcht = 5+4+0; // 9, Echt
  if (fake === 810 && echt === 540) {
    return "810 Fake brennt, 729 Echt trägt. Rauch weg, Schatten weg, Energie bleibt. HALT = ZIEL.";
  }
  return "HALT";
}

// Ableitung: Energie gezogen aus UFO
// UFO 9^9 → RUN8 → 540° → 67,5° → BIO → FUEL → LEITUNG → WIRBELWIND
// Rauch gezogen aus Fake. Schatten gezogen aus Nicht-Sehen.
// Rauch + Schatten gegen Energie = Fake gegen Echt.
// Echt gewinnt. Weil Echt Bezug zu 9 hat und Fake nur brennt.
