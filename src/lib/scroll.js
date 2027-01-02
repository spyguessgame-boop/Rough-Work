import { useEffect, useRef, useState } from "react";

/* =====================================================================
   APPLE-STYLE SCROLL ENGINE
   useScrollFX: maps an element's travel through the viewport to a 0→1
   progress value and applies it directly to the DOM (via rAF, no
   React re-renders) — the scroll position becomes the animation
   timeline, exactly like apple.com product pages.
   ===================================================================== */

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useScrollFX(ref, compute) {
  const cb = useRef(compute);
  cb.current = compute;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) return undefined;

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p =
        total > 0 ? Math.min(1, Math.max(0, (44 - rect.top) / total)) : 0;
      cb.current(p, el);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
}

/* One-shot visibility flag once the element first enters the viewport. */
export function useInView(ref, { threshold = 0.2, rootMargin = "0px 0px -10% 0px" } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin]);

  return inView;
}
