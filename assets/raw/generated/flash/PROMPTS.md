# Old School Flash — Prompts & Qualitätsnotizen

Stil: **Old School Flash** (American Traditional Tattoo Flash — kräftige, gleichmäßige schwarze Konturen, Whip-/Punktschattierung, sehr begrenzte Palette aus Schwarz, Creme, Pink, Rot und Türkis; schwarzes Lockenfell mit cremefarbenen Lockenlinien; pinkes Halstuch am türkisen Halsband; schmale cremefarbene Sticker-Kontur; keine losen Deko-Elemente; Hintergrund flach `#00FF00`).

> **Status / Quota-Abbruch:** Nach den 3 Master-Kandidaten für `idle` wurde beim ersten Folgeversuch (`blink`) sowie beim Verfeinerungsversuch von `idle-v3` das Nano-Banana-Quota-Limit erreicht (`RESOURCE_EXHAUSTED`, HTTP 429: *„You have exhausted your capacity on this model. Your quota will reset after 4h57m5s.“*). Gemäß `docs/briefs/images.md` wurde die Generierung dort sauber gestoppt.

---

## Erzeugte Dateien

### 1. `idle.png` (ausgewählter Master — ursprünglich Kandidat `idle-v1`)

- **Datei:** `assets/raw/generated/flash/idle.png` (1024×1024, PNG-Konvertierung aus Nano-Banana-Rohdatei ohne Skalierung/Freistellung)
- **Input-Bilder:**
  - `assets/raw/photos/03-sofa-portrait.png` (Gesicht, Fell, Ausdruck; Mensch/iPad links explizit ignoriert)
  - `assets/raw/photos/01-weihnachtsbank.png` (sitzende Körper- und Beinproportionen)
- **Exakter Prompt:**
  ```text
  Generate a single square (1:1) illustration.
  REFERENCE IMAGES:
  1. Primary face, fur, and expression reference: 03-sofa-portrait.png (COMPLETELY IGNORE the human, iPad, sofa, and blanket on the left — depict ONLY the black Standard Poodle on the right).
  2. Sitting body & leg proportions reference: 01-weihnachtsbank.png

  SUBJECT (must unmistakably be THIS specific dog, NOT a generic show poodle):
  - Full-body Standard Poodle (Königspudel) sitting upright, facing directly forward (frontal view), calm idle pose, mouth closed, looking straight into the camera with a serious, soulful, slightly deadpan gaze.
  - Huge, round, wild tousled curly black topknot (Schopf) that merges seamlessly into long, wide, thick fluffy drooping ears, creating one big shaggy curly silhouette around the head just like in photo 03.
  - Long, sturdy muzzle WITH full curly beard/mustache fur around the snout (NOT shaved clean), and a large wide black nose.
  - Relatively small, almond-shaped, dark brown eyes set noticeably wide apart, soulful serious expression matching photo 03.
  - Slender, long, uniformly curly black front and hind legs sitting neatly upright. Strictly NO show-poodle cut, NO pompons, NO shaved ankles.
  - Wearing his turquoise collar (with silver metal D-ring visible at front) AND a vibrant hot-pink (#FF4F9A) triangle bandana/neckerchief worn over the turquoise collar (both the pink bandana and the turquoise collar with ring clearly visible).

  ART STYLE — "Old School Flash" (American Traditional Tattoo Flash):
  - Classic American Traditional tattoo flash illustration.
  - Bold, crisp, clean black ink outlines of uniform line weight.
  - Traditional whip-shading and dot/stipple shading (Punktschattierung).
  - Very limited classic palette: Tattoo Black, warm vintage Cream (#F5EAD6), vibrant Pink (#FF4F9A) for the bandana, tiny accents of Tattoo Red (optional subtle detail/shading warmth) and subtle warm dark-reddish-brown sun-bleached hints on ear tips and muzzle beard, plus Turquoise (#3AC7C9) for the collar. NO green anywhere on the dog or collar.
  - The dog's fur is black with crisp, stylized cream-colored (#F5EAD6) curly contour/highlight lines inside the black fur so the dense curly texture reads super clearly even when scaled down to 160px height.
  - Wrap the entire outer silhouette of the dog in a clean, narrow, uniform cream-colored (#F5EAD6) die-cut sticker outline/border so the figure stands out sharply on both dark and light websites.
  - Strictly NO loose decorative elements around the dog (no roses, no stars, no banners, no sparkles, no frames).

  COMPOSITION & TECHNICAL FORMAT:
  - Square 1:1 aspect ratio.
  - Whole sitting dog fully visible from top of curly head to bottom of paws, centered horizontally, sitting on a clean horizontal baseline, with roughly 8% empty margin on all four sides (nothing cut off).
  - Background: 100% solid, completely flat pure chroma-key green (#00FF00). NO ground shadow, NO drop shadow, NO floor, NO gradient, NO texture.
  - NO text, NO watermark, NO speech bubble.
  - Bold, uncluttered readability at 160px height.
  ```
