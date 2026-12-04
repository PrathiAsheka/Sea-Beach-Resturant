/* Decorative SVGs: wave dividers, the logo mark and a hand-drawn palm frond. */
import { Link } from "react-router-dom";
import { BRAND } from "../data/site";

const WAVE_PATH = "M0,46 C200,92 420,6 720,34 C1000,60 1220,84 1440,22";

/** Wave at the foot of a section (`top` flips it to the top edge). */
export function Wave({ top = false, line = true, className = "", style }) {
  return (
    <svg className={`wave ${top ? "top" : ""} ${className}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={style}>
      <path fill="currentColor" d={`${WAVE_PATH} L1440,90 L0,90 Z`} />
      {line && !top && <path className="line" fill="none" stroke="currentColor" strokeWidth="1.4" d={WAVE_PATH} />}
    </svg>
  );
}

// procedurally drawn palm frond (computed once)
const PALM_LEAVES = (() => {
  const out = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const x = 20 + t * 220, y = 30 + Math.sin(t * Math.PI * 0.9) * -10 + t * t * 120;
    const len = 70 * Math.sin(Math.PI * (0.15 + t * 0.8));
    const a1 = -1.1 + t * 0.4, a2 = 1.0 - t * 0.2;
    out.push(`M${x},${y} q${Math.cos(a1) * len * 0.5},${Math.sin(a1) * len * 0.4} ${Math.cos(a1) * len},${Math.sin(a1) * len}`);
    out.push(`M${x},${y} q${Math.cos(a2) * len * 0.6},${Math.sin(a2) * len * 0.2} ${Math.cos(a2) * len},${Math.sin(a2) * len}`);
  }
  return out;
})();

export function Palm({ side = "right" }) {
  return (
    <div className={`palm ${side}`} data-parallax-layer data-speed="0.12">
      <svg viewBox="0 0 280 260" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
        <path d="M20,30 Q140,10 240,150" strokeWidth="3" />
        {PALM_LEAVES.map((d, i) => <path key={i} d={d} />)}
      </svg>
    </div>
  );
}

export function LogoMark() {
  return (
    <svg viewBox="0 0 54 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M2 11c6-8 14-9 24-3 7 4 15 4 26-3" />
      <path d="M8 14c6-4 12-4 18-1 6 2.6 12 2.4 20-1.5" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link className="logo" to="/" aria-label={`${BRAND.name} home`}>
      <LogoMark />
      <span className="logo-name">{BRAND.name}</span>
      <span className="logo-sub">{BRAND.sub}</span>
    </Link>
  );
}
