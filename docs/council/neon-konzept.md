# Konzept: Der Studio-Pudel von Pink Poodle Ink

**Leitprinzip: Studiohund statt Büroklammer.**  
Clippy war verhasst, weil er ungefragt in jede Handlung sprang und nicht ging. Ein echter Königspudel im Tattoo-Studio macht das Gegenteil: Er liegt entspannt in der Ecke, mustert den Besuch mit leicht vorwurfsvollem Blick und meldet sich nur, wenn es sich lohnt. **Silent-first, striktes Redebudget, null Verkaufsdruck.**

Technisch bindet sich das Widget über ein einzelnes `<script>`-Tag ein (Shadow DOM für CSS-Isolation auf jeder Plattform). Bereiche und Stile werden über `data-poodle-section` / `data-poodle-style` oder ein konfigurierbares Selektor-Mapping erkannt.

---

## 1. Wann spricht er – und wann hält er die Klappe?

Unaufgeforderte Meldungen sind streng rationiert. Alles über dem Budget passiert **nur noch auf Klick** durch den Besucher.

| Regel | Konkreter Wert | Zweck |
|---|---|---|
| **Erstauftritt** (`welcome` / `returning`) | **4 s** nach Page-Load (nur bei aktivem Tab) | Kein Reflex-Wegklicken; lässt den Hero wirken. |
| **Auto-Hide der Blase** | **8 s** (`welcome`: **7 s**, `dismiss`: **4 s**); pausiert bei Hover/Fokus | Keine klebrigen Overlays, die man schließen *muss*. |
| **Proaktives Budget / Session** | Max. **4** Blasen (Erstbesuch) bzw. **2** (Wiederkehrer), inkl. Begrüßung | Danach stumm; reagiert nur noch auf Klick (`poke`). |
| **Globaler Cooldown** | **35 s** zwischen zwei proaktiven Blasen (`form:start`: **15 s**) | Verhindert Spam beim schnellen Scrollen. |
| **Einmal-Regel** | Jeder `section:*` max. **1× / Session**; alle `hover:*` zusammen max. **1× / Session** | Keine Wiederholungen beim Hoch- und Runterscrollen. |
| **Tipp- & Overlay-Sperre** | Komplette Stille bei Fokus in Formularfeldern, offenem Menü oder Lightbox | Einziger Moment im Formular: `form:start` einmalig beim ersten Fokus, danach Funkstille. |
| **Wegklicken (Stufe 1: `×`)** | Schließt Blase, setzt Cooldown auf **60 s**, kostet **1** Budget-Punkt | Abwinken wird sofort respektiert. |
| **Wegklicken (Stufe 2: Schlafen)** | Klick auf „Ruhe“ oder **2× `×`** binnen **15 s** → `dismiss` (4 s), dann **7 Tage** `sleep`-Pose | Null proaktive Meldungen; Aufwecken nur durch expliziten Klick auf den schlafenden Pudel. |
| **Wiederkehrer** | Neuer Besuch nach **≥ 12 h** (bis **30 Tage**) → `returning` statt `welcome` | Kleineres Budget (2): Wiederkehrer suchen meist gezielt Preise, Pflege oder Buchung. |

War der Pudel zuletzt im Schlafmodus (< 7 Tage), bleibt er beim Wiederkommen sofort stumm zusammengerollt (`returning` feuert nicht).

---

## 2. Auslöser – sortiert nach echtem Nutzen

