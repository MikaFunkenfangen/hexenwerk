# Hexenwerk: Handbuch zur Website

Stand: 29. Dezember 2026. Beschrieben ist die Gestaltung, mit der Mika sehr zufrieden ist. Sie gilt als Ausgangspunkt für alles Weitere.

- **Teil A** erklärt die Gestaltung und die Regeln.
- **Teil B** erklärt die Technik und zeigt, wie man neue Inhalte anlegt.

Weicht dieses Handbuch einmal von den Dateien ab, gelten die Dateien. Dann bitte das Handbuch nachziehen.

## Auf einen Blick

| | |
|---|---|
| Adresse | https://www.hexenwerk-forschung.com |
| Projektordner | `hexenwerk`, auf GitHub `MikaFunkenfangen/hexenwerk` |
| Veröffentlichung | Netlify stellt den Zweig `main` nach jedem Push automatisch online |
| Bauweise | HTML, CSS und JavaScript ohne Baukasten und ohne Bauschritt |
| Hauptfarben | Tinte `#0d0a08`, Elfenbein `#f3ecdd`, Papier `#ddd6c3`, Rost `#8c3a1f`, Gold `#c9a45c` |
| Schriften | Hermis Soul (große Titel), Björk (Überschriften), EB Garamond (Text) |
| Wechsel zur Handyansicht | bis 860 Pixel Breite |

---

# Teil A: Gestaltung

## 1. Leitidee

Die Seite ist ein Gang durch Renaissance-Räume und Landschaften. Hinter den Texten liegt eine durchgehende Bildwelt, die sich beim Scrollen bewegt. Davor stehen Gemälde, helle Papierbögen und große Schrift.

Der Blick ist kunsthistorisch, nicht liturgisch. Die Stimmung ist dunkel, warm und weit.

### Feste Entscheidungen

**So soll es sein**
- Oben im Titelbild steht auf allen Geräten nur das Hexengemälde von Waterhouse, ohne Architektur.
- Der Raum ist ein echtes Foto der Petersdom-Kuppel, durch das man sich hindurchbewegt. Viel Kuppel, viel Tiefe.
- Zwischen den Kapiteln liegen Renaissance-Landschaften.
- Gemälde in Artikeln und Titelgeschichten werden ganz gezeigt.
- Papierbögen sind nur so breit wie ihr Text. Auf großen Bildschirmen bleibt daneben das Bild sichtbar.
- Animationen sind schnell fertig. Der Hinweis aufs Archiv steht direkt unter dem letzten Beitrag.
- Die Seite wirkt auf alten Geräten genauso eindrucksvoll wie auf neuen.

**So soll es nicht sein**
- kein Altar und kein Baldachin
- keine gemalte oder zusammengesetzte Architektur, keine gestapelten Kuppeln
- kein Dom hinter der Hexe am Kelch („Im Kern“), dort liegt Landschaft
- nichts, was mittelalterlich wirkt
- kein Negativ-Effekt beim Erscheinen von Bildern
- keine Pfeilzeichen (↗) an Links nach außen
- keine Kompass- oder Zahnrad-Verzierungen in Artikeln
- keine Erklärungen zur Bildauswahl auf der Seite, nur kurze Bildunterschriften

## 2. Farben

Die Grundfarben stehen ganz oben in `gestaltung.css`. Wer sie dort ändert, ändert sie fast überall. Einige Schatten und Schleier sind als eigene Werte geschrieben und müssten einzeln angepasst werden.

| Name | Wert | Kürzel | Verwendung |
|---|---|---|---|
| Tinte | `#0d0a08` | `--ink` | Grundfläche, Schatten, dunkle Knöpfe |
| Elfenbein | `#f3ecdd` | `--ivory` | Schrift auf Dunkel, helle Knöpfe |
| Papier | `#ddd6c3` | `--paper` | helle Bögen und Artikelflächen |
| Dunkelbraun | `#1b1613` | `--dark` | dunkle Fläche, Kapitelbild Fundstücke |
| Rost | `#8c3a1f` | `--rust` | Initialen, Zitate, Links beim Überfahren |
| Gold | `#c9a45c` | `--gold` | Schlagworte, Linien, Menü, Markierungen |