- **Auswahlbegründung & ehrliche Qualitätsnotiz:**
  - **Stärken:** Sehr hohe Ähnlichkeit zu `03-sofa-portrait.png` — großer zerzauster Schopf + breite flauschige Hängeohren als geschlossene Silhouette, rotbraun ausgeblichene Ohrspitzen und Schnauzenbart, weit auseinanderstehende ernste dunkelbraune Augen, schlanke gleichmäßig gelockte Beine ohne Show-Schur. Cremefarbene Lockenlinien und Sticker-Kontur sehr sauber, flacher `#00FF00`-Hintergrund, pinkes Halstuch ohne kleinteiliges Muster (bleibt bei 160 px optimal lesbar) und symmetrisch (minimiert Drift über Folgeposen).
  - **Schwächen:**
    - Oberer und unterer Rand betragen nur ca. 4–5 % statt der angepeilten ~8 % (nichts abgeschnitten, aber knapper als gewünscht).
    - Das schmale blaue Unterband unter dem türkisen Halsband (aus `common.md`) fehlt — es ist nur das türkise Halsband mit Metallring plus das darunter hängende pinke Halstuch zu sehen.
    - Das pinke Halstuch hängt unterhalb des türkisen Halsbands statt es zu überdecken; so bleiben zwar beide Elemente klar sichtbar, das weicht aber minimal von wörtlich „über dem türkisen Halsband“ ab.
    - Die Schnauze wirkt frontal minimal kompakter/weicher als die lange markante Schnauze in Foto 02/03; typisch für direkte Frontalansicht.

---

### 2. `candidates/idle-v2.png` (verworfen)

- **Datei:** `assets/raw/generated/flash/candidates/idle-v2.png` (1024×1024)
- **Input-Bilder:**
  - `assets/raw/photos/03-sofa-portrait.png`
  - `assets/raw/photos/05-wald-baumstamm.png`