### Stufe 1: Hoher Nutzen (hier hilft der Pudel wirklich)
1. **`poke` (Klick auf den Hund)** – Höchster Wert, null Nervfaktor, weil 100 % selbst ausgelöst. Bühne für trockenen Humor (8 Varianten inkl. gelbem Regenmantel) und 1-Klick-Abkürzungen zu Galerie, Preisen, FAQ und Anfrage.
2. **`section:prices` (≥ 50 % sichtbar, ≥ 2,5 s)** – Höchste Unsicherheit auf einer Tattoo-Seite. Nimmt Preisdruck raus, erklärt die Preislogik ohne Zahlen zu erfinden und verweist unverbindlich zur Anfrage.
3. **`section:aftercare` (≥ 50 % sichtbar, ≥ 2,5 s)** – Praktischer Nutzen für frisch Tätowierte: ruhiger Ton, keine Hobby-Medizin, klarer Verweis direkt ans Studio.
4. **`section:booking` (≥ 2,5 s) & `form:start` (erster Feld-Fokus)** – Senkt die Hemmschwelle („grobe Idee reicht“) und verspricht sofortige Ruhe beim Tippen.
5. **`section:faq` (≥ 3 s)** – Fängt typische Erst-Tattoo-Fragen ab.

### Stufe 2: Marken-Charme (streng gedrosselt)
6. **`hover:fineline|oldschool|blackwork|realism|coverup`** – Nur auf Desktop (`(hover: hover) and (pointer: fine)`), erst ab **1,2 s** Verweildauer (nie beim Drüberhuschen), **max. 1 Stil-Spruch pro Session**. Auf Touch deaktiviert.
7. **`welcome` / `returning`** – Setzt Ton und Identität von Pink Poodle Ink in einem Satz.
8. **`section:gallery` & `section:artists` (≥ 3 s)** – Persönlichkeit zeigen, Blick aufs Handwerk lenken.

### Stufe 3: Nur mit Restbudget (niedrige Priorität)
9. **`section:styles` (≥ 3 s) & `section:hero`** – `section:hero` feuert **nur**, wenn man nach unten gescrollt war und später wieder ganz hochkehrt (keine Doppelung mit `welcome`).
10. **`tab-return`** – Erst nach **≥ 45 s** Hintergrundzeit (nicht bei kurzem Referenzbild-Wechsel), max. 1× / Session.
11. **`idle`** – Erst nach **45 s** Inaktivität (außerhalb von Formularen/Lightbox), max. 1× / Session; leitet ruhig in die `sleep`-Pose über.

---

## 3. Handy, Barrierefreiheit & Datenschutz

### Handy (`< 768 px`): Pull statt Push
Über 70 % des Tattoo-Traffics kommt mobil über Instagram – dort verdeckt ein klassischer Clippy sofort Fotos oder den Buchungs-Button.
- Kompakter runder **Kopf-Badge (48 × 48 px)** unten rechts (`bottom: max(16px, env(safe-area-inset-bottom))`, `right: 16px`).
- **Keine** automatischen Scroll-, Idle- oder Hover-Blasen. Beim Erstbesuch signalisiert nach 4 s nur ein dezenter pinker Punkt am Badge (oder einmalig eine schmale 1-Zeilen-Pill für 5 s), dass der Pudel ansprechbar ist.
- Volle Sprechblase öffnet sich **erst per Tap** als Karte über dem Badge (max. `calc(100vw - 32px)` breit).
- Bei geöffneter Tastatur (`visualViewport.height < 0.75 * window.innerHeight`), offenem Menü oder Lightbox blendet sich das Widget komplett aus.

### Barrierefreiheit (a11y)
- **Screenreader:** `<aside aria-label="Studio-Pudel Assistent">`, Illustration `aria-hidden="true"`, interaktiver `<button>` mit `aria-expanded` und sprechendem Label. `role="status"` + `aria-live="polite"` gilt **nur** für selbst ausgelöste Antworten (`poke`), niemals für proaktive Scroll-/Idle-Sprüche (sonst unterbricht der Pudel mitten im Lesen).
- **`prefers-reduced-motion: reduce`:** Alle Loops (Blinzeln, Wackeln, Slide-Ins) aus; Posen wechseln als ruhiger Zustandswechsel ohne Bewegung.
- **Tastatur & Kontrast:** Steht am Ende der Tab-Reihenfolge. `Enter`/`Space` interagiert, `Escape` schließt die Blase und gibt Fokus an den Pudel-Button zurück (keine Fokus-Falle). Tattoo-Schwarz (`#161616`) auf Papier-Creme (`#faf6f0`) erreicht > 14:1; Marken-Pink (`#ff4f9a`) dient nur für Rahmen/Badges/Akzente mit dunkler Schrift – **nie** als kleiner Text auf hellem Grund (unter WCAG AA 4,5:1).

