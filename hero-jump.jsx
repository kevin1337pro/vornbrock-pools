/* global React */
/* Hero with diving board + scroll-driven jump animation, now using real photos
   that cross-fade through the dive sequence:
     h01  sprungbrett     standing on board
     h02  sprung          jumping up
     h03  köpper          mid-air dive
     h04  eintauchen      feet entering water + splash
     h05  wasserspritzer  pure splash overlay
     h06  unterwasser     diving down underwater
*/
const { useRef } = React;

/** smooth bump 0→1→0 around a center; returns 0..1 */
function bump(t, start, peak, end) {
  if (t <= start || t >= end) return 0;
  if (t <= peak) return (t - start) / (peak - start);
  return 1 - (t - peak) / (end - peak);
}

function HeroJump() {
  const sceneRef = useRef(null);
  const p = window.useScrollProgress(sceneRef);
  const { mapRange, ease } = window;

  // Hero text & cue fade
  const copyOpacity = 1 - mapRange(p, 0.10, 0.30, 0, 1);
  const copyY = -mapRange(p, 0.10, 0.40, 0, 60);

  // Water rises during splash, filling the screen toward underwater scene
  const waterRise = mapRange(p, 0.82, 1.0, 38, 100);

  // Sky shift — sun moves slightly down with progress
  const sunY = ease.inOut(p) * -40;
  const submergeT = mapRange(p, 0.88, 1.0, 0, 1);

  // Phase opacities — cross-fades between sequential photos.
  // Tuned so each phase has clear "hero" moment, with ~5–8% cross-fade.
  const op = {
    h01: Math.min(1, bump(p, -0.10, 0.10, 0.32)),
    h02: Math.min(1, bump(p, 0.22, 0.38, 0.50)),
    h03: Math.min(1, bump(p, 0.42, 0.55, 0.68)),
    h04: Math.min(1, bump(p, 0.62, 0.74, 0.82)),
    h05: Math.min(1, bump(p, 0.74, 0.82, 0.92)),
    h06: Math.min(1, bump(p, 0.84, 0.95, 1.10)),
  };

  // Vertical positions per phase, in vh from viewport bottom (image-bottom anchor).
  // Pool surface is at 38vh; deck (board) at 52vh.
  // The CSS-board is OFF — h01 image carries the real board, h02 still shows
  // part of it, then airborne phases float free.
  const pos = {
    h01: { bottom:  0,  y: 0 },        // image bottom at viewport bottom; board sits at 0
    h02: { bottom:  6,  y: 0 },        // small lift as jump begins
    h03: { bottom: 22,  y: 0 },        // arcing high in the air
    h04: { bottom: 12,  y: 0 },        // dropping into the water
    h05: { bottom:  8,  y: 0 },        // splash near water surface
    h06: { bottom: -22, y: submergeT * -20 }, // sinks below surface and keeps sinking
  };

  // Underwater photo also fades the surrounding pool toward darker as it deepens.
  const personOpacity = 1; // photos handle their own visibility via op map

  return (
    <section className="scene-jump" ref={sceneRef} data-screen-label="01 Sprung">
      <div className="scene-jump-sticky">
        <div className="sky" />
        <div className="sun" style={{ transform: `translateY(${sunY}px)` }} />

        {/* pool */}
        <div className="pool" style={{ height: `${waterRise}vh` }}>
          <div className="shimmer" />
        </div>

        {/* deck — fades during late submerge */}
        <div className="deck" style={{
          opacity: 1 - submergeT * 0.85,
          transform: `translateY(${submergeT * 30}vh)`
        }}>
          <div className="deck-tiles" />
        </div>

        {/* hero copy */}
        <div className="hero-copy" style={{ opacity: copyOpacity, transform: `translateY(${copyY}px)` }}>
          <div className="mono" style={{ color: "var(--navy)", opacity: 0.7 }}>VORNBROCK POOLS GMBH · SEIT 1987</div>
          <h1>
            Tauchen<br/>Sie <em>ein.</em>
          </h1>
          <div className="hero-meta">
            <p>Handgefertigte Pools aus dem westfälischen Münsterland. Architektur, Wasser und Handwerk in einem.</p>
          </div>
        </div>

        {/* Dive photo stack — each at the same x, different y per phase */}
        <div className="dive-stack">
          <img className="dive-img" src="img/h01_sprungbrett.png" alt=""
               style={{ opacity: op.h01, bottom: `${pos.h01.bottom}vh`, transform: `translate(-50%, ${pos.h01.y}px)` }} />
          <img className="dive-img" src="img/h02_sprung.png" alt=""
               style={{ opacity: op.h02, bottom: `${pos.h02.bottom}vh`, transform: `translate(-50%, ${pos.h02.y}px)` }} />
          <img className="dive-img" src="img/h03_koepper.png" alt=""
               style={{ opacity: op.h03, bottom: `${pos.h03.bottom}vh`, transform: `translate(-50%, ${pos.h03.y}px)` }} />
          <img className="dive-img" src="img/h04_eintauchen.png" alt=""
               style={{ opacity: op.h04, bottom: `${pos.h04.bottom}vh`, transform: `translate(-50%, ${pos.h04.y}px)` }} />
          <img className="dive-img dive-splash" src="img/h05_wasserspritzer.png" alt=""
               style={{ opacity: op.h05, bottom: `${pos.h05.bottom}vh`, transform: `translate(-50%, ${pos.h05.y}px)` }} />
          <img className="dive-img dive-underwater" src="img/h06_unterwasser.png" alt=""
               style={{ opacity: op.h06, bottom: `${pos.h06.bottom}vh`, transform: `translate(-50%, ${pos.h06.y}px)` }} />
        </div>

        {/* Scroll cue (fades out quickly) */}
        <div className="scroll-cue" style={{ opacity: 1 - mapRange(p, 0.02, 0.15, 0, 1) }}>
          <span className="mono">Scrollen Sie · Sprung beginnt</span>
          <span className="bar" />
        </div>
      </div>
    </section>
  );
}

window.HeroJump = HeroJump;
