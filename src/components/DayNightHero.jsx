/* =========================================================
   Hero, laid out after the client's sample: eyebrow, a large serif
   headline ending in a gold script word, two buttons, a "Scroll Down" cue and a navy wave carrying three
   features. Behind it, one film of a Sri Lankan beach at sunset is graded
   by scroll from day through golden hour to night, and the words
   turn over in three stages. The stage is CSS-sticky inside a tall
   track; a scrubbed GSAP ScrollTrigger feeds progress into CSS vars.
   ========================================================= */
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { gsap, useGSAP, REDUCED, clamp, lerp, span, smooth, easeOut, easeInOut } from "../lib/motion";

const FILM = "https://videos.pexels.com/video-files/29061136/12561654_1920_1080_60fps.mp4";   // Pexels 29061136: sunset over a Sri Lankan beach

const STAGES = [
  { kicker: ["Dehiwala", "Mount Lavinia"], lines: ["Colombo's Soul,", "Right on the"], script: "Beach",
    sub: "Sea-breeze dining on the sand at Dehiwala: fresh seafood, cold drinks and a playlist that sets the mood." },
  { kicker: ["Golden hour", "Sundowners"], lines: ["Front-Row Seats", "for the"], script: "Sunset",
    sub: "On Colombo's west coast the sun sets straight into the sea. Pull up a chair, order a drink and watch the sky turn gold." },
  { kicker: ["After dark", "By the waves"], lines: ["Long Nights,", "Close to the"], script: "Waves",
    sub: "Stay as the lights come up: seafood favourites, good music and the Indian Ocean a few steps from your table." },
];
const TURNS = [0.27, 0.66];   // scroll points where the words turn over
const TURN_W = 0.14;          // how much scroll each turn takes

const FEATURES = [
  ["fork", "Seafood & More", "Fresh flavours by the sea"],
  ["wave", "On Dehiwala Beach", "Steps from the sand"],
  ["cocktail", "Sunset Sessions", "Drinks, music, good company"],
];

