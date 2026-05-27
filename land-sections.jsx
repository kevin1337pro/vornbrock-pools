/* global React */
/* Land sections — surfacing back up. About / Process / Gallery / Testimonials / Contact + Map / Footer. */

function About() {
  const PhotoSlot = window.PhotoSlot;
  return (
    <section className="about" data-screen-label="04 Ueber uns">
      <PhotoSlot
        id="IMG·A01"
        what={<>Werkstatt <em>Münsterland</em></>}
        note="Lukas Vornbrock in der Werkstatt, Detail-Aufnahme an einem Pool-Detail, frühe Morgensonne."
        ratio="3:4"
        px="1500×2000"
        orientation="Vertikal"
        treatment="Farbe · warm, Tiefe"
        className="about-img"
      />
      <div className="about-text">
        <div className="eyebrow" style={{ marginBottom: 24 }}>04 / HANDWERK</div>
        <h3>Drei Generationen,<br/>ein <em>Wasserspiegel.</em></h3>
        <p>
          1987 hat mein Großvater Heinrich Vornbrock den ersten Pool im Münsterland gebaut —
          mit zwei Maurern, einem Bagger und einer Idee davon, wie ruhig Wasser sein kann,
          wenn man es richtig fasst.
        </p>
        <p>
          Heute sind wir zwölf. Wir arbeiten ausschließlich mit Familien­betrieben aus der Region,
          mit Fliesen aus Italien und mit Technik, die wir verstehen, bevor wir sie verbauen.
          Jeder Pool wird von Anfang bis Ende von einem festen Team begleitet.
        </p>
        <div className="signed">
          <span className="sig">— Lukas Vornbrock</span>
          <span className="who">Geschäfts­führer · 3. Generation</span>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { num: "01", t: "Planen", emph: "", desc: "Erstbesuch vor Ort, Aufmaß, statische Vorprüfung, Entwurf. Sie bekommen drei Varianten — physisch auf Papier.", dur: "4–6 Wochen" },
  { num: "02", t: "Bauen", emph: "", desc: "Aushub, Schalung, Bewehrung, Beton. Wir koordinieren Erdbau, Tiefbau, Elektrik und Sanitär aus einer Hand.", dur: "8–14 Wochen" },
  { num: "03", t: "Veredeln", emph: "", desc: "Fliesen, Becken­ränder, Technik­raum, Beleuchtung. Hier entscheidet sich, ob ein Pool nur funktioniert oder schön ist.", dur: "3–5 Wochen" },
  { num: "04", t: "Übergeben", emph: "", desc: "Einweisung, Wasserchemie, 25 Jahre Garantie aufs Becken. Erster Sprung gemeinsam — oder Sie ganz allein.", dur: "1 Tag" },
];

const PRESS = [
  { name: "AD",          sub: "ARCHITECTURAL DIGEST" },
  { name: "Schöner",     sub: "WOHNEN · 2024" },
  { name: "Häuser",      sub: "MAGAZIN · 2023" },
  { name: "Baumeister",  sub: "EDITION · 2024" },
  { name: "WN",          sub: "WESTFÄLISCHE N." },
];

function Press() {
  return (
    <section className="press" data-screen-label="04b Presse">
      <div className="label">
        <b>Empfohlen in.</b>
        Auswahl unserer Erwähnungen<br/>und Auszeichnungen.
      </div>
      <div className="press-logos">
        {PRESS.map((p, i) => (
          <div className="press-logo" key={i}>
            <span>{p.name}</span>
            <small>{p.sub}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="process" data-screen-label="05 Prozess">
      <div className="process-head">
        <h3>Von der ersten Skizze<br/>bis zum <em>ersten Sprung.</em></h3>
        <p>Ein Vornbrock-Pool dauert im Schnitt 5 bis 7 Monate. Wir machen alles selbst und übergeben Ihnen genau einen Ansprech­partner — vom Termin Eins bis zum Tag der Übergabe.</p>
      </div>
      <div className="process-steps">
        {STEPS.map((s, i) => (
          <div className="step" key={i}>
            <div className="num">SCHRITT {s.num}</div>
            <h4>{s.t}</h4>
            <p>{s.desc}</p>
            <div className="dur">DAUER · {s.dur}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const GALLERY = [
  { cls: "big",  loc: "MÜNSTER",       ref: "REF·312", id: "IMG·G01", what: <><em>Münster</em> · Skimmer</>,  note: "Hauptbild der Galerie. Großzügiger Pool aus dem Garten fotografiert, Spätsommer-Abend.", ratio: "16:9", px: "2400×1350" },
  { cls: "tall", loc: "OSNABRÜCK",     ref: "REF·287", id: "IMG·G02", what: <><em>Osnabrück</em> · Natur</>,   note: "Naturpool im Hochformat, Schilfgürtel im Vordergrund.", ratio: "3:4", px: "1200×1600" },
  { cls: "w4",   loc: "BIELEFELD",     ref: "REF·301", id: "IMG·G03", what: <><em>Bielefeld</em> · Überlauf</>,note: "Detail der Überlauf-Kante mit Wasserfilm.", ratio: "4:3", px: "1600×1200" },
  { cls: "w5",   loc: "ENSCHEDE (NL)", ref: "REF·274", id: "IMG·G04", what: <><em>Enschede</em> · Indoor</>,   note: "Indoor-Pool mit Tageslicht von oben.", ratio: "16:9", px: "2000×1125" },
  { cls: "w3",   loc: "GRONAU",        ref: "REF·269", id: "IMG·G05", what: <><em>Gronau</em> · Plunge</>,     note: "Plunge-Pool, Quadrat-Ausschnitt.", ratio: "1:1", px: "1200×1200" },
  { cls: "w3",   loc: "RHEINE",        ref: "REF·318", id: "IMG·G06", what: <><em>Rheine</em> · Garten</>,     note: "Garten-Detail aus Drohnenperspektive.", ratio: "1:1", px: "1200×1200" },
  { cls: "w5",   loc: "MEPPEN",        ref: "REF·295", id: "IMG·G07", what: <><em>Meppen</em> · Solebad</>,    note: "Innen, Salz-Pool, Dampf an der Oberfläche.", ratio: "16:9", px: "2000×1125" },
  { cls: "w4",   loc: "PADERBORN",     ref: "REF·308", id: "IMG·G08", what: <><em>Paderborn</em> · Spiegel</>, note: "Reflexion einer Villa im Wasser, frontal.", ratio: "4:3", px: "1600×1200" },
];

function Invest() {
  return (
    <section className="invest" data-screen-label="05b Investition">
      <div className="invest-head">
        <div className="invest-eyebrow">05 / INVESTITION</div>
        <h3>Was kostet<br/>ein <em>Vornbrock-Pool?</em></h3>
        <p>Wir nennen offen Preise — weil ein Pool eine zu große Entscheidung für versteckte Angebote ist. Die Spannen umfassen Becken, Technik, Innenausbau und Übergabe; Erd-, Garten- und Sonderarbeiten sind separat ausgewiesen.</p>
      </div>

      <div className="invest-grid">
        <article className="invest-cell">
          <header className="invest-cell-head">
            <div className="tier">EINSTIEG</div>
            <h4>Plunge <em>·</em> Klein</h4>
            <p className="cell-desc">Kompakter Pool für Stadt­grundstücke und kleinere Gärten — schlüssel­fertig in wenigen Wochen.</p>
          </header>

          <div className="range">
            <span className="from">ab</span>
            <span className="num">65.000</span>
            <span className="cur">€</span>
            <small>inkl. MwSt. · ≈ <strong>650 €</strong>/Monat finanziert*</small>
          </div>

          <div className="incl">
            <div className="incl-head">Inklusive</div>
            <ul>
              <li>3 × 5 m Polyester-Becken</li>
              <li>Sand­filter & Umwälz­pumpe</li>
              <li>LED-Unter­wasser­scheinwerfer</li>
              <li>Holz­deck-Einfassung</li>
              <li>Schlüssel­fertig in 8 Wochen</li>
              <li>10 Jahre Garantie auf Becken</li>
            </ul>
          </div>

          <div className="invest-meta">
            <span>Bau­zeit · 8 Wo.</span>
            <span>Fläche · ab 25 m²</span>
          </div>
        </article>

        <article className="invest-cell featured">
          <div className="badge">Beliebt­este Wahl</div>
          <header className="invest-cell-head">
            <div className="tier">SIGNATURE</div>
            <h4>Skimmer <em>·</em> Beton</h4>
            <p className="cell-desc">Maßgefertigter Familien­pool in monolithischer Beton­bauweise — die Vornbrock-Handschrift.</p>
          </header>

          <div className="range">
            <span className="from">von</span>
            <span className="num">120 — 240</span>
            <span className="cur">k €</span>
            <small>inkl. MwSt. · ≈ <strong>1.200 €</strong>/Monat finanziert*</small>
          </div>

          <div className="incl">
            <div className="incl-head">Inklusive</div>
            <ul>
              <li>Bis 5 × 11 m, individuelles Layout</li>
              <li>Italienische Mosaik- oder Polyester-Auskleidung</li>
              <li>Wärme­pumpe + Solar-Abdeckung</li>
              <li>Salz­elektrolyse statt Chlor</li>
              <li>Architektur-Beratung inklusive</li>
              <li>25 Jahre Garantie auf Becken</li>
            </ul>
          </div>

          <div className="invest-meta">
            <span>Bau­zeit · 12–18 Wo.</span>
            <span>Fläche · 40–80 m²</span>
          </div>
        </article>

        <article className="invest-cell">
          <header className="invest-cell-head">
            <div className="tier">ATELIER</div>
            <h4>Überlauf <em>·</em> Indoor</h4>
            <p className="cell-desc">Architektur-Sonderbau für besondere Grund­stücke — von der Infinity-Kante bis zur Schwimm­halle.</p>
          </header>

          <div className="range">
            <span className="from">ab</span>
            <span className="num">280.000</span>
            <span className="cur">€</span>
            <small>inkl. MwSt. · individuelle Finanzierung*</small>
          </div>

          <div className="incl">
            <div className="incl-head">Inklusive</div>
            <ul>
              <li>Infinity-Kante oder voll-belichtete Schwimm­halle</li>
              <li>Edelstahl V4A oder Naturstein-Becken</li>
              <li>Smart-Home- & Lüftungs­integration</li>
              <li>Persönlicher Projekt­leiter (3. Generation)</li>
              <li>Architektur- & Statik-Begleitung</li>
              <li>25 Jahre Garantie auf Becken</li>
            </ul>
          </div>

          <div className="invest-meta">
            <span>Bau­zeit · 20+ Wo.</span>
            <span>Fläche · ab 60 m²</span>
          </div>
        </article>
      </div>

      <div className="invest-extras">
        <div className="extra-col">
          <div className="extra-head">Nicht enthalten — separat ausgewiesen</div>
          <ul>
            <li>Erd­arbeiten & Tiefbau (Bandbreite: 8 – 28 k €)</li>
            <li>Garten- und Außenanlagen (auf Wunsch koordiniert)</li>
            <li>Sonder­fundamente bei Hanglage</li>
            <li>Zaun, Über­dachung, Pool­haus</li>
          </ul>
        </div>
        <div className="extra-col">
          <div className="extra-head">Was schon im Angebot drinsteht</div>
          <ul>
            <li>Drei Entwurfs­varianten — auf Papier</li>
            <li>Baugrund- und Statik-Vorprüfung</li>
            <li>Genehmigungs­abstimmung mit der Kommune</li>
            <li>Festpreis-Zusage über die gesamte Bau­phase</li>
          </ul>
        </div>
      </div>

      <div className="invest-note">
        <span>* Beispiel­rechnung: Finanzierung über regionale Volks­bank · 15 Jahre Laufzeit · 4,2 % Soll­zins · monatliche Raten zzgl. Eigenkapital. KfW-fähige Wärme­pumpen-Pakete und energetische Förderung auf Anfrage. Alle Preise Stand 2026.</span>
      </div>
    </section>
  );
}

function Gallery() {
  const PhotoSlot = window.PhotoSlot;
  return (
    <section className="gallery" data-screen-label="06 Galerie">
      <div className="gallery-head">
        <h3>Realisierte<br/>Projekte <em>2018 — 2025.</em></h3>
        <div className="side">Alle Bilder stammen aus dem Münsterland und Umgebung. Klicken Sie für die ausführliche Projekt­studie.</div>
      </div>
      <div className="gallery-grid">
        {GALLERY.map((g, i) => (
          <div key={i} className={`gimg ${g.cls}`}>
            <PhotoSlot
              id={g.id} what={g.what} note={g.note}
              ratio={g.ratio} px={g.px}
              orientation={g.ratio === "3:4" ? "Vertikal" : g.ratio === "1:1" ? "Quadrat" : "Horizontal"}
              treatment="Farbe · vor Ort"
              style={{ position: "absolute", inset: 0 }}
            />
            <div className="cap"><span>{g.loc}</span><span>{g.ref}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { q: "Ich habe drei Anbieter eingeladen. Nur Vornbrock hat zugehört bevor sie gezeichnet haben.", who: "Dr. K. Brinkmann", where: "Münster · Naturpool" },
  { q: "Das Wasser ist still, die Technik ist leise und das Team war pünktlich. Mehr braucht es nicht.", who: "Familie Beckmann", where: "Osnabrück · Skimmer" },
  { q: "Nach zwei Wintern: kein Riss, keine Fliese lose. Das spricht für sich.", who: "Architekt H. Lentz", where: "Bielefeld · Überlauf" },
];

function Testimonials() {
  return (
    <section className="testimonials" data-screen-label="07 Stimmen">
      <div className="testimonials-head">07 / STIMMEN UNSERER BAUHERREN</div>
      <div className="t-grid">
        {TESTIMONIALS.map((t, i) => (
          <div className="t-card" key={i}>
            <div className="q">„{t.q}"</div>
            <div className="who"><div><b>{t.who}</b>{t.where}</div><span>0{i+1}/03</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

const FAQS = [
  { q: <>Wie <em>lange</em> dauert ein Pool­bau wirklich?</>, a: "Im Schnitt 5–7 Monate ab Auftrag — davon 4–6 Wochen Planung, 8–14 Wochen Bauphase und 3–5 Wochen Innenausbau. Wir bauen ganzjährig, der Innenausbau läuft auch im Winter weiter." },
  { q: <>Brauche ich eine <em>Baugenehmigung?</em></>, a: "In NRW sind Pools bis 100 m³ Wasservolumen meist genehmigungsfrei — bei Größerem, bei Grenznähe oder im Außenbereich übernehmen wir die Abstimmung mit dem Bauamt für Sie." },
  { q: <>Was kostet der <em>laufende Betrieb?</em></>, a: "Für einen 8×4-m-Pool mit Wärmepumpe und Abdeckung rechnen Sie mit 1.200–1.800 € pro Saison (Strom, Chemie, Wasser). Wir konfigurieren Technik bewusst sparsam." },
  { q: <>Kann ich meinen <em>Garten</em> behalten?</>, a: "Ja. Wir koordinieren mit Ihrem Landschafts­architekten oder bringen einen aus unserem Netzwerk mit. Aufmaß und Baulogistik richten wir nach Ihrem Bestand aus." },
  { q: <>Wie ist die <em>Garantie</em> geregelt?</>, a: "25 Jahre auf das Becken (Beton + Abdichtung), 10 Jahre auf Fliesen, 5 Jahre auf Technik. Service-Verträge ab 2 Jahren bieten wir optional an — die meisten Kunden nehmen sie." },
  { q: <>Bauen Sie auch <em>außerhalb NRW?</em></>, a: "Ja, in einem Radius von rund 250 km um Münster — also bis Hannover, Dortmund, Köln, Enschede und Bremen. Weitere Strecken auf Anfrage." },
];

function FAQ() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="faq" data-screen-label="07b FAQ">
      <div className="faq-head">
        <h3>Häufige<br/>Fragen.</h3>
        <p>Die sechs Fragen, die in fast jedem Erst­gespräch fallen. Wenn Ihre nicht dabei ist — schreiben Sie uns einfach.</p>
      </div>
      <div className="faq-list">
        {FAQS.map((f, i) => (
          <div className={`faq-item ${open === i ? "open" : ""}`} key={i}>
            <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="qnum">F·0{i+1}</span>
              <span>{f.q}</span>
              <span className="qicon" aria-hidden="true" />
            </button>
            <div className="faq-a"><p>{f.a}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DiveCTA() {
  return (
    <section className="dive-cta" data-screen-label="08b Sprung CTA">
      <div className="ripple" style={{ width: 600, height: 600, left: -200, bottom: -200 }} />
      <div className="ripple" style={{ width: 800, height: 800, left: -300, bottom: -300, opacity: 0.5 }} />
      <h3>Bereit für<br/>den <em>Sprung?</em></h3>
      <div className="actions">
        <p className="lede">Ein erstes Gespräch dauert 30 Minuten — meist vor Ort, manchmal per Video. Sie zeigen das Grundstück, wir hören zu. Danach entscheiden Sie ob ein Aufmaß folgen soll.</p>
        <a href="#kontakt" className="cta-btn">Termin vereinbaren <span className="arrow" /></a>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = React.useState(false);
  return (
    <section className="contact-wrap" data-screen-label="08 Kontakt Standort">
      <div className="contact">
        <div className="eyebrow">08 / ANFRAGE</div>
        <h3>Sprechen wir<br/>über <em>Ihren Pool.</em></h3>
        <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="field-row">
            <div className="field"><label>Vorname</label><input type="text" defaultValue="" placeholder="Anna" /></div>
            <div className="field"><label>Nachname</label><input type="text" placeholder="Vornbrock" /></div>
          </div>
          <div className="field"><label>E-Mail</label><input type="email" placeholder="anna@beispiel.de" /></div>
          <div className="field"><label>PLZ des Grundstücks</label><input type="text" placeholder="48149" /></div>
          <div className="field">
            <label>Interesse an</label>
            <select defaultValue="">
              <option value="" disabled>Bitte wählen…</option>
              <option>Skimmer-Pool (klassisch)</option>
              <option>Überlauf-Pool</option>
              <option>Naturpool</option>
              <option>Indoor / Sole</option>
              <option>Plunge-Pool</option>
              <option>Beratung erstmal</option>
            </select>
          </div>
          <div className="field"><label>Nachricht (optional)</label><textarea rows="3" placeholder="Erzählen Sie uns kurz vom Grundstück." /></div>
          <button className="cta-btn" type="submit">
            {sent ? "Danke — wir melden uns" : "Anfrage senden"} <span className="arrow" />
          </button>
        </form>
      </div>
      <div className="standort">
        <div className="eyebrow">09 / STANDORT</div>
        <h4>Münster, Westfalen.</h4>
        <div className="map">
          <div className="map-pin" />
        </div>
        <div className="adr-grid">
          <div className="blk">
            <span className="lbl">ADRESSE</span>
            Vornbrock Pools GmbH<br/>Hafenweg 23<br/>48155 Münster
          </div>
          <div className="blk">
            <span className="lbl">KONTAKT</span>
            +49 251 999 04 12<br/>hallo@vornbrock-pools.de<br/>Mo–Fr · 9–17 Uhr
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" data-screen-label="09 Footer">
      <div className="footer-top">
        <div className="brand-block">
          <a href="#top" className="footer-logo">
            <img src="img/vornbrock_logo.jpg" alt="Vornbrock Pools GmbH · Desjoyaux Pools" />
          </a>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55 }}>
            Hand­gefertigte Pools aus dem Münster­land. Familien­geführt seit 1987.
            Autorisierter Desjoyaux-Partner.
          </p>
        </div>
        <div>
          <h5>Pools</h5>
          <ul><li>Skimmer</li><li>Überlauf</li><li>Naturpool</li><li>Indoor</li><li>Plunge</li></ul>
        </div>
        <div>
          <h5>Studio</h5>
          <ul><li>Über uns</li><li>Werkstatt</li><li>Karriere</li><li>Presse</li></ul>
        </div>
        <div>
          <h5>Kontakt</h5>
          <ul><li>Anfrage</li><li>Termin vor Ort</li><li>Instagram</li><li>LinkedIn</li></ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Vornbrock Pools GmbH</span>
        <span>Impressum · Datenschutz · AGB</span>
        <span>Autorisierter Desjoyaux Partner</span>
      </div>
    </footer>
  );
}

window.LandSections = function LandSections() {
  return (
    <>
      <div className="scene-deck">
        <About />
      </div>
      <Press />
      <Process />
      <Invest />
      <Gallery />
      <Testimonials />
      <FAQ />
      <DiveCTA />
      <Contact />
      <Footer />
    </>
  );
};
