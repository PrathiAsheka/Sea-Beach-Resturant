import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { Palm, Wave } from "../components/Decor";
import ShinyText from "../components/reactbits/ShinyText";

const img = (id, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const IconItem = ({ icon, title, text }) => (
  <div className="it"><span><Icon name={icon} /></span><h4>{title}</h4><p>{text}</p></div>
);

export default function About() {
  return (
    <>
      {/* STORY HERO */}
      <section className="hero" style={{ minHeight: "92vh" }}>
        <div className="hero-bg" style={{ backgroundImage: `url('${img("1563911302283-d2bc129e7570", 2000)}')` }} />
        <div className="container hero-content" style={{ paddingBottom: 160 }}>
          <span className="eyebrow lined reveal">Our Story</span>
          <h1 className="reveal d1">Built on Salt, <br /><span className="script">Sand</span> &amp; Smiles</h1>
          <p className="reveal d2">Soul Beach started with a borrowed grill, three tables and one simple idea — great food tastes better with your feet in the sand.</p>
          <button className="play reveal d3" data-video><span className="circle"><Icon name="play" /></span>Watch Our Story</button>
        </div>
        <Wave />
      </section>

      {/* INTRO */}
      <section className="section" data-palm="right">
        <Palm side="right" />
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">More Than a Restaurant</span>
            <h2>A Feeling You Take Home</h2>
            <p className="lead">Soul Beach is a place to slow down. Long lunches that drift into sunset, friends who become regulars, and a kitchen that cooks what the ocean gives us each day.</p>
            <p className="lead">We keep things honest: local fishermen, island spices, fresh fruit at the bar and a team that treats every guest like family.</p>
            <p className="story-quote" style={{ marginTop: "1.5rem" }}>Good food. Great company.<span className="underline" /></p>
          </div>
          <div className="polaroids reveal d1">
            <figure className="polaroid"><img loading="lazy" src={img("1507525428034-b723cf961d3e")} alt="Beach and sea" /><figcaption>the shore</figcaption></figure>
            <figure className="polaroid"><img loading="lazy" src={img("1600565193348-f74bd3c7ccdf", 600)} alt="Chef cooking" /><figcaption>the kitchen</figcaption></figure>
            <figure className="polaroid"><img loading="lazy" src={img("1559847844-5315695dadae", 600)} alt="Seafood dish" /><figcaption>the catch</figcaption></figure>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="section dark" data-palm="left">
        <Palm side="left" />
        <Wave top />
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow lined">Our Journey</span>
            <h2>From a Beach Shack <br />to a Favourite Table</h2>
            <p className="lead">What began as weekend grills for friends grew, one sunset at a time, into a seaside kitchen people plan their week around. The view hasn't changed — and neither has the welcome.</p>
          </div>
          <div className="reveal d1">
            <p className="story-quote">“Good food, <br />great company, <br />better together.”<span className="underline" /></p>
          </div>
        </div>
        <div className="container" style={{ marginTop: 70 }}>
          <div className="icon-row reveal" style={{ "--cols": 4 }}>
            <IconItem icon="fork" title="Exceptional Cuisine" text="Cooked over open fire" />
            <IconItem icon="wave" title="Oceanfront Ambience" text="Every seat, a view" />
            <IconItem icon="users" title="Memorable Experiences" text="Music, events & more" />
            <IconItem icon="heart" title="A Place for Everyone" text="Families, friends, couples" />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <ShinyText text="Good Food. Great Vibes." className="script" color="#8f6424" shineColor="#ecc98f" speed={3.4} style={{ fontSize: "2.8rem" }} />
            <h2>What We Stand For</h2>
          </div>
          <div className="icon-row reveal">
            <IconItem icon="pin" title="Beachfront Location" text="Steps from the water's edge" />
            <IconItem icon="leaf" title="Local & Seasonal" text="Island produce, daily catch" />
            <IconItem icon="sparkle" title="Unforgettable Moments" text="Made for memories" />
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow lined">The People</span>
            <h2>Meet the Crew</h2>
          </div>
          <div className="grid-3">
            <article className="dish reveal"><div className="img"><img loading="lazy" src={img("1600565193348-f74bd3c7ccdf")} alt="Head chef" /></div><div className="body"><h3>Head Chef</h3><p>Fire, spice and twenty years of coastal cooking.</p></div></article>
            <article className="dish reveal d1"><div className="img"><img loading="lazy" src={img("1470337458703-46ad1756a187")} alt="Bar lead" /></div><div className="body"><h3>Bar Lead</h3><p>Tropical fruit, fresh herbs, zero shortcuts.</p></div></article>
            <article className="dish reveal d2"><div className="img"><img loading="lazy" src={img("1528605248644-14dd04022da1")} alt="Guests dining" /></div><div className="body"><h3>Front of House</h3><p>The smiles that make you feel at home.</p></div></article>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-image-band">
        <div className="bg" style={{ backgroundImage: `url('${img("1578474846511-04ba529f0b88", 2000)}')` }} />
        <Wave top style={{ zIndex: 3 }} />
        <div className="container center cta-band">
          <h2 className="reveal">Experience the Soul Beach Lifestyle</h2>
          <p className="reveal d1" style={{ color: "rgba(255,250,243,.82)" }}>One visit and you'll understand.</p>
          <Link to="/reservations" className="btn btn-gold reveal d2"><Icon name="calendar" />Reserve a Table</Link>
        </div>
      </section>
    </>
  );
}