### Datenschutz (Zero-Tracking)
- **Null Drittanbieter:** Nach dem selbst gehosteten Script-Tag entsteht kein einziger Netzwerk-Request – keine CDNs, keine externen Fonts, keine Analytics-Pings, keine KI-APIs.
- **Minimale lokale Speicherung:** `sessionStorage` hält nur gezeigte Trigger, Proaktiv-Zähler und letzten Timestamp. `localStorage` speichert ausschließlich `lastVisitDay` (`YYYY-MM-DD`, ohne Uhrzeit) und `dismissedUntil` (Timestamp) – keine User-IDs, keine besuchten Motive/URLs, kein Fingerprinting. Bei blockiertem Storage greift still ein In-Memory-Fallback. Da rein funktionale UI-Einstellungen ohne Personenbezug, blockiert das Widget keinen Consent-Banner.

---

## 4. Drei Dinge, die ich bewusst NICHT bauen würde

1. **Kein KI-Chatbot / kein Freitextfeld („Frag den Pudel“):** Zerstört das Ein-Script-Tag-Prinzip (Backend, API-Key, DSGVO-AVV), erzeugt Haftungs- und Vertrauensrisiken bei halluzinierten Preisen oder Pflegehinweisen und verwässert den trockenen Hundehumor zu generischem Bot-Gerede. 65 geschliffene Einzeiler schlagen mittelmäßige KI jedes Mal.
2. **Kein Exit-Intent-Popup und kein Buchungsdruck:** Ein trauriger Hundeblick beim Tab-Verlassen („Geh nicht ohne Termin!“) ist digitales Betteln am Tisch. Ein Tattoo ist eine Lebensentscheidung, kein Rabatt-Impulskauf – Druck untergräbt sofort die Glaubwürdigkeit.
3. **Kein Sound (Bellen/Winseln) und kein Typewriter-Effekt:** Ungefragter Website-Ton nervt zuverlässig, und Buchstabe-für-Buchstabe-Tippen zwingt beim Lesen zum Warten statt Ruhe auszustrahlen. Der Satz steht sofort lesbar da.

---

## 5. Die größte Schwäche der Idee – und wie man sie entschärft

**Schwäche:** Ein Tattoo-Studio verkauft Vertrauen, Hygiene und künstlerische Reife auf Lebenszeit. Ein sprechendes Maskottchen bewegt sich gefährlich nah am **billigen 90er-Gimmick**, das die Seriosität des Portfolios untergräbt – besonders, wenn es kitschig wirkt oder Arbeiten verdeckt.

**Entschärfung:**
1. **Visuelle Disziplin:** Der Königspudel bleibt schwarz mit echtem Charakter (Schopf, Bart, türkises Halsband – keine Show-Pompons, kein Comic-Kitsch). Papier-Creme und Tattoo-Schwarz dominieren; Pink bleibt sparsamer Akzent.
2. **Haltung statt Anbiederung:** Der leicht vorwurfsvolle Regenmantel-Blick und trockene Selbstironie zeigen Souveränität. Der Hund will nichts verkaufen – genau das macht das Studio sympathisch.
3. **Quiet-Mode als Kill-Switch:** Ein Attribut am Script-Tag (`data-mode="quiet"`) schaltet alle proaktiven Blasen ab und macht den Pudel zum reinen Klick-Assistenten. Klicken echte Besucher ihn im Alltag zu oft weg, dreht das Studio ihn in fünf Sekunden leise, ohne das Maskottchen zu verlieren.