**Ergänzende Töne**

| Wert | Verwendung |
|---|---|
| `#1e1712` | Schrift auf Papier |
| `#f0d59a` | helles Gold für die gerade gelesene Zeile |
| `#c3d2ea` und `#eab08a` | helles Lapisblau und Kupfer in der Schauzeile, Lapisblau auch als Fläche am Schluss der Startseite |
| `#1f3566` und `#d9a441` | tiefes Blau und Ocker, nur für die Ringe am Schluss (der dritte ist Rost) |
| `#14100c` und `#120e0b` | Siegel und Menüfläche |
| `rgba(20,15,12,.84)` bis `.9` | durchscheinende dunkle Tafeln über der Landschaft |
| `rgba(140,58,31,.4)` | feiner Rahmen in den Papierbögen |
| `rgba(13,10,8,…)` | Schleier, die Schrift auf Bildern lesbar halten |

**Lesbarkeit (Kontrast).** Die gängige Empfehlung (WCAG, Stufe AA) ist mindestens 4,5 für normalen Text.

| Schrift auf Fläche | Kontrast |
|---|---|
| Elfenbein auf Tinte | 16,8 |
| Dunkle Schrift auf Papier | 12,2 |
| Gold auf Tinte | 8,4 |
| Rost auf Papier | 5,3 |

Die Werte gelten für deckende Flächen. Über Bildern sorgen die Schleier für Lesbarkeit, dort immer mit dem Auge prüfen. Gold auf Papier ist für Text zu schwach.

## 3. Schriften

| Schrift | Rolle | Datei |
|---|---|---|
| **Hermis Soul** | große Titel, Menü, Initialen, Wortmarke | `assets/fonts/hermis-soul/` |
| **Björk** (CCS Bjork) | Überschriften von Beiträgen, Zitate im Artikel | `assets/fonts/bjork-serif/` |
| **EB Garamond** | Fließtext, Bildunterschriften, Kleines | `assets/fonts/google/` |

Alle Schriften kommen vom eigenen Server. Es gibt keine Verbindung zu Google.

### Größen

Viele Größen wachsen stufenlos mit dem Bildschirm. „46–124“ heißt: mindestens 46, höchstens 124 Pixel.

| Element | Schrift | Größe in Pixel | Zeilenhöhe |
|---|---|---|---|
| Wort „Hexenwerk“ im Titelbild | Hermis | 19 % der Textbreite | 1 |
| Kapiteltitel | Hermis | meist 14–15 % der Textbreite | 1 |
| Seitentitel (Unterseiten) | Hermis | 46–124 | 1 |
| Artikeltitel | Hermis | 38–86 | 1,04 |
| Archivtitel | Hermis | 58–150 | 0,95 |
| Einleitungssatz im Kapitelbild | EB Garamond | 25–46 | 1,12 |
| Titel einer Titelgeschichte | Björk | 25–50 | 1,22 |
| Zwischenüberschrift im Artikel | Björk | 27–39 | 1,2 |
| Zitat im Artikel | Björk, Rost | 35–56 | 1,18 |
| Schauzeile „Hexenwerk ist ein fein kuratierter Publikationsort …“ | Hermis, EB Garamond kursiv, Björk im Wechsel | 5–15 % der Textbreite, am Handy bis 19 % | 1 |
| Artikeltext und Projekttext | EB Garamond | 22–28 | 1,56 und 1,5 |
| Kurztext einer Titelgeschichte | EB Garamond | 20–25 | 1,5 |
| Grundtext | EB Garamond | 20, Handy 19 | 1,5 |
| Artikeltext am Handy | EB Garamond | 20 | 1,56 |
| Bildunterschrift | EB Garamond kursiv | 15 | je nach Stelle |

