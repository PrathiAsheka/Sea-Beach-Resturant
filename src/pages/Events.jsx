import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import { Palm, Wave } from "../components/Decor";
import ValidatedForm from "../components/ValidatedForm";
import SpotlightCard from "../components/reactbits/SpotlightCard";

const CARDS = [
  ["cake", "Birthdays", "Cake, candles and a sunset sing-along."],
  ["briefcase", "Corporate Events", "Team dinners, launches and offsites."],
  ["wine", "Private Dining", "Exclusive cabana for up to 20 guests."],
  ["users", "Group Reservations", "Set menus for parties of 10+."],
];

export default function Events() {
  return (
    <>
      <PageHero image="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=2000&q=75"
                eyebrow="Private & Group Dining" title="Events" sub="Celebrate in paradise." />

      <section className="section" data-palm="left">
        <Palm side="left" />
        <div className="container">
          <div className="section-head center reveal">
            <h2>Your Moment, Our Beach</h2>
            <p className="lead">From intimate gatherings to grand celebrations, Soul Beach is the perfect setting for your special occasion — with menus, décor and music shaped around you.</p>
          </div>
          <div className="grid-4">
            {CARDS.map(([ic, title, text], i) => (
              <SpotlightCard key={title} theme="light" className={`event-card reveal${i ? ` d${i}` : ""}`}
                             spotlightColor="rgba(214, 170, 102, 0.9)" intensity={0.28} spotlightSize={220} borderGlow={0.9}
                             style={{ "--spotlight-card-surface": "#fffaf3", "--spotlight-card-border": "rgba(214,170,102,.25)" }}>
                <span><Icon name={ic} /></span><h3>{title}</h3><p>{text}</p>
              </SpotlightCard>
            ))}
          </div>

          <div className="event-photo-row reveal">
            <img loading="lazy" src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=70" alt="Event table setting" />
            <img loading="lazy" src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=70" alt="Birthday balloons" />
            <img loading="lazy" src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=70" alt="Group dinner" />
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section dark">
        <Wave top />
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow lined">Packages</span>
            <h2>Simple, All-Inclusive Packages</h2>
          </div>
          <div className="icon-row reveal">
            <div className="it"><span><Icon name="sun" /></span><h4>Sunset Social</h4><p>Canapés + 2 drinks · from LKR 6,500 pp</p></div>
            <div className="it"><span><Icon name="fork" /></span><h4>Beach Feast</h4><p>3-course dinner · from LKR 9,800 pp</p></div>
            <div className="it"><span><Icon name="sparkle" /></span><h4>The Full Celebration</h4><p>Exclusive use · priced on request</p></div>
          </div>
        </div>
      </section>

      {/* PLAN YOUR EVENT */}
      <section className="section">
        <div className="container">
          <div className="plan-box reveal" data-palm="right">
            <Palm side="right" />
            <div>
              <span className="eyebrow">Plan Your Event</span>
              <h2>Let Us Help You Create Something Unforgettable</h2>
              <p className="lead">Share a few details and our events team will get back to you within 24 hours.</p>
            </div>
            <div>
              <ValidatedForm id="ev" success={name => (
                <><span><Icon name="check" /></span><h3>Thank you, {name}!</h3><p>Our events team will be in touch shortly.</p></>
              )}>
                {({ sending }) => (
                  <>
                    <div className="field"><label htmlFor="ev-name">Your Name *</label><input id="ev-name" name="name" required placeholder="Full name" autoComplete="name" /><span className="err">Please enter your name</span></div>
                    <div className="field"><label htmlFor="ev-email">Email *</label><input id="ev-email" type="email" required placeholder="you@email.com" autoComplete="email" /><span className="err">Please enter a valid email</span></div>
                    <div className="field"><label htmlFor="ev-type">Event Type *</label>
                      <select id="ev-type" required defaultValue=""><option value="">Select event type</option><option>Birthday</option><option>Corporate</option><option>Private Dining</option><option>Proposal / Anniversary</option><option>Other</option></select>
                      <span className="err">Please choose an event type</span></div>
                    <button className="btn btn-dark" type="submit" disabled={sending}>{sending ? "Sending…" : <>Enquire Now<Icon name="arrow" className="ic-arrow" /></>}</button>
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
