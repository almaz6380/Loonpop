# CLAUDE.md — LoonPop (Ballon-Geschicklichkeitsspiel)

## In einem Satz

Ein Ballon schwebt durch ein Level; der Spieler bedient ein **Laubgebläse** am
unteren Rand, das den Ballon nach oben bläst. **Nadeln** lassen ihn platzen.
Die sechste App von Josef.

**Repository:** https://github.com/almaz6380/loonpop (⚠ seit 30.10.2026
**öffentlich**, damit die Actions kostenlos laufen; privat waren die Freiminuten
aufgebraucht. Also nie Schlüssel, Passwörter oder Tokens ins Repo, nur in die
Secrets.)
**Stand:** M2 fertig — Fortschritt auf dem Gerät, Endlos-Modus. Seit 02.10.2026
wird **nur noch nach oben** gespielt: fünfzehn Hoch-Level (IDs 1, 2, 3, 6, 8, 10, 13–21) und Endlos ↑. Strecken
(Level 4, 5, 7, 9, 11, 12) und Endlos → sind ausgeblendet, nicht gelöscht
(`LEVEL` in `level/index.ts` filtert, `npm test` prüft sie weiter). Siehe README für die Reihenfolge bis zum Store.
**Store:** Version 1.0 (Android versionCode 1, iOS Build 1) am 04.10.2026 bei
Apple (Warten auf Prüfung) und Google (zur Prüfung, verwaltete Veröffentlichung
aus, geht nach der Freigabe von selbst live) eingereicht. **1.1** (M6, Branch
`werbung`): Werbung über AdMob und Kauf „Werbung entfernen“ über RevenueCat, Josef
hat „beides“ gewählt. Stand 04.10.2026: Code, AdMob-IDs, DSGVO-Nachricht,
RevenueCat-Schlüssel und der Apple-Kauf sind fertig. Der Google-Kauf, das
Verknüpfen in RevenueCat und `MIT_TESTANZEIGEN = false` warten, bis 1.0 freigegeben
ist (Reihenfolge in docs/store.md auf `werbung`, „Version 1.1“). Erst dann nach
`main`, sonst stünde die neue Datenschutzerklärung schon neben der App ohne Werbung.
⚠ **30.10.2026: Apple lehnte 1.0 nach 4.3(a) ab** („ähnliches Konzept wie andere
Apps“). Google prüft getrennt davon. Darauf folgte Build 2 (iOS) bzw.
versionCode 2: Anleitung in Level 1, Ton, Vibration, neues Startbild und Menü,
Store-Texte und -Bilder, die die Steuerung zuerst zeigen. Am 30.10.2026
abends hat Josef im Prüfungscenter geantwortet (Text in docs/store.md, „Ablehnung
4.3(a)“) und „Prüfung aktualisieren“ getippt. Seitdem steht 1.0 mit **Build 2 auf
WAITING_FOR_REVIEW**. Lehnt Apple wieder ab, folgt der Einspruch beim App Review
Board (docs/store.md).
⚠ Eine abgelehnte Einreichung (UNRESOLVED_ISSUES) nicht per `aufraeumen`
zurückziehen. Neu einreichen über Antwort und „Prüfung aktualisieren“ in ASC,
sonst geht der Zusammenhang mit der Ablehnung verloren.
**22.11.2026: Apple hat 1.0 freigegeben.** `werbung` ist auf
`claude/optimistic-darwin-k01rmb` mit `main` zusammengeführt, Version **1.1**
(Android versionCode 3, iOS Build 3). Stand und offene Schritte: Abschnitt
„Version 1.1“ unten.
**Bedienung:** Josef arbeitet meist vom Handy. Kein Deploy, kein Release, kein
Löschen ohne ausdrückliches „ja" im Chat.
**Testversion im Browser:** https://loonpop.almaz6380.workers.dev (seit 01.10.2026,
vorher `loonpop-rust.vercel.app`, bis Vercel den Account pausiert hat). Cloudflare
Workers baut selbst aus `main` (`wrangler.jsonc`, nur `dist/`). Josef hat am
01.10.2026 auf die Frage im Chat mit „ja" geantwortet: Jede nach `main` übernommene
Änderung darf diese Testversion automatisch veröffentlichen. Für Store-Releases gilt
weiter das ausdrückliche „ja".

## Die drei Regeln, an denen das Spiel hängt

**1. Trägheit ist Absicht, kein Fehler.** Der Ballon reagiert verzögert und treibt
nach dem Loslassen weiter. Wer das „schwammig" findet und die Dämpfung hochdreht,
baut ein anderes Spiel — das Vorausdenken IST die Aufgabe.

**1a. Das Gebläse KIPPT (seit 23.11.2026, Josefs Entscheidung).** Bis dahin blies
es nur senkrecht, seitlich ging es allein über den Strahlrand — Josef: zu träge,
„was ist, wenn ich schnell nach links oder rechts will?“. Jetzt (`steuerung.ts`):
Das Gebläse fährt dem Finger auf einer Schiene nach (höchstens `FAHRT_MAX`),
kippt je nach Vorsprung des Fingers bis 40°, und ein kurzer Wisch gibt einen
Windstoß (Abklingzeit 1,5 s). Still stehend bläst es senkrecht, der Strahlrand
drückt weiter zur Seite. Gerechnet wird in der Physik (`schritt` → `steuern`),
nicht im Zeichnen; `strahlKraft` rechnet im gedrehten Kegel, `zeichnen.ts` dreht
denselben Kegel (Falle 7). Ohne `ziel` (Bot, alte Tests) verhält es sich wie vorher.
**1b. Der Ballon folgt dem Finger (seit 27.11.2026, Josefs Entscheidung).** Josef: „was,
wenn ich den Ballon schnell nach links oder rechts will?“ Gemessen kam er über die Neigung
allein auf höchstens ~175 px/s, und fuhr das Gebläse unter ihm durch, drückte der Strahlrand
ihn sogar in die falsche Richtung. Jetzt zeigt der Finger, wohin der BALLON soll: Das Gebläse
fährt hinter ihn (bis 1100 px/s, `VERSATZ` aus Höhe × tan(Winkel)), zielt per `atan2` AUF den
Ballon (⚠ nicht aufs Ziel — sonst verfehlt der gekippte Kegel ihn, so im ersten Entwurf), und
`seitenZug` (Feder 55, Bremse 11, höchstens 3200 px/s²) zieht ihn hin. Er wirkt nur im Strahl und
nur beim Blasen. Ergebnis (`steuerung.test.ts`): 300 px in ~0,6 s, Spitze ~700 px/s, ohne
Überschwingen. Senkrecht bleibt die Trägheit. Ohne `ziel` (Bot) wie vorher.
**Bildausschnitt:** Hoch-Level füllen seit 23.11.2026 die Bildschirmhöhe, die
Kamera folgt dem Ballon seitlich (`kameraMitte`), keine dunklen Balken mehr.

