# Konzept

**Leitidee:** Clippy war verhasst, weil er dazwischenredete und nicht ging. Ein Studiohund liegt in der Ecke, guckt vorwurfsvoll und meldet sich, wenn es sich lohnt.

## Wann er redet (Werte in `src/brain.js`, alle überschreibbar)

- Begrüßung nach 3,5 s, danach höchstens 4 ungefragte Meldungen pro Besuch, bei Wiederkehrern 2
- mindestens 35 s Pause dazwischen, 60 s nach dem Wegklicken
- ein Bereich muss 1,8 s im Blick sein, jeder Auslöser kommt nur einmal, höchstens ein Stil-Spruch
- zweimal weggeklickt: Ruhe für diesen Besuch. „Ruhe bitte“: 30 Tage
- nie beim Tippen, nie über einem offenen Dialog
- Klick auf den Hund geht immer und bringt Abkürzungen (Termin, Preise, Pflege)
- Handy: keine Blase von selbst, nur ein pinker Punkt. Antippen zeigt den passenden Spruch

## Entscheidungen aus dem Konzil

| Frage | Claude | Neon | Ergebnis |
|---|---|---|---|
| Meldungen pro Besuch | 6 | 4, Wiederkehrer 2 | Neon |
| Handy | kleiner, sonst gleich | nur auf Antippen | Neon, aber der Spruch zum Bereich wartet |
| Text wie früher tippen | ja | nein, zwingt zum Warten | nur in der Clippy-Version |
| Screenreader | alles ansagen | nur wenn selbst angeklickt | Neon |
| Stil-Sprüche | je Stil einer | einer insgesamt | Neon |
| Stummschalten | 30 Tage | 7 Tage | 30 Tage, wer Ruhe will, meint es so |

## Zweite Runde

Neon hat das fertige Ergebnis geprüft (`docs/council/neon-review.md`, beschreibt den Stand **vor** den Korrekturen). Alle 12 Funde sind bearbeitet, die technischen durch Tests abgesichert.
Bewusst geblieben: In der Version „Sitzt“ kann eine Blase auf schmaleren Fenstern kurz Inhalt verdecken. Wen das stört, nimmt „Lugt hervor“.

## Bewusst nicht gebaut

KI-Chat (erfindet Preise und Pflegetipps, braucht Server), Betteln beim Verlassen der Seite, Ton.
