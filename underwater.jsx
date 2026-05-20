/* global React */
/* Underwater scene — the dive continues. Big editorial heading, then a model showcase grid. */

function Bubbles({ count = 30 }) {
  const bubbles = React.useMemo(() => Array.from({ length: count }).map((_, i) => {
    const size = 6 + Math.random() * 22;
    return {
      left: Math.random() * 100,
      size,
      delay: Math.random() * 8,
      dur: 8 + Math.random() * 10,
      drift: (Math.random() - 0.5) * 60,
    };
  }), [count]);
  return (
    <div className="bubble-field">
      {bubbles.map((b, i) => (
        <div key={i} className="bubble" style={{
          left: `${b.left}%`,
          width: `${b.size}px`, height: `${b.size}px`,
          animationDelay: `-${b.delay}s`,
          animationDuration: `${b.dur}s`,
          '--drift': `${b.drift}px`,
        }} />
      ))}
    </div>
  );
}

function UnderwaterHero() {
  return (
    <section className="uw-hero" data-screen-label="02 Unterwasser Intro">
      <div>
        <div className="mono" style={{ color: "var(--sand)", marginBottom: 28 }}>02 / UNTER WASSER</div>
        <h2>
          Stille,<br/>
          <em>Licht,</em><br/>
          Architektur.
        </h2>
      </div>
      <div>
        <p className="lede">
          Jeder Vornbrock-Pool wird in Handarbeit gefertigt — von der Bodenplatte bis zur letzten Fliese.
          Wir bauen keine Becken. Wir bauen den ruhigsten Raum Ihres Grundstücks.
        </p>
        <div className="stats">
          <div className="stat"><span className="num">340+</span><span className="lbl">Realisierte Projekte</span></div>
          <div className="stat"><span className="num">38</span><span className="lbl">Jahre Erfahrung</span></div>
          <div className="stat"><span className="num">12</span><span className="lbl">Meister im Team</span></div>
          <div className="stat"><span className="num">25 J.</span><span className="lbl">Garantie auf Becken</span></div>
        </div>
      </div>
    </section>
  );
}

const MODELS = [
  {
    cls: "featured",
    num: "PM·01",
    name: "Klare",
    italic: "Linie",
    desc: "Architektonischer Skimmer-Pool in monolithischer Betonbauweise. Rechteckig, kompromisslos, ein perfekter Spiegel.",
    specs: [["LÄNGE", "8–12 m"], ["TIEFE", "1.5 m"], ["FLIESE", "Bisazza · Anthrazit"]],
    photo: { id: "IMG·M01", what: <>Modell <em>Klare Linie</em></>, note: "Pool von oben, Wasserspiegel ruhig, Haus im Hintergrund unscharf, frühe Abendsonne.", ratio: "16:9", px: "2400×1350", orientation: "Horizontal", treatment: "Farbe · warm", src: "img/m01.png", alt: "Skimmer-Pool Klare Linie" },
  },
  {
    cls: "normal",
    num: "PM·02",
    name: "Stille",
    italic: "Bucht",
    desc: "Naturpool mit organisch geformter Uferzone. Selbstreinigend durch Regenerationszone.",
    specs: [["FLÄCHE", "60–120 m²"], ["TIEFE", "1.8 m"], ["FILTER", "Biologisch"]],
    photo: { id: "IMG·M02", what: <>Modell <em>Stille Bucht</em></>, note: "Naturpool aus der Distanz, Pflanzenzone im Vordergrund.", ratio: "4:3", px: "1600×1200", orientation: "Horizontal", treatment: "Farbe · natürlich", src: "img/m02.png", alt: "Naturpool Stille Bucht" },
  },
  {
    cls: "third",
    num: "PM·03",
    name: "Über",
    italic: "lauf",
    desc: "Infinity-Edge für Hanggrundstücke. Wasser fließt horizontlos.",
    specs: [["KANTE", "1–4 Seiten"], ["BECKEN", "Edelstahl V4A"], ["TEMP.", "Solar 28°C"]],
    photo: { id: "IMG·M03", what: <>Modell <em>Überlauf</em></>, note: "Infinity-Kante mit Blick in die Landschaft.", ratio: "4:3", px: "1600×1200", orientation: "Horizontal", treatment: "Farbe · weit", src: "img/m03.png", alt: "Überlauf-Pool" },
  },
  {
    cls: "third",
    num: "PM·04",
    name: "Sole",
    italic: "Bad",
    desc: "Indoor-Pool mit Salz­elektrolyse. Optional mit Gegenstrom.",
    specs: [["INDOOR", "Ja"], ["SALZ", "3.5 g/l"], ["STRÖMUNG", "Optional"]],
    photo: { id: "IMG·M04", what: <>Modell <em>Sole Bad</em></>, note: "Indoor-Pool, gedimmtes Licht, Fokus auf Wasseroberfläche.", ratio: "4:3", px: "1600×1200", orientation: "Horizontal", treatment: "Farbe · gedämpft" },
  },
  {
    cls: "third",
    num: "PM·05",
    name: "Klein",
    italic: "stadt",
    desc: "Plunge-Pool für kompakte Stadt­grundstücke. Wenig Fläche, viel Wirkung.",
    specs: [["MASS", "3 × 5 m"], ["GEGEN.", "Inkl."], ["EINBAU", "8 Wochen"]],
    photo: { id: "IMG·M05", what: <>Modell <em>Kleinstadt</em></>, note: "Plunge-Pool, eng eingerahmt, Holz-Deck.", ratio: "4:3", px: "1600×1200", orientation: "Horizontal", treatment: "Farbe · urban" },
  },
];

function Models() {
  const PhotoSlot = window.PhotoSlot;
  return (
    <section className="models" data-screen-label="03 Pool Modelle">
      <div className="models-head">
        <h3>Fünf Becken.<br/>Eine <em>Handschrift.</em></h3>
        <div className="side">
          Unsere Modell­reihe — ausgewählt, weil jedes Becken einer anderen Architektur, einem anderen Garten, einer anderen Familie dient.
        </div>
      </div>
      <div className="model-grid">
        {MODELS.map((m, i) => (
          <article key={i} className={`model-card ${m.cls}`}>
            <PhotoSlot {...m.photo} onDark className="img" />
            <div className="num">{m.num}</div>
            <h4>{m.name} <em>{m.italic}</em></h4>
            <p>{m.desc}</p>
            <div className="specs">
              {m.specs.map(([k, v], j) => (
                <span key={j}>{k}<b>{v}</b></span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Underwater() {
  return (
    <section className="scene-water">
      <div className="caustics" />
      <Bubbles count={26} />
      <UnderwaterHero />
      <Models />
    </section>
  );
}

window.Underwater = Underwater;
