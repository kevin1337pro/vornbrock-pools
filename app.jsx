/* global React, ReactDOM */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mode": "tag"
}/*EDITMODE-END*/;

function Nav() {
  const bubbleHostRef = React.useRef(null);

  // Bubble emitter — when the user scrolls, small bubbles drift up through
  // the nav area, briefly making it feel like the menu is underwater.
  React.useEffect(() => {
    let lastY = window.scrollY;
    let lastEmit = 0;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      const speed = Math.abs(dy);
      if (speed < 3) return;
      const now = performance.now();
      if (now - lastEmit < 60) return; // throttle
      lastEmit = now;
      const count = Math.min(3, 1 + Math.floor(speed / 25));
      for (let i = 0; i < count; i++) spawn();
    };
    const spawn = () => {
      const host = bubbleHostRef.current;
      if (!host) return;
      const b = document.createElement("span");
      b.className = "nav-bubble";
      const size = 4 + Math.random() * 12;
      b.style.width = size + "px";
      b.style.height = size + "px";
      b.style.left = (8 + Math.random() * 84) + "%";
      b.style.animationDuration = (1.3 + Math.random() * 1.1) + "s";
      b.style.setProperty("--drift", ((Math.random() - 0.5) * 40) + "px");
      host.appendChild(b);
      setTimeout(() => b.remove(), 2600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="nav">
      <div className="nav-bubbles" ref={bubbleHostRef} aria-hidden="true" />
      <a href="#top" className="nav-logo-img" aria-label="Vornbrock Pools GmbH">
        <img src="img/vornbrock_logo.jpg" alt="Vornbrock Pools GmbH · Desjoyaux Pools" />
      </a>
      <div className="nav-links">
        <a href="#pools">Pools</a>
        <a href="#prozess">Prozess</a>
        <a href="#projekte">Projekte</a>
        <a href="#kontakt">Kontakt</a>
      </div>
      <a href="#kontakt" className="nav-cta">Anfrage stellen</a>
    </nav>
  );
}

function VornbrockApp() {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  // Apply night mode
  React.useEffect(() => {
    document.body.classList.toggle("night", tweaks.mode === "nacht");
  }, [tweaks.mode]);

  const { TweaksPanel, TweakSection, TweakRadio } = window;

  return (
    <>
      <Nav />
      <window.HeroJump />
      <window.Underwater />
      <window.LandSections />
      <window.Swimmer />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Tageszeit">
          <TweakRadio
            label="Modus"
            value={tweaks.mode}
            onChange={(v) => setTweak("mode", v)}
            options={[
              { value: "tag",   label: "Tag" },
              { value: "nacht", label: "Nacht" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<VornbrockApp />);