- **Exakter Prompt:**
  ```text
  Generate a single square (1:1) illustration.
  REFERENCE IMAGES:
  1. Primary face, fur, and expression reference: 03-sofa-portrait.png (COMPLETELY IGNORE the human, iPad, and furniture on the left — depict ONLY the black Standard Poodle on the right).
  2. Full-body proportions reference: 05-wald-baumstamm.png (for lean athletic Standard Poodle build and uniform curly legs without pompons — but depict him sitting calmly with mouth CLOSED, NOT panting).

  SUBJECT (must unmistakably be THIS exact dog, NOT a generic poodle):
  - Full-body black Standard Poodle sitting upright squarely facing the viewer (frontal view), calm neutral idle pose, mouth closed, looking directly forward with his iconic serious, soulful, subtly judging wide-set eyes from photo 03.
  - Iconic shaggy silhouette from photo 03: big round tousled curly topknot seamlessly connected to long, broad, fluffy drooping curly ears.
  - Long sturdy snout covered in scruffy curly beard and mustache fur (NOT shaved!), large wide black nose.
  - Relatively small, dark brown, almond-shaped eyes set wide apart — very clear and expressive so they remain readable at 160px height.
  - Long slender sitting front legs and tucked hind legs with even, dense curly black fur all the way to the paws (NO show-cut pompons).
  - Accessories: his turquoise collar with silver metal ring at the neck, with a bold hot-pink (#FF4F9A) classic bandana tied over the turquoise collar so both the turquoise collar band/ring and the pink triangular bandana are clearly visible and clean.

  ART STYLE — "Old School Flash" (American Traditional Tattoo Flash Mascot):
  - Bold American Traditional tattoo flash style, slightly punchy and iconic for crystal-clear mascot readability at 160px height.
  - Heavy, uniform, super-clean black ink outlines.
  - Classic whip-shading / stipple dot shading inside the colors and folds.
  - Strictly limited palette: deep Black, warm Cream (#F5EAD6), Hot Pink (#FF4F9A), subtle Tattoo Red accents (e.g. crisp classic dot/paisley stitch or shading warmth on the pink bandana, plus subtle russet-reddish highlights on muzzle beard and ear tips), and Turquoise (#3AC7C9). ZERO green inside the dog or accessories.
  - Black curly fur defined clearly using bold, stylized warm-cream (#F5EAD6) curl lines so the curly volume never turns into a black blob.
  - Narrow, even, crisp warm-cream (#F5EAD6) sticker contour around the entire outer silhouette of the sitting dog so it works on both dark and light backgrounds.
  - NO loose decorative elements around the figure (no roses, no stars, no sparkles, no flash ornaments).

  COMPOSITION & TECHNICAL FORMAT:
  - Square 1:1 image.
  - Full sitting dog centered, clean level baseline, approx. 8% margin all around on top, bottom, left, right. Nothing cropped.
  - Background: 100% solid uniform flat chroma-key green (#00FF00) — NO shadow, NO ground, NO gradient, NO vignette.
  - NO text, NO watermark, NO speech bubble.
  ```
- **Ehrliche Qualitätsnotiz (Verwurfsgrund):**
  - Sehr starker Flash-Look, aber das kleinteilige Paisley-Muster auf dem pinken Halstuch läuft bei 160 px Höhe zusammen, die Schopfspitzen wirken etwas stacheliger als der weiche Lockenschopf auf Foto 03, und die rotbraunen Ohrspitzen fehlen.

---

### 3. `candidates/idle-v3.png` (verworfen)

- **Datei:** `assets/raw/generated/flash/candidates/idle-v3.png` (1024×1024)
- **Input-Bilder:**
  - `assets/raw/photos/03-sofa-portrait.png`
  - `assets/raw/photos/01-weihnachtsbank.png`
- **Exakter Prompt:**
  ```text
  Generate a single square (1:1) illustration.
  REFERENCE IMAGES:
  1. Primary face & portrait reference: 03-sofa-portrait.png (COMPLETELY IGNORE the person and iPad on the left — depict ONLY the black Standard Poodle on the right).
  2. Sitting reference: 01-weihnachtsbank.png

  SUBJECT (maximum likeness to THIS exact dog from photo 03):
  - Authentic portrait-faithful full-body sitting illustration of THIS black Standard Poodle facing front, sitting tall and calm, mouth closed, head very slightly poised with his unmistakable deadpan, soulful, wide-set dark brown almond eyes looking right at the viewer.
  - Capture his exact unruly, asymmetrical big round curly afro-like topknot merging into thick, long, wide shaggy drooping ears (the exact silhouette of photo 03).
  - Long substantial furry muzzle with his characteristic shaggy brownish-black mustache and chin beard (NO shaved poodle snout!) and large broad black nose.
  - Lean, tall sitting Standard Poodle body with long slender straight front legs and tucked hind paws, covered in uniform tight black curls from chest to toes (NO show-cut pompons).
  - Turquoise collar with silver metal ring around his neck, and a vibrant hot-pink (#FF4F9A) neckerchief/bandana draped cleanly over the turquoise collar (both clearly visible).

  ART STYLE — "Old School Flash" (Vintage American Traditional Tattoo Flash):
  - Traditional Sailor Jerry / Old School tattoo flash illustration with clean, bold, uniform-weight black ink outlines.
  - Visible traditional black whip-shading and stipple/dot shading.
  - Strictly limited palette: Tattoo Black, warm Parchment Cream (#F5EAD6), Hot Pink (#FF4F9A), subtle Tattoo Red (classic warm accent in bandana/beard tips), and Turquoise (#3AC7C9). NO green anywhere in the subject.
  - Black fur rendered with crisp, graphic warm-cream (#F5EAD6) curly linework throughout the head, ears, chest, and legs so every curl mass reads cleanly even at 160px tall.
  - Thin, crisp, uniform warm-cream (#F5EAD6) die-cut sticker border following the entire outer edge of the sitting dog.
  - Strictly NO surrounding decorations (no roses, no stars, no banners, no floating shapes).

  COMPOSITION & TECHNICAL FORMAT:
  - Square 1:1 ratio.
  - Complete sitting dog from top of topknot to bottom of paws, centered with ~8% solid margin on all four edges, nothing clipped.
  - Background: completely solid, flat, uniform chroma-key green (#00FF00) — NO shadow, NO floor, NO gradient.
  - NO text, NO watermark, NO speech bubble.
  ```
