# Vornbrock Pools GmbH — Landingpage

Editorial One-Page-Site für eine fiktive Pool-Manufaktur aus dem Münsterland.
Die Seite erzählt eine durchgehende Geschichte: Vom **Sprung vom Brett**, durch
das **Wasser**, **unter Wasser** und **wieder zurück an Land** — gesteuert
ausschließlich durch das Scroll-Verhalten des Nutzers.

Gebaut als statische Seite mit **React 18 + Babel Standalone**, **ohne Build-
Step**, **ohne npm-Dependencies**. Einfach `index.html` öffnen — fertig.

---

## Live-Demo

**→ https://kevin1337pro.github.io/vornbrock-pools/**

---

## Tech-Stack

| Layer        | Tech                                                     |
|--------------|----------------------------------------------------------|
| Rendering    | React 18.3 (UMD) + ReactDOM (UMD)                        |
| JSX          | `@babel/standalone` (im Browser zur Laufzeit kompiliert) |
| Styles       | Pures CSS (~44 KB, eine Datei)                           |
| Typografie   | Bricolage Grotesque · Geist · JetBrains Mono (Google)    |
| Build        | **Keiner** — reine statische Files                       |
| Hosting      | GitHub Pages                                             |

---

## Projektstruktur

```
Swimming Pool/
├── index.html              # Einstiegspunkt — lädt React + alle Module
├── styles.css              # Komplettes Styling (Light & Night Mode)
├── scroll-utils.js         # Scroll-Hooks (useScrollProgress, mapRange, ease)
├── app.jsx                 # Root-Komponente + Navigation + Tweaks-Panel-Mount
├── tweaks-panel.jsx        # Dev-Panel zum Umschalten Tag/Nacht
├── photo-slot.jsx          # Universelle Foto-Platzhalter-Komponente
├── hero-jump.jsx           # Scroll-getriebener Sprung vom Brett (Hero)
├── underwater.jsx          # Unterwasser-Szene + Pool-Modelle-Grid
├── land-sections.jsx       # Über uns, Prozess, Galerie, FAQ, Kontakt, Footer
├── swimmer.jsx             # Animierte Schwimmerin als Scroll-Overlay
├── Foto-Briefing.html      # Brief für die benötigten Foto-Assets
├── img/                    # Finale Bilder (PNG/JPG)
└── uploads/                # Roh-Uploads (Backup der Quellbilder)
```

---

## Funktionen im Detail

### 1. Navigation (`app.jsx → Nav`)
- Sticky-Navigation mit Logo, Links (Pools, Prozess, Projekte, Kontakt) und CTA.
- **Bubble-Emitter:** Beim Scrollen steigen kleine Luftblasen durch die Nav
  auf — proportional zur Scroll-Geschwindigkeit, throttled auf 60 ms.
- Bubble-Größen, -Drift und -Dauer sind randomisiert.

### 2. Hero — Der Sprung (`hero-jump.jsx`)
Scroll-getriebene Cross-Fade-Sequenz aus 6 Foto-Phasen:

| Phase | Datei              | Moment                          |
|-------|--------------------|---------------------------------|
| h01   | `sprungbrett.png`  | Stehen auf dem Brett            |
| h02   | `sprung.png`       | Absprung                        |
| h03   | `koepper.png`      | Köpper in der Luft              |
| h04   | `eintauchen.png`   | Eintauchen ins Wasser           |
| h05   | `wasserspritzer.png` | Spritzer-Overlay              |
| h06   | `unterwasser.png`  | Abtauchen nach unten            |

- `bump()`-Funktion erzeugt sanftes 0→1→0 Fading pro Phase.
- **Pool-Wasserstand** steigt am Ende von 38vh auf 100vh (überflutet den Screen).
- **Sonne** wandert mit dem Scroll-Fortschritt nach unten.
- **Deck** fadet aus + verschiebt sich beim Untertauchen.
- **Hero-Copy** ("Tauchen Sie ein.") fadet bei 10–30% Scroll aus.
- **Scroll-Cue** verschwindet nach 15% Scroll.

### 3. Unterwasser-Szene (`underwater.jsx`)
- **Caustics-Layer:** Animierte Lichtreflexe an der Wasseroberfläche.
- **Bubble-Field:** 26 randomisierte Luftblasen mit individueller Drift,
  Größe, Geschwindigkeit und Verzögerung.
- **Editorial-Headline** "Stille, Licht, Architektur."
- **Stat-Block:** 340+ Projekte · 38 Jahre · 12 Meister · 25 J. Garantie.
- **Modell-Grid:** 5 Pool-Modelle (Klare Linie, Stille Bucht, Überlauf,
  Sole Bad, Kleinstadt) mit Bild, Specs (Länge, Tiefe, Fliesen-Material).

### 4. Schwimmer-Overlay (`swimmer.jsx`)
- Fixierte Schwimmerin, die sich über die ganze Seite bewegt.
- **Sinus-Bahn:** Horizontal & vertikal überlagert für natürliche Wellen.
- **Flip-Logik:** Bild wird gespiegelt, wenn sich Richtung ändert (zeigt
  immer in Bewegungsrichtung).