### Satzregeln
- Der erste Absatz beginnt mit einer großen Initiale in Rost (Hermis).
- Eine Textzeile ist rund 28 bis 32 Schriftgrößen breit.
- Schlagworte, Dachzeilen und Bildunterschriften sind kursiv.
- Fließtext wird am Zeilenende getrennt, Überschriften werden ausgewogen umbrochen.
- Große Überschriften nehmen zwei Farben aus dem Gemälde daneben an und leuchten leise. Die Töne stehen je Abschnitt als `--c1` und `--c2` in `folge.css` („Große Überschriften nehmen Farben …“), der Schein als `--s1` und `--s2`. Auf schwachen Geräten entfällt der Schein, bei reduzierter Bewegung steht das Licht still.

## 4. Abstände und Raster

| Maß | Wert | Kürzel |
|---|---|---|
| Linke Spalte (Verzeichnis) | 236 Pixel, am Handy 0 | `--rail` |
| Innenrand | 4 % der Breite, 20–64 Pixel | `--pad` |
| Rechter Rand neben Flächen | 7 % der Breite, 24–120 Pixel | `--rechts` |
| Lesegröße auf breiten Seiten | 1,35 % der Breite, 22–28 Pixel | `--fs` |
| Textbreite für große Titel | Fensterbreite minus linke Spalte, 12 Pixel und Innenrand | `--tw` |
| Eine Einheit Bildschirmhöhe | 1 % der sichtbaren Höhe | `--svh` |

| Abstand | Wert |
|---|---|
| Innenabstand der Flächen oben und unten | 9 % der Breite, 56–128 Pixel |
| Zwischen Titelgeschichten | 16 % der Bildschirmhöhe, Handy 11 % |
| Zwischen Kapiteln | 110 % der Bildschirmhöhe, Handy 95 % (hier zeigt sich die Landschaft) |
| Vor dem Archiv-Hinweis | 7 % der Bildschirmhöhe, mindestens 34 Pixel |
| Zwischen Absätzen | 1,1 Schriftgrößen |

### Breite der Papierbögen (ab 861 Pixel)

| Fläche | Textbreite | Lage |
|---|---|---|
| Das Projekt | 32 × `--fs` | links |
| Artikel | Text 28,4 × `--fs`, Blatt 36 × `--fs` plus Innenrand | mittig neben der linken Spalte |
| Impressum, Datenschutz | 18rem für Überschriften, 29 × `--fs` für Text | links |
| Schwebender Bogen | höchstens 41rem | je nach Szene |
| Archivliste | höchstens 1180 Pixel | mittig |

### Bildschirmgrößen

| Bereich | Verhalten |
|---|---|
| ab 861 Pixel | linke Spalte sichtbar, Bild und Text nebeneinander |
| bis 860 Pixel | eine Spalte, Verzeichnis nur im Menü |
| bis 1180 Pixel | Zwischentöne untereinander |
| Handy quer (bis 960 breit und 500 hoch) | eigene Anordnung, Gemälde rechts |

## 5. Bausteine

| Baustein | Aussehen | Name im Code |
|---|---|---|
| Kapitelbild | bildschirmfüllendes Gemälde in Schichten, bleibt beim Scrollen kurz stehen | `.track` und `.plate` |
| Titelgeschichte | dunkle Tafel, ganzes Gemälde neben dem Text, Seiten wechseln sich ab | `.essay-card` |
| Zwischenton | Papierblatt mit rundem Bild und feinem Rahmen, leicht gedreht | `.blaettchen` |
| Fundstücke | drei Holzschnitte nebeneinander, darunter ein Platzhalter | `.cuts`, `.archiv-specimen` |
| Archiv-Hinweis | helle Leiste mit Pfeil nach rechts | `.zum-archiv` |
| Papierbogen | Papier mit feinem Rahmen, schwebt | `.bogen` |
| Leuchtender Satz | Wörter werden beim Scrollen nacheinander hell | `.licht` |
| Artikelblatt | Papierfläche, Text in der Mitte | `.panel.paper.essay-body` |
| Zitat | groß, Rost, Björk | `.essay-pullquote` |
| Bildpause im Artikel | freier Blick auf die Landschaft mit einem Satz | `.essay-fullbleed` |
| Siegel | runder Menüknopf mit goldenen Linien, 92 Pixel, Handy 74 | `.siegel` |
| Menü | Himmelsscheibe mit rundem Gemälde und neun Einträgen | `.menue` |

