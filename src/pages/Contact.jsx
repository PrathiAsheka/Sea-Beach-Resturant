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
              <li><span><Icon name="phone" /></span><div><strong>Phone</strong><span>{BRAND.phone}</span></div></li>
              <li><span><Icon name="mail" /></span><div><strong>Email</strong><span>{BRAND.email}</span></div></li>
            </ul>
            <h3>Opening Hours</h3>
            <table className="hours">
              <tbody>
                <tr><td>Monday – Thursday</td><td>12:00 – 23:00</td></tr>
                <tr><td>Friday – Saturday</td><td>12:00 – 01:00</td></tr>
                <tr><td>Sunday Brunch &amp; Dinner</td><td>10:00 – 23:00</td></tr>
              </tbody>
            </table>
            <h3 style={{ marginTop: "2rem" }}>Follow Us</h3>
            <Socials />
          </div>
          <div className="reveal d1">
            {/* Placeholder map: swap for a Google Maps embed with the real address */}
            <div className="map" role="img" aria-label="Map placeholder">
              <svg viewBox="0 0 400 275" preserveAspectRatio="none" aria-hidden="true">
                <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round">
                  <path d="M0 60 L250 90" /><path d="M40 0 L120 275" /><path d="M0 180 L240 160" /><path d="M180 0 L210 275" />
                </g>
                <g fill="none" stroke="#f3d9a4" strokeWidth="4"><path d="M90 0 Q120 140 60 275" /></g>
                <g fill="none" stroke="#fff" strokeWidth="2.5" opacity=".8"><path d="M0 120 L230 125" /><path d="M0 230 L232 215" /><path d="M150 0 L165 275" /></g>
              </svg>
              <div className="pin"><span><Icon name="pin" /></span><span>Seaglass Beach Kitchen</span></div>
              <div className="note">Map placeholder</div>
            </div>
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
