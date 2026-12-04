import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import ValidatedForm from "../components/ValidatedForm";

const opts = list => list.map(o => <option key={o}>{o}</option>);

export default function Reservations() {
  return (
    <>
      <PageHero image="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=75"
                eyebrow="Book Ahead" title="Reserve Your Table" sub="An unforgettable evening awaits."
                style={{ minHeight: "70vh" }} contentStyle={{ paddingBottom: 180 }} />

      <section style={{ paddingBottom: 100, zIndex: 5 }}>
        <div className="container">
          <div className="form-card reveal">
            <ValidatedForm id="r" success={name => (
              <>
                <span><Icon name="check" /></span>
                <h3>See you soon, {name}!</h3>
                <p className="lead" style={{ marginInline: "auto" }}>Your request has been received. We'll confirm your table by phone or SMS shortly.</p>
                <p style={{ fontSize: ".8rem", color: "var(--muted)" }}>(Demo only — this concept form is not connected to a booking system yet.)</p>
              </>
            )}>
              {({ sending }) => (
                <>
                  <div className="form-grid">
                    <div>
                      <h3>Your Details</h3>
                      <div className="field"><label htmlFor="r-name">Full Name *</label><input id="r-name" name="name" required placeholder="Enter your name" autoComplete="name" /><span className="err">Please enter your name</span></div>
                      <div className="field"><label htmlFor="r-phone">Phone Number *</label>
                        <div className="phone-wrap">
                          <select aria-label="Country code">{opts(["+94", "+44", "+1", "+61", "+91"])}</select>
                          <input id="r-phone" type="tel" required pattern="[0-9 ]{7,}" placeholder="77 123 4567" autoComplete="tel-national" />
                        </div>
                        <span className="err">Please enter a valid phone number</span></div>
                      <div className="field"><label htmlFor="r-email">Email</label><input id="r-email" type="email" placeholder="you@email.com" autoComplete="email" /></div>
                      <div className="field"><label htmlFor="r-guests">Guests *</label>
                        <select id="r-guests" required defaultValue=""><option value="">Select number of guests</option>{opts(["1", "2", "3", "4", "5", "6", "7–10", "10+ (group booking)"])}</select>
                        <span className="err">Please choose the number of guests</span></div>
                    </div>
                    <div>
                      <h3>Preferred Date &amp; Time</h3>
                      <div className="field"><label htmlFor="r-date">Date *</label><input id="r-date" type="date" required /><span className="err">Please choose a date</span></div>
                      <div className="field"><label htmlFor="r-time">Time *</label>
                        <select id="r-time" required defaultValue=""><option value="">Select time</option>{opts(["12:00", "13:00", "14:00", "17:00", "17:30 (sunset)", "18:00 (sunset)", "19:00", "20:00", "21:00"])}</select>
                        <span className="err">Please choose a time</span></div>
                      <div className="field"><label htmlFor="r-occ">Occasion</label>
                        <select id="r-occ" defaultValue=""><option value="">Select occasion</option>{opts(["Just dinner", "Birthday", "Anniversary", "Date night", "Business"])}</select></div>
                      <div className="field"><label htmlFor="r-seat">Seating Preference</label>
                        <select id="r-seat">{opts(["No preference", "On the sand", "Terrace", "Cabana (couples)"])}</select></div>
                    </div>
                  </div>
                  <div className="field"><label htmlFor="r-notes">Special Requests</label><textarea id="r-notes" placeholder="Allergies, celebrations, high chair..." /></div>
                  <div className="form-actions">
                    <button className="btn btn-dark" type="submit" disabled={sending}>{sending ? "Sending…" : <><Icon name="calendar" />Send Reservation Request</>}</button>
                  </div>
                </>
              )}
            </ValidatedForm>
          </div>

          <div className="icon-row reveal" style={{ marginTop: 80 }}>
            <div className="it"><span><Icon name="check" /></span><h4>Instant Confirmation</h4><p>We'll reply within the hour</p></div>
            <div className="it"><span><Icon name="clock" /></span><h4>Flexible Dining Options</h4><p>Lunch, sunset or late dinner</p></div>
            <div className="it"><span><Icon name="star" /></span><h4>Dedicated Service</h4><p>Celebrations made special</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
