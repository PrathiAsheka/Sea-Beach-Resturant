import { useRef } from "react";
import { Link } from "react-router-dom";
import DayNightHero from "../components/DayNightHero";
import Pano from "../components/Pano";
import Icon from "../components/Icon";
import { Palm, Wave } from "../components/Decor";
import ScrollVelocity from "../components/reactbits/ScrollVelocity";
import CountUp from "../components/reactbits/CountUp/CountUp";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import ShinyText from "../components/reactbits/ShinyText";
import { gsap, useGSAP, REDUCED } from "../lib/motion";

const img = (id, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const PLATES = [
  ["1625943553852-781c6dd46faa", "Fire-Kissed Prawns", "Garlic-chilli butter, lime, charred bread.", "LKR 3,900", "Chef's pick", "Garlic butter prawns"],
  ["1563379926898-05f4575a45d8", "Tide Pool Linguine", "Clams, squid, cherry tomato, white wine.", "LKR 3,400", "Pasta", "Seafood linguine"],
  ["1615141982883-c7ad0e69fd62", "Fisherman's Board", "Prawns, calamari, mussels, catch of the day.", "LKR 7,200", "Sharing", "Seafood platter"],
  ["1536935338788-846bb9981813", "Golden Hour Spritz", "Passionfruit, rum, sparkling citrus.", "LKR 1,800", "Bar", "Sunset cocktail"],
  ["1559847844-5315695dadae", "Coconut Seafood Pot", "Slow-simmered in roasted spice and coconut.", "LKR 4,100", "Spicy", "Seafood curry bowl"],
  ["1578985545062-69928b1d9587", "Dark Cocoa Tide Cake", "Kithul treacle, sea-salt cream.", "LKR 1,500", "Dessert", "Chocolate layer cake"],
];

const STATEMENT =
  "We cook what the sea gives us each morning, over coconut-husk fire, for people who would rather eat with their feet in the sand.";

const REVIEWS = [
  ["“Best prawns of my life.”", "The sunset, the music, the food — we stayed four hours and didn't notice."],
  ["“Pure holiday energy.”", "Celebrated a birthday on the sand; the team made it unforgettable."],
  ["“Our new Friday ritual.”", "Cold drinks, warm staff and a view you can't beat anywhere."],
];

export default function Home() {
  const scope = useRef(null);

  useGSAP(() => {
    if (REDUCED) return;
    const mm = gsap.matchMedia();

    // statement: words light up as you read down the page
    const words = gsap.utils.toArray(".statement .w");
    gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, ease: "none", stagger: 0.08,
      scrollTrigger: { trigger: ".statement-text", start: "top 78%", end: "bottom 42%", scrub: 1 },
    });

    // signature plates: the row slides sideways while the section holds still
    mm.add("(min-width: 900px)", () => {
      const section = scope.current.querySelector("[data-hscroll]");
      const track = section.querySelector(".hs-track");
      const bar = section.querySelector(".hs-progress i");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      const slide = gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: section, start: "top top", end: () => `+=${distance()}`,
          pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: self => gsap.set(bar, { scaleX: self.progress }),
        },
      });
      // each photo drifts inside its frame as it travels (depth)
      section.querySelectorAll(".hs-card img").forEach(im => {
        gsap.fromTo(im, { xPercent: -8, scale: 1.18 }, {
          xPercent: 8, scale: 1.18, ease: "none",
          scrollTrigger: { trigger: im.closest(".hs-card"), containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        });
      });
    });

    // the CTA band's script line floats up a touch slower than the page
    gsap.fromTo(".cta-float", { y: 40 }, {
      y: -20, ease: "none",
      scrollTrigger: { trigger: ".cta-band", start: "top bottom", end: "bottom top", scrub: 1.2 },
    });
    return () => mm.revert();
  }, { scope });

  return (
    <div ref={scope}>
      <DayNightHero />

      {/* ribbon: React Bits ScrollVelocity, speeds up and leans with your scroll */}
      <div className="ribbon" aria-hidden="true">
        <ScrollVelocity
          texts={["Fresh catch daily ✦ Sunset cocktails ✦ Live acoustic weekends ✦", "Barefoot dining ✦ Lanterns on the sand ✦ Coconut-husk grill ✦"]}
          velocity={38}
          numCopies={4}
          damping={50}
          stiffness={400}
          skewWithVelocity={6}
          outlineAlternate
          fadeEdges
          className="rb-ribbon"
          scrollerClassName="rb-scroller"
          parallaxClassName="rb-parallax"
        />
      </div>

      {/* STATEMENT + numbers */}
      <section className="section statement" data-palm="left">
        <Palm side="left" />
        <div className="container">
          <span className="eyebrow lined reveal">Since the first sunset</span>
          <p className="statement-text">
            <span className="sr-only">{STATEMENT}</span>
            <span aria-hidden="true">{STATEMENT.split(" ").map((w, i) => <span key={i} className="w">{w} </span>)}</span>
          </p>
          <div className="stats">
            <div className="stat reveal"><strong><CountUp to={120} duration={2.2} /></strong><span>seats on the sand</span></div>
            <div className="stat reveal d1"><strong><CountUp to={40} duration={2} suffix="+" /></strong><span>plates on the menu</span></div>
            <div className="stat reveal d2"><strong><CountUp to={7} duration={1.6} /></strong><span>sunsets a week</span></div>
            <div className="stat reveal d3"><strong><CountUp to={6} duration={1.6} suffix="am" /></strong><span>the boats come in</span></div>
          </div>
        </div>
      </section>

      {/* A TASTE OF THE COAST: pinned horizontal scroll on desktop, swipe row on phones */}
      <section className="hs" id="taste" data-hscroll>
        <div className="hs-inner">
          <div className="container hs-head">
            <div className="reveal">
              <span className="eyebrow lined">Signature Plates</span>
              <h2>A Taste of the Coast</h2>
            </div>
            <div className="reveal d1">
              <p className="lead">Fresh from the boats each morning, finished over coconut-husk fire and served with a view.</p>
              <div className="hs-progress" aria-hidden="true"><i /></div>
            </div>
          </div>
          <div className="hs-track">
            {PLATES.map(([id, name, desc, price, tag, alt], i) => (
              <article className="dish hs-card" key={name} data-cursor-label="Taste">
                <div className="img"><img loading="lazy" src={img(id)} alt={alt} /></div>
                <div className="body">
                  <span className="hs-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3><p>{desc}</p>
                  <div className="meta"><span className="price">{price}</span><span className="tag">{tag}</span></div>
                </div>
              </article>
            ))}
            <Link to="/menu" className="hs-card hs-more">
              <span className="script">the whole menu</span>
              <span className="hs-more-title">See every plate</span>
              <span className="hs-more-btn"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* MORE THAN DINING */}
      <section className="bg-image-band">
        <div className="bg" style={{ backgroundImage: `url('${img("1590846406792-0adc7f938f1d", 2000)}')` }} />
        <Wave top style={{ zIndex: 3 }} />
        <div className="container center">
          <span className="eyebrow lined reveal">The Vibe</span>
          <h2 className="reveal d1">More Than Just Dinner</h2>
          <p className="reveal d2" style={{ color: "rgba(255,250,243,.82)", maxWidth: 560, margin: "0 auto 2rem" }}>
            Gather with friends, catch the last light, stay for the music. Evenings here are meant to be lingered over.
          </p>
          <button className="play reveal d3" data-video><span className="circle"><Icon name="play" /></span>Watch the Evening Unfold</button>
        </div>
        <Wave />
      </section>

      {/* 360° VIRTUAL TOUR */}
      <section className="section" id="tour" data-palm="right">
        <Palm side="right" />
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow lined">Virtual Tour</span>
            <h2>Take a 360° Look Around</h2>
            <p className="lead">Drag, swipe or use your arrow keys to explore the shoreline before you visit.</p>
          </div>
          <Pano />
          <p className="credit">360° panoramas from Poly Haven (CC0) — placeholders for the restaurant's own 360° photos.</p>
        </div>
      </section>

      {/* EXPERIENCE TEASERS */}
      <section className="section" data-palm="left" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow lined">Something for Every Mood</span>
            <h2>Ways to Spend an Evening</h2>
          </div>
          <div className="grid-3">
            <Link to="/experiences" className="dish reveal" data-cursor-label="Explore">
              <div className="img"><img loading="lazy" src={img("1516450360452-9312f5e86fc7", 800)} alt="Live music night" /></div>
              <div className="body"><h3>Live Music Nights</h3><p>Acoustic sets every Friday &amp; Saturday from 8pm.</p></div>
            </Link>
            <Link to="/experiences" className="dish reveal d1" data-cursor-label="Explore">
              <div className="img"><img loading="lazy" src={img("1573843981267-be1999ff37cd", 800)} alt="Overwater terrace at sunset" /></div>
              <div className="body"><h3>Sunset Terrace</h3><p>Front-row seats for the best show in town.</p></div>
            </Link>
            <Link to="/events" className="dish reveal d2" data-cursor-label="Explore">
              <div className="img"><img loading="lazy" src={img("1519671482749-fd09be7ccebf", 800)} alt="Friends raising a toast" /></div>
              <div className="body"><h3>Private Celebrations</h3><p>Birthdays, proposals and parties by the sea.</p></div>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS: React Bits SpotlightCard */}
      <section className="section dark">
        <Wave top />
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow lined">Kind Words</span>
            <h2>Guests Keep Coming Back</h2>
          </div>
          <div className="grid-3">
            {REVIEWS.map(([q, t], i) => (
              <SpotlightCard key={q} className={`quote-card reveal${i ? ` d${i}` : ""}`} spotlightColor="rgba(236, 201, 143, 0.55)"
                             intensity={0.22} spotlightSize={260} style={{ "--spotlight-card-surface": "rgba(255,255,255,.035)", "--spotlight-card-border": "rgba(214,170,102,.22)" }}>
                <blockquote>
                  <p className="story-quote">{q}</p>
                  <p>{t} — <em>Sample review</em></p>
                </blockquote>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* YOUR TABLE AWAITS */}
      <section className="section cta-band" data-palm="right">
        <Palm side="right" />
        <div className="container reveal">
          <div className="cta-float">
            <ShinyText text="see you at sunset" className="script" color="#8f6424" shineColor="#ecc98f" speed={3.2} style={{ fontSize: "2.8rem" }} />
          </div>
          <h2>Your Table Awaits</h2>
          <p className="lead" style={{ marginInline: "auto" }}>Make your next visit one to remember — book ahead for the best seats on the sand.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link to="/reservations" className="btn btn-dark"><Icon name="calendar" />Reserve Now</Link>
            <Link to="/contact" className="btn btn-gold">Find Us<Icon name="arrow" className="ic-arrow" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
