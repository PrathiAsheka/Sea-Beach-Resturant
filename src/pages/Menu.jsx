import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Palm, Wave } from "../components/Decor";
import Icon from "../components/Icon";
import { gsap, ScrollTrigger, REDUCED } from "../lib/motion";

const img = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=70`;

const MENU = [
  { id: "seafood", tab: "Seafood", title: "From the Ocean", note: "Today's catch, fire-grilled and generously served.", dishes: [
    ["1625943553852-781c6dd46faa", "Prawns", "Fire-Kissed Prawns", "Garlic-chilli butter, lime, charred sourdough.", "LKR 3,900", "Signature"],
    ["1615141982883-c7ad0e69fd62", "Seafood platter", "Fisherman's Board", "Prawns, calamari, mussels, catch of the day. For two.", "LKR 7,200", "Sharing"],
    ["1559847844-5315695dadae", "Seafood curry bowl", "Coconut Seafood Pot", "Slow-simmered in roasted spice and coconut milk.", "LKR 4,100", "Spicy"],
    ["1519708227418-c8fd9a32b7a2", "Grilled fish fillet", "Charred Catch Fillet", "Herb salsa verde, crushed potatoes, lemon.", "LKR 3,600", "Grill"],
    ["1563379926898-05f4575a45d8", "Seafood spaghetti", "Tide Pool Linguine", "Clams, squid, cherry tomato, white wine.", "LKR 3,400", "Pasta"],
    ["1534939561126-855b8675edd7", "Seafood soup", "Harbour Chowder", "Smoky tomato broth, mussels, grilled bread.", "LKR 2,300", "Starter"],
  ] },
  { id: "international", tab: "International", title: "International Favourites", note: "A global menu with a beachside accent.", dishes: [
    ["1621996346565-e3dbc646d9a9", "Penne pasta", "Sun-Dried Tomato Penne", "Basil, parmesan, toasted pine nuts.", "LKR 2,700", "Veg"],
    ["1565299624946-b28f40a0ae38", "Pizza", "Wood-Fired Margherita", "San Marzano tomato, fior di latte, basil.", "LKR 2,900", "Wood-fired"],
    ["1600891964092-4316c288032e", "Steak with fries", "Ember Steak Frites", "Grass-fed sirloin, pepper sauce, sea-salt fries.", "LKR 5,600", "Grill"],
    ["1546069901-ba9599a7e63c", "Poke bowl", "Beach Poke Bowl", "Seared tuna, mango, edamame, sesame rice.", "LKR 3,200", "Light"],
    ["1555939594-58d7cb561ad1", "Skewers", "Smoky Chicken Skewers", "Chilli-honey glaze, charred corn, slaw.", "LKR 2,800", "Grill"],
    ["1540189549336-e6e99c3679fe", "Salad bowl", "Garden Grain Bowl", "Quinoa, roasted veg, avocado, citrus dressing.", "LKR 2,400", "Vegan"],
  ] },
  { id: "island", tab: "Island Flavours", title: "Island Flavours", note: "Home-style recipes, bold spice, big hearts.", dishes: [
    ["1565557623262-b51c2513a641", "Curry", "Roasted Spice Chicken Curry", "Served with red rice, sambol & papadum.", "LKR 2,600", "Spicy"],
    ["1504674900247-0877df9cc836", "Beef stir fry", "Black Pepper Beef", "Wok-tossed with curry leaf and onion.", "LKR 3,100", "Wok"],
    ["1476224203421-9ac39bcb3327", "Rice and curry plate", "Seaside Rice Platter", "Five curries, coconut sambol, crispy fish.", "LKR 3,300", "Sharing"],
  ] },
  { id: "drinks", tab: "Drinks", title: "From the Bar", note: "Tropical fruit, fresh herbs and plenty of ice.", drinks: [
    ["Golden Hour Spritz", "Passionfruit, rum, sparkling citrus", "1,800"],
    ["Soul Beach Mojito", "Lime, mint, cane sugar, soda", "1,700"],
    ["King Coconut Cooler", "Fresh coconut, ginger, lime", "1,200"],
    ["Spiced Pineapple Sour", "Cinnamon, pineapple, bourbon", "1,900"],
    ["Mango Lassi", "Ripe mango, yoghurt, cardamom", "900"],
    ["Sunset Sangria (jug)", "Red wine, citrus, tropical fruit", "5,500"],
    ["Local Craft Lager", "Ice-cold, on tap", "1,100"],
    ["Fresh Lime Soda", "Sweet, salted or mixed", "600"],
  ] },
];

export default function Menu() {
  const { hash } = useLocation();
  const fromHash = MENU.find(m => `#${m.id}` === hash)?.id;
  const [active, setActive] = useState(fromHash || "seafood");
  const tabsRef = useRef(null);
  const panelRef = useRef(null);

  // menu#drinks deep links (also from the "View Drinks Menu" button below); the layout scrolls there
  useEffect(() => { if (fromHash) setActive(fromHash); }, [fromHash]);

  // a new panel: cards rise in, triggers re-measure
  useEffect(() => {
    ScrollTrigger.refresh();
    if (REDUCED) return;
    const cards = panelRef.current?.querySelectorAll(".dish, .drink");
    const tween = gsap.fromTo(cards, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" });
    return () => tween.revert();
  }, [active]);

  const select = (id, fromUser) => {
    setActive(id);
    if (fromUser) history.replaceState(history.state, "", `#${id}`);   // deep-linkable, without jumping the page
  };

  const onKeyDown = e => {
    const ids = MENU.map(m => m.id);
    const i = ids.indexOf(document.activeElement?.dataset.target);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const id = ids[(next + ids.length) % ids.length];
    select(id, true);
    tabsRef.current.querySelector(`[data-target="${id}"]`).focus();
  };

  return (
    <>
      <PageHero image="https://images.unsplash.com/photo-1515669097368-22e68427d265?auto=format&fit=crop&w=2000&q=75"
                eyebrow="Eat · Drink · Share" title="Our Menu" sub="A coastal kitchen journey, from the boat to your plate." />

      <section className="section" data-palm="right">
        <Palm side="right" />
        <div className="container">
          <div className="tabs reveal" role="tablist" aria-label="Menu sections" ref={tabsRef} onKeyDown={onKeyDown}>
            {MENU.map(m => (
              <button key={m.id} className={`tab${active === m.id ? " active" : ""}`} data-target={m.id} id={`tab-${m.id}`}
                      role="tab" aria-selected={active === m.id} aria-controls={m.id} tabIndex={active === m.id ? 0 : -1}
                      onClick={() => select(m.id, true)}>
                {m.tab}
              </button>
            ))}
          </div>

          {MENU.map(m => (
            <div key={m.id} className={`menu-panel${active === m.id ? " active" : ""}`} id={m.id} role="tabpanel"
                 aria-labelledby={`tab-${m.id}`} tabIndex={0} ref={active === m.id ? panelRef : undefined}>
              <div className="menu-group">
                <header><h2>{m.title}</h2><p>{m.note}</p></header>
                {m.dishes ? (
                  <div className="grid-3">
                    {m.dishes.map(([id, alt, name, desc, price, tag]) => (
                      <article className="dish" key={name}>
                        <div className="img"><img loading="lazy" src={img(id)} alt={alt} /></div>
                        <div className="body"><h3>{name}</h3><p>{desc}</p><div className="meta"><span className="price">{price}</span><span className="tag">{tag}</span></div></div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="drinks-list">
                    {m.drinks.map(([name, desc, price]) => (
                      <div className="drink" key={name}><h4>{name}<small>{desc}</small></h4><span className="dots-fill" /><span className="price">{price}</span></div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          <p className="center" style={{ color: "var(--muted)", fontSize: ".85rem", marginTop: "3rem" }}>
            Sample menu for concept purposes. Prices in LKR, inclusive of taxes. Please tell us about any allergies.
          </p>
        </div>
      </section>

      {/* PERFECT PAIRINGS */}
      <section className="bg-image-band" style={{ padding: "140px 0" }}>
        <div className="bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=2000&q=70')" }} />
        <Wave top style={{ zIndex: 3 }} />
        <div className="container" style={{ textAlign: "right" }}>
          <span className="eyebrow reveal">Signature Cocktails</span>
          <h2 className="reveal d1">Perfect Pairings</h2>
          <p className="reveal d2" style={{ color: "rgba(255,250,243,.82)", marginLeft: "auto", maxWidth: 460 }}>
            Ask your server to match a cocktail to your dish — our bar team loves a challenge.
          </p>
          <Link to="/menu#drinks" className="btn btn-outline reveal d3">View Drinks Menu<Icon name="arrow" className="ic-arrow" /></Link>
        </div>
        <Wave />
      </section>
    </>
  );
}
