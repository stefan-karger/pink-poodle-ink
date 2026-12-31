# Technisches & inhaltliches Review: Pink Poodle Ink Studio-Pudel

Geprüft wurden `src/` (`brain.js`, `bubble.js`, `sprite.js`, `index.js`, `renderers/widget.js`, `peek.js`, `clippy.js`), `index.html`, die Screenshots in `.cache/shots/*.png` sowie `src/content/messages.de.json`. Alle als **nachgestellt** markierten Funde wurden in Chrome über eigene Wegwerf-Skripte (Playwright) reproduziert.

---

### 1. [Kritisch] Strenge CSP (`style-src 'self'`) zerlegt `widget` und `peek` vollständig — **nachgestellt**
- **Datei:Zeile:** `src/renderers/widget.js:36-39`, `src/renderers/peek.js:37-39` (sowie `clippyjs`-Balloon-Tip per `data:image/png` bei `img-src 'self'`, **Vermutung** für `clippy`)
- **Auslöser:** Einbau auf einer fremden Website mit HTTP-Header `Content-Security-Policy: default-src 'self'; style-src 'self'; img-src 'self'; script-src 'self'` (ohne `'unsafe-inline'`).
- **Folge:** Sowohl das injizierte `<style>`-Element im Shadow DOM als auch `host.style.cssText` werden blockiert (2 CSP-Fehler); `:host` fällt auf `position: static` zurück, der Hund landet im normalen Seitenfluss am Dokumentende und sämtliche Blasen-, Button- und `.sr`-Regeln gehen verloren.
- **Vorschlag:** Styles in `widget.js` und `peek.js` über `new CSSStyleSheet()`/`root.adoptedStyleSheets` (mit Fallback) laden, Theme-Variablen einzeln per `style.setProperty` statt `cssText` setzen und `img-src data:` für `clippy` explizit dokumentieren.

### 2. [Kritisch] `clippy` hat kein Shadow DOM und wird von fremdem Seiten-CSS zerstört — **nachgestellt**
- **Datei:Zeile:** `src/renderers/clippy.js:48-78`
- **Auslöser:** Einbau von `dist/pink-poodle.clippy.js` auf einer Seite mit aggressiven globalen Element-Regeln wie in `examples/minimal.html` (`div,button,p,span{width:20px!important;color:lime!important;transform:rotate(9deg)}`).
- **Folge:** Weil `clippyjs` Sprite und Sprechblase direkt als `<div>` in `document.body` hängt, schrumpft der Hund auf `20 px` Breite und kippt um `9°`, die Sprechblase kollabiert auf `58 px` Breite mit grüner Seitenfarbe (`rgb(0, 255, 0)`).
- **Vorschlag:** Den gesamten `clippyjs`-Subtree (`a._el`, `a._balloon._balloon`, `this.live`) in einen eigenen Shadow-DOM-Host mit `all: initial` verlagern statt direkt an `document.body` zu hängen.

### 3. [Hoch] Sehr lange Seitenbereiche (> 4× Viewport-Höhe) lösen `section:*` nie aus — **nachgestellt**
- **Datei:Zeile:** `src/brain.js:72, 138-146`
- **Auslöser:** Ein Besucher scrollt komplett durch eine lange Sektion wie eine Foto-Galerie (`3600 px` hoch bei `800 px` Viewport; auf dem Handy schon ab ~`2600 px`).
- **Folge:** Der `IntersectionObserver` nutzt `threshold: [0, .25, .5, .75]` und feuert beim Einscrollen nur bei `1 px` Sichtbarkeit (`inView === false`); da `intersectionRatio` maximal `800/3600 = 0,22` erreicht und nie `0,25` schneidet, wird `seen()` kein weiteres Mal aufgerufen und der Bereich bleibt trotz `100 %` Viewport-Füllung dauerhaft stumm.
- **Vorschlag:** Den Observer mit feineren Schwellenwerten oder mit `rootMargin: '-25% 0px -25% 0px'` und `threshold: 0` betreiben, damit jeder Bereich im zentralen Bildschirmband unabhängig von seiner Gesamthöhe auslöst.

