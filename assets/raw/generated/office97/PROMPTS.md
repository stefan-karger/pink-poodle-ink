# PROMPTS — Stil `office97` ("Office 97 Assistent")

**Status:** Teilweise abgeschlossen — nach Erzeugung des Masters (`idle.png`) und 4 verworfener Kandidaten wurde das Image-Generation-Quota-Limit erreicht (`ResourceExhausted`, HTTP 429: *"You have exhausted your capacity on this model. Your quota will reset after 4h56m32s."*). Gemäß `docs/briefs/images.md` wurde beim Quota-Limit sofort gestoppt und kein Ersatz aus SVG/Code erzeugt.

**Hinweis zum Dateiformat:** Das Bildgenerierungs-Werkzeug (Nano Banana) schreibt Rohdateien als `1024x1024` `.jpg` in das Artefaktverzeichnis. Die Dateien wurden verlustfrei (unveränderte Pixel, ohne Skalierung, Zuschnitt oder Freistellung) als `.png` im Zielordner gespeichert.

---

## Erzeugte Master-Pose

### 1. `idle.png` (ausgewählter Master, Entstehung aus `idle-v3-office97`)

- **Datei:** `assets/raw/generated/office97/idle.png` (`1024x1024`)
- **Input-Bilder:**
  1. `assets/raw/generated/office97/candidates/idle-v3-refined.png` (Zwischenstand aus `03-sofa-portrait.png`, `01-weihnachtsbank.png`, `05-wald-baumstamm.png`)
  2. `assets/raw/photos/03-sofa-portrait.png`
- **Exakter Prompt:**

```text
Edit the first image while keeping the exact sitting pose, composition, ~8% margins, collar (aqua-cyan strap, thin royal-blue strap underneath, silver ring, vivid hot-pink #ff4f9a round dangling tag), and pure flat #00FF00 chroma-key green background identical, refining only the style and readability for a 160px 1997 Office 97 pre-rendered CGI/cartoon sprite:
- Keep the exact dog likeness from 03-sofa-portrait.png: huge tousled black curly topknot merging seamlessly with long broad curly ears, sturdy curly-furred snout with subtle warm reddish-brown sun-bleached mustache/beard and ear-tip highlights, and small-to-medium wide-set almond dark brown eyes with a calm, dry, gently skeptical gaze.
- Make the Clippy-style cartoon eyebrows more prominent and immediately readable at small 160px sprite size: slightly thicker, clearly separated from the curls by crisp dark ink contours and a cool blue-gray 90s CGI highlight along the top edge of each brow (one brow noticeably raised in a dry helpful arch, the other relaxed).
- Push the authentic 1997 pre-rendered CGI/cartoon sprite rendering: simplify the small curls into slightly larger, bolder, shiny puffy curl clusters with crisper cool blue-gray specular highlights and a clean dark outer sprite contour line with hard un-feathered edges against the #00FF00 background.
- Keep 100% solid flat #00FF00 chroma-key green background ONLY, zero shadow, zero ground, zero green tint on the dog or collar, zero text.
```

- **Ehrliche Einschätzung (Ähnlichkeit, Stil & Schwächen):**
  - **Stärken:** Beste Wiedererkennbarkeit gegenüber `03-sofa-portrait.png` (lange kräftige behaarte Schnauze, rotbraun ausgeblichener Schnauzenbart und Ohrspitzen, weit auseinanderstehende mandelförmige dunkelbraune Augen, trocken-skeptischer Blick). Sehr gut lesbare asymmetrische Clippy-Augenbrauen mit blaugrauem Glanz, klare dunkle Außenkontur, blaugraue Glanzlichter auf den Lockenbüscheln, exakt stimmiges Halsband (türkises Band + dünnes blaues Band darunter + Metallring + kleiner pinker Anhänger), sauberer `#00FF00`-Chroma-Key ohne Schatten und ~8 % Rand rundum.
  - **Schwächen:**
    1. Der Stil wirkt noch etwas mehr nach glatter 2D-Cartoon-Illustration als nach echtem, leicht pixelig-harten 90er-Pre-Rendered-CGI-Sprite (Office-97-Ära wie Rover/Clippy).
    2. Die Ohren fallen etwas zu wellig-strähnig statt genauso dicht lockig wie der Schopf, sodass Schopf und Ohren nicht ganz so nahtlos als ein großer zerzauster Locken-Helm verschmelzen wie auf `03-sofa-portrait.png`.
    3. Die Vorderbeine sind leicht stämmiger als die sehr schlanken Königspudel-Beine in `01-weihnachtsbank.png` und `05-wald-baumstamm.png`.

