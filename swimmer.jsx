/* global React */
/* Swimmer overlay — real photos. Two strokes alternate (CSS keyframes) to
   create a stroke cycle, while the whole element drifts across the page in
   a sine wave driven by scroll position. */

function Swimmer() {
  const { useState, useEffect } = React;
  const [scroll, setScroll] = useState({ y: 0, h: 1 });

  useEffect(() => {
    const onScroll = () => {
      setScroll({
        y: window.scrollY,
        h: Math.max(1, document.body.scrollHeight - window.innerHeight),
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Swimmer appears only after jump scene (~320vh).
  const vh = window.innerHeight;
  const jumpEnd = 3.2 * vh;
  const showStart = jumpEnd + 0.1 * vh;       // slight delay after dive lands
  const showEnd = scroll.h - 1.5 * vh;        // hide before footer
  if (scroll.y < showStart || scroll.y > showEnd) return null;

  const t = window.mapRange(scroll.y, showStart, showEnd, 0, 1);

  // Path: left-to-right then right-to-left wave, with vertical sway
  const sineX = Math.sin(t * Math.PI * 1.4 - Math.PI / 2);
  const x = window.innerWidth * (0.5 + 0.4 * sineX);
  const y = window.innerHeight * (0.55 + 0.10 * Math.sin(t * Math.PI * 2.8));
  // direction of horizontal motion → flip image so the swimmer faces the way
  // she's moving (the source image faces left by default).
  const dirCos = Math.cos(t * Math.PI * 1.4 - Math.PI / 2);
  const flip = dirCos >= 0 ? -1 : 1;
  // slight body tilt with vertical motion
  const tilt = 4 * Math.sin(t * Math.PI * 4.2) * flip;

  return (
    <div className="swimmer-overlay" aria-hidden="true">
      <div className="swimmer" style={{
        transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scaleX(${flip}) rotate(${tilt}deg)`,
      }}>
        <img src="img/schwimmerin_1.png" className="stroke stroke-a" alt="" />
        <img src="img/schwimmerin_2.png" className="stroke stroke-b" alt="" />
      </div>
    </div>
  );
}

window.Swimmer = Swimmer;