**2. Tempo kommt über den Level, nie über die Physik.** Schneller wird ein Level
durch engere Gassen, stärkeren Wind (`tempo.windKraft`) und Zeitlimits. Ein
zweiter Physik-Modus wären zwei Spiele, die sich beide nur halb gut anfühlen.
**Spieltempo:** Die Physik läuft mit `SPIELTEMPO` = 1,4 Spielsekunden je
echter Sekunde (`schleife.ts`). ⚠ Josef fand am 02.10.2026 den Ballon zu träge
und alles zu langsam. Statt einzelne Kräfte zu verdrehen, läuft dieselbe Physik
schneller ab: Wegsuche, Bot und Zeitfenster rechnen in Spielzeit und bleiben
gültig. Angezeigte Zeiten und Zeitlimits sind Spielzeit.
⚠ Nachmessen statt raten: `npm run pruefen` (`steigflug()` in `src/spiel/pruefung.ts`)
simuliert einen Steigflug ohne Browser und sagt, wie viele Pixel der Ballon in der ersten Sekunde steigt.
Richtwert **rund 150 px** — bei den ersten Werten waren es 504, und der Ballon
schoss durchs Level. `blaskraft` ist die Schraube.

**3. Der Spielkern kennt kein React und keinen Browser.** `src/spiel/` ist reines
TypeScript. Nur so ist er testbar — und nur so bleibt er deterministisch.

## Zwei Level-Arten

| `art` | Aufgabe | Kamera |
|---|---|---|
| `hoch` | Der Ballon muss nach **oben**; das ganze Level passt auf den Schirm | fest |
| `strecke` | Der Ballon muss nach **rechts**; das Level ist breiter als der Schirm | läuft waagerecht mit |

Auf Strecken treibt ein **Grundwind** (`Level.grundwind`) den Ballon nach rechts.
⚠ Ohne ihn müsste man ihn über den Strahlrand dorthinschieben — bei 2700 px
Strecke wären das gut 30 Sekunden Seitwärtsschieben. Mit Grundwind wird daraus,
was es sein soll: Der Ballon treibt wie ein Blatt, du hältst ihn in der Luft und
lenkst; durch Versetzen beschleunigst du oder bremst.

⚠ **`art` wird nicht aus der Größe erraten.** Bei welchem Seitenverhältnis
gescrollt würde, hinge sonst vom Gerät ab — dasselbe Level wäre auf einem
breiten Schirm ein anderes Spiel.

## Wie das Spiel aussehen soll

Freundlich und ruhig: heller Himmel, Wiese, klare Silhouetten. Alles wird im
Canvas gezeichnet (`zeichnen.ts`), nur die Nadel ist ein Bild.

**Tiefe kommt aus Parallaxe.** Wolken (drei Schichten) und Hügel (zwei) wandern
langsamer als das Level. ⚠ Ihr Abstand richtet sich nach dem **sichtbaren
Ausschnitt** — ein fester Abstand von 2500 px ließ auf einem 590 px breiten
Handy-Ausschnitt nie eine Wolke ins Bild, und der Himmel blieb einfach leer.

⚠ **Kein `Math.random()` im Zeichnen.** Jede Streuung (Grashalme, Wolken,
Blätter) kommt aus `streu(n)` — einer reinen Funktion über Index und Zeit.
Sonst flackert das Bild von Bild zu Bild und ein Screenshot ließe sich nie
wiederholen.

⚠ **Nur den sichtbaren Ausschnitt bestücken.** Über eine 3500 px lange Strecke
wären es sonst hunderte Grashalme je Bild, von denen 85 % niemand sieht.

**Das Menü ist eine Szene** (`MenuePage.tsx`, seit 03.10.2026): Himmel, ziehende
Wolken, Hügel und Wiese aus denselben Bildern wie im Spiel. In der Mitte steht das
Gebläse, darüber schwebt der Ballon im Strahl, so erklärt der erste Blick das Spiel.
Der große Knopf „Spielen“ startet das erste offene, noch nicht geschaffte Level
(`naechstes` in `fortschritt.ts`). Die Level liegen als Raster aus 5 Spalten
darunter. Titel und Knöpfe nutzen Fredoka (OFL), die Schrift liegt in
`public/schrift/`, weil die App offline läuft. ⚠ Bewegt wird nur per CSS-`transform`
(Falle 18), und bei `prefers-reduced-motion` steht alles still.

**Das Startbild** (iOS und Android, `startbild()` in `scripts/app-bilder.py`, seit
30.10.2026) zeigt dasselbe wie das Menü: Landschaft, Schriftzug, Ballon im Strahl.
⚠ iOS füllt das 2732er-Quadrat seitenfüllend, auf dem iPhone bleibt nur die
mittlere Spalte (~45 %). Alles Wichtige richtet sich nach ihr.
⚠ Das Menü blendet beim Öffnen nacheinander ein (knapp 1 s).
`store-bilder.mjs` wartet deshalb 1,5 s vor dem Foto.

**Der Nachklang** (Fetzen beim Platzen, Funken beim Ankommen) hängt an
`welt.nachher`, einer eigenen Uhr. ⚠ `welt.zeit` taugt dafür nicht: Die steht ab
dem Ende still, weil die Physik nicht weiterrechnet. Das Ende-Fenster erscheint
mit 800 ms Verzögerung — sonst fällt es genau über den Moment, auf den man
gewartet hat.

## Bilder

Himmel, Wolken, Hügel, Wiese, Ballon und Gebläse kommen seit dem 02.10.2026 aus Gemini
(`public/bilder/`, Quellen in `scripts/bild-quellen/`). Freigestellt werden sie
mit `python3 scripts/bilder-freistellen.py` (braucht Pillow und NumPy).

- ⚠ **Bestellt auf EINER glatten Farbe:** Grün #00FF00 für Ballon und Gebläse,
  Magenta #FF00FF für die Natur. Gemini liefert JPG ohne Durchsichtigkeit, und
  ein „durchsichtiger“ Hintergrund kommt als eingebranntes Schachbrett (siehe Nadel).
  Die Durchsichtigkeit wird aus dem Abstand zur Schlüsselfarbe gerechnet, die
  Kantenfarbe zurückgerechnet. Sonst bleibt ein grüner bzw. pinker Saum.
