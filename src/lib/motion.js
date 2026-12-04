/* =========================================================
   Motion core: GSAP + ScrollTrigger + Lenis, started once.
   Lenis drives its RAF from the GSAP ticker so smooth scroll and
   ScrollTrigger stay in step (cinematic-gsap-lenis-motion-system).
   ========================================================= */
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 0.85 });
ScrollTrigger.config({ ignoreMobileResize: true });

export const REDUCED = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const FINE = typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const span = (u, a, b) => clamp((u - a) / (b - a));
export const smooth = t => t * t * (3 - 2 * t);
export const easeOut = t => 1 - Math.pow(1 - t, 3);
export const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let lenis = null;

export function startSmoothScroll() {
  if (lenis || REDUCED) return lenis;           // reduced motion: native scrolling, no smoothing
  lenis = new Lenis({ lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

/** Jump or glide to a position, through Lenis when it runs. */
export function scrollToY(y, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, force: true });
  else window.scrollTo({ top: typeof y === "number" ? y : 0, behavior: immediate ? "instant" : "smooth" });
}

/** Stop / resume page scrolling (menus, dialogs). */
export function lockScroll(on) {
  document.body.style.overflow = on ? "hidden" : "";
  if (!lenis) return;
  if (on) lenis.stop();
  else lenis.start();
}

export { gsap, ScrollTrigger, useGSAP };