### 4. [Hoch] `cfg.pages` geht beim Erstbesuch dauerhaft verloren — **nachgestellt**
- **Datei:Zeile:** `src/brain.js:95-104, 210`
- **Auslöser:** Ein Erstbesucher landet direkt auf einer in `pages` gemappten Unterseite (z. B. `/preise`) mit `DEFAULT_RULES` (`greetDelay: 3500`, `sectionDwell: 1800`, `minGap: 35000`).
- **Folge:** Bei `3500 ms` startet `welcome`, und `1800 ms` später feuert `trigger(this.pages[page])` ohne `el` – es wird wegen `redet gerade` bzw. `Pause` abgewiesen und mangels `el` in Zeile 210 nie per `defer()` nachgeholt, sodass der Seitenspruch auf der Zielseite gar nicht erscheint.
- **Vorschlag:** Bei einem Treffer in `pages` entweder den Seitenspruch anstelle von `welcome` ausspielen oder `defer()` so erweitern, dass auch elementlose Trigger nach Ablauf von `minGap` nachgeholt werden.

### 5. [Hoch] Tastaturfokus geht in `peek` verloren und `clippy` blendet fokussierte Blasen aus — **nachgestellt**
- **Datei:Zeile:** `src/renderers/peek.js:39, 110, 112-120` und `src/renderers/clippy.js:78-79`
- **Auslöser:** (a) In `peek` die Pfoten-Lasche (`.tab`) per Tastatur fokussieren, `Enter` drücken und danach `Escape`; (b) in `clippy` per `Tab` auf einen Aktionsbutton in der Blase navigieren und die Auto-Hide-Zeit abwarten.
- **Folge:** (a) `this.tab.style.visibility = 'hidden'` entzieht der fokussierten Lasche sofort den Fokus (`document.activeElement` fällt auf `BODY`, `shadowRoot.activeElement` ist `null`), sodass weder die Blase erreichbar ist noch `Escape` den Fokus zurück zur Lasche setzt; (b) `clippy` horcht nur auf `pointerenter`/`pointerleave` (nicht `focusin`/`focusout`), weshalb `autoHide()` die Blase direkt unter dem Tastaturfokus schließt.
- **Vorschlag:** In `peek.js` beim Tastatur-Öffnen den Fokus in die Blase (z. B. Schließen-Button) verschieben und beim Schließen verlässlich an `.tab` zurückgeben sowie in `clippy.js` `focusin`/`focusout` an `b._balloon` binden.

### 6. [Hoch] Mobiler `pull`-Modus ignoriert `minGap` und verbrennt alle `seen`-Trigger — **nachgestellt**
- **Datei:Zeile:** `src/brain.js:217-224`
- **Auslöser:** Mobilbesucher (`<= 640 px`) scrollt auf `index.html` mit `DEFAULT_RULES` normal durch `welcome`, `styles`, `gallery`, `artists`, `prices`, `aftercare` und `faq`, ohne zwischendurch den Hund anzutippen.
- **Folge:** Weil der `pull`-Zweig weder `lastSpoke` noch `count` fortschreibt, lösen alle 7 Sektionen ohne `35 s`-Pause direkt hintereinander aus, überschreiben jedes Mal `this.hint` und speichern alle Trigger permanent in `session.seen` – kehrt der Nutzer später zu den Preisen zurück, erscheint kein Hinweis mehr.
- **Vorschlag:** Im `pull`-Modus einen Trigger erst beim tatsächlichen Öffnen per `poke()` in `session.seen` eintragen (oder den wartenden Hinweis stets aus dem aktuell sichtbaren Bereich statt aus einer Einmal-Historie speisen).

### 7. [Hoch] `Bubble` startet nach dem Schließen einen Zombie-Timer per `focusout` — **nachgestellt**
- **Datei:Zeile:** `src/bubble.js:18-19, 41` und `src/renderers/widget.js:102-108`
- **Auslöser:** Eine Blase in `widget` oder `peek` bis zum Ende von `talkT` (`this.typed === true`) stehen lassen und dann `×` klicken (oder per `Escape` schließen, während ein Button in der Blase fokussiert ist).
- **Folge:** `Bubble.close()` lässt `this.typed` auf `true`, und `hush()` zieht den Fokus per `dog.focus()` aus der Blase heraus, wodurch `focusout` ohne Prüfung auf `this.el.hidden` sofort `this.autoHide()` startet; nach Ablauf von `this.keep` feuert ein Phantom-`timeout()` → `hush()`, das `poodle:hush` erneut auslöst und zwischenzeitlich gesetzte Posen (z. B. `judge` oder `alert`) zurück auf `idle` wirft.
- **Vorschlag:** In `Bubble.close()` `this.typed = false` setzen und im `pointerleave`/`focusout`-Listener vor `autoHide()` zusätzlich `!this.el.hidden && !this.el.matches(':hover, :focus-within')` prüfen.

