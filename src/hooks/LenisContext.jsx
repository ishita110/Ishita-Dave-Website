import { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";

const LenisContext = createContext(null);

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3), // gentle ease-out, no bounce
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    let rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
  );
}

// Returns a ref object; ref.current is the Lenis instance (or null before mount).
export function useLenis() {
  return useContext(LenisContext);
}

// Scrolls to a section using Lenis itself, instead of letting the browser
// do a native anchor jump. Mixing the two is what was causing the runaway
// "falling" scroll: a native jump moves window.scrollY instantly without
// telling Lenis, so Lenis's internal target gets out of sync and then
// violently corrects itself on the next scroll/wheel event.
export function scrollToId(lenisRef, id) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenisRef?.current) {
    lenisRef.current.scrollTo(el, { offset: -20, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