- ⚠ **Kacheln werden gespiegelt, nicht überblendet.** Gemini hält „seamlessly
  tileable“ nicht ein. Ein Überblenden der Ränder gab doppelte, halb
  durchsichtige Hügelkanten. Jede zweite Kachel gespiegelt (`kacheln()` in
  `zeichnen.ts`) passt immer.
- ⚠ **Der Ballon wird so groß gezeichnet, wie er rechnet:** von −r bis zur
  Knotenspitze, Seitenverhältnis `BALLON_BILD_SEITEN`. Neues Bild → neu messen
  (der Test in `ballonform.test.ts` schlägt sonst an).
- Jedes Bild hat seinen gemalten Rückfall, solange es lädt (`bild()` liefert
  dann `null`).
- ⚠ **Das Gebläse muss gedrungen sein.** Die Düse sitzt nur 96 px über dem Boden,
  der Strahl ist dort 68 px breit (`MUND`). Das zweite Gemini-Bild mit langem Rohr
  wäre auf diese Höhe 12 px schmal gewesen. Das dritte (kurzer, breiter Trichter)
  wird mit 48 px Trichterrand gezeichnet (`bildmasse.ts`); mit 56 px ragte es so
  weit unter den Boden, dass vom Motor nichts mehr zu sehen war. Die Öffnung
  sitzt genau an der Düse. Unter dem Boden wird nichts gezeichnet (Clip).

## Nadeln

Gezeichnet werden sie aus **einem Bild**: `public/nadel.png`, senkrecht mit der
Spitze nach unten. `zeichnen.ts` stempelt es gedreht an jede Nadelposition.
Vorher waren es Striche mit rotem Punkt — die Silhouette eines Streichholzes.

⚠ **Das Bild kam als JPG** (mit Gemini erzeugt, 27.09.2026). Der
Schachbrett-Hintergrund, der Durchsichtigkeit andeuten soll, war als graue Karos
**eingebrannt**. `scripts/nadel-freistellen.py` stellt es frei; Quelle liegt als
`scripts/nadel-quelle.jpg` daneben. Die Falle darin: **Helles Silber liegt nah
am hellen Karo-Ton** — 62 % der Nadelfläche treffen ihn. Wer nur nach dem
Karo-Anteil aussortiert, schneidet die Nadel selbst heraus. Deshalb gilt: das
größte eingeschlossene Gebiet ist die Nadel, kleinere mit hohem Karo-Anteil sind
Löcher (das Öhr).

⚠ **Rückfall auf den Strich, solange das Bild lädt** — sonst ist das Level in
den ersten Bildern leer, und das sieht aus wie ein Fehler.

⚠ Die Nadel wird **1,5-fach breiter** als maßstabsgetreu gezeichnet: Bei 1:12
wäre sie auf 60 px Länge fünf Pixel breit und am Handy kaum zu sehen.

Drei Sorten, alle über `Nadel` in `typen.ts`:

| | |
|---|---|
| **fest** | steht still |
| **pendel** | fährt einen Weg hin und her |
| **faellt** | fällt oben herein, verschwindet unten, fängt von vorn an |

**Wandernde Reihen** (seit 02.10.2026, Level 19–21 und Endlos ↑ ab ~120 m): Eine
ganze Reihe fährt samt Lücke hin und her. Gebaut wird sie mit `wandernd()` in
`nadelfeld.ts` aus lauter Pendelnadeln mit gleichem Weg und gleicher Dauer, eine
neue Nadelart gibt es dafür nicht. Bei `zeit` = 0 (und dann alle `dauer`
Sekunden) liegt die Lücke an ihrem Platz. Man wartet auf diesen Moment.
⚠ Die Reihe reicht um ihren Weg über den Levelrand hinaus, sonst öffnete sich
am Rand ein zweites Loch.

⚠ **Bewegte Nadeln werden aus der ZEIT gerechnet, nie fortgeschrieben.**
`nadelJetzt(nadel, zeit, hoehe)` ist eine reine Funktion. Fortgeschriebene
Positionen hingen an der Bildrate, und derselbe Lauf liefe auf zwei Geräten
verschieden — der Endlos-Seed wäre wertlos.

**Nadelfelder statt Balken:** Eine Sperre besteht aus vielen einzelnen Nadeln,
nicht aus einer langen Linie. Erzeugt werden sie mit `npm run nadelfeld`
(`src/spiel/nadelfeld.ts`). Je nach Richtung gilt eine andere Regel:

- **Spalte** (Nadeln hintereinander, Strecken): Die Nadel muss **kürzer sein als
  ihr Abstand** (60 lang, 70 Abstand), sonst verschmelzen sie optisch zu einem
  Balken. Die 10 px Lücke ist für den 52 px breiten Ballon trotzdem dicht.
- **Reihe** (senkrechte Nadeln nebeneinander, Hoch-Level): Der Abstand muss
  **kleiner als der Ballon** sein, höchstens 48 px. ⚠ Bis zum 01.10.2026 standen
  sie auch hier 70 px auseinander. Der Ballon passte mit je 9 px Luft
  dazwischen durch, und die Reihen in Level 1–3 waren gar nicht dicht. Ein Test
  in `pruefung.test.ts` hält das fest.

**Fallende Nadeln gehören in die Durchlasslücken**, nicht in ein Stachelfeld:
Dort, wo der Ballon ohnehin nicht durchkommt, sind sie wirkungslos.

## Fallen, die schon zugeschnappt sind

1. **Tunneling.** Geprüft wird der **Weg** des Ballons (vorher → jetzt) gegen die
   Nadel, nicht seine Endposition. Sonst springt er bei hohem Tempo in einem
   Schritt über die Nadel und überlebt sie zufällig, je nach Bildrate. Ein
   Test in `physik.test.ts` hält das fest.
2. **Feste Schrittweite.** `schritt()` rechnet immer mit `DT` (1/120 s), die
   Schleife ruft dafür mehrmals auf. Ohne das ist das Spiel auf einem 120-Hz-Gerät
   ein anderes als auf einem mit 60 Hz, und kein Lauf ist reproduzierbar.
3. **Das Canvas-Transform nur EINMAL setzen.** Die Pixeldichte (`dpr`) setzt die
   Spielseite; `zeichne()` darf sie nicht zurückstellen. Am 27.09. tat es das —
   das ganze Spielfeld saß in der linken oberen Ecke, der Rest war schwarz.
4. **`Math.random()` hat hier nichts verloren.** Zufall läuft über
   `zufall.ts` (mulberry32, übernommen aus der Social-Automatik). Ein Endlos-Lauf
   muss aus seinem Seed nachspielbar sein, sonst ist ein Bestenlisten-Eintrag
   nicht überprüfbar.
