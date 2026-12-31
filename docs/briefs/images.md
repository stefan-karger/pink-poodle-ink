# Bild-Auftrag (gilt für alle Stile)

Nutze dein Bildgenerierungs-Werkzeug (Nano Banana) mit den Referenzfotos als Bild-Input, nicht nur Text.

1. Erzeuge 2-3 Kandidaten für das Master-Bild `idle`. Sieh sie dir neben 03-sofa-portrait.png an und wähle den, der am
   klarsten DIESER Hund ist. Ein generischer Pudel ist ein Fehlschlag: dann neu generieren.
2. Erzeuge jede weitere Pose als BEARBEITUNG DES MASTERS (Master + 03 als Input), damit Figur, Größe und Position gleich bleiben.

Format, für jedes Bild:
- quadratisch, ganzer Hund sitzend, frontal, gleiche Größe und Standlinie, rundum ca. 8 % Rand, nichts abgeschnitten
- Hintergrund komplett einfarbig #00FF00 (Chroma Key): kein Schatten, kein Boden, kein Verlauf, kein Grün in der Figur
- kein Text, kein Wasserzeichen, keine Sprechblase
- muss bei 160 px Höhe noch lesbar sein

Posen in dieser Reihenfolge (bei Quota-Limit aufhören und melden, was fehlt):
 1. idle        ruhig, schaut in die Kamera, Maul zu
 2. blink       identisch zu idle, nur Augen geschlossen
 3. talk        identisch zu idle, nur Maul leicht offen
 4. judge       der vorwurfsvolle Blick aus Foto 02 (Augen nach oben, Augenweiß sichtbar)
 5. happy       Maul offen, Zunge hängt raus wie in Foto 05
 6. wave        eine Vorderpfote winkend gehoben
 7. think       Kopf schief, Pfote am Kinn, Blick nach oben zur Seite
 8. point       zeigt mit einer Vorderpfote nach (Bild-)links, Blick dorthin
 9. tattoo      hält eine Tätowiermaschine in der Pfote
10. sleep       eingerollt oder im Sitzen eingenickt, Augen zu
11. alert       überrascht, Ohren hoch, Augen groß
12. raincoat    trägt den gelben Regenmantel aus Foto 02

Ablage: `assets/raw/generated/<stil>/<pose>.png`, verworfene Versuche nach `assets/raw/generated/<stil>/candidates/`.
Rohdaten unverändert lassen: nicht freistellen, nicht skalieren, das passiert später zentral.
Dazu `assets/raw/generated/<stil>/PROMPTS.md`: exakter Prompt und Input-Bilder je Datei, plus ehrliche Notiz, wo die
Ähnlichkeit oder Konsistenz schwach ist.
Fasse außerhalb deines Stil-Ordners nichts an. Kein git commit. Starte keine eigenen Subagents.
Prüfe am Ende jedes Bild selbst per Ansicht. Abschlussbericht: Liste der Dateien, was fehlt, schwächste drei Bilder.
Behaupte nichts als fertig, was nicht als Datei existiert. Wenn dein Bildwerkzeug nicht verfügbar ist, melde genau das und
baue keinen Ersatz aus SVG oder Code.
