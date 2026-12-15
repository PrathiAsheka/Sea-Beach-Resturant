import { useState } from "react";
import { Link } from "react-router-dom";
import { BRAND, PAGES } from "../data/site";
import { Logo } from "./Decor";
import Icon from "./Icon";

export function Socials({ style }) {
  return (
    <div className="socials" style={style}>
      <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
      <a href={BRAND.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><Icon name="tiktok" /></a>
      <a href={`tel:${BRAND.tel}`} aria-label={`Call ${BRAND.phone}`}><Icon name="phone" /></a>
    </div>
  );
}

const titleCase = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Barefoot dining by the water — grilled catch, cold drinks and long, golden evenings.</p>
            <Socials />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{PAGES.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Opening Hours</h4>
            <ul>{BRAND.hours.map(([d, t]) => <li key={d}>{d}<br /><small>{t}</small></li>)}</ul>
          </div>
          <div>
            <h4>Stay in the Loop</h4>
            <p>{BRAND.address}<br /><a href={`tel:${BRAND.tel}`}>{BRAND.phone}</a></p>
            <form className="newsletter" onSubmit={e => { e.preventDefault(); setSubscribed(true); }}>
              {subscribed ? (
                <span role="status" style={{ padding: ".8em 1.2em" }}>Thanks — you're on the list!</span>
              ) : (
                <>
                  <input type="email" placeholder="Your email" required aria-label="Email" />
                  <button type="submit" aria-label="Subscribe"><Icon name="arrow" /></button>
                </>
              )}
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {titleCase(BRAND.name)} {titleCase(BRAND.sub)}. All rights reserved.</span>
          <span>Concept design by <strong className="maker">Let Me Handle You</strong>. Not the official Soul Beach website; menu, prices and reviews are samples.</span>
        </div>
      </div>
    </footer>
  );
}
