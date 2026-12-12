# Gestaltung

## Stand 29.09.2026: Foto-Typo für alles

Christian hat den Papier-Stil („Designer“, `render/designer.mjs`, nur noch mit STIL=designer) und alle anderen Referenzen verworfen und wieder das Instagram-Grid mit Vollbild-Fotos als einzige Referenz festgelegt („sei sehr kreativ“). Alle Seiten aller Formate sind Fotos von Nina mit Schrift.

- **Cover:** Viral-Vorlagen (`render/viral.mjs`): Text hinter Nina, Chat, markierter Text, eingekreistes Kernwort, gestapeltes Wort. Jedes Foto nur einmal als Cover, danach Textcover auf Rosa, Butter oder Creme.
- **Innenseiten** (`render/fotoinnen.mjs`), Variante wechselt je Beitrag und Seite: `gross` (riesige Überschrift, Rest darunter, Kringel), `stapel` (Kernwort dreifach, zwei Umrisse), `markiert` (iOS-Textmarkierung), `hand` (Überschrift plus Randnotiz in Caveat mit Pfeil), `blase` (iMessage-Blasen). Zitat und Schlussseite über `render/engine.mjs`. Der Text liegt immer im freien Band ohne Gesicht (`pickCrop`), Foto und Ausschnitt wechseln je Seite.
- **Fotos gehen nicht aus:** Innenseiten nehmen jedes Foto in vielen Ausschnitten (Zoom 1 bis 1,5, oben/unten/links/rechts) und alle 34 Fotos ohne Ausschlussgrund (Porträts, Rückenansichten, Buchfotos); im selben Beitrag wird kein Foto doppelt benutzt.
- **Farben:** keine dunklen Flächen. Die Abdunklung der Fotos ist neutral und nur hinter dem Text; Flächen nur Rosa, Butter, Creme mit Tannengrün (#33402f).

## Reels, Stories und der frühere Foto-Typo-Stil (bis 29.09.2026)


Christian hat zwei Referenzen vorgegeben, die Karussells sollen „exakt so aussehen“:
- `referenz/stil-typo-raster.webp` (Raster mit Vollbild-Fotos, riesige enge Schrift in Butter und Rosa)
- ein zweiter Raster-Screenshot (Instagram-Grid mit weißer Grotesk, dünner Schreibschrift, handgezeichneten Pfeilen und Kringeln, gestapeltem Wort „VLOG“)

Der frühere Collage-Stil (`referenz/stil-collage.webp`, Vorlagen in `render/templates.mjs`) ist damit **abgelöst**. Er bleibt im Repo, wird aber nicht mehr benutzt.

## Was den Stil ausmacht

- **Ninas echte Fotos im Vollbild** (1080 × 1350), leicht abgedunkelt und entsättigt (Verlauf oben und unten), damit Schrift lesbar bleibt. Keine Freisteller nötig.
- **Riesige enge Schrift** (Inter Tight 700, Zeilenabstand .86, Buchstabenabstand −4,5 %) in Weiß, Butter #fff0a6 und Rosa #ffc4e4. Meist 2 bis 4 Zeilen, oft eine Zeile in Rosa als Betonung.
- **Handschrift** (Caveat, fett, mit dunklem Schatten) für Nebenbemerkungen, dazu handgezeichnete Pfeile und Kringel. Die dünne Schreibschrift der Referenz (Mrs Saint Delafield) ist auf dem Handy schwer lesbar und wird nicht mehr benutzt. Mindestgröße 90 px.
- **Bausteine:** iMessage-Blasen (rosa und weiß), Text-Markierung wie mit einem Leuchtstift (ohne iOS-Menüleiste: „Kopieren / Alles auswählen / Nachschlagen“ und „Zugestellt“ sind seit 14.10.2026 verboten, Nina mochte sie nicht), weiße Pillen mit Fakten rund um die Person, gestapelte Wiederholung eines Worts, Zitat in Butter.
- **Gesicht bleibt frei (hart geprüft):** `render/render.mjs` sucht vor dem Speichern auf dem nackten Foto mit OpenCV YuNet (`render/py/faces.py`, Modell `render/py/yunet.onnx`) alle Gesichter, erweitert die Box um Stirn, Haare und Kinn und vergleicht sie mit jeder Textzeile, Pille, Blase, jedem Pfeil und dem Logo. Bei Überlappung bricht das Rendern mit Fehler ab (`faceGuard`, Standard an). Die Automatik muss dann Position, Größe oder Foto ändern. Mit `FACE_DEBUG=1` entstehen `debug-N.jpg` mit roten Gesichtsboxen und grünen Textboxen. Einrichtung: `uv venv render/py/.venv` und `uv pip install opencv-python-headless numpy` (in der Action derselbe Schritt).
- **Logo** (Creme-Fassung, klein) unten links auf jeder Seite, außer wenn es Text stört.

## Fotos nur auf dem Cover (Christian, 29.09.2026)

Ninas Fotos erscheinen nur auf dem Cover, jedes Foto nur einmal (`render/covers.mjs`). Innenseiten, Reel-Abschnitte nach dem ersten Bild und Stories sind Farbflächen mit riesiger Schrift, Markierung, Chat-Blasen und eigenen Strichzeichnungen (`render/seiten.mjs`, `render/deko.mjs`). Cover-Vorlagen: Text hinter Nina, Chat, markierter Text, eingekreistes Kernwort, gestapeltes Echo-Wort (`render/viral.mjs`), Freistell-Masken in `data/masken/`. Sind alle Fotos Cover gewesen, gibt es reine Textcover.

## Umsetzung

`render/typo.mjs` (Bausteine) und `render/demo-typo.mjs` (Karussell 1 als Beispiel). Farben und Schriftstärken stehen dort, `render/palette.json` gilt für diesen Stil nicht.

## Offen

- Die Farben Butter und Rosa kommen aus der Referenz und weichen von Ninas Salbei ab. Mit Nina abstimmen.
- Bei hellen Fotos (Sonne, Himmel) reicht die Abdunklung teils knapp. Pro Foto prüfen.
- Fotos ohne erkanntes Gesicht (Nr. 2, 33–35, 37–42 der Sheet-Liste) von Hand ansehen, bevor sie als Vollbild-Hintergrund gelten: erkennt YuNet ein abgewandtes Gesicht nicht, schützt die Prüfung nicht.
- Ausgeschnittene Personen mit weißer Kontur wie im zweiten Raster (Person umrandet) sind noch nicht gebaut.

## Stil „Berg“ (Standard seit 12.12.2026, Ninas Wunsch)
- Vorbild: Ninas alte Beiträge (z. B. Buchvorstellung März 2026) und ihre Homepage.
- Cover: Foto oben, darunter runde Fläche („Berg“) in Hellgrau-Grün #d7dfde mit der Überschrift in dunklem Grün. Ohne freies Cover-Foto: Textcover in Hellgrau-Grün mit cremefarbenem Bogen unten und „NINA HÖMMEN · BEZIEHUNGSCOACHING“.
- Innenseiten: kein Foto. Wechselnd Creme #f9f7f4 und #eef1ee, Schlussseite Hellgrau-Grün. Kurze Salbei-Linie über dem Text, Text vertikal mittig, Blumenzeichnung unten links, Logo unten rechts, Seitenzahl oben rechts.
- Reels mit `ruhig: true`: erstes Bild Nina (ohne Graffiti-Wand), danach Salbei #6d7965 mit blasser Blumenzeichnung, Akzentfarbe #d7dfde statt Butter.
- Alter Foto-Typo-Stil nur noch mit `Stil: Fototypo` (oder `STIL=fototypo`).