---

## Verworfene Kandidaten (`candidates/`)

### `candidates/idle-v1.png`

- **Input-Bilder:**
  1. `assets/raw/photos/03-sofa-portrait.png`
  2. `assets/raw/photos/01-weihnachtsbank.png`
  3. `assets/raw/photos/05-wald-baumstamm.png`
- **Exakter Prompt:**

```text
A charming, original late-1990s Microsoft Office 97 desktop assistant character (in the glossy 3D-cartoon sprite spirit of 1997 Office Assistants like Rover, with NO Microsoft logo and NO paperclip), faithfully modeled after the exact black Standard Poodle (Königspudel) in the first reference photo (03-sofa-portrait.png — depicting ONLY the dog, completely ignoring the human, tablet, and sofa) with full-body proportions matching the second and third reference photos.

Character Likeness:
- Full-body black Standard Poodle sitting upright and facing straight frontally at the camera in a calm idle pose, mouth closed, slender straight front legs with front paws resting neatly together on an invisible horizontal baseline, hind paws tucked neatly at the sides.
- Natural uniform tight curly black fur all the way down the slender legs to the paws (NO show-cut pompons, NO shaved face, NO shaved ankles).
- Huge, round, slightly scruffy curly topknot (afro-like crest) blending almost seamlessly into long, wide, fluffy hanging curly ears, forming one iconic wide helmet-like silhouette around the head.
- Long, sturdy muzzle covered in curly fur with a prominent warm reddish-brown sun-bleached mustache/beard around a large, broad, glossy black nose; subtle warm reddish-brown sun-bleached tips on the ear edges and topknot.
- Relatively small, wide-set, almond-shaped dark brown soulful eyes with a calm, deadpan, slightly skeptical gaze looking straight forward at the viewer.
- Floating/perched directly above his real eyes are big, expressive, chunky Clippy-style dark cartoon eyebrows (one slightly raised, inquisitive yet dry and deadpan) that clearly read as a classic 1997 Office Assistant trait.
- Around his neck: a bright sky-turquoise/cyan collar (strictly cyan-blue with zero green tint) with a thin royal-blue band directly underneath it, a shiny silver metal D-ring in front, and a small bright hot-pink (#ff4f9a) round pendant tag hanging from the silver ring.
- Fur color is black with cool blue-gray glossy highlights and the subtle warm reddish-brown tips on the mustache, ear edges, and topknot; NEVER make the fur pink (pink appears ONLY on the small round collar tag).

Art Style (Late-1990s Windows 95/98 & Office 97 Assistant Sprite):
- Glossy, simple late-1990s CGI/cartoon rendering with a crisp dark outer contour/outline around the entire silhouette and major forms.
- Limited retro color palette, crisp slightly hard-edged sprite silhouette, clearly defined simplified glossy curly fur tufts with cool blue-gray specular highlights so the black coat has strong 3D form and readability even at 160 pixels tall.

Composition & Background (STRICT):
- 1:1 square canvas, centered full-body sitting dog with approximately 8% empty margin on all four sides (top, bottom, left, right), nothing cropped.
- Background is 100% solid, flat, uniform pure chroma-key green (#00FF00) from edge to edge: NO drop shadow, NO ground shadow, NO floor, NO gradient, NO vignette, and NO green color spill or reflection anywhere on the dog's fur, collar, or outlines.
- NO text, NO watermark, NO speech bubble, NO UI elements.
```