Die Ecken sind gerade. Rund sind nur Siegel, Himmelsscheibe und Rundbilder.

## 6. Bewegung

- **Kuppel:** Beim Scrollen gleitet der Blick auf die Kuppel zu und hinauf zur Öffnung. Nahes zieht schneller vorbei als Fernes.
- **Titelbild:** Die Hexe tritt vor den Schriftzug.
- **Kapitelbilder:** Himmel, Landschaft und Figuren bewegen sich verschieden schnell.
- **Landschaften:** Sie ziehen langsam seitlich vorbei.
- **Schauzeile:** Die vier Zeilen gleiten beim Scrollen gegeneinander, ein Lichtschein wandert durch die Buchstaben. Ab Sparstufe 1 steht das Licht still (`.schau` in `folge.css`).
- **Schluss der Startseite:** Drei Ringe, einer je Format, finden beim Scrollen zusammen (Borromäische Ringe: keiner hält ohne die anderen). Nur hier ist die Fläche hell, als bewusster Stilbruch (`.schluss` in `folge.css`).
- **Ausklang:** Danach steht der letzte Absatz groß vor der Kuppel, dazwischen bleibt der Blick frei. Die Kamera fährt dabei noch einmal langsam vom Gewölbe bis hinauf in die Laterne (`.ausklang` in `folge.css`, Kameraweg in `buehne.js`).
- **Goldstaub:** Er schwebt über allem, am Computer rund 150 Körner, am Handy 55.
- **Maus:** Raum und Bilder folgen am Computer leicht dem Zeiger.
- **Tempo:** Die typische Bewegung startet schnell und läuft weich aus (`cubic-bezier(.16,1,.3,1)`), meist 0,5 bis 1,5 Sekunden.

Wer im Betriebssystem „Bewegung reduzieren“ eingestellt hat, bekommt eine ruhige, vollständige Fassung.

---

# Teil B: Technik

## 7. Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Titelbild, Projekt, Titelgeschichten (I), Zwischentöne (II), Fundstücke (III), Im Kern (IV), Ausblick |
| `ueber.html` | Person, Interessen, Veröffentlichtes, Plattform, Kontakt |
| `die-heckensitzende.html` | Artikel, veröffentlicht |
| `essay.html` | Artikel über Kate Bush. Auf der Startseite steht „Demnächst“ ohne Link, die Datei ist über ihre Adresse aber schon erreichbar |
| `archiv.html`, `archiv-zwischentoene.html`, `archiv-fundstuecke.html` | die drei Archive |
| `impressum.html`, `datenschutz.html` | Rechtliches, das Impressum enthält den Bildnachweis |
| `_redirects` | leitet die frühere Projektseite auf die Startseite um und hält dieses Handbuch aus dem Netz |

## 8. Gestaltungsdateien und Skripte

| Datei | Aufgabe |
|---|---|
| `gestaltung.css` | Grundlage für alle Seiten: Farben, Maße, Schriften, Startseite |
| `seiten.css` | Artikel, Über, Impressum, Datenschutz |
| `folge.css` | Szenen auf Startseite und Über-Seite |
| `tafeln.css` | Titelgeschichten, Zwischentöne, Archive |
| `menue.css` | Siegel und Menü |