5. **Ein Level, das man ohne Eingabe schafft, ist kein Level.** Level 1 hatte
   Start und beide Lücken auf einer Linie — der Ballon stieg von allein durch.
   Lücken gehören versetzt.
6. **Vorschau serviert `dist/`.** Nach einer Änderung an einem Level (JSON wird
   ins Bundle eingebacken) erst `npm run build`, sonst prüft man den alten Stand.
7. **Der gezeichnete Kegel MUSS der gerechnete sein.** `MUND` und `AUFWEITUNG`
   stehen in `physik.ts` und werden von `zeichnen.ts` importiert — nie
   duplizieren. Ein Spiel, das anders aussieht, als es rechnet, ist unfair: Der
   Spieler zielt nach dem Bild und trifft daneben.
8. **Vercel prueft den COMMIT-AUTOR.** Deploys werden abgelehnt, wenn die
   E-Mail des Commit-Autors nicht Mitglied des Vercel-Teams ist — die Meldung
   lautet „the commit author doesn't have permission" bzw. „they're not a
   member of the team", und Josef bekommt je Versuch eine Mail. Richtig ist
   **`63almaz80@gmail.com`**; am 27.09.2026 stand dort eine andere Adresse aus
   dem Sitzungskontext, und zwei Deploys scheiterten daran. Ein Deploy aus
   einem Ordner OHNE `.git` umgeht die Pruefung — das ist der Notausgang,
   nicht die Loesung.
9. **Auf Strecken zeigt der Finger auf den SCHIRM, nicht in die Welt.** Das
    Gebläse merkt sich die Bildschirmposition und wird jedes Bild neu
    umgerechnet. Würde die Weltposition gespeichert, bliebe es stehen, während
    die Welt darunter wegscrollt — bei ruhigem Finger liefe es nach links aus
    dem Bild. Du gehst neben dem Ballon her.
10. **Die Kamera wird beim ZEICHNEN nachgeführt, nie in der Physik.** Sonst
    hinge der Weltzustand vom Bildschirm ab und derselbe Lauf liefe auf zwei
    Geräten verschieden.
11. **Der Start eines Streckenlevels muss im freien Korridor der ersten Nadel
    liegen** — und weit genug davor. In der ersten Fassung lag er genau auf
    Höhe der ersten Nadelspitze: Man flog ohne Vorwarnung hinein.
    `npm run pruefen` prüft beides; die erste Fassung tat das *nicht*
    und meldete „schaffbar", weil es nur die Nadeln untereinander ansah.
12. **Ein Level prüft man mit einer WEGSUCHE, nicht mit Abstandsregeln.**
    `src/spiel/pruefung.ts` legt ein Gitter über das Level, sperrt
    belegte Zellen und flutet von Start zu Ziel. Zwei Heuristiken davor lagen
    daneben: „Lücke zwischen langen Balken" wurde wertlos, sobald es
    Stachelfelder gab; „Mindestabstand fallender Nadeln" verbot sie in
    Hoch-Leveln ganz, obwohl sie dort passen. Die einzige ehrliche Frage
    lautet: Kommt der Ballon durch? ⚠ Bis zum 01.10.2026 lag das Werkzeug nur im
    Scratchpad einer Sitzung und ging mit ihr verloren. Jetzt prüft `npm test`
    jedes Level damit, und `npm run pruefen` zeigt die Zahlen dazu. Fallende
    Nadeln sperren dabei nicht, sie werden über ihr Zeitfenster geprüft.
13. **Ein Tutorial-Level lehrt EINE Sache nach der anderen.** Level 1: erste
   Lücke mittig über dem Start (halten hebt), zweite seitlich (versetzt lenkt).
   Zwischendurch stand die erste Nadel direkt über dem Start — man platzte,
   bevor man irgendetwas verstanden hatte.
14. **Die Wegsuche sieht nur die Geometrie, nicht die Physik.** Am 01.10.2026
    meldete sie Level 5 als schaffbar, und es war es nicht: Die Aufwindzone
    (Kraft 240) hob den Ballon um rund 100 px, und bis zur nächsten Spalte
    konnte er nicht wieder sinken. Ohne Gebläse sinkt er höchstens ~40 px/s.
    Keiner von 30.000 Zufallsversuchen kam durch. Die Zone stammte aus der
    ersten Fassung mit langen Balken und passte nach dem Umbau auf Nadelfelder
    nicht mehr; jetzt hat sie Kraft 80. Deshalb gilt: Nach jeder Level-Änderung
    auch `npm run bot`. Der Bot wartet nicht auf bewegte Nadeln, „0 von N“
    heißt also: selbst nachspielen.
15. **Zonen zeigen ihre Richtung.** Die Teilchen wandern in Kraftrichtung. Bis
    zum 01.10.2026 stiegen sie immer auf, und eine Fallwind-Zone hätte das
    Gegenteil dessen gezeigt, was sie tut (siehe Falle 7).
