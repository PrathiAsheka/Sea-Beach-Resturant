/* =========================================================
   Shared shell: header, footer, booking button, page curtain,
   scroll progress line, film grain, cursor, and the motion
   that every page shares (reveals, image unmasking, parallax,
   magnetic buttons). Re-runs on each route; useGSAP reverts it.
   ========================================================= */
import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Icon from "./Icon";
import Dialog from "./Dialog";
import Cursor from "./Cursor";
import Noise from "./reactbits/Noise";
import { gsap, ScrollTrigger, useGSAP, REDUCED, FINE, startSmoothScroll, scrollToY } from "../lib/motion";

export default function Layout() {
  const mainRef = useRef(null);
  const lineRef = useRef(null);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [curtain, setCurtain] = useState(false);
  const [video, setVideo] = useState(false);

  useEffect(() => { startSmoothScroll(); }, []);

  /* ---- page curtain: internal links fade through navy, then route ---- */
  useEffect(() => {
    const onClick = e => {
      const a = e.target.closest?.("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      const raw = a.getAttribute("href");
      if (raw === "#") { e.preventDefault(); return; }                           // placeholder social links
      if (raw.startsWith("#")) return;                                           // in-page links handle themselves
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      e.preventDefault();
      const to = url.pathname + url.search + url.hash;
      if (url.pathname === location.pathname) { navigate(to); return; }      // same page: just the hash
      if (REDUCED) { navigate(to); return; }
      setCurtain(true);
      setTimeout(() => { scrollToY(0, true); navigate(to); }, 420);   // jump to the top behind the curtain
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  /* ---- new page: start at the top (or at #hash), lift the curtain ---- */
  useEffect(() => {
    if (hash) {
      // wait two frames so the page can show the target (e.g. a menu tab) first
      let raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) scrollToY(target.getBoundingClientRect().top + window.scrollY - 110);
      })));
      const t = setTimeout(() => setCurtain(false), 60);
      return () => { cancelAnimationFrame(raf); clearTimeout(t); };
    }
    scrollToY(0, true);
    // triggers built before the jump: re-measure and land scrubbed scenes at their true state
    ScrollTrigger.refresh();
    ScrollTrigger.getAll().forEach(st => {
      if (!st.vars.scrub || !st.animation) return;
      st.animation.progress(st.progress);
      const tween = st.getTween?.();        // the scrub tween, or false when there is none
      if (tween && typeof tween.progress === "function") tween.progress(1);
    });
    const t = setTimeout(() => setCurtain(false), 60);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  /* ---- "Watch our story" buttons anywhere on the page ---- */
  useEffect(() => {
    const onClick = e => { if (e.target.closest?.("[data-video]")) setVideo(true); };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  /* ---- scroll progress line + keep triggers measured as images load ---- */
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: self => lineRef.current?.style.setProperty("--sp", self.progress.toFixed(4)),
    });
    let timer;
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(() => ScrollTrigger.refresh(), 150); });
    ro.observe(document.body);
    return () => { ro.disconnect(); clearTimeout(timer); };
  });

  /* ---- shared page motion, rebuilt for each route ---- */
  useGSAP(() => {
    const q = gsap.utils.selector(mainRef);

    // reveal blocks (CSS does the move; GSAP decides when)
    const reveals = q(".reveal");
    if (REDUCED) reveals.forEach(el => el.classList.add("in"));
    else ScrollTrigger.batch(reveals, {
      start: "top 88%", once: true,
      onEnter: els => els.forEach(el => el.classList.add("in")),
    });

    if (!REDUCED) {
      // photos unmask upward and settle from a slight zoom
      const masks = q(".dish .img, .media, .masonry figure").filter(el => !el.closest("[data-hscroll]"));
      masks.forEach(el => el.classList.add("mask-in"));
      ScrollTrigger.batch(masks, {
        start: "top 90%", once: true, interval: 0.12,
        onEnter: els => els.forEach((el, i) => setTimeout(() => el.classList.add("shown"), i * 90)),
      });

      // image bands drift slower than the page
      q(".bg-image-band").forEach(band => {
        const bg = band.querySelector(".bg");
        gsap.fromTo(bg, { yPercent: -9, scale: 1.04 }, {
          yPercent: 9, scale: 1.04, ease: "none",
          scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: 1.2 },
        });
      });

      // inner-page heroes: copy lifts and fades as you leave, the photo sinks
      q(".page-hero, .hero").forEach(hero => {
        const content = hero.querySelector(".page-hero-content, .hero-content");
        const bg = hero.querySelector(".page-hero-bg, .hero-bg");
        const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1 } });
        tl.to(content, { yPercent: -18, autoAlpha: 0.15, ease: "none" }, 0)
          .to(bg, { "--hy": 140, ease: "none" }, 0);
      });

      // palms sway in at a slightly different speed (depth)
      q(".palm").forEach(p => {
        gsap.fromTo(p, { y: 40 }, {
          y: -60, ease: "none",
          scrollTrigger: { trigger: p.parentElement, start: "top bottom", end: "bottom top", scrub: 1.4 },
        });
      });
    }
    ScrollTrigger.refresh();
  }, { dependencies: [pathname], scope: mainRef, revertOnUpdate: true });

  /* ---- magnetic buttons (fine pointers only) ---- */
  useGSAP((ctx, contextSafe) => {
    if (REDUCED || !FINE) return;
    const off = [];
    mainRef.current.parentElement.querySelectorAll(".btn, .play .circle").forEach(b => {
      const xTo = gsap.quickTo(b, "--mgx", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(b, "--mgy", { duration: 0.45, ease: "power3.out" });
      const move = contextSafe(e => {
        const r = b.getBoundingClientRect();
        xTo(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 8);
        yTo(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 6);
      });
      const leave = contextSafe(() => { xTo(0); yTo(0); });
      b.addEventListener("pointermove", move);
      b.addEventListener("pointerleave", leave);
      off.push(() => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", leave); });
    });
    return () => off.forEach(f => f());
  }, { dependencies: [pathname], revertOnUpdate: true });

  return (
    <>
      <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); mainRef.current.focus(); }}>Skip to main content</a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />

      <Link className="float-btn" to="/reservations" aria-label="Book a table" title="Book a table"><Icon name="calendar" /></Link>
      <div className="scroll-line" ref={lineRef} aria-hidden="true" />
      <div className={`curtain${curtain ? " on" : ""}`} aria-hidden="true" />
      <Noise fixed opacity={0.07} size={1} fps={14} blendMode="overlay" contrast={0.55} zIndex={250} />
      <Cursor />

      <Dialog open={video} onClose={() => setVideo(false)} label="Our story video" className="modal">
        <div className="box">
          <button className="lb-close" aria-label="Close video"><Icon name="close" /></button>
          <div>
            <span className="script" style={{ fontSize: "3rem" }}>Our Story</span>
            <p>Your brand film goes here — a 60-second sunset reel of the kitchen, the beach and the people.</p>
          </div>
        </div>
      </Dialog>
    </>
  );
}
