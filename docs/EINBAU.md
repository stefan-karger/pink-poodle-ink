# Einbauen

Den Ordner `dist/` hochladen (Skript und `skins/` müssen zusammenbleiben) und vor `</body>` einfügen:

```html
<script>
  window.PinkPoodleConfig = {
    // Wohin die Knöpfe in den Sprechblasen führen. Fehlt ein Ziel, erscheint der Knopf nicht.
    links: { styles: '/stile', gallery: '/galerie', prices: '/preise', aftercare: '/pflege', faq: '/faq', booking: '/termin' },
    // Einseitige Website: welcher Bereich löst was aus (beliebige CSS-Selektoren)
    triggers: { '#preise': 'section:prices', '#galerie': 'section:gallery', 'form': 'form:start' },
    // Mehrere Unterseiten: welche Seite löst was aus
    pages: { '/preise': 'section:prices', '/pflege': 'section:aftercare' },
    // Knöpfe, wenn man den Hund anklickt
    menu: [{ label: 'Termin', to: 'booking' }, { label: 'Preise', to: 'prices' }],
    // Füllt Platzhalter in den Sprüchen. Ohne Wert wird der Spruch übersprungen.
    vars: { mindestpreis: '… €', kontakt: '…', oeffnungszeiten: '…' },
  };
</script>
<script src="/pudel/pink-poodle.widget.js" data-skin="office97" defer></script>
```

Attribute am Script-Tag: `data-skin` (z. B. `fido-spange`, `fido-pink`, `office97-seitenblick`; alle Namen stehen in der README), `data-side="left"`, `data-size="190"`,
`data-assets="https://…/pudel/"` (falls die Bilder woanders liegen), `data-mode="quiet"` (redet nur, wenn man ihn anklickt), `data-manual` (nicht automatisch starten).

## Wo hinein?

- **WordPress:** `dist/` nach `/wp-content/uploads/pudel/`, Code über ein Header-/Footer-Snippet-Plugin in den Footer
- **Shopify:** Theme-Code, `theme.liquid` vor `</body>`. Shopify legt Dateien flach ab, darum `data-assets` auf einen eigenen Webspace zeigen lassen
- **Wix, Squarespace, Webflow, Jimdo:** Bereich für eigenen Code im Footer (je nach Tarif). `dist/` auf beliebigem Webspace ablegen und die volle Adresse eintragen
- **React, Vue, Astro und Co.:** Skript mit `data-manual` laden, nach dem Rendern `PinkPoodle.init({...})`, beim Aufräumen `PinkPoodle.destroy()`

Läuft auch mit strenger Content-Security-Policy. Erlaubt sein müssen nur Skript und Bilder von der Adresse, auf der `dist/` liegt. Die Clippy-Version braucht zusätzlich `img-src data:` für die Blasenspitze. Das Konfigurations-Skript dann als eigene Datei einbinden statt inline.

## Direkt im HTML

```html
<section data-poodle="section:prices">…</section>
<div data-poodle="section:gastartist" data-poodle-say="Besuch im Haus. Ich habe ihn schon beschnuppert." data-poodle-pose="happy">…</div>
<div class="preistafel" data-poodle-perch>…</div>   <!-- hinter dieser Kante lugt er hervor -->
```

## Auslöser

`welcome`, `returning`, `section:hero|styles|gallery|artists|prices|aftercare|faq|booking`, `hover:fineline|oldschool|blackwork|realism|coverup`,
`form:start`, `idle`, `tab-return`, `poke`, `dismiss`. Eigene Namen gehen auch, zusammen mit `data-poodle-say` oder eigenen `messages`.

## Steuern per JavaScript

```js
PinkPoodle.say('Heute nur Walk-ins.', { pose: 'happy' });
PinkPoodle.mute(); PinkPoodle.unmute(); PinkPoodle.destroy();
document.addEventListener('poodle:action', (e) => console.log(e.detail.label));
```
Weitere Ereignisse: `poodle:say`, `poodle:silent` (mit Grund), `poodle:hint`, `poodle:close`, `poodle:mute`.