| Skript (`assets/js/`) | Aufgabe |
|---|---|
| `leistung.js` | misst, wie flüssig die Seite läuft, und spart bei Bedarf. Muss als Erstes geladen werden |
| `buehne.js` | Startseite: Kapitelbilder, Hintergrundwechsel, Scrollen |
| `raum.js` | Kamerafahrt durch die Kuppel |
| `seite.js` | Bewegung auf Über, Artikeln und Rechtsseiten |
| `folge.js` | leuchtende Sätze und schwebende Bögen |
| `floete.js` | Blockflöte als 3D-Modell, dasselbe wie auf der Musikseite |
| `einklang.js` | Startseite: Flöte aus drei Teilen vor der Kuppel, dazu das Lied |
| `tafeln.js` | Titelgeschichten, Archive, Rücksprung aus dem Archiv |
| `staub.js` | Goldstaub |
| `menue.js` | Menü mit allen Einträgen |

**Die Kuppel.** `raum.js` zerlegt ein einziges Foto in Pfeiler, Wand, Gewölbe und Kuppel. Für jede Fläche wird die Bewegung einer Kamera berechnet, die Grafikkarte zeichnet sie. Hinter den vorderen Flächen liegt `blick-hinten`, damit keine Löcher entstehen. Umrisse und Kameraweg stehen oben in der Datei und gelten nur für dieses Foto.

**Das Titelbild.** Es besteht aus Hintergrund, Rauch und Hexe (`kreis-…`). Auf breiten Bildschirmen setzt `kreis-saum` die Landschaft nach links fort. Dieser Teil ist aus Stücken des Gemäldes zusammengesetzt und stammt so nicht von Waterhouse.

**Die Flöte.** Drei Teile stehen für die drei Formate und schrauben sich beim Scrollen zusammen. Danach lässt sich ein Ausschnitt aus „Agony of the Flower“ abspielen (`assets/ton/`, 2:03 bis 2:35). Die Grifflöcher glühen nach der gemessenen Lautstärke, die Zahlenreihe steht als `PEGEL` in `einklang.js`. Bei einem anderen Ausschnitt muss sie neu gemessen werden. Ohne Grafikbeschleunigung zeigt die Seite `ansichten` aus `assets/images/floete/`. Zum Ausprobieren `?ansichten` an die Adresse hängen. Dahinter fährt die Kamera weiter durch die Kuppel (`raum.js`), `einklang.js` legt nur Dunkelheit und Licht darüber.

**Sparstufen.** Stufe 0 zeigt alles. Stufe 1 lässt teure Beigaben weg, Stufe 2 ist für Rechner ohne Grafikbeschleunigung. Die Seite wählt selbst und speichert dabei nichts.

## 9. Bilder

Die Bilder liegen in `assets/images/renaissance/`, die runden Menübilder in `menue/`, die Porträts in `assets/images/brand/`.

- Fast jedes Bild gibt es als AVIF (klein und modern) und als JPG oder PNG für ältere Browser. Dateien mit `-klein` sind für kleinere Bildschirme.
- AVIF-Bilder brauchen gerade Pixelmaße, sonst bleiben sie in manchen Browsern schwarz.
- Freigestellte Figuren haben für alte Browser zusätzlich eine Maske (`-maske1.png`).
- Nur gemeinfreie Werke oder CC0 verwenden. Jedes neue Bild kommt in den Bildnachweis im Impressum.

| Wo | Bild |
|---|---|
| Titelbild | John William Waterhouse, The Magic Circle, 1886 |
| Kuppelraum | Petersdom, Fotografie von Alf van Beem (CC0), Wikimedia Commons „St. Pieter photo-14.JPG“ |
| Landschaften | Joachim Patinir, Überfahrt über den Styx, und Umkreis, Taufe Christi |
| Kapitel I | Hans Baldung Grien, Zwei Hexen, 1523 |
| Kapitel II | Francisco de Goya, Hexenflug, 1798 |
| Kapitel III | Albrecht Dürer, Die Hexe, um 1500 |
| Kapitel IV | Evelyn De Morgan, The Love Potion, 1903 |

Die vollständige Liste steht im Impressum.