- **Tilt:** Leichte Rotation, gekoppelt an die vertikale Bewegung.
- **Stroke-Cycle:** Zwei alternierende Bilder (Arm gestreckt / Arm angezogen)
  per CSS-Keyframe = Schwimmzug-Animation.
- Erscheint erst nach der Sprung-Szene (~320vh), verschwindet vor dem Footer.

### 5. Land-Sections (`land-sections.jsx`)

#### 5a. Über uns (`About`)
- Werkstatt-Foto (Hochformat) + Geschichte über drei Generationen
  (Heinrich → ... → Lukas Vornbrock, seit 1987).
- Signatur des Geschäftsführers.

#### 5b. Presse (`Press`)
- Logo-Wand mit Erwähnungen: AD, Schöner Wohnen, Häuser, Baumeister, WN.

#### 5c. Prozess (`Process`)
- 4 Schritte: Planen (4–6 W) → Bauen (8–14 W) → Veredeln (3–5 W) → Übergeben (1 T).

#### 5d. Investition (`Invest`)
- 3 Preis-Tiers: **Einstieg** (ab 65k €), **Signature** (120–240k €),
  **Atelier** (ab 280k €).
- Inklusiv-Listen, Bauzeit, Fläche, Finanzierungs-Beispielrechnung.
- Trennung zwischen "Inklusive" und "Nicht enthalten".

#### 5e. Galerie (`Gallery`)
- Asymmetrisches Masonry-Grid mit 8 realisierten Projekten
  (Münster, Osnabrück, Bielefeld, Enschede, Gronau, Rheine, Meppen, Paderborn).
- Pro Projekt: Ort, Referenznummer, Foto-Caption.

#### 5f. Stimmen (`Testimonials`)
- 3 Kundenzitate mit Namen und Projekt-Standort.

#### 5g. FAQ (`FAQ`)
- 6 Fragen (Dauer, Genehmigung, Betriebskosten, Garten, Garantie, Reichweite).
- **Accordion-Logik:** Eine Frage ist immer auf, Klick schließt/öffnet.

#### 5h. Dive-CTA (`DiveCTA`)
- "Bereit für den Sprung?" — Call-to-Action mit animierten Ripple-Kreisen.

#### 5i. Kontakt (`Contact`)
- Formular: Vor-/Nachname, E-Mail, PLZ, Interesse (Select), Nachricht.
- Submit zeigt "Danke — wir melden uns" (kein Backend).
- Standort-Block mit Karten-Pin, Adresse, Telefon, E-Mail, Öffnungszeiten.

#### 5j. Footer (`Footer`)
- Logo + Spalten (Pools, Studio, Kontakt) + Copyright + Desjoyaux-Partner-Hinweis.

### 6. Tweaks-Panel (`tweaks-panel.jsx`)
- Dev-Overlay zum Live-Umschalten von Konfigurations-Optionen.
- Aktuell: **Tag / Nacht-Modus** (toggled `body.night`-Klasse → komplette
  Farbpalette wechselt via CSS-Variablen).
- Erweiterbar: `TweakSection`, `TweakRadio`, `useTweaks`-Hook.

### 7. Photo-Slot (`photo-slot.jsx`)
- Universelle Bild-Komponente: zeigt entweder das Foto (falls `src` vorhanden)
  oder einen Briefing-Platzhalter mit ID, Beschreibung, Seitenverhältnis,
  Auflösung, Ausrichtung und Farbbehandlung.
- Praktisch für Design-Reviews bevor finale Fotos da sind.

### 8. Scroll-Utilities (`scroll-utils.js`)
- `useScrollProgress(ref)` — React-Hook, gibt 0..1 zurück für den
  Scroll-Fortschritt eines Elements im Viewport.
- `mapRange(v, inMin, inMax, outMin, outMax)` — geclampte lineare
  Interpolation, das Arbeitspferd aller Animationen.
- `ease.inOut`, `ease.out`, `ease.in` — Easing-Funktionen.

### 9. Styling-Highlights (`styles.css`)
- **CSS-Variablen** für Farbpalette, swappable für Night-Mode.
- **Caustics-Animation** für Unterwasser-Licht.
- **Bubble-Keyframes** mit `--drift`-Custom-Property pro Bubble.
- **Ripple-Animation** auf der CTA-Section.
- **Stroke-Cycle-Keyframes** für die Schwimmerin.
- Vollständig **responsive** (Mobile-Breakpoints bei 900px / 600px).

---

## Lokal starten

Da kein Build-Step nötig ist, reicht ein beliebiger statischer Server:

```bash
# Mit Python 3
python3 -m http.server 8080

# Oder Node
npx serve .
```

Dann im Browser `http://localhost:8080` öffnen.

> Direktes Öffnen von `index.html` via `file://` funktioniert wegen CORS nicht
> — `<script src="…">` mit `crossorigin`-Attribut braucht HTTP(S).

---

## Browser-Support

Getestet in modernen Chromium-, Firefox- und Safari-Versionen. Nutzt
`scroll-behavior: smooth`, CSS-Variablen, `IntersectionObserver`-freies
Scroll-Tracking via `requestAnimationFrame`.

---

## Lizenz

Privates Demo-Projekt. Alle Bilder, Texte und Markennamen sind fiktiv bzw.
für Demonstrationszwecke verwendet.