- **Warum verworfen:** Gute schlanke Proportionen und sympathisch skeptische Braue, aber die Augenbrauen verschmelzen farblich zu stark mit den Stirnlocken (schlechter lesbar bei 160 px), die Ohren sind zu glatt-wellig, und der Renderstil wirkt eher wie moderne Vektor-Illustration als wie Office 97.

---

### `candidates/idle-v2.png`

- **Input-Bilder:**
  1. `assets/raw/photos/03-sofa-portrait.png`
  2. `assets/raw/photos/01-weihnachtsbank.png`
  3. `assets/raw/photos/05-wald-baumstamm.png`
- **Exakter Prompt:**

```text
A 1:1 square character sprite of a 1997 desktop assistant (in the classic late-1990s early-CGI-to-2D cartoon sprite style of an unseen Microsoft Office 97 Assistant companion — strictly NO Microsoft logos, NO paperclip, NO text, NO watermarks, NO speech bubbles), faithfully caricatured from the specific black Standard Poodle shown in the reference photos (ignore the person and tablet on the left of the first photo; depict ONLY the dog).

CHARACTER LIKENESS (match the exact dog in the photos):
- Head & Hair: Black Standard Poodle with a very big, fluffy, rounded, messy crown/topknot and wide, long, bushy hanging curly ears that merge seamlessly with the topknot into one distinctive large rounded frame around his head, exactly like the first reference photo.
- Muzzle & Highlights: Long, strong, unshaved furry muzzle with a distinct warm chestnut/reddish-brown sun-bleached mustache and beard around a broad, glossy black nose; matching subtle warm reddish-brown sun-bleached highlights on the fluffy outer ear tips and the very top of his scruffy crown. Calm closed mouth (idle pose).
- Eyes & Eyebrows: Wide-set, almond-shaped, dark brown soulful eyes with crisp glossy catchlights, staring calmly straight forward into the camera with his trademark dry, dignified, slightly judgmental expression. Hovering just above his real eyes are big, bold, expressive Clippy-style cartoon eyebrows — thick, slightly arched/curved, sculpted dark charcoal-black with a cool blue-gray sheen.
- Body & Legs: Natural, athletic, slender sitting body in a full frontal sitting upright pose (front legs straight down, hind legs and paws neatly tucked beside his body, matching the sitting posture and natural uniform black curly legs and paws in the second and third photos). Uniform black curly fur all the way down his legs and feet — strictly NO show-poodle shaved muzzle, NO shaved paws, NO pompons. Fur stays black, never pink.
- Collar & Tag: Around his neck, a bright pure sky-cyan turquoise collar (NO greenish tint) with a shiny silver metal ring centered in front, a small bright hot-pink (#ff4f9a) round charm/tag hanging down from the silver ring, and a narrow cobalt-blue band tucked immediately underneath the turquoise collar, matching the collar layers in the first photo.

ART STYLE (Late-90s 3D-to-2D Cartoon Desktop Sprite):
- Classic 1997 early-CGI meets cartoon sprite rendering: smooth glossy Gouraud-shaded 3D volume, bold clean dark ink outline around the entire outer silhouette, slightly hard crisp retro sprite edges (not blurry, not modern photorealistic), limited punchy 90s color palette.
- Sculpt the curly black fur into distinct, chunky, stylized, readable overlapping curl clusters with cool blue-gray specular highlights so every tuft reads clearly even when scaled down to 160px height.

COMPOSITION & CHROMA-KEY BACKGROUND (STRICT):
- Whole dog sitting upright, facing squarely forward (strict frontal view), centered cleanly inside the 1:1 square frame with an even ~8% solid margin on all four sides (top, bottom, left, right) and nothing cropped or cut off.
- Completely uniform, flat, solid chroma-key bright green (#00FF00) background across the entire canvas behind him: NO floor plane, NO ground shadow, NO drop shadow, NO ambient occlusion, NO gradient, and NO green color spill onto his black fur or outline.
```