// stable pseudo-random lantern glints
const rnd = (i, k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const GLINTS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(rnd(i, 1) * 100).toFixed(1)}%`,
  "--sz": `${(3 + rnd(i, 2) * 6).toFixed(1)}px`,
  "--dur": `${(7 + rnd(i, 3) * 8).toFixed(1)}s`,
  "--delay": `${(-rnd(i, 4) * 12).toFixed(1)}s`,
  "--dx": `${((rnd(i, 5) - 0.5) * 120).toFixed(0)}px`,
}));

/* the navy wave at the foot of the hero, with its gold edge */
const WAVE_FILL = "M0,118 C220,96 470,8 760,6 C1040,4 1210,64 1440,34 L1440,200 L0,200 Z";
const WAVE_EDGE = "M0,118 C220,96 470,8 760,6 C1040,4 1210,64 1440,34";

export default function DayNightHero() {
  const root = useRef(null);
  const filmRef = useRef(null);
  const [paused, setPaused] = useState(REDUCED);
  const onScreen = useRef(true);

  /* playback: the user can pause; it also stops while off screen */
  const sync = p => {
    const film = filmRef.current;
    if (!film) return;
    if (onScreen.current && !p) film.play().catch(() => {});
    else film.pause();
  };
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { onScreen.current = e.isIntersecting; sync(paused); });
    io.observe(root.current);
    return () => io.disconnect();
  }, [paused]);
  useEffect(() => sync(paused), [paused]);

  useGSAP(() => {
    const stage = root.current.querySelector(".dn-stage");
    const track = root.current.querySelector(".dn-track");
    const sets = [0, 1, 2].map(i => ({
      k: stage.querySelector(`.dn-k[data-set="${i}"]`),
      lines: [...stage.querySelectorAll(`.dn-set[data-set="${i}"] .ln > span`)],
      sub: stage.querySelector(`.dn-sub p[data-set="${i}"]`),
    }));
    const set = (k, v) => stage.style.setProperty(k, v);

    const render = p => {
      const n = smooth(span(p, 0.12, 0.92));              // 0 = day, 1 = night
      const day = 1 - smooth(span(p, 0.08, 0.45));        // blue daytime sky fades out
      set("--p", p.toFixed(4));
      set("--n", n.toFixed(4));
      set("--day", day.toFixed(3));
      set("--glow", (Math.sin(Math.PI * span(p, 0.18, 0.82)) * 0.95).toFixed(3));
      set("--dusk", (smooth(span(p, 0.5, 1)) * 0.42).toFixed(3));
      set("--bloom", smooth(span(p, 0.62, 0.95)).toFixed(3));
      set("--nf", lerp(-40, 104, smooth(span(p, 0.45, 1))).toFixed(2));
      set("--fb", lerp(1.02, 0.78, n).toFixed(3));
      set("--fsat", lerp(1.15, 0.88, n).toFixed(3));
      set("--fc", lerp(1, 1.1, n).toFixed(3));
      set("--glints", span(p, 0.7, 0.95).toFixed(3));
      set("--day-s", lerp(1.12, 1.0, p).toFixed(4));

      // the words turn over twice: each stage lifts out as the next rises in
      const turn = TURNS.map(b => span(p, b - TURN_W / 2, b + TURN_W / 2));
      sets.forEach((st, i) => {
        const inn = i === 0 ? 1 : turn[i - 1];
        const out = i === sets.length - 1 ? 0 : turn[i];
        const y = out > 0 ? -110 * easeInOut(out) : 110 * (1 - easeOut(inn));
        st.k.style.transform = `translateY(${y}%)`;
        st.lines.forEach((el, j) => {
          const ly = out > 0 ? -112 * easeInOut(clamp(out * 1.35 - j * 0.3))
                             : 112 * (1 - easeOut(clamp(inn * 1.35 - j * 0.3)));
          el.style.transform = `translateY(${ly}%)`;
          el.style.opacity = (1 - Math.min(1, Math.abs(ly) / 70)).toFixed(3);   // fade too: the script word overhangs its mask
        });
        st.sub.style.opacity = (inn * (1 - out)).toFixed(3);
      });
    };

    const state = { p: 0 };
    render(0);
    if (!REDUCED) {
      gsap.timeline({
        scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 1.1, invalidateOnRefresh: true },
      }).to(state, { p: 1, ease: "none", onUpdate: () => render(state.p) });


      // the opening: gold line, shutter, film zoom, words rising (CSS keyframes)
      if (window.scrollY < 10) {
        document.documentElement.classList.add("dn-intro");
        const t = setTimeout(() => document.documentElement.classList.remove("dn-intro"), 4200);
        return () => { clearTimeout(t); document.documentElement.classList.remove("dn-intro"); };
      }
    }
  }, { scope: root });

  return (
    <section className="dn" aria-label="Welcome to Soul Beach" ref={root}>
      <div className="dn-track">
        <div className="dn-stage">
          <div className="dn-media" aria-hidden="true">
            <video
              ref={filmRef} className="dn-video dn-film" muted loop playsInline preload="auto" src={FILM}
              // the stock CDN sometimes refuses the first request: try once more
              onError={e => { const v = e.currentTarget; if (!v.dataset.retried) { v.dataset.retried = "1"; setTimeout(() => { v.load(); sync(paused); }, 1200); } }}
            />
            <div className="dn-daysky" />
            <div className="dn-glow" />
            <div className="dn-dusk" />
            <div className="dn-nightsky" />
            <div className="dn-bloom" />
            <div className="dn-shade" />
            {!REDUCED && <div className="dn-glints">{GLINTS.map((s, i) => <i key={i} style={s} />)}</div>}
          </div>

          {/* fine gold arc in the top-left corner */}
          <svg className="dn-arc" viewBox="0 0 520 140" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="dnArcGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#ecc98f" stopOpacity=".75" />
                <stop offset="1" stopColor="#ecc98f" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,8 C180,4 360,40 520,138" fill="none" stroke="url(#dnArcGrad)" strokeWidth="1.2" />
          </svg>

          <div className="dn-copy">
            <p className="dn-kicker" aria-hidden="true">
              {STAGES.map((s, i) => (
                <span key={i} className="dn-k" data-set={i}>
                  {s.kicker.map((w, j) => <span key={w}>{j > 0 && <b>•</b>}{w}</span>)}
                </span>
              ))}
            </p>
            <h1 className="dn-title">
              {STAGES.map((s, i) => (
                <span key={i} className="dn-set" data-set={i} aria-hidden="true">
                  <span className="ln"><span>{s.lines[0]}</span></span>
                  <span className="ln ln-2"><span>{s.lines[1]} <em className="dn-script">{s.script}</em></span></span>
                </span>
              ))}
              <span className="sr-only">Soul Beach Colombo: seafood, sundowners and long nights on Dehiwala beach</span>
            </h1>
            <div className="dn-sub">
              {STAGES.map((s, i) => <p key={i} data-set={i} aria-hidden={i > 0}>{s.sub}</p>)}
            </div>
            <div className="btn-row">
              <Link to="/menu" className="btn btn-gold">Explore Menu<Icon name="arrow" className="ic-arrow" /></Link>
              <Link to="/reservations" className="btn btn-outline"><Icon name="calendar" />Reserve a Table</Link>
            </div>
          </div>

          <div className="dn-scroll" aria-hidden="true">
            <span className="dn-mouse"><i /></span>
            <span className="dn-scroll-label">Scroll Down</span>
            <span className="dn-scroll-line" />
          </div>

          <button
            type="button"
            className="dn-pause"
            aria-label={paused ? "Play background video" : "Pause background video"}
            aria-pressed={paused}
            onClick={() => setPaused(p => !p)}
          >
            <Icon name={paused ? "play" : "pause"} />
          </button>

          {/* navy wave carrying the three features */}
          <div className="dn-base">
            <svg className="dn-wave" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="dnEdgeGrad" x1="0" x2="1">
                  <stop offset="0" stopColor="#d6aa66" stopOpacity=".15" />
                  <stop offset=".45" stopColor="#d6aa66" stopOpacity=".35" />
                  <stop offset="1" stopColor="#ecc98f" stopOpacity=".95" />
                </linearGradient>
              </defs>
              <path d={WAVE_FILL} fill="#0c1a25" />
              <path d={WAVE_EDGE} fill="none" stroke="url(#dnEdgeGrad)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="dn-features">
              {FEATURES.map(([ic, title, text]) => (
                <li key={title}>
                  <Icon name={ic} />
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ul>
          </div>

          <div className="dn-shutter" aria-hidden="true"><i /><i /></div>
        </div>
      </div>
    </section>
  );
}
