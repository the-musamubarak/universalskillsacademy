/**
 * Civic Workshop design reminder: shared chrome should feel like a practical Nigerian public campaign—technical stamp, paper, and saffron signals.
 */
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export const siteLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Leadership", "/leadership"],
  ["Programs", "/programs"],
  ["Resources", "/resources"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

function Mark({ small = true }: { small?: boolean }) {
  return (
    <span className={`brand-mark ${small ? "brand-mark--small" : ""}`} aria-hidden="true">
      <span className="brand-mark-grid" />
      <img src="/assets/usa-mark.webp" alt="" />
      <span className="brand-mark-letters">USA</span>
    </span>
  );
}

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Universal Skills Academy Nigeria home">
      <Mark />
      <span className="brand-copy"><strong>Universal Skills</strong><span>Academy Nigeria</span></span>
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  return (
    <header className="inner-site-header">
      <Brand />
      <nav className="inner-desktop-nav" aria-label="Primary navigation">
        {siteLinks.map(([label, href]) => <a className={location === href ? "is-active" : ""} href={href} key={label}>{label}</a>)}
      </nav>
      <a className="inner-header-cta" href="/contact">Join the Campaign <ArrowRight size={15} /></a>
      <button className="inner-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      {menuOpen && (
        <nav className="inner-mobile-nav" aria-label="Mobile navigation">
          {siteLinks.map(([label, href]) => <a onClick={() => setMenuOpen(false)} href={href} key={label}>{label}<ArrowRight size={16} /></a>)}
        </nav>
      )}
    </header>
  );
}

export function PageHero({ eyebrow, title, copy, image, variant = "default" }: { eyebrow: string; title: React.ReactNode; copy: string; image: string; variant?: string }) {
  return (
    <section className={`page-hero page-hero--${variant}`} style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 35, 24, .92), rgba(8, 35, 24, .5)), url(${image})` }}>
      <div className="page-hero-grid" />
      <div className="page-hero-manual"><span>USA // NG</span><i>FIELD NOTE / NATIONAL CAPABILITY</i><b>01—36</b></div>
      <div className="page-hero-inner section-shell">
        <div className="page-hero-kicker"><span />{eyebrow}</div>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid section-shell">
        <div className="footer-brand">
          <Brand />
          <p>Building an empowered nation where creativity and productivity take the lead.</p>
          <span className="footer-established">EST. 05 / 12 / 2022</span>
        </div>
        <div className="footer-links"><p>EXPLORE</p>{siteLinks.slice(1, 5).map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>
        <div className="footer-links"><p>OUR PROGRAMS</p><a href="/programs#youth">Youth Training</a><a href="/programs#agriculture">Agricultural Training</a><a href="/programs#vocational">Vocational Management</a><a href="/programs#stem">STEM Education</a></div>
        <div className="footer-contact">
          <p>CONTACT</p>
          <a href="https://www.google.com/maps/search/Hilltop+Plaza+Wuse+Zone+4+Abuja" target="_blank" rel="noreferrer"><MapPin size={16} /> Hilltop Plaza, Wuse Zone 4, Abuja</a>
          <a href="tel:+2349059940714"><Phone size={16} /> +234 905 994 0714</a>
          <a href="mailto:universalskillsacademyng@gmail.com"><Mail size={16} /> universalskillsacademyng@gmail.com</a>
        </div>
      </div>
      <div className="footer-bottom section-shell"><span>© 2026 Universal Skills Academy Nigeria Ltd.</span><span>Made for Nigeria’s future <span className="footer-dot" /></span></div>
    </footer>
  );
}

export function PageLayout({ children }: { children: React.ReactNode }) {
  return <><SiteHeader /><main>{children}</main><SiteFooter /></>;
}
