/* global React */
const { useState: __useStateSU, useEffect: __useEffectSU, useRef: __useRefSU } = React;

/**
 * useScrollProgress — returns a 0..1 number representing how far the user has
 * scrolled past the top of `ref.current`. 0 = top of element at top of viewport,
 * 1 = bottom of element at bottom of viewport.
 */
function useScrollProgress(ref) {
  const [p, setP] = __useStateSU(0);
  __useEffectSU(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      const prog = total > 0 ? Math.max(0, Math.min(1, scrolled / total)) : 0;
      setP(prog);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}

/** map a value from one range to another, clamped */
function mapRange(v, inMin, inMax, outMin, outMax, clamp = true) {
  const t = (v - inMin) / (inMax - inMin);
  const tt = clamp ? Math.max(0, Math.min(1, t)) : t;
  return outMin + (outMax - outMin) * tt;
}

const ease = {
  inOut: (t) => t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2,
  out:   (t) => 1 - Math.pow(1 - t, 3),
  in:    (t) => t * t * t,
};

window.useScrollProgress = useScrollProgress;
window.mapRange = mapRange;
window.ease = ease;