- **Warum verworfen:** Schöne breite Schopf-/Ohr-Silhouette und gut lesbare Clippy-Brauen, aber die symmetrisch nach innen gezogenen Brauen wirken eher traurig/besorgt statt trocken-skeptisch; der Körper wirkt etwas gedrungen („Doodle“-artig statt schlanker Königspudel) und das Fell hat kaum blaugraue Glanzlichter.

---

### `candidates/idle-v3-initial.png`

- **Input-Bilder:**
  1. `assets/raw/photos/03-sofa-portrait.png`
  2. `assets/raw/photos/01-weihnachtsbank.png`
  3. `assets/raw/photos/05-wald-baumstamm.png`
- **Exakter Prompt:**

```text
Create a single 1:1 square retro 1997 desktop assistant sprite (in the classic 1990s pre-rendered CGI/cartoon aesthetic of an Office 97 animated helper character, with NO Microsoft branding and NO paperclip), directly portraying ONLY the black Standard Poodle from the first reference photo (completely ignore the human, tablet, sofa, and backgrounds).

Exact Dog Likeness & Features:
- Black Standard Poodle sitting neatly upright, facing straight forward, mouth closed, calm idle pose.
- Huge, round, tousled curly black topknot and long, broad, fluffy hanging ears that visually merge with the topknot into one unmistakable big rounded curly silhouette framing his head.
- Long, sturdy curly-furred snout (NOT clean-shaven) with warm reddish-brown sun-bleached mustache and beard fur around a big wide glossy black nose, plus subtle faint reddish-brown sun-bleached highlights on the ear tips and crown curls.
- Small-to-medium wide-set almond dark brown eyes looking calmly straight ahead with a soulful, dry, gently skeptical expression.
- Prominent, expressive, big Clippy-style dark eyebrows positioned cleanly above his real eyes: thick, sculpted, slightly asymmetrical cartoon eyebrows (one slightly raised, one level) giving a classic dry, helpful 1997 assistant personality.
- Long, slim, uniformly curly black front legs and compact sitting black curly haunches (matching the natural athletic body and legs in the second and third reference photos) — zero show-cut pompons, no shaved ankles or shaved face.
- Collar matching the first reference photo: a bright aqua-cyan collar (blue-leaning sky turquoise, strictly NO green) layered over a thin royal-blue strap underneath, a metallic silver ring centered at the front, and a small vivid hot-pink (#ff4f9a) tag pendant dangling cleanly from the silver ring. The dog's fur remains black (with subtle dark-brown sun-bleached muzzle/ear tips and blue-gray specular highlights); vivid pink appears ONLY on the little dangling collar tag.

Art Style (1990s Pre-Rendered CGI/Cartoon Sprite):
- Shiny, simplified late-1990s CGI/cartoon sprite rendering with a clean, crisp dark outer contour line, hard un-feathered sprite edges (no soft glow or green fringe), and a limited 1990s color palette.
- Stylize the black curly fur as bold, readable, simplified puffy curl clusters with crisp blue-gray specular highlights so the silhouette, ears, snout, and legs read super clearly even when scaled down to 160px height.

Composition & Chroma Key (STRICT):
- Full dog sitting neatly, completely visible from top of curly crown to paws, centered in the 1:1 square frame with roughly 8% clean margin on all four sides, nothing cropped.
- 100% flat, uniform, solid #00FF00 pure chroma-key green background ONLY: zero cast shadow, zero ground plane, zero gradient, zero green bounce light or green tint anywhere on the dog, collar, or silver ring.
- Zero text, zero speech bubble, zero UI elements, zero watermarks.
```

- **Warum verworfen:** Gute glänzende Lockenbüschel, aber die großen Kulleraugen und der sehr runde Schopf machen ihn zu generisch/welpenhaft statt klar nach dem erwachsenen Hund aus `03-sofa-portrait.png`; kaum rotbraune Ohrspitzen und zu dunkle Brauen.

