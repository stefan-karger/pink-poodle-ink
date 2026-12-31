# Pink Poodle Ink: der Studio-Pudel

**[Alle Fassungen im Vergleich](https://stefan-karger.github.io/pink-poodle-ink/vergleich.html)** · **[Testseite](https://stefan-karger.github.io/pink-poodle-ink/)**

[![Tabelle mit allen Pudeln und Posen](docs/screenshots/vergleich.png)](https://stefan-karger.github.io/pink-poodle-ink/vergleich.html)

Clippy, aber als Königspudel. Sitzt auf der Studio-Website, reagiert auf das, was man gerade anschaut, und hält sonst die Klappe.
Läuft komplett im Browser: kein Server, keine Cookies, keine fremden Domains.

## Ausprobieren

`index.html` doppelklicken. Oder `npm start` und http://localhost:4177 öffnen.
Oben in der Testleiste Version, Stil und Tempo umschalten. **Test** redet sofort und ohne Limit, **Echt** hält sich an die Regeln für Besucher.
`vergleich.html` stellt alle Fassungen und Posen in einer Tabelle gegenüber (erzeugt von `tools/build-vergleich.mjs`), `poses.html` zeigt sie größer.

## Drei Versionen (Verhalten und Code)

| Version | Datei | So verhält er sich | Technik |
|---|---|---|---|
| **Sitzt** | `dist/pink-poodle.widget.js` | Sitzt fest in der Ecke, lässt sich auf die andere Seite ziehen | Web Component, Shadow DOM, keine Abhängigkeiten |
| **Lugt hervor** | `dist/pink-poodle.peek.js` | Ist meist weg. Schiebt sich hinter der Preistafel oder dem Bildschirmrand hoch, redet, verschwindet | wie oben |
| **Original-Clippy** | `dist/pink-poodle.clippy.js` | Gelbe Blase, tippt Wort für Wort, läuft herum, frei verschiebbar | [clippyjs](https://github.com/pi0/clippyjs) (MIT) mit eigenem Pudel-Agent |

Alle drei teilen sich `src/brain.js` (wann er was sagt) und `src/content/messages.de.json` (die Sprüche).

## Stile

**Neueste Fassung und Standard: Fido, flach.** Nach der zweiten Rückmeldung des Studios: Ton in Ton ohne Konturen, runde Locken, schmal, Augen gut sichtbar. Gezeichnet in `tools/draw-fido.mjs`, Farben dort in `STYLES`:

- `fido-spange` (schwarz, pinke Haarspange)
- `fido-tuch` (schwarz, pinkes Halstuch)
- `fido-pink` (ganz pink)

**Office-Haltung, flach:** Haltung und Umriss der Office-97-Figur, Machart wie oben. Gezeichnet in `tools/draw-office-flach.mjs`: `office-flach` (ganz schwarz), `office-flach-spange`, `office-flach-pink`.

Frühere simple Entwürfe, gezeichnet in `tools/draw-simple.mjs`, SVGs unter `assets/vector/`:

- `wolke-pink`, `wolke-akzent` (schwarz mit pinker Haarspange)
- `strich-schwarz`, `strich-akzent` (schwarz bzw. hell, beide mit pinken Haaren)
- `form-pink`, `form-akzent` (nur glatte Formen)
- `neon-pink`, `neon-akzent` (Gegenentwurf von Neon 4 High im Linolschnitt-Stil, Quelle `assets/vector/neon-quelle/draw.mjs`)

Farben und Strichstärke stehen dort in `STYLES`, eine Zeile je Stil. Danach `npm run build`.

Office 97: `office97-seitenblick` (schlanker, schaut immer zur Seite), `office97` (frontal), `office97-halsband` (Backup mit Halsband).

Weiter vorhanden: `flash` (Old-School-Tattoo), `paperclip` (echter Kopf, Körper aus pinkem Büroklammer-Draht), `photo` (echte Fotos als Sticker). Jeder Stil geht mit jeder Version.

## Einbauen

Siehe [docs/EINBAU.md](docs/EINBAU.md). Kurz: Ordner `dist/` hochladen, dann

```html
<script src="/pudel/pink-poodle.widget.js" data-skin="office97" defer></script>
```

## Bilder

| Ordner | Inhalt |
|---|---|
| `assets/raw/photos/` | die 5 Originalfotos, unverändert (privat, liegen nur lokal und nicht im Repo) |
| `assets/raw/generated/<stil>/` | Nano-Banana-Bilder, unverändert, dazu `PROMPTS.md`; verworfene Versuche in `candidates/` |
| `assets/masters/` | Grundfiguren von Office 97, ganz schwarz: ohne Halsband, mit Halsband, und auf Grün als Vorlage für neue Posen |
| `assets/backup/` | die erste Office-97-Fassung mit braunem Bart und Halsband |
| `assets/processed/` | freigestellt, eine PNG je Pose (1024 px), die Foto-Freisteller liegen nur lokal |
| `dist/skins/` | fertige Sprite-Sheets für die Website |

**Stand der Posen:** Nano Banana hat je Stil nur die Grundfigur geliefert, dann war das Kontingent leer. Die übrigen Posen baut `tools/rig.html`
aus der Grundfigur (Lider, Augen, Kiefer, Zunge, Kopfneigung). `wave`, `tattoo` und `raincoat` brauchen echte neue Bilder und fallen bis dahin auf eine
vorhandene Pose zurück. Neue Bilder einfach als `assets/raw/generated/<stil>/<pose>.png` (für Office 97: Ordner `office97-v2`) ablegen (grüner Hintergrund `#00FF00`) und
`npm run build` starten: sie ersetzen automatisch die gebauten Posen. Auftrag und Prompts dafür: `docs/briefs/images.md`.

## Entwickeln

`npm install`, dann `npm run build` (Bilder und Code), `npm run build:js` (nur Code), `npm test` (spielt alles in Chrome durch).

## Konzept

[docs/KONZEPT.md](docs/KONZEPT.md) ist das gemeinsame Ergebnis, `docs/council/` enthält die ungekürzten Beiträge von Neon.

## Fremde Bestandteile

[clippyjs](https://github.com/pi0/clippyjs) (MIT, Lizenztext in `docs/lizenzen/clippyjs.txt`), Schriften Ultra und Familjen Grotesk von Google Fonts.
