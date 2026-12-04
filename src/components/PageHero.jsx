/* Inner-page hero: photo, letterbox that opens, title letters rising (React Bits SplitText). */
import { useEffect, useState } from "react";
import SplitText from "./reactbits/SplitText/SplitText";
import { Wave } from "./Decor";
import { REDUCED } from "../lib/motion";

export default function PageHero({ image, eyebrow, title, sub, style, contentStyle }) {
  const [open, setOpen] = useState(REDUCED);
  const [gone, setGone] = useState(REDUCED);
  useEffect(() => {
    if (REDUCED) return;
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    const t = setTimeout(() => setGone(true), 1800);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, []);

  return (
    <section className="page-hero" style={style}>
      <div className="page-hero-bg" style={{ backgroundImage: `url('${image}')` }} />
      <div className="container page-hero-content" style={contentStyle}>
        <span className="eyebrow lined reveal">{eyebrow}</span>
        <SplitText
          text={title}
          tag="h1"
          className="page-title"
          splitType="chars"
          effect="rise"
          mask
          delay={38}
          duration={1.1}
          ease="power4.out"
          textAlign="left"
          trigger="view"
          threshold={0}
          rootMargin="0px"
        />
        <p className="reveal d2">{sub}</p>
      </div>
      <Wave />
      {!gone && <div className={`letterbox${open ? " open" : ""}`} aria-hidden="true"><i /><i /></div>}
    </section>
  );
}