---

### `candidates/idle-v3-refined.png`

- **Input-Bilder:**
  1. `assets/raw/photos/03-sofa-portrait.png`
  2. `assets/raw/photos/01-weihnachtsbank.png`
  3. `assets/raw/photos/05-wald-baumstamm.png`
- **Exakter Prompt:**

```text
Create a single 1:1 square retro 1997 desktop assistant sprite in the authentic aesthetic of a classic Microsoft Office 97 animated helper (the exact shiny 1990s pre-rendered CGI/cartoon sprite family of Rover and Clippy, with NO Microsoft branding and NO paperclip), directly portraying ONLY the black Standard Poodle from 03-sofa-portrait.png (ignore the human and tablet completely).

Exact Dog Likeness (matching 03-sofa-portrait.png, NOT a generic show poodle):
- Full black Standard Poodle sitting neatly upright, facing straight ahead, mouth closed, calm idle pose.
- Huge, round, slightly tousled curly black topknot and long, broad, fluffy hanging curly ears that seamlessly merge into the topknot to form one continuous, unmistakable big rounded curly head silhouette (do not pinch in at the temples).
- Long, sturdy curly-furred snout (never clean-shaven, and keep the muzzle fur curly rather than straight) with subtle warm reddish-brown sun-bleached mustache/beard tones around a big wide glossy black nose, and faint reddish-brown sun-bleached hints on the ear tips and crown curls.
- Small-to-medium, wide-set almond-shaped dark brown eyes looking calmly straight ahead with a soulful, dry, gently skeptical deadpan expression (avoid oversized cartoon puppy eyes).
- Prominent, expressive, thick Clippy-style dark eyebrows positioned cleanly above his real eyes: bold sculpted cartoon eyebrows (one slightly arched, one relaxed) with crisp dark outlines and subtle sheen so they read unmistakably as expressive Office 97 assistant eyebrows.
- Long, slim, uniformly curly black legs and compact sitting haunches (matching the natural athletic proportions in 01-weihnachtsbank.png and 05-wald-baumstamm.png), zero show-cut pompons.
- Collar matching 03-sofa-portrait.png: bright aqua-cyan collar (blue-leaning turquoise, NO green) over a thin royal-blue strap underneath, metallic silver ring centered at the front, and a small vivid hot-pink (#ff4f9a) tag pendant dangling from the silver ring. The dog remains black; vivid pink is strictly limited to the little collar tag.

Art Style (Authentic 1997 Office 97 CGI/Cartoon Sprite):
- Shiny, simplified late-1990s pre-rendered 3D-to-2D desktop assistant sprite rendering (like Rover and Clippy), NOT modern flat vector art.
- Bold, crisp dark outer contour line, hard un-feathered sprite edges, limited 1990s color palette.
- Black curls stylized as bold, readable, slightly tousled puffy curl clusters with crisp cool blue-gray specular highlights so the silhouette and fur volume pop cleanly even at 160px height.

Composition & Chroma Key (STRICT):
- Centered full sitting dog with ~8% solid green margin on all four sides, nothing cut off.
- 100% flat uniform solid #00FF00 pure chroma-key green background ONLY: zero cast shadow, zero ground, zero gradient, zero green bounce light or green tint inside the dog, fur, silver ring, or collar.
- No text, no watermark, no speech bubble.
```

- **Warum verworfen:** Direkte Vorstufe zu `idle.png` — sehr gute Ähnlichkeit, aber Brauen und Locken-Glanzlichter deutlich schwächer abgesetzt als in der finalen Master-Bearbeitung `idle.png`.

---

## Fehlende Posen (wegen Quota-Limit `HTTP 429 ResourceExhausted` nicht erzeugt)