### 8. [Mittel] `clippy` friert beim Stummschalten wach ein, animiert trotz `reduced-motion` weiter und bricht `moveTo` nicht ab — **nachgestellt**
- **Datei:Zeile:** `src/renderers/clippy.js:88, 125-134, 150-154, 170, 174-182`
- **Auslöser:** (a) Nach `say`/`poke` innerhalb der Pose-Haltezeit „Ruhe bitte“ klicken (`mute()`); (b) `clippy` mit `prefers-reduced-motion: reduce` öffnen; (c) während einer laufenden `moveTo`-Bewegung (`700 ms`) stummschalten oder schließen.
- **Folge:** (a) `reset()` löscht `a._animator._loop` nicht, sodass `setTimeout(..., 400)` mit `a.pause()` greift, bevor `Snooze` überhaupt einen Frame zeichnet – Clippy schrumpft auf `0.55`, bleibt aber auf Frame `0px 0px` wach; (b) `a.show(true)` und `hush()` rufen `_onQueueEmpty()` auf und starten trotz `reduced-motion` laufende Idle-Animationen (`0px 0px` → `-85px 0px` → `-85px -170px`); (c) die unabrechenbare `requestAnimationFrame`-Schleife von `clippyjs` verschiebt Clippy auch nach `mute()` noch weiter (`top: 605 px → 461 px`).
- **Vorschlag:** In `reset()` den Animator-Timer pausieren und neu starten, `_onQueueEmpty()` bei `this.calm.matches` blockieren und `moveTo` über eine eigene abbrechbare Positions-Animation ausführen.

### 9. [Mittel] Überlauf, fehlplatzierte Blasenspitze und verdeckte Preise in Screenshots/Mobilansicht — **nachgestellt** (plus `.cache/shots/widget-2.png`, `clippy-2.png`, `handy-2.png`)
- **Datei:Zeile:** `src/renderers/peek.js:89-93`, `src/renderers/widget.js:12-16`, `src/renderers/clippy.js:153`
- **Auslöser:** (a) `peek` auf `375 px` Breite (z. B. iPhone SE/mini, Skin `photo`) beim zweiten Spruch (`flip = false`, `room = 251 >= 230`); (b) `widget` auf `390 px` Breite mit Skin `flash`/`office97` (`dogW = 49 px`); (c) `widget` und `clippy` auf `index.html#preise`.
- **Folge:** (a) `peek` setzt die bis zu `270 px` breite Blase neben statt über den Hund, sodass sie `11 px` rechts aus dem Viewport ragt (`right: 386 > 375`) und das `×` anschneidet; (b) die feste Blasenspitze von `widget` liegt bei `left: 304–322 px` komplett links neben dem Hund (`left: 329–378 px`) und zeigt ins Leere; (c) in `.cache/shots/widget-2.png` verdeckt die Blase „Beratung … €“, und in `.cache/shots/clippy-2.png` überlagern Hund und Blase gleich drei Preiszeilen (zudem wirkt der Text durch das langsame Wort-für-Wort-Tippen mitten im Satz abgeschnitten).
- **Vorschlag:** In `peek.js` die Schwelle für `above` auf mindestens `290 px` erhöhen, in `widget.js` die Spitzen-Position relativ zur aktuellen Sprite-Breite setzen und in `clippy.js` `moveTo` außerhalb der Bounding-Box des Ziel-Elements (bzw. ohne Überdeckung der rechten Spalte) platzieren.

