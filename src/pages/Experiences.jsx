import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import { Palm, Wave } from "../components/Decor";
import ShinyText from "../components/reactbits/ShinyText";

const img = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&q=70`;

const ITEMS = [
  { img: "1516450360452-9312f5e86fc7", alt: "Live music", title: "Live Music",
    text: "Feel the rhythm by the sea. Acoustic duos, island jazz and DJ sunset sessions keep the evening flowing.",
    list: [["music", "Acoustic sets · Fri & Sat from 8pm"], ["sun", "Sunday sunset DJ · 5pm – 8pm"], ["star", "Special guest nights every month"]],
    cta: ["/reservations", "Book a Music Night"] },
  { img: "1590846406792-0adc7f938f1d", alt: "Beach dining", title: "Beach Dining",
    text: "A table on the sand, lanterns at your feet and the sound of waves as your soundtrack. A unique dining experience.",
    list: [["wave", "Tables right on the shoreline"], ["sparkle", "Lantern-lit cabanas for two"], ["fork", "Chef's tasting menu on request"]],
    cta: ["/reservations", "Reserve the Sand"] },
  { img: "1519671482749-fd09be7ccebf", alt: "Friends celebrating", title: "Special Celebrations",
    text: "Celebrate life's special moments — birthdays, anniversaries, proposals. We'll handle the cake, the flowers and the surprise.",
    list: [["cake", "Custom cakes & décor"], ["ring", "Proposal setups on the beach"], ["camera", "Photographer on request"]],
    cta: ["/events", "Plan a Celebration"] },
  { img: "1536935338788-846bb9981813", alt: "Cocktail making", title: "Sunset Mixology",
    text: "Learn to shake our signature cocktails with the bar team — then enjoy your creations as the sky turns gold.",
    list: [["cocktail", "Weekly classes · Saturdays 4pm"], ["users", "Perfect for groups of 4–12"]],
    cta: ["/contact", "Ask About Classes"] },
];

export default function Experiences() {
  return (
    <>
      <PageHero image="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=2000&q=75"
                eyebrow="Beyond the Plate" title="Experiences" sub="Dining, music, sunsets and more." />

      <section className="section" data-palm="right">
        <Palm side="right" />
        <div className="container">
          {ITEMS.map((it, i) => (
            <div className={`zig${i % 2 ? " flip" : ""}`} key={it.title}>
              <div className="media reveal"><img loading="lazy" src={img(it.img)} alt={it.alt} /></div>
              <div className="reveal d1">
                <div className="num">{String(i + 1).padStart(2, "0")}</div>
                <h2>{it.title}</h2>
                <p className="lead">{it.text}</p>
                <ul>{it.list.map(([ic, t]) => <li key={t}><Icon name={ic} />{t}</li>)}</ul>
                <Link to={it.cta[0]} className="btn btn-dark">{it.cta[1]}<Icon name="arrow" className="ic-arrow" /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section dark cta-band">
        <Wave top />
        <div className="container reveal">
          <ShinyText text="let's make memories" className="script" color="#d6aa66" shineColor="#fff3dc" speed={3.2} style={{ fontSize: "2.6rem" }} />
          <h2>Let's Create Unforgettable Moments Together</h2>
          <p className="lead" style={{ marginInline: "auto" }}>Tell us what you have in mind and we'll take care of the rest.</p>
          <Link to="/contact" className="btn btn-gold">Enquire Now<Icon name="arrow" className="ic-arrow" /></Link>
        </div>
      </section>
    </>
  );
}
