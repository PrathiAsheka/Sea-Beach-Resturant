import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { PAGES } from "../data/site";
import { lockScroll } from "../lib/motion";
import { Logo } from "./Decor";
import Icon from "./Icon";
import { trapTab } from "./Dialog";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    lockScroll(open);
    if (open) headerRef.current.querySelector(".nav a")?.focus();
  }, [open]);

  const onKeyDown = e => {
    if (!open) return;
    if (e.key === "Escape") { setOpen(false); toggleRef.current.focus(); }
    if (e.key === "Tab") trapTab(e, [toggleRef.current, ...headerRef.current.querySelectorAll(".nav a")]);
  };

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`} onKeyDown={onKeyDown}>
      <p className="concept-bar">
        Concept design by <strong>Let Me Handle You</strong><span className="concept-sep"> · </span><span className="concept-more">not the official Soul Beach website</span>
      </p>
      <div className="container nav-wrap">
        <Logo />
        <nav className="nav" id="site-nav" aria-label="Main">
          <ul>
            {PAGES.map(([to, label]) => (
              <li key={to}><NavLink to={to} end={to === "/"}>{label}</NavLink></li>
            ))}
          </ul>
        </nav>
        <Link className="btn btn-outline btn-sm nav-cta" to="/reservations">
          <Icon name="chat" /> Book a Table <Icon name="arrow" className="ic-arrow" />
        </Link>
        <button
          ref={toggleRef}
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(o => !o)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