### 10. [Mittel] `form:start`, `idle` und `dismiss` widersprechen im „Echt“-Modus der eigenen Ziel-Logik — **nachgestellt**
- **Datei:Zeile:** `src/brain.js:14, 164-177, 198-200, 280-292` und `src/renderers/widget.js:102-108`
- **Auslöser:** (a) Im „Echt“-Modus auf `index.html` zu `#termin` scrollen (`section:booking` spricht) und direkt in `input[name=name]` klicken; (b) nach `idleAfter` abwarten, bis die `idle`-Blase sich schließt; (c) 2× auf `×` klicken (`dismiss`).
- **Folge:** (a) `form:start` wird durch die laufende `section:booking`-Blase bzw. `35 s`-Pause blockiert (`reason: 'redet gerade'`), und die bestehende Buchungs-Blase bleibt beim Tippen offen; (b) nach dem Schließen der `idle`-Blase („Ich mach die Augen zu“) setzt `hush()` den Hund sofort wieder auf `idle` (`0px 0px`), obwohl `this.awake === false` ist; (c) nach `dismiss` („Ich rolle mich hier klein zusammen“) bleibt der Hund groß und wach statt im Schlaf-/Ruhemodus.
- **Vorschlag:** Beim Fokus auf ein Formularfeld offene Nicht-Formular-Blasen schließen (und `form:start` vom `section:booking`-Cooldown trennen), in `hush()` bei `!this.awake` die Pose `sleep` beibehalten und `dismiss` entweder wirklich stummschalten oder im Text nicht als „klein zusammenrollen“ ankündigen.

### 11. [Mittel] Unbelegte Behauptungen über das Studio und Demo-Motiv-Leck in `messages.de.json` — **Text-/Codeprüfung**
- **Datei:Zeile:** `src/content/messages.de.json:11, 17, 19, 45, 69`
- **Auslöser:** Produktive Nutzung der Standard-Nachrichten auf der echten Website von Pink Poodle Ink.
- **Folge:** Mehrere Sprüche behaupten vom Inhaber nicht bestätigte Studio-Fakten (`docs/briefs/common.md`): mehrere Artists bzw. ein Team (`section-artists-1`: „die Menschen“, `section-artists-3`: „das Team“), persönliche Begrüßung durch den Hund im Studio trotz Tattoo-Hygieneauflagen (`section-artists-3`: „Ich mustere jeden Gast beim Reinkommen“), „Viele Stile“ (`section-styles-1`) sowie Foto-Upload im Anfrageformular (`hover-coverup-2`: „Schick am besten direkt ein Foto mit“); zudem referenziert `c3` („Die Büroklammer ist übrigens eine Familienangelegenheit“) das Platzhalter-SVG „Alter Bekannter“ der Testseite (`index.html:85`), das in keiner realen Studio-Galerie existiert.
- **Vorschlag:** Alle unbestätigten Studio-Fakten (Teamgröße, Hund im Empfang, Stilvielfalt, Foto-Anhang) neutral formulieren oder über optionale `vars` schalten und `c3` aus dem produktiven Standard-Katalog entfernen.

### 12. [Mittel] Widersprüchliche Orts-, Klick- und Button-Aussagen in `messages.de.json` je Renderer/Handy — **Text-/Codeprüfung** (teilweise sichtbar in `.cache/shots/peek-1.png`)
- **Datei:Zeile:** `src/content/messages.de.json:4, 7, 9, 48, 54, 56, 58, 59, 61, 62, 64, 66, 74` und `src/brain.js:276`
- **Auslöser:** Anzeige der Standardtexte in `peek` („Lugt hervor“), `clippy` (nach `moveTo`), mobil oder beim Anklicken des Hundes (`poke-1`).
- **Folge:** `poke-1` verspricht „Unten findest du direkt Galerie, Preise und Anfrage“, enthält in `actions` aber nur `Galerie` und `Anfrage` (kein `Preise`-Button, und durch `m.actions || this.menu` in `brain.js:276` wird auch das konfigurierte Studio-Menü ausgeblendet); `welcome-3`, `returning-3`, `section-hero-2`, `form-start-2`, `tab-return-2` und `poke-7` behaupten „ich sitze hier unten / in der Ecke“, was in `peek` (wie in `.cache/shots/peek-1.png` sichtbar) und bei umherlaufendem `clippy` nicht stimmt; `poke-4`, `poke-6`, `dismiss-1` und `c8` setzen Klicks direkt auf Hund/Nase/Ohr voraus (in `peek` tippt man die Pfoten-Lasche), und `poke-3` rügt per Zufall schon beim ersten Antippen „Dauer-Klicken“.
- **Vorschlag:** `poke-1` um den `prices`-Button ergänzen (bzw. `cfg.menu` nicht durch Einzelspruch-Actions verdrängen), orts- und klickbezogene Texte renderer-neutral umformulieren und `poke-3` erst nach wiederholtem `poke` zulassen.
