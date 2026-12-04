/* A soft gold ring that trails the pointer and swells over links.
   Atmosphere only: fine pointers, no reduced motion, never blocks clicks. */
import { useRef } from "react";
import { gsap, useGSAP, REDUCED, FINE } from "../lib/motion";

export default function Cursor() {
  const ref = useRef(null);
  const labelRef = useRef(null);

  useGSAP((ctx, contextSafe) => {
    if (REDUCED || !FINE) return;
    const el = ref.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false, hot = null;

    const move = contextSafe(e => {
      if (!shown) { gsap.set(el, { x: e.clientX, y: e.clientY }); gsap.to(el, { autoAlpha: 1, duration: 0.3 }); shown = true; }
      xTo(e.clientX); yTo(e.clientY);
      const target = e.target.closest?.("a, button, [data-cursor-label], .tab, input, select, textarea, .circular-gallery");
      if (target === hot) return;
      hot = target;
      const label = target?.dataset?.cursorLabel || "";
      labelRef.current.textContent = label;
      const typing = target?.matches?.("input, select, textarea");
      gsap.to(el, { scale: typing ? 0.4 : label ? 2.6 : target ? 1.7 : 1, duration: 0.4, ease: "power3.out" });
      el.classList.toggle("has-label", !!label);
    });
    const out = contextSafe(() => { gsap.to(el, { autoAlpha: 0, duration: 0.3 }); shown = false; });

    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  });

  if (REDUCED || !FINE) return null;
  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