## 10. Anleitungen

### Neuen Artikel anlegen
1. `die-heckensitzende.html` kopieren und umbenennen, nur Kleinbuchstaben und Bindestriche.
2. Titel, Beschreibung, Vorschauangaben (`og:…`), Schlagworte, Gemälde und Text ersetzen.
3. Auf der Startseite in `index.html` die passende Tafel anpassen: `<div class="essay-card essay-card--upcoming">` wird zu `<a href="…" class="essay-card">`, am Ende steht `</a>`. „Demnächst“ durch Datum und Lesezeit ersetzen.
4. In `archiv.html` ebenso: `<div class="zeile">` wird zu `<a class="zeile" href="…">`.
5. In `assets/js/menue.js` den Dateinamen in der Zeile mit `const eigen` ergänzen, damit das Menü „Archiv“ markiert.
6. Neues Gemälde in den Bildnachweis eintragen.

### Neuen Zwischenton oder neues Fundstück anlegen
- Zwischenton: in `index.html` einen Block `<article class="blaettchen" data-t>` kopieren, dann die Zeile in `archiv-zwischentoene.html` ergänzen.
- Fundstück: Bild in `index.html` im Kapitel Fundstücke ergänzen, dann die Zeile in `archiv-fundstuecke.html`.

### Menü ändern
Alle Einträge stehen in `assets/js/menue.js` in der Zeile `const P=`. Kommt einer hinzu, muss auch die Himmelsscheibe angepasst werden, sie ist auf neun Einträge ausgelegt. Daneben gibt es in jeder HTML-Datei ein einfaches Menü für Browser ohne JavaScript.

### Nach jeder Änderung an CSS oder JavaScript
In allen HTML-Dateien die Kennung hinter `?v=` ändern, überall gleich. Sonst sehen Besucher noch die alte Fassung.

### Ansehen und veröffentlichen
1. Vorschau im Projektordner starten:

   ```bash
   python3 -m http.server 8124
   ```

   Dann http://localhost:8124 öffnen.
2. Änderung committen.
3. In GitHub Desktop auf „Push origin“ klicken. Danach stellt Netlify die Seite online.

## 11. Prüfliste vor dem Veröffentlichen

- [ ] Handy hochkant (390 × 844) und quer (844 × 390)
- [ ] Tablet (820 × 1180)
- [ ] Laptop (1366 × 768)
- [ ] iMac (2560 × 1300): keine leeren Flächen neben Texten
- [ ] Safari und Chrome
- [ ] Rechner ohne Grafikbeschleunigung, Ziel sind rund 60 Bilder pro Sekunde
- [ ] „Bewegung reduzieren“ eingeschaltet
- [ ] Text auf jedem Hintergrund gut lesbar
- [ ] Bedienung nur mit der Tastatur, auch im Menü
- [ ] Bildnachweis vollständig, `?v=` geändert

Für alte Browser: Neuere CSS-Angaben wie `svh`, `inset`, `aspect-ratio`, `cqw` oder `:has` nur mit Ersatz verwenden.

## 12. Offen

- Test auf einem echten alten Handy und einem echten alten ThinkPad. Bisher wurden sie nur nachgestellt.
- Der Fotograf des Fotos von Loïe Fuller (1901) ist nicht geklärt: https://lccn.loc.gov/2005685077
- Lizenzen von Hermis Soul und CCS Bjork: Im Projekt liegt kein Lizenztext. Die Kaufbelege oder Lizenzen am besten getrennt aufbewahren und prüfen, ob sie die Nutzung im Web abdecken.
- Reste der früheren Gestaltung, die keine Seite mehr einbindet: `styles.css`, `main.js`, der Ordner `assets/intro/` und einige Schriften in `assets/fonts/google/` (Cormorant Garamond, IM Fell English, Source Sans 3). Der Ordner `vorschau/` ist der alte Entwurf und liegt nur auf Mikas Mac. Vor dem Löschen einzeln prüfen.