16. **Cloudflare hat ZWEI Build-Einstellungen.** Production (`main`) und die
    Vorschauen für alle anderen Branches („Previews Base“) werden getrennt
    eingestellt. Am 01.10.2026 hatte nur Production einen Build-Befehl. Der
    erste Vorschau-Build (PR #2) brach ab: `wrangler preview` verlangt einen
    `"previews": {}`-Block, und ohne Build-Befehl gäbe es kein `dist/` (steht
    nicht im Repo). Seitdem baut `wrangler.jsonc` selbst (`build.command`) und
    hängt an keiner Dashboard-Einstellung mehr.
17. **Bewegte Nadeln prüft man GEMEINSAM.** Bis zum 02.10.2026 sah die Wegsuche
    jede bewegte Nadel einzeln an. Unter einer wandernden Reihe ist jede Stelle
    von jeder einzelnen Nadel meist frei, aber fast nie von allen zugleich. Eine
    dichte wandernde Reihe galt deshalb als offen. Jetzt werden Nadeln mit
    gleichem Umlauf zusammen geprüft (`bewegteSperren`), und ein Test hält das
    fest. Der Bot wartet unter wandernden Reihen, bis die Lücke kommt
    (`scripts/bot.ts`).
18. **Was ruckelt, ist das Pixelfüllen, nicht JavaScript.** Am 03.10.2026 meldete
    Josef im Endlos-Modus (Browser): Das Bild stockt, der Ballon springt, die
    Steuerung hakt. Laut CPU-Profil lagen über 90 % außerhalb von JavaScript. Drei
    Ursachen: `shadowBlur` an jeder Nadel in jedem Bild (jetzt vorgezeichnete
    Sprites, `nadelSprite` in `zeichnen.ts`), `backdrop-blur` im HUD über dem
    Canvas (jetzt eine deckende Fläche) und die volle Pixeldichte auf schwachen
    Geräten. Diese sinkt jetzt von selbst, sobald die Bilder zu lange dauern
    (`dichte.ts`). Dazu zieht die Kamera nach Zeit nach statt je Bild
    (`kamera.ts`). Gemessen mit `npm run leistung` (4-fache CPU-Drosselung): im
    Mittel 70 → 22 ms je Bild. ⚠ Keine Unschärfe-Effekte in der Spielschleife,
    und nach jeder Änderung am Zeichnen erst messen.

## Ton und Vibration

Seit 30.10.2026 (`src/lib/ton.ts`, `src/lib/haptik.ts`). Das Gebläse rauscht
lauter und heller, je stärker es bläst (`geblaeseKlang`, getestet). Platzen
knallt, Ankommen klingt, dazu Vibration über `@capacitor/haptics`. Ein Schalter
im Menü stellt Ton und Vibration gemeinsam ab (`localStorage` „ton“).

- ⚠ **Keine Tondateien.** Alles wird mit WebAudio erzeugt, aus Rauschen und
  Oszillatoren.
- ⚠ **iOS spielt erst nach einer Berührung Ton.** `ton.wecken()` hängt am
  pointerdown der Spielseite.
- Der Spielkern weiß davon nichts (Regel 3). Die Spielseite reicht
  `geblaese.staerke` und den Ausgang weiter.

## Endlos

Zwei Läufe ohne Ende, beide in `src/spiel/endlos.ts`:

| | |
|---|---|
| **↑ Immer weiter rauf** | Nadelreihen übereinander. Das Gebläse steht auf einem Boden, der dem Ballon folgt (höchstens `BODEN_ABSTAND` = 900 px darunter) und nie sinkt. ⚠ Bis zum 02.10.2026 standen dort Nadeln, und er kroch von selbst hoch. Josef wollte das nicht: Gefährlich sind nur die Nadelreihen. |
| **→ Immer weiter nach rechts** | Säulen im Wechsel von unten und oben, Grundwind 230. |

- ⚠ **Abschnitte statt eines wachsenden Arrays.** Abschnitt *i* hängt nur von
  Seed, *i* und Abschnitt *i−1* ab. Die Physik fragt nur die Nadeln um den
  Ballon ab (`nadelnIn`), das Zeichnen nur die im Bild.
- ⚠ **Der Boden gehört zur Welt (`welt.boden`), nicht zum Level und nicht zur
  Kamera.** Die Physik zieht ihn nach, die Kamera hängt an ihm (Falle 10).
- ⚠ **Das Sinktempo begrenzt die Strecke.** Zwischen zwei Säulen springt der
  Korridor höchstens halb so weit nach unten, wie der Ballon ohne Gebläse sinken
  kann (Falle 14). Nach oben geht es leicht.
- ⚠ **Die Lücken zweier Reihen berühren sich** (Lehre aus Level 6, 8, 10). Am
  Anfang überlappen sie 70 px, ab 300 m nur noch 10.
- Schwerer wird es bis 300 m: engere Lücken, kürzere Abstände, ab 100 m
  Pendelnadeln (↑), ab 120 m wandernde Reihen (↑, etwa jede dritte, nie in
  Engstellen und nie zusammen mit Pendel- oder Fallnadeln), ab 150/200 m
  fallende Nadeln. Nie über die Physik.
- **Immer schneller** über `tempo(meter)` = 1 − e^(−m/430): ohne Ende, aber mit
  Obergrenze (bei 300 m halb, bei 1000 m zu 90 %). Auf → wächst der Grundwind
  230 → 420 (`windBei`), auf ↑ rücken die Reihen enger zusammen. ⚠ Bis zum
  02.10.2026 hörte alles bei 300 m auf, und der Bot flog zehn Minuten weiter.
  ⚠ Den erlaubten Sprung nach unten rechnet der Generator mit dem Wind **an
  dieser Stelle**: Mehr Wind heißt weniger Zeit zum Sinken.
- **Engstellen:** Alle 8–14 Abschnitte kommen 3 enge (60 % der üblichen Breite;
  ↑ Lücken höchstens 30 px versetzt, → Korridor gerade), danach 2 ruhigere, und das
  alles ohne bewegte Nadeln. Ihre Nadeln schimmern rot (`Nadel.warnung`), damit
  man sie kommen sieht.
- **50 px = 1 m.** Die Bestweite steht im Fortschritt (`endlos.hoch`/`.strecke`).
- Der Seed jedes Laufs kommt aus der Uhr (`neuerSeed`). Die Uhr wählt nur den
  Seed, der Lauf hängt dann allein an ihm.
- Prüfen: `npm test` steckt Stücke aus 16 Seeds in dieselbe Levelprüfung
  (`endlosStueck`), `npm run bot -- endlos` spielt 12 Seeds je Richtung.

## Fortschritt

`src/lib/fortschritt.ts` speichert die Bestzeit je Level im `localStorage`, ein
Level ist frei, sobald das davor geschafft ist. ⚠ Schlüssel sind die
**Level-IDs**, nicht die Positionen: Wird später ein Level eingeschoben, bleibt
der Fortschritt beim richtigen Level. ⚠ Gespeichert wird im Moment des
Ankommens, nicht erst mit dem Ende-Fenster (800 ms später). Sonst ginge ein
Sieg verloren, wenn jemand sofort zurücktippt.

## Sprachen

Dreizehn Sprachen seit dem 02.10.2026 (für den Store): de, en, es, fr, it, pt
(Brasilien), tr, pl, ru, ja, ko, zh (Kurzzeichen), ar. Die Liste steht in
`src/lib/sprache.ts`. Die Sprache folgt dem Handy, und der Umschalter unten im
Menü überstimmt sie (`localStorage` „sprache“).

- ⚠ **Arabisch liest von rechts.** `<html dir="rtl">` wird gesetzt, deshalb gilt im
  Layout `ps-`/`pe-`/`text-start` statt `pl-`/`pr-`/`text-left`. Das Spielfeld
  (Canvas) spiegelt sich nicht, sonst wären die Level andere.
- ⚠ **Level-Namen stehen in den Sprachdateien** (`levelname.<id>`), das `name`
  im JSON ist nur der Rückfall. Neues Level → Namen in allen 13 Dateien, sonst
  schlägt `sprache.test.ts` an. Dort wird auch geprüft, dass jede Datei alle
  Schlüssel und dieselben Platzhalter hat. Ein fehlender Schlüssel fiele sonst
  stumm auf Englisch zurück.
- Ohne Mehrzahlformen: „{{s}} s“ statt „{{s}} Sekunden“, wo die Sprache
  (ru, pl, ar) die Zahl beugt.

## Store

Alles für die Stores steht in **`docs/store.md`**: was im Repo liegt, was Josef
selbst tun muss (Konten, Profile, Secrets) und die Antworten für die Formulare.

- Workflows (`.github/workflows/`) starten **nur von Hand**, Hochladen steht auf
  aus, Store-Workflows starten als Trockenlauf. Vorlage war `almaz6380/anigosha`.
- Nur **Hochformat** und nur **iPhone** (`TARGETED_DEVICE_FAMILY = 1`). Sonst
  verlangt Apple iPad-Screenshots.
- ⚠ **Was die Texte versprechen, muss stimmen.** Seit 1.1 gibt es Werbung und
  einen Kauf; versprochen wird nur noch „kein Konto“. Kommt M5, ändern sich
  Store-Texte, `scripts/rechtstexte.py` und beide Datenschutz-Formulare mit.
- Bilder und Texte werden **erzeugt**, nicht von Hand gepflegt:
  `npm run app:bilder`, `npm run store:texte`, `npm run store:bilder` (braucht
  `vite preview` auf Port 4173), `npm run rechtstexte`.
- Vor jedem Release `versionCode` (Android) und `CURRENT_PROJECT_VERSION`
  (iOS, 2 Stellen) erhöhen.
- ⚠ **Das iOS-Profil muss das Zertifikat aus dem .p12 enthalten** (03.10.2026).
  Das erste Profil, das das Skript anlegte, hatte das neueste Zertifikat des Kontos,
  und xcodebuild brach ab. `ios-release.yml` gibt jetzt die Seriennummer an
  `scripts/profil-holen.py`.
- ⚠ **Was nur in der Konsole geht** (keine API): Apple App-Datenschutz („Keine
  Daten erfasst“ → Veröffentlichen); bei Google Länder des Produktions-Tracks,
  Kategorie und Kontaktdaten. Alles andere setzt `app-store.yml` `pflicht`
  (Copyright, Kategorie, Prüf-Kontakt aus Josefs anderer App, Preis kostenlos,
  alle Länder).
- ⚠ **Die erste Play-Produktion geht nur als Entwurf** (`play-eintrag.yml`
  `produktion`, `--entwurf`): „Only releases with status draft may be created on
  draft app“. Abgeschickt wird sie in der Konsole. Ab dem zweiten Release
  entfällt `--entwurf`.
- ⚠ Warum Apple eine Einreichung ablehnt, steht nicht im Fehlertext, sondern in
  `meta.associatedErrors` (`fehler_text()` in `asc.py` gibt es aus). Google
  antwortet zwischendurch mit 503; `play-upload.py` versucht es dann bis zu
  dreimal erneut.

## Werbung und Kauf (1.1, seit 04.10.2026)

Vorlage ist Anigosha, dort seit August 2026 im Store.

- Anzeigen nur nach abgeschlossener Einwilligung und canRequestAds (seit 09.12.2026); Ablauf in `einwilligung.ts` (iOS: Status → initialize → Formular), Tests dazu. Formular auf iOS nur, wenn Tracking erlaubt ist: nach abgelehntem ATT kein zweites Einwilligungsfenster (Apple 5.1.1(iv)), dann keine Werbung bis zur Zustimmung in den Einstellungen.
- **Wann Werbung kommt**, steht in `werbetakt.ts` (rein, mit Tests): Vollbild
  nur nach jedem 3. Platzen, frühestens 90 s nach der letzten, und erst beim
  Tippen auf „Nochmal“/„Level“, nie im Moment des Platzens. Banner nur im Menü,
  nie über dem Spielfeld, wo der Finger das Gebläse schiebt. Im Browser keine
  Werbung und kein Kauf.
- ⚠ **Testanzeigen bis kurz vor dem Einreichen** (`MIT_TESTANZEIGEN` in
  `werbung.ts`). Die echten IDs (`LIVE`, `Info.plist`, `AndroidManifest.xml`) und
  die öffentlichen RevenueCat-Schlüssel (`kauf.ts`) stehen schon drin.
  `scripts/werbung-bereit.mjs` lässt keinen Upload zu Apple bzw. in die
  Play-Produktion mit Testanzeigen durch; der interne Play-Test darf sie zeigen. Eigene Live-Anzeigen
  nie ansehen oder anklicken: Das AdMob-Konto teilen sich Anigosha, MyPeak und
  WELLbooked.
- ⚠ **ATT nativ, im `SceneDelegate`** (`sceneDidBecomeActive`). LoonPop arbeitet
  mit Szenen, `applicationDidBecomeActive` kommt hier nicht. Über das
  AdMob-Plugin gefragt, zeigt iOS nichts (Anigosha, Ablehnung 2.1 am 12.08.2026).
  `NSUserTrackingUsageDescription`, diese Abfrage und „Tracking: ja“ in ASC
  müssen zusammen stimmen.
- ⚠ **Capacitor-Plugins nie aus async-Funktionen zurückgeben oder `await`en**,
  nur in einer Hülle `{ Purchases }`/`{ AdMob }` weiterreichen: Ihr `.then` löst
  nie auf (Anigosha, „Kauf hängt“, Build 1–10).
- ⚠ **Google legt einen Kauf erst an, wenn ein Build mit Kauf-Berechtigung
  hochgeladen ist**, und dieser Build (mit `AD_ID`) geht nur durch, wenn in der
  Play Console „Werbe-ID: Ja“ steht (04.10.2026). Die alte `inappproducts`-API
  antwortet mit 403; `play-upload.py --kauf` nutzt `onetimeproducts`.
- Das Prüfungsbild für Apples Kauf macht `scripts/kauf-bild.mjs` aus
  `?kaufvorschau` (zeigt die Kauf-Karte im Browser, ohne Funktion).
- Kein Konto: RevenueCat vergibt eine anonyme Kennung, „Käufe wiederherstellen“
  holt den Kauf über das Store-Konto zurück (Apple verlangt den Knopf, 3.1.1).

## AdMob: Store-Verknüpfung (05./06.12.2026)

Josef sah in AdMob bei LoonPop kein Icon und in der App keine Werbung/kein Video. Ursache: Beide
AdMob-Apps waren seit dem Anlegen (04.10.2026) **nicht mit dem Store verknüpft**, damit stand die
Auslieferung auf „begrenzt“. Code, IDs und `app-ads.txt` waren in Ordnung.
Am 05./06.12.2026 verknüpft: Android (`at.gallab.loonpop`, nicht den „(Windows PC)“-Eintrag)
und iOS (App-Store-ID **6818854983**), beide „Überprüft“. Danach prüft Google noch 2–3 Tage die
Auslieferung und schickt eine Mail.
- ⚠ Direkt nach dem Verknüpfen meldet AdMob „konnte nicht bestätigt werden“ (app-ads.txt), weil
  Google die Datei noch nicht abgerufen hat. Einen Tag später in der App-Zeile **Verify app** →
  **Nach Updates suchen**, dann geht es durch. Kein Update nötig.
- ⚠ Die Unterdomain `loonpop.almaz6380.workers.dev` als Website reicht AdMob (Android und iOS sind
  damit überprüft). Am 06.12. vermutete ich das Gegenteil und bereitete 1.1.2 mit anderer
  Marketing-URL vor; zurückgenommen, nichts eingereicht.
- iOS findet die AdMob-Suche besser über `https://apps.apple.com/app/id<ID>` als über die Bundle-ID.
- Am selben Tag für FixTheMix iOS 1.1.6 eingereicht, nur um die fehlende Marketing-URL zu setzen
  (Repo `almaz6380/fixthemix`). Ohne Website im Store kann AdMob nie bestätigen.

## Version 1.1.1 (27.11.2026): neue Steuerung

Android versionCode 4, iOS Build 4. Inhalt: Regel 1b (der Ballon folgt dem Finger, das Gebläse
schiebt ihn hin). „Neu in dieser Version“ in `store-assets/texte/*.json` (13 Sprachen), Play-Notiz
als Standard in `play-eintrag.yml`. 1.1 war vorher bei Apple freigegeben (READY_FOR_SALE).
**27.11.2026 ausgeliefert:** Android **vc4 in Produktion an alle** (`android-release` 45990373786,
committet). iOS Build 4 hochgeladen (`ios-release` 45990377909) → `version-anlegen 1.1.1` → `texte` →
`build 4` (erster Versuch vor Apples Verarbeitung: „nicht gefunden“, nach 10 min ok) → `einreichen`:
**WAITING_FOR_REVIEW**.

## Version 1.1 (22.11.2026): Werbung, Kauf, Weiterfliegen, Bewertung

Branch `claude/optimistic-darwin-k01rmb` (= `main` + `werbung`). ⚠ Erst nach
`main`, wenn 1.1 eingereicht wird: `main` deployt die Browser-Version samt neuer
Datenschutzerklärung automatisch.
**23.11.2026 gebaut und hochgeladen:** Android versionCode 3 (1.1) im **internen Test**
(`android-release` 45260881721, Edit `00397539210800141604`), iOS Build 3 (1.1) in App Store
Connect (`ios-release` 45260887146, Delivery `f3612da4-…`), noch NICHT eingereicht.
Apple warnt (90725): ab April 2027 nur noch mit iOS-27-SDK (Xcode 27).
**24.11.2026 vorbereitet:** Google-Kauf `loonpop_no_ads` angelegt und aktiv (⚠ Aktivieren
geht nur über den Pfad `oneTimeProducts`, klein geschrieben HTML-404). Play-Texte und neue
Screenshots in 16 Store-Sprachen committet. ASC: Version 1.1 angelegt (`app-store.yml`
`version-anlegen`, neu), Texte samt „Neu in dieser Version“ (`appstore.whatsNew` in
`store-assets/texte/*.json`), Build 3 zugewiesen, 64 Screenshots, Kauf READY_TO_SUBMIT.
Store-Bilder neu (`store-bilder.mjs`): Neigung, Welten, Nacht, Endlos — die alte erste Zeile
„Gebläse, das nur nach oben bläst“ war seit 1a falsch.
**24.11.2026 ausgeliefert:** Prüfnotiz auf 1.1 umgeschrieben (`app-store.yml` `pflicht` — in ASC
stand noch der 1.0-Text „no in-app purchases and no ads“). Josef hat in ASC 1.1 (Build 3) **zusammen
mit** dem Kauf „Werbung entfernen“ eingereicht, Einreichung `82fd219f-97be-4652-808d-917a5375bd65`,
`WAITING_FOR_REVIEW`. ⚠ Der Kauf allein im Übermittlungsentwurf → „erster IAP muss mit neuer
App-Version“: erst auf der Versionsseite „Zur Prüfung hinzufügen“, dann beides übermitteln.
RevenueCat: Android-Produkt am Entitlement `no_ads`, Offering `default` in beiden Zeilen.
Android **vc3 (1.1) in Produktion an alle** (`play-eintrag.yml` `produktion`, Edit
`06560752481628269219` committet). Danach Merge nach `main`.
Altersfreigabe-Fragen am 24.11.2026 beantwortet (4+).

- **Werbung** (`src/lib/werbung.ts`): `MIT_TESTANZEIGEN = false`, echte IDs.
  Banner nur im Menü, Vollbild nach jedem dritten Platzen beim Tippen auf
  „Nochmal“/„Level“ (`werbetakt.ts`), nie bei „Weiter“ nach einem Sieg.
  ⚠ Eigene Live-Anzeigen nie ansehen oder antippen.
- **Kauf** „Werbung entfernen“ (`kauf.ts`, Karte `Werbefrei` im Menü) nimmt
  Banner und Vollbild weg, das freiwillige Video bleibt.
- **Weiterfliegen**: Nach dem Platzen bietet das Ende-Fenster einmal je Versuch
  (auch im Endlos-Modus) „Weiterfliegen · Video“ an. Nach `earned` setzt
  `weiterfliegen()` (`src/spiel/weiterfliegen.ts`, getestet) den Ballon auf
  `ballon.vorher` (die Stelle vor dem Schritt, der platzte), Tempo 0, und
  `unverwundbarBis = zeit + 1` (Physik prüft dann keine Nadeln, der Ballon
  blinkt aus der Spielzeit). ⚠ Die Zeit läuft weiter und wird nie zurückgedreht:
  Nadeln kommen aus `nadelJetzt(…, zeit)`, Bestzeit zählt normal.
  `schleife.ts` meldet nach dem Weiterfliegen das nächste Ende wieder.
  Nach einem Video entfällt eine fällige Vollbild-Anzeige, der Abstand läuft neu
  (`videoGesehen` in `werbetakt.ts`).
  ⚠ Das Plugin löst `showRewardVideoAd()` nur bei verdienter Belohnung auf. Deshalb
  hört `zeigeBelohnungsvideo()` auf Showed/Dismissed/FailedToShow, hat eine harte
  Zeitgrenze und eine Doppeltipp-Sperre (Muster Mahjong `requestReward`).
  `LIVE.*.rewarded` seit 23.11.2026 gesetzt (iOS `…/2400589471`, Android
  `…/3111035912`). Fehlt eine ID, fehlt nur der Knopf (kein Fehler).
- **Bewertungsbitte** (`src/lib/bewertung.ts`, `@capacitor-community/in-app-review`):
  nach einem geschafften Level beim Verlassen des Ende-Fensters, ab 5 geschafften
  Leveln, höchstens alle 90 Tage, nie zugleich mit einer Vollbild-Anzeige, nur
  nativ, ohne Belohnung.
- Store-Texte (13 Sprachen) versprechen nicht mehr „keine Werbung / keine Käufe /
  keine Daten“; Prüfnotiz (`PRUEF_NOTIZ` in `scripts/asc.py`) nennt Werbung,
  Video und Kauf; Datenschutzerklärung (Stand 22.11.2026) um Video, Bewertung und
  „offline spielbar, für Werbung und Kauf online“ ergänzt.

**Was Josef noch tun muss (je mit eigenem „ja“):**
1. ✅ (23.11.2026) AdMob: Block **Belohnt** in beiden Apps, IDs in `werbung.ts`.
2. ✅ (23.11.2026) Play Console → App-Inhalte: Werbe-ID **Ja**, „Anzeigen“ (so heißt
   „Werbung“ dort) **Ja**, Datensicherheit neu (docs/store.md, Teil D). Steht auf „Bereit
   für die Überprüfung“, geht mit dem 1.1-Build an Google.
3. ✅ (23.11.2026) Apple App-Datenschutz: **Tracking ja** usw. (docs/store.md, Teil D).
4. ✅ (24.11.2026) Google-Kauf `loonpop_no_ads` angelegt und aktiv.
5. ✅ (24.11.2026) RevenueCat Android verknüpft, Offering `default` in beiden Zeilen.
6. ✅ (24.11.2026) 1.1 samt Kauf bei Apple eingereicht, Android an alle, Merge nach `main`.
7. ✅ (24.11.2026) Altersfreigabe-Fragen beantwortet (nur „Werbung: Ja“), Ergebnis 4+.

## Neugestaltung (23.11.2026, Teil von Version 1.1)

Josef: „sieht billig aus und funktioniert nicht gut“. Umgebaut auf dem Zweig
`claude/optimistic-darwin-k01rmb`, ausgeliefert zusammen mit Werbung/Kauf als 1.1.

- **Steuerung:** Gebläse kippt (Regel 1a oben), Wisch = Windstoß.
- **Bilder 2.5D aus Gemini** (Josef erzeugt sie, Aufträge in
  `scripts/bild-quellen/PROMPTS.md`). Neu da: Ballon, Gebläse, Himmel, Hügel fern/nah.
  `bilder-freistellen.py` verarbeitet auch Welt-, Skin-, Münz- und Sternbilder,
  sobald ihre Quelle (`stadt-himmel.jpg`, `ballon-blau.jpg`, `muenze.jpg` …) liegt.
  ⚠ Magenta wird mit der **echten** Hintergrundfarbe (Ecke oben links) gerechnet und
  die Kante um 1 px eingezogen — Gemini trifft #FF00FF nie und malt einen lila Schein.
  ⚠ Bilder, die Josef nur als Vorschau mitten in einem Lauf schickt, kommen nicht als
  Datei an; er muss sie als eigene Nachricht schicken.
- **Alle Bilder da (23.11.2026):** 4 Welten je Himmel/fern/nah/Boden, 9 Ballon-Skins, Logo,
  Münze, Stern. ⚠ Bodenbilder haben ihre Bodenkante an verschiedener Höhe: `BODEN_BILD` in
  `zeichnen.ts` (kante gemessen = erste Zeile mit > 60 % deckenden Pixeln). Neues Bodenbild →
  neu messen, sonst steht ein Streifen Grundfarbe frei (so lag in der Stadt erst ein grüner
  Wiesenstreifen über dem Pflaster). Skins werden auf 368 px Höhe verkleinert und mit ihrem
  eigenen Seitenverhältnis gezeichnet (Heißluftballon mit Korb, ohne Schnur).
- **Schärfe:** Pixeldichte bis 3 (`dichte.ts`), Ballon in voller Auflösung.
- **Effekte** (`zeichnen.ts`): Knall-Ring, flatternde Fetzen, Rütteln (`ruetteln`),
  Konfetti, Staubwölkchen — alles aus `streu`/`welt.nachher`, kein Math.random.
- **Sterne + Münzen** (`sterne.ts`, `Level.muenzen`, `Level.sterneZeit`): 1 Stern Ziel,
  +1 unter Sternzeit, +1 alle Münzen. Münzen liegen auf dem kürzesten freien Weg
  (`wegPunkte` in `pruefung.ts`, gesetzt von `scripts/muenzen-setzen.ts`). Konto zählt
  nur Verbesserungen je Level (`mitSternen`). Sternzeit = Weglänge/80 + 2 s, noch
  nicht von Josef nachgespielt.
- **Welten** 1 Wiese (alte 15 Level), 2 Stadt (101–112), 3 Wüste (201–212), 4 Nacht
  (301–312). Die neuen 36 Level schneidet `scripts/welten-bauen.ts` aus dem
  Endlos-Generator und prüft jedes mit `pruefeLevel`. Welt w öffnet mit 1,5 ★ je Level
  der vorigen (`weltOffen`). Ohne eigene Bilder färbt `toenen()` die Wiese ein.
  Namen der Level ab Welt 2: „<Weltname> <n>“ (`menue.weltLevel`).
- **Ballon-Skins** (`SKINS` in `fortschritt.ts`, 9 Stück, 30–250 Münzen). Ohne eigenes
  Bild wird der rote Ballon einmal per Canvas-Filter umgefärbt (`SKIN_FILTER`).
- **Tagesflug:** Endlos ↑ mit Seed aus dem lokalen Datum, Tagesbestweite + Serie
  (`mitTageslauf`), Abend-Optik (Welt 2).
- `store-bilder.mjs` klickt Level über `data-level`, nicht mehr nach Position.

## Konventionen

- Dokumentation und Kommentare auf Deutsch; ein Kommentar sagt, **warum** etwas so
  ist, nicht was der Code tut. Fallen mit ⚠ und Datum.
- Alle Texte über i18n (`src/i18n/locales/`), nie fest im Code.
- Level sind Daten (JSON), nicht Code.
- Änderungen am Spielgefühl gehören mit einem Test abgesichert — „fühlt sich
  besser an" ist nach zwei Wochen nicht mehr nachprüfbar.
- `at.gallab.loonpop` als Bundle-ID (Konvention wie `at.gallab.animequiz`).
