import { useEffect, useState } from "react";
import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import Dialog from "../components/Dialog";
import { Palm, Wave } from "../components/Decor";
import { Socials } from "../components/Footer";
import { BRAND } from "../data/site";
import CircularGallery from "../components/reactbits/CircularGallery";
import ShinyText from "../components/reactbits/ShinyText";
import { ScrollTrigger } from "../lib/motion";

const u = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;

// the WebGL bend gallery (React Bits CircularGallery)
const RING = [
  ["1571003123894-1f0594d2b5d9", "Golden hour"],
  ["1625943553852-781c6dd46faa", "Fire-kissed prawns"],
  ["1590846406792-0adc7f938f1d", "Lantern-lit evenings"],
  ["1536935338788-846bb9981813", "Golden Hour Spritz"],
  ["1573843981267-be1999ff37cd", "Dusk over the water"],
  ["1519671482749-fd09be7ccebf", "Celebrations"],
  ["1515669097368-22e68427d265", "Sharing platters"],
  ["1514282401047-d79a71a590e8", "Turquoise lagoon"],
].map(([id, text]) => ({ image: u(id, 800, 1000), text }));

const PHOTOS = [
  ["beach", "Golden hour", "1571003123894-1f0594d2b5d9", 600, "Resort pool and palms at sunset"],
  ["food", "Fire-kissed prawns", "1625943553852-781c6dd46faa", 1000, "Prawns"],
  ["drinks", "The bar after dark", "1572116469696-31de0f17cc34", 600, "Bar at night"],
  ["people", "Friday nights", "1528605248644-14dd04022da1", 1000, "Friends dining"],
  ["beach", "Turquoise lagoon", "1514282401047-d79a71a590e8", 600, "Aerial view of a turquoise lagoon"],
  ["food", "Sharing platters", "1515669097368-22e68427d265", 600, "Table of sharing platters"],
  ["drinks", "Golden Hour Spritz", "1536935338788-846bb9981813", 1000, "Garnished cocktail"],
  ["beach", "Cabanas", "1499793983690-e29da59ef1c2", 600, "Beach cabana"],
  ["people", "Celebrations", "1532635241-17e820acc59f", 1000, "Friends with drinks"],
  ["food", "Catch of the day", "1615141982883-c7ad0e69fd62", 600, "Seafood"],
  ["beach", "Lantern-lit evenings", "1590846406792-0adc7f938f1d", 600, "Restaurant under string lights at dusk"],
  ["beach", "Turquoise mornings", "1507525428034-b723cf961d3e", 1000, "Tropical beach"],
  ["drinks", "Tropical colours", "1497534446932-c925b458314e", 600, "Colourful cocktails"],
  ["beach", "Dusk over the water", "1573843981267-be1999ff37cd", 600, "Overwater villas at sunset"],
  ["people", "Live music", "1516450360452-9312f5e86fc7", 600, "Concert"],
].map(([cat, caption, id, h, alt]) => ({ cat, caption, id, h, alt }));

const FILTERS = [["all", "All"], ["food", "Food"], ["drinks", "Drinks"], ["beach", "Beach"], ["people", "Moments"]];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);           // index into the visible list
  const visible = PHOTOS.filter(p => filter === "all" || p.cat === filter);
  const show = i => setOpen((i + visible.length) % visible.length);

  useEffect(() => { ScrollTrigger.refresh(); }, [filter]);

  const current = open !== null ? visible[open] : null;

  return (
    <>
      <PageHero image="https://images.unsplash.com/photo-1484821582734-6c6c9f99a672?auto=format&fit=crop&w=2000&q=75"
                eyebrow="Moments at Soul Beach" title="Gallery" sub="Sunsets, plates and people we love." />

      {/* WEBGL CURVED GALLERY */}
      <section className="section" style={{ paddingBottom: 40 }} data-palm="left">
        <Palm side="left" />
        <div className="container">
          <div className="section-head center reveal" style={{ marginBottom: "1rem" }}>
            <span className="eyebrow lined">In Motion</span>
            <h2>Spin Through Soul Beach</h2>
            <p className="lead">Drag, swipe or use the arrow keys to move through the reel; click a photo to bring it forward.</p>
          </div>
        </div>
        <div className="curve-gallery reveal" data-cursor-label="Drag">
          <CircularGallery
            items={RING}
            bend={2.4}
            textColor="#0c1a25"
            borderRadius={0.04}
            font="italic 500 34px 'Cormorant Garamond'"
            scrollSpeed={2}
            scrollEase={0.05}
            itemAspect={0.78}
            gap={0.3}
            shadow={0.35}
            autoScroll={0.35}
            aria-label="Curved photo reel. Use the arrow keys to move through the photos."
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container">
          <div className="section-head center reveal" style={{ marginBottom: "2rem" }}>
            <h2>Moments, Big &amp; Small</h2>
          </div>
          <div className="filter-row reveal" role="group" aria-label="Filter photos">
            {FILTERS.map(([id, label]) => (
              <button key={id} className={`tab${filter === id ? " active" : ""}`} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">Showing {visible.length} photos</p>

          <div className="masonry">
            {PHOTOS.map(p => {
              const idx = visible.indexOf(p);
              const openIt = () => idx >= 0 && setOpen(idx);
              return (
                <figure key={p.id + p.caption} className={idx < 0 ? "hide" : ""} tabIndex={idx < 0 ? -1 : 0} role="button"
                        aria-label={`Open photo: ${p.caption}`} data-caption={p.caption} data-cursor-label="View"
                        onClick={openIt} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } }}>
                  <img loading="lazy" width="800" height={p.h} src={u(p.id, 800, p.h)} alt={p.alt} />
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section dark cta-band">
        <Wave top />
        <div className="container reveal">
          <ShinyText text="tag us in your sunset" className="script" color="#d6aa66" shineColor="#fff3dc" speed={3.2} style={{ fontSize: "2.6rem" }} />
          <h2>Follow Our Journey</h2>
          <p className="lead" style={{ marginInline: "auto" }}>{BRAND.handle}: share your moments with us on TikTok.</p>
          <Socials style={{ justifyContent: "center" }} />
        </div>
      </section>

      <Dialog open={open !== null} onClose={() => setOpen(null)} label="Photo viewer" className="lightbox"
              onKey={e => { if (e.key === "ArrowRight") show(open + 1); if (e.key === "ArrowLeft") show(open - 1); }}>
        {current && (
          <>
            <button className="lb-close" aria-label="Close photo"><Icon name="close" /></button>
            <button className="lb-prev" aria-label="Previous photo" onClick={e => { e.stopPropagation(); show(open - 1); }}><Icon name="arrow" /></button>
            <figure style={{ margin: 0, textAlign: "center" }}>
              <img src={`https://images.unsplash.com/photo-${current.id}?auto=format&fit=crop&w=1600&q=75`} alt={current.alt} />
              <figcaption className="sr-only" aria-live="polite">{current.caption} — photo {open + 1} of {visible.length}</figcaption>
            </figure>
            <button className="lb-next" aria-label="Next photo" onClick={e => { e.stopPropagation(); show(open + 1); }}><Icon name="arrow" /></button>
          </>
        )}
      </Dialog>
    </>
  );
}