Die folgenden 11 Posen fehlen und müssen nach Ablauf des Quota-Resets (ca. 4h56m ab 2026-12-31 13:01 UTC / 14:01 CET) jeweils als **Bearbeitung von `idle.png` + `03-sofa-portrait.png`** (und ggf. Pose-Referenzfoto) nacherzeugt werden:

2. `blink.png` — *Versuch gescheitert an HTTP 429 (`ResourceExhausted`)* (Input: `idle.png` + `03-sofa-portrait.png`)
3. `talk.png` — *Versuch gescheitert an HTTP 429 (`ResourceExhausted`)* (Input: `idle.png` + `03-sofa-portrait.png`)
4. `judge.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png` + `02-gelber-regenmantel.png`)
5. `happy.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png` + `05-wald-baumstamm.png`)
6. `wave.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png`)
7. `think.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png`)
8. `point.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png`)
9. `tattoo.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png`)
10. `sleep.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png`)
11. `alert.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png`)
12. `raincoat.png` — nicht gestartet (Input geplant: `idle.png` + `03-sofa-portrait.png` + `02-gelber-regenmantel.png`)

### Verwendete Prompts der fehlgeschlagenen Edit-Versuche (`blink`, `talk`)

**`blink` (HTTP 429):**
- Input: `assets/raw/generated/office97/idle.png`, `assets/raw/photos/03-sofa-portrait.png`
```text
Edit the first input image (idle.png) in place to create the "blink" animation frame of this exact same late-90s Office 97 Assistant cartoon sprite character, keeping the second photo only as the dog likeness reference. Keep EVERY single pixel and detail of idle.png 100% IDENTICAL—exact same 1:1 square framing (~8% margin), exact same sitting posture, scale, baseline position, silhouette, curly black fur with subtle blue-gray specular highlights, wavy ears with subtle reddish-brown tips, reddish-brown mustache and beard around the glossy black nose, asymmetrical dark eyebrows, turquoise and royal-blue collar with silver ring and bright pink round pendant tag, thick crisp dark outer outline, calmly closed mouth, and completely flat solid pure #00FF00 chroma-key green background with zero shadows or green spill. ONLY CHANGE THE EYES: replace both open brown eyes from idle.png with both eyes calmly closed in a natural mid-blink expression—clean, smoothly curved downward-arcing closed dark eyelids with crisp dark outlines and subtle glossy cartoon eyelid shading matching the fur and late-90s Office 97 glossy CGI/cartoon sprite style, relaxed and calm (not tightly scrunched, not sleeping). High readability at 160 px height. No text, no watermark, no speech bubble.
```

**`talk` (HTTP 429):**
- Input: `assets/raw/generated/office97/idle.png`, `assets/raw/photos/03-sofa-portrait.png`
```text
Edit the first image (master sprite idle.png) to create the "talk" animation frame, using the second image only for the dog's natural muzzle likeness. Keep the ENTIRE character from the first image 100% IDENTICAL in every pixel outside the mouth area: exact same sitting posture, scale, centered baseline position, 1:1 square framing (~8% margin), thick dark outer outline, curly black fur with blue-gray specular highlights, reddish-brown ear tips, soulful dark brown almond eyes, raised Clippy-style dark eyebrows with the exact same calm dry conversational expression, glossy black nose, turquoise and royal-blue collar with silver ring and bright pink round pendant, and 100% flat solid #00FF00 chroma-key green background with zero drop shadow. ONLY CHANGE the mouth: open the dog's mouth slightly as if speaking mid-sentence—a modest, clearly readable rounded open talking mouth framed neatly by the reddish-brown mustache above and slightly lowered reddish-brown beard/chin below, showing a dark mouth interior with a subtle hint of small lower teeth and pink tongue tucked neatly inside (NOT a wide panting mouth and tongue NOT hanging out). Preserve the exact Office 97 Assistant glossy 90s CGI/cartoon sprite rendering style and clean readability at 160 px height. Zero text, zero speech bubble, zero shadow, strictly flat solid #00FF00 green background.
```
