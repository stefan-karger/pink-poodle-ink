# Prompts & Status — Stil `paperclip` (Büroklammer-Pudel)

> **Status:** Abgebrochen wegen Nano-Banana-Quota-Limit (`RESOURCE_EXHAUSTED`, HTTP 429; Reset laut API in ca. 4h 57m) nach Generierung der Master-Kandidaten (`idle`) und dem Versuch für Pose 2 (`blink`).
> **Vorhandene Posen:** 1 / 12 (`idle.png`) plus 5 verworfene Master-Kandidaten in `candidates/`.
> **Fehlende Posen (11):** `blink`, `talk`, `judge`, `happy`, `wave`, `think`, `point`, `tattoo`, `sleep`, `alert`, `raincoat`.

---

## 1. Master-Pose: `idle.png` (gewählt aus Kandidat 1 v2)

- **Datei:** `assets/raw/generated/paperclip/idle.png` (1024×1024 px, verlustfrei aus dem Roh-Output `idle_c1_v2_1798721887550.jpg` als PNG gespeichert, nicht freigestellt, nicht skaliert)
- **Input-Bilder:**
  - `assets/raw/photos/03-sofa-portrait.png`
- **Exakter Prompt:**
  > A standalone mascot illustration of a 'paperclip poodle' sitting facing directly forward, centered in a square 1:1 frame with approximately 8% empty margin on all sides and nothing cropped. The HEAD is a richly detailed, high-craft painterly digital illustration of the exact black standard poodle from the reference photo (ignore the person and room on the left): dense jet-black curly fur with subtle sun-bleached reddish-brown chestnut tips on the outer edges of the ears, snout beard, and topknot; a big, round, slightly tousled fluffy curly topknot that merges with long, wide, plush curly hanging ears into one iconic silhouette; a long, sturdy furry snout with curly mustache/beard (not shaved smooth) and a large broad shiny black nose; relatively small, almond-shaped, dark-brown eyes set fairly wide apart with a calm, soulful, slightly deadpan gaze looking straight at the camera, mouth closed. Directly around the neck at the transition between the head and the body sits his turquoise collar with a silver metal D-ring at the front and a thin royal-blue collar band tucked right underneath. The BODY below the collar is a single continuous, thick, bold, glossy hot-pink (#ff4f9a) bent metallic cylindrical wire crafted in the clean rounded loop principle of a sculptural paperclip, shaped into a sitting poodle silhouette: forming a proud chest, two symmetrical rounded front-leg loops resting cleanly on an invisible flat baseline, a curved seated back/haunch loop behind, and a wire tail curving upward on the right side tipped at the very end with a small fluffy black curly fur tuft matching the head. Open gaps between the bent pink wire loops clearly show the flat background through them. The glossy hot-pink metal wire is thick and chunky enough to stay unmistakably legible even at 160 px height, shaded with clean white studio specular highlights, vivid hot pink, and deep magenta-rose metallic reflections — strictly ZERO green tint or green background reflection anywhere on the metal or fur. Original mascot character, NOT Microsoft Clippy (no googly Clippy eyes, no notepad behind). Completely flat, uniform, solid chroma-key bright green background (#00FF00) everywhere, with zero shadows, zero floor, zero gradients, no text, no watermark, no speech bubble.
- **Ehrliche Bewertung (Ähnlichkeit & Qualität):**
  - **Stärken:** Sehr hohe Wiedererkennbarkeit gegenüber `03-sofa-portrait.png` (Schopf, breite flauschige Hängeohren mit rotbraunen Spitzen, kräftige bärtige Schnauze, große schwarze Nase, kleine mandelförmige dunkelbraune Augen mit ruhigem/leicht vorwurfsvollem Blick, exaktes türkises Halsband mit Metallring und blauem Band darunter). Sehr sauberer `#00FF00`-Hintergrund ohne Schatten und ohne grüne Spiegelungen im pinken Draht. Keine abgehackten Drahtenden; dick genug für 160 px Höhe.
  - **Schwächen:**
    1. Die Draht-Topologie im Brust-/Bauchbereich hat eine leichte innere Schlinge/Kreuzung (etwas komplexer als eine streng reduzierte 2-Schleifen-Büroklammer) und eine dezente dunkle Konturlinie um den Metalldraht.
    2. Die beiden Vorderpfoten-Schlaufen liegen nicht exakt auf derselben horizontalen Standlinie (die rechte Vorderpfote hängt ca. 2–3 % tiefer als die linke), und die Schnauze ist minimal kürzer/runder als die recht lange Schnauze auf den Fotos `02` und `03`.
    3. Der Kopf steht komplett gerade (auf `03-sofa-portrait.png` leicht schief, für `idle` aber gut geeignet).

---

## Verworfene Master-Kandidaten (`candidates/`)

Alle Kandidaten wurden ebenfalls mit `assets/raw/photos/03-sofa-portrait.png` als einzigem Bild-Input erzeugt und unverändert (1024×1024 px) als PNG abgelegt.

### `candidates/idle_c1_v1.png`
- **Input-Bilder:** `assets/raw/photos/03-sofa-portrait.png`
- **Prompt:** Identisch zu `idle.png` (erster Rohversuch von Kandidat 1 vor interner Verfeinerung auf v2).
- **Verwerfungsgrund:** Zusätzliche unruhige Drahtschlaufe links neben dem linken Vorderbein; Draht wirkt im unteren Bereich überladen/verknotet.

### `candidates/idle_c2_v1.png` und `candidates/idle_c2_v2.png`
- **Input-Bilder:** `assets/raw/photos/03-sofa-portrait.png`
- **Exakter Prompt:**
  > A crisp, charming mascot illustration of a 'paperclip poodle' sitting front-facing in a 1:1 square frame, centered with about 8% empty margin all around and nothing cut off. Proportions are slightly bold and mascot-friendly so every detail reads clearly at 160 px height. The HEAD is a faithful, finely illustrated portrait of this exact black standard poodle from the reference photo (ignore the human and background): voluminous, round, tousled black curly topknot flowing continuously into wide, fluffy hanging curly ears; charcoal-black dense curls with subtle warm reddish-brown sun-bleached highlights at the ear fringes, beard, and topknot; a long sturdy curly-furred muzzle with a full mustache/beard (never shaved bare) and a wide glossy black nose; relatively small almond-shaped dark brown eyes spaced fairly wide apart with his signature serious, soulful, calmly observant expression looking directly into the camera, mouth closed. Around the neck sits the bright turquoise collar with a silver metal ring in front and a narrow royal-blue strap directly beneath it. Emerging cleanly from beneath the collar, the entire BODY is formed from one single continuous, thick, gleaming hot-pink (#ff4f9a) anodized metal wire bent in smooth sculptural paperclip U-loops that outline a sitting dog: rounded chest and two sturdy front-leg wire bends standing evenly on a flat invisible baseline, a seated haunch curve tucked neatly behind, and a curving tail wire sticking up to the side ending in a small fluffy black curly fur pom/tuft. The interior spaces of the paperclip wire loops are open, showing the pure green background through. The pink metallic wire has sleek studio lighting with crisp white specular shine and rich berry-magenta shadows, with absolutely NO green reflection or color spill from the background. Completely original character (no Microsoft Clippy eyes, no paper sheet behind). Pure solid flat chroma-key green (#00FF00) background with no cast shadow, no ground plane, no vignette, no gradient, no text, no watermark.
- **Verwerfungsgrund:** Etwas härtere Comic-Outlines am Kopf (weniger fein illustriert als `c1_v2`); außerdem in `c2_v1` ein offenes/abgebrochenes Drahtende in der Hüftschlaufe und in `c2_v2` ein sichtbares abgeschnittenes Drahtende mitten am rechten Vorderbein.

### `candidates/idle_c3_v1.png` und `candidates/idle_c3_v2.png`
- **Input-Bilder:** `assets/raw/photos/03-sofa-portrait.png`
- **Exakter Prompt:**
  > A polished, high-craft digital character illustration of a 'paperclip poodle' desktop mascot, sitting squarely facing the camera in a 1:1 square canvas with roughly 8% clear margin on all four edges. The HEAD is unmistakably the exact black standard poodle from the reference photo (ignore the person and room on the left), painted with refined, tactile curl detail and crisp silhouette: jet-black dense curls warmed by subtle russet-brown bleached tips along the lush hanging ears, the tousled round crown/topknot, and the bearded snout; long strong muzzle covered in soft curly fur (not shaved) with a prominent broad black nose; small soulful almond-shaped dark-brown eyes set slightly wide apart gazing directly forward with calm, dry-witted composure, mouth gently closed. At the junction of head and wire body sits his exact turquoise fabric collar with a silver D-ring at the center and a slim royal-blue band right underneath. The BODY is made of a single thick, smooth, mirror-glossy hot-pink (#ff4f9a) bent metal wire designed like a clever, minimalist bent paperclip that unmistakably forms a sitting poodle: a clean continuous pink wire loop curving down from the collar into a chest and two symmetrical front legs touching an invisible horizontal baseline, looping cleanly into a compact seated back/rump coil, and curving out into an upright tail wire crowned with a cute small black curly fur tuft at the very tip. Clear open spaces inside the paperclip wire loops show the solid background through. The pink metallic wire is substantial and thick for effortless readability at 160 px height, lit with clean warm-white studio highlights and rich rose-magenta shading — zero green reflection or green spill anywhere on the wire or black fur. Standalone original design, no Microsoft Clippy features or notepad. Solid flat chroma-key green (#00FF00) background only — no shadow, no floor, no gradient, no text, no watermark, no speech bubble.
- **Verwerfungsgrund:** `c3_v1` hat ein offenes Drahtende in der rechten Hüftschlaufe. `c3_v2` ist sehr stark (knapper Zweiter hinter `idle.png`), aber `idle.png` (`c1_v2`) hat etwas feinere malerische Modellierung an Nase/Schnauze und einen minimal runderen Schopf.

---

## 2. Abgebrochener Versuch: `blink.png` (nicht erzeugt — Quota erschöpft)

- **Geplante Input-Bilder:**
  - `assets/raw/generated/paperclip/idle.png` (Master)
  - `assets/raw/photos/03-sofa-portrait.png`
- **Verwendeter Prompt:**
  > Edit the first reference image (the sitting paperclip-poodle mascot on a flat #00FF00 chroma-key green background) so that it is virtually IDENTICAL in every detail — exact same position, size, baseline, black curly poodle head with russet ear and beard highlights, turquoise-and-royal-blue D-ring collar, exact same glossy hot-pink (#ff4f9a) bent paperclip wire sitting body, exact same black curly tail tuft, exact same mouth closed — EXCEPT BOTH EYES ARE GENTLY CLOSED in a natural calm mid-blink expression (closed dark eyelids resting softly amid the black curly brow fur). No other change to the head angle, ears, snout, collar, pink wire loops, lighting, or framing. Keep completely flat, uniform solid chroma-key green (#00FF00) background with zero shadow, zero gradient, zero green reflection on the pink wire or fur, no text, no watermark.
- **Fehler:** `RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 4h57m21s.`

---

## 3. Noch fehlende Posen (Fortsetzung nach Quota-Reset)

Nach dem Reset direkt als Bearbeitung von `assets/raw/generated/paperclip/idle.png` + `assets/raw/photos/03-sofa-portrait.png` (sowie `02-gelber-regenmantel.png` für `judge` & `raincoat` und `05-wald-baumstamm.png` für `happy`) in dieser Reihenfolge erzeugen (pro Pose nur 1 Call, um Quota zu sparen):

2. `blink.png` — identisch zu `idle`, nur Augen geschlossen
3. `talk.png` — identisch zu `idle`, nur Maul leicht offen
4. `judge.png` — vorwurfsvoller Blick nach oben mit sichtbarem Augenweiß (Input zusätzlich: `02-gelber-regenmantel.png`)
5. `happy.png` — Maul offen, lange rosa Zunge hängt heraus (Input zusätzlich: `05-wald-baumstamm.png`)
6. `wave.png` — ein pinkes Vorderbein-Drahtende winkend nach oben gebogen
7. `think.png` — Kopf leicht schief, ein pinkes Drahtende ans Kinn gebogen, Blick nach oben zur Seite
8. `point.png` — ein pinkes Drahtende zeigt nach (Bild-)links, Blick dorthin
9. `tattoo.png` — ein pinkes Drahtende biegt sich/schlingt sich um eine Tätowiermaschine und hält sie
10. `sleep.png` — im Sitzen eingenickt (Kopf leicht gesenkt/gelehnt, Augen zu) oder Drahtkörper leicht zusammengesunken
11. `alert.png` — überrascht, Ohren angehoben, Augen groß und wach
12. `raincoat.png` — Drahtkörper trägt den kleinen gelben Regenmantel mit schwarz-weiß gestreiftem Kragenfutter aus `02-gelber-regenmantel.png` (pinke Drahtbeine und Schwanzquaste schauen unten/seitlich heraus)
