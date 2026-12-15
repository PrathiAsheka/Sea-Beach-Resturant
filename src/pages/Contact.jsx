import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import { Wave } from "../components/Decor";
import { Socials } from "../components/Footer";
import ValidatedForm from "../components/ValidatedForm";
import { BRAND } from "../data/site";

export default function Contact() {
  return (
    <>
      <PageHero image="https://images.unsplash.com/photo-1545579133-99bb5ab189bd?auto=format&fit=crop&w=2000&q=75"
                eyebrow="Say Hello" title="Contact Us" sub="Let's stay connected." />

      <section className="section">
        <div className="container contact-grid">
          <div className="reveal">
            <h2>Visit Us</h2>
            <ul className="info-list">
              <li><span><Icon name="pin" /></span><div><strong>Address</strong><span>{BRAND.address}</span></div></li>
              <li><span><Icon name="phone" /></span><div><strong>Phone</strong><a href={`tel:${BRAND.tel}`}>{BRAND.phone}</a></div></li>
            </ul>
            <h3>Opening Hours</h3>
            <table className="hours">
              <tbody>
                {BRAND.hours.map(([d, t]) => <tr key={d}><td>{d}</td><td>{t}</td></tr>)}
              </tbody>
            </table>
            <h3 style={{ marginTop: "2rem" }}>Follow Us</h3>
            <Socials />
          </div>
          <div className="reveal d1">
            <iframe
              className="map map-embed"
              title={`Map: ${BRAND.address}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent("Soul Beach Colombo, " + BRAND.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="section dark">
        <Wave top />
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow lined">Get in Touch</span>
            <h2>We'd Love to Hear From You</h2>
            <p className="lead">For reservations, events or any enquiries — drop us a message and we'll reply soon.</p>
            <p className="story-quote">see you by the sea<span className="underline" /></p>
          </div>
          <div className="reveal d1">
            <div className="form-card" style={{ marginTop: 0, color: "var(--ink)" }}>
              <ValidatedForm id="c" success={name => (
                <><span><Icon name="check" /></span><h3>Thanks, {name}!</h3><p>We'll get back to you soon.</p></>
              )}>
                {({ sending }) => (
                  <>
                    <div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" name="name" required placeholder="Your name" autoComplete="name" /><span className="err">Please enter your name</span></div>
                    <div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" type="email" required placeholder="you@email.com" autoComplete="email" /><span className="err">Please enter a valid email</span></div>
                    <div className="field"><label htmlFor="c-msg">Message *</label><textarea id="c-msg" required placeholder="How can we help?" /><span className="err">Please write a message</span></div>
                    <button className="btn btn-gold" type="submit" disabled={sending}>{sending ? "Sending…" : <>Send a Message<Icon name="arrow" className="ic-arrow" /></>}</button>
                  </>
                )}
              </ValidatedForm>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