- **Ehrliche Qualitätsnotiz (Verwurfsgrund):**
  - Ebenfalls sehr starker Kandidat (besonders runde Schopflocken und starker Gesichtsausdruck). Knapp hinter `idle-v1` eingeordnet, weil die Ohr-Silhouette etwas schmaler ist, die rotbraunen Ohrspitzen fehlen und der seitlich abstehende Halstuch-Knoten bei Folgeposen (z. B. `wave`, `point`, `tattoo`) leicht inkonsistent springen kann.

---

## Abgebrochene / Fehlende Posen (Quota-Limit)

### 4. `blink.png` — fehlgeschlagen wegen Quota (HTTP 429)

- **Input-Bilder:** `assets/raw/generated/flash/idle.png` + `assets/raw/photos/03-sofa-portrait.png`
- **Versuchter Prompt:**
  ```text
  Edit the Master image to create the `blink` pose.
  INPUT IMAGES:
  1. MASTER image to edit: assets/raw/generated/flash/idle.png
  2. Face reference: assets/raw/photos/03-sofa-portrait.png

  EDIT INSTRUCTIONS:
  - Keep EVERY pixel of the dog's pose, silhouette, exact size, position, baseline, curly fur, cream curl lines, reddish-brown beard/ear tips, turquoise collar with silver D-ring, hot-pink triangle bandana, narrow cream sticker outline, and solid flat #00FF00 chroma-key green background IDENTICAL to the Master image idle.png.
  - The ONLY change: BOTH eyes are peacefully/calmly CLOSED (simple clean curved closed eyelids in the exact same Old School Tattoo Flash black-and-cream linework, calm neutral blink expression).
  - Mouth remains CLOSED, identical to idle.png.
  - Square 1:1, same margins, solid flat #00FF00 green background, no shadow, no text, no extra decorations.
  ```
- **Fehler:** `RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 4h57m5s.`

### Noch ausstehende Posen (11 von 12, nach Quota-Reset als Bearbeitung von `idle.png` + `03-sofa-portrait.png` erzeugen):
2. `blink.png` — identisch zu `idle.png`, nur Augen geschlossen
3. `talk.png` — identisch zu `idle.png`, nur Maul leicht offen
4. `judge.png` — vorwurfsvoller Blick aus `02-gelber-regenmantel.png` (Augen nach oben, Augenweiß sichtbar; `02` zusätzlich als Input mitgeben)
5. `happy.png` — Maul offen, Zunge hängt raus wie in `05-wald-baumstamm.png` (`05` zusätzlich als Input mitgeben)
6. `wave.png` — eine Vorderpfote winkend gehoben
7. `think.png` — Kopf schief, Pfote am Kinn, Blick nach oben zur Seite
8. `point.png` — zeigt mit einer Vorderpfote nach (Bild-)links, Blick dorthin
9. `tattoo.png` — hält eine klassische Spulen-Tätowiermaschine in der Pfote
10. `sleep.png` — eingerollt oder im Sitzen eingenickt, Augen zu
11. `alert.png` — überrascht, Ohren hoch, Augen groß
12. `raincoat.png` — trägt den gelben Regenmantel mit schwarz-weiß gestreiftem Innenfutter aus `02-gelber-regenmantel.png` (`02` zusätzlich als Input; pinkes Halstuch/türkises Halsband am Halsansatz konsistent halten)
