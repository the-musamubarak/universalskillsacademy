/**
 * Civic Workshop design reminder: practical Nigerian nation-building, editorial hierarchy,
 * forest green + Workshop Saffron, technical markings, asymmetric composition, intentional motion.
 */
import {
  ArrowRight,
  ChevronDown,
  Factory,
  GraduationCap,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Microscope,
  MoveUpRight,
  Phone,
  Settings2,
  Sparkles,
  Target,
  UsersRound,
  X,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const focusAreas = [
  {
    index: "01",
    title: "Youth Training",
    copy: "Practical problem-solving and skills development for ambitious young Nigerians.",
    icon: UsersRound,
  },
  {
    index: "02",
    title: "Agricultural Extension",
    copy: "Training extension officers who can multiply impact from farm to market.",
    icon: Leaf,
  },
  {
    index: "03",
    title: "Vocational Management",
    copy: "Building well-run vocational centres for hands-on, employable learning.",
    icon: Settings2,
  },
  {
    index: "04",
    title: "Opportunity Recognition",
    copy: "Helping people see the ideas, needs, and enterprise around them.",
    icon: Lightbulb,
  },
  {
    index: "05",
    title: "STEM Education",
    copy: "Making science, technology, engineering, and maths pathways feel possible.",
    icon: Microscope,
  },
  {
    index: "06",
    title: "Industrialization",
    copy: "Linking capable people and practical training to a productive economy.",
    icon: Factory,
  },
];

const primaryNav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Leadership", "/leadership"],
  ["Programs", "/programs"],
  ["Resources", "/resources"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

function Monogram({ small = false }: { small?: boolean }) {
  return (
    <div className={`brand-mark ${small ? "brand-mark--small" : ""}`} aria-hidden="true">
      <span className="brand-mark-grid" />
      <img src="/assets/usa-mark.webp" alt="" />
      <span className="brand-mark-letters">USA</span>
    </div>
  );
}

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-kicker">
      <span />
      {children}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const heroShift = useTransform(scrollY, [0, 700], [0, 100]);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 36);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.58, ease: [0.23, 1, 0.32, 1] }}>
      <div className="site-shell">
        <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
          <a className="brand" href="#home" aria-label="Universal Skills Academy home">
            <Monogram small />
            <span className="brand-copy">
              <strong>Universal Skills</strong>
              <span>Academy Nigeria</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryNav.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>

            <a className="header-cta" href="/contact">
            Join the Campaign <ArrowRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                aria-label="Mobile navigation"
              >
                {primaryNav.map(([label, href], index) => (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{label}</span>
                    <ArrowRight size={16} />
                  </motion.a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          <section className="hero" id="home">
            <motion.div className="hero-image" style={{ y: heroShift }} />
            <div className="hero-noise" />
            <div className="hero-gradient" />
            <motion.div
              className="hero-halo hero-halo--one"
              animate={{ x: [0, 25, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="hero-workmark hero-workmark--a">LEARN / MAKE / BUILD</div>
            <div className="hero-workmark hero-workmark--b">EST. 2022 · NIGERIA</div>

            <div className="hero-inner">
              <motion.div
                className="eyebrow eyebrow--light"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
              >
                <Sparkles size={15} />
                Skill &amp; Industrialize Nigeria Campaign
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.76 }}
              >
                Turn potential into <em>practical power.</em>
              </motion.h1>
              <motion.p
                className="hero-copy"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                A nationwide movement creating the skills, confidence, and productive pathways Nigeria needs to thrive.
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42 }}
              >
                <a className="button button--saffron" href="/programs">
                  Explore our programs <ArrowRight size={18} />
                </a>
                <a className="text-link text-link--light" href="/about">
                  <span>Our mission</span><ChevronDown size={18} />
                </a>
              </motion.div>
            </div>

            <motion.div
              className="hero-stat-bar"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58 }}
            >
              {[
                ["10+", "Years of experience"],
                ["36", "States in focus"],
                ["6", "Skills pillars"],
                ["100+", "Faculty & consultants"],
              ].map(([value, label]) => (
                <div className="hero-stat" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </section>

          <section className="mission section-shell" id="mission">
            <motion.div
              className="mission-side-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <span>01</span> / OUR FOUNDATION
            </motion.div>
            <div className="mission-grid">
              <motion.div
                className="mission-lead"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <SectionKicker>OUR FOUNDATION</SectionKicker>
                <h2>Work that gives<br />people a way forward.</h2>
                <p>
                  We turn skills development into a shared national project—connecting individual capability with a stronger, more productive Nigeria.
                </p>
                <a href="/about" className="underlined-link">See the academy story <ArrowRight size={16} /></a>
              </motion.div>

              <motion.div
                className="mission-image-wrap"
                initial={{ opacity: 0, y: 34, rotate: 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <img loading="lazy" src="/assets/usa-mission-collage.webp" alt="Practical learning tools arranged on a workshop table" />
                <div className="image-caption">A skill is a starting point.</div>
                <div className="image-index">A / 01</div>
              </motion.div>

              <div className="mission-principles">
                <motion.article
                  className="principle-card"
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                >
                  <span className="principle-icon"><Target size={21} /></span>
                  <p className="principle-label">OUR VISION</p>
                  <blockquote>“Moving humanity and nations from lack to affluence.”</blockquote>
                  <p>We envision a Nigeria where every citizen can contribute, earn, and prosper through meaningful opportunity.</p>
                </motion.article>
                <motion.article
                  className="principle-card principle-card--dark"
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: 0.08 }}
                >
                  <span className="principle-icon"><GraduationCap size={21} /></span>
                  <p className="principle-label">OUR MISSION</p>
                  <blockquote>“Build an empowered nation where creativity and productivity matter.”</blockquote>
                  <p>Training, advocacy, and partnership create routes to employment, enterprise, and industrial growth.</p>
                </motion.article>
              </div>
            </div>
          </section>

          <section className="programs" id="programs">
            <div className="programs-top section-shell">
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <SectionKicker>WHAT WE FOCUS ON</SectionKicker>
                <h2>Six ways to<br /><em>make progress real.</em></h2>
              </motion.div>
              <motion.p
                className="programs-intro"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.12 }}
              >
                The work crosses sectors, but it starts with a single belief: people equipped to solve practical problems can transform their communities.
              </motion.p>
            </div>
            <div className="focus-map section-shell" aria-label="Universal Skills Academy's six national capability pillars">
              <svg className="focus-routes" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
                <ellipse cx="500" cy="324" rx="365" ry="224" />
                <ellipse cx="500" cy="324" rx="225" ry="139" />
                <path d="M142 202C270 102 367 84 500 101C634 83 738 105 858 202" />
                <path d="M142 440C270 540 367 559 500 544C634 558 738 537 858 440" />
                <path d="M500 101V544M142 202L858 440M858 202L142 440" />
                {["142 202", "500 101", "858 202", "858 440", "500 544", "142 440"].map((point) => {
                  const [cx, cy] = point.split(" ");
                  return <circle key={point} cx={cx} cy={cy} r="6" />;
                })}
              </svg>
              <div className="focus-core">
                <div className="focus-core-ring"><Monogram /></div>
                <span>ONE NATIONAL<br />CAPABILITY MAP</span>
                <small>06 / 36</small>
              </div>
              {focusAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <motion.a
                    href="/programs"
                    className={`focus-node focus-node--${index + 1}`}
                    key={area.title}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ delay: (index % 3) * 0.07 }}
                    whileHover={{ y: -7 }}
                  >
                    <div className="focus-node-top">
                      <span className="focus-index">{area.index}</span>
                      <span className="focus-icon"><Icon size={24} strokeWidth={1.5} /></span>
                    </div>
                    <div>
                      <h3>{area.title}</h3>
                      <p className="focus-node-copy">{area.copy}</p>
                    </div>
                    <span className="focus-arrow"><MoveUpRight size={18} /></span>
                  </motion.a>
                );
              })}
            </div>
          </section>

          <section className="impact section-shell" id="impact">
            <motion.div
              className="impact-strap"
              initial={{ opacity: 0, scaleX: 0.94 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span>THE PRACTICAL CASE FOR POSSIBILITY</span>
              <span>THE PRACTICAL CASE FOR POSSIBILITY</span>
            </motion.div>
            <div className="impact-heading">
              <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
                <SectionKicker>OUR IMPACT</SectionKicker>
                <h2>Momentum you<br />can <em>measure.</em></h2>
              </motion.div>
              <motion.p variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ delay: 0.1 }}>
                A national commitment needs practical benchmarks. The numbers tell the story of the reach we are building toward.
              </motion.p>
            </div>
            <div className="impact-grid">
              {[
                ["10+", "Years combined leadership experience", "from industry to education"],
                ["36", "States in volunteer program coverage", "one national conversation"],
                ["06", "Core focus areas", "one connected mission"],
                ["100+", "Faculty & consultant network", "knowledge in the room"],
              ].map(([figure, title, note], index) => (
                <motion.article
                  className="impact-stat"
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{figure}</strong>
                  <h3>{title}</h3>
                  <p>{note}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="campaign" id="campaign">
            <div className="campaign-image" />
            <div className="campaign-overlay" />
            <motion.div
              className="campaign-orbit"
              animate={{ rotate: 360 }}
              transition={{ duration: 38, ease: "linear", repeat: Infinity }}
            >
              <span />
              <i>SKILL · INDUSTRIALIZE · NIGERIA ·</i>
            </motion.div>
            <div className="campaign-content section-shell">
              <motion.div
                className="campaign-copy"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <SectionKicker>NATIONAL INITIATIVE</SectionKicker>
                <div className="country-signal"><span>NG</span> 36 STATES / 1 PRODUCTIVE FUTURE</div>
                <h2>A campaign built<br />for the whole <em>country.</em></h2>
                <p>
                  The Skill and Industrialize Nigeria Campaign equips young people with practical capability while building a more self-sufficient and prosperous nation.
                </p>
                <a className="button button--saffron" href="/contact">
                  Partner with us <ArrowRight size={18} />
                </a>
              </motion.div>
              <motion.div
                className="campaign-points"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
              >
                {[
                  ["01", "Skills development", "Vocational, agricultural, and technical training that leads somewhere."],
                  ["02", "36 states united", "A campaign designed to reach the full diversity of Nigeria."],
                  ["03", "Partnership in practice", "Communities and organizations coming together for durable impact."],
                ].map(([number, heading, copy]) => (
                  <motion.article key={number} variants={reveal}>
                    <span>{number}</span>
                    <div><h3>{heading}</h3><p>{copy}</p></div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>

          <section className="closing section-shell" id="contact">
            <motion.div
              className="closing-stamp"
              initial={{ opacity: 0, rotate: -7, scale: 0.94 }}
              whileInView={{ opacity: 1, rotate: -4, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
            >
              <Monogram />
              <span>SKILLS TODAY<br />PROSPERITY TOMORROW</span>
              <i>USA / NG / 36</i>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
              <SectionKicker>THE NEXT STEP</SectionKicker>
              <h2>Help build a future<br />your community can <em>use.</em></h2>
              <p>Whether you want skills, want to share expertise, or want to partner, there is a place for you in this work.</p>
              <div className="closing-actions">
                <a className="button button--green" href="/contact">Start a conversation <ArrowRight size={18} /></a>
                <a className="underlined-link" href="tel:+2349059940714">Call +234 905 994 0714 <Phone size={15} /></a>
              </div>
            </motion.div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-grid section-shell">
            <div className="footer-brand">
              <a className="brand" href="#home">
                <Monogram small />
                <span className="brand-copy"><strong>Universal Skills</strong><span>Academy Nigeria</span></span>
              </a>
              <p>Building an empowered nation where creativity and productivity take the lead.</p>
              <span className="footer-established">EST. 05 / 12 / 2022</span>
            </div>
            <div className="footer-links">
              <p>EXPLORE</p>
              {primaryNav.slice(1, 5).map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </div>
            <div className="footer-links">
              <p>OUR PROGRAMS</p>
              {focusAreas.slice(0, 5).map((area) => <a href="/programs" key={area.title}>{area.title}</a>)}
            </div>
            <div className="footer-contact">
              <p>CONTACT</p>
              <a href="https://www.google.com/maps/search/Hilltop+Plaza+Wuse+Zone+4+Abuja" target="_blank" rel="noreferrer"><MapPin size={16} /> Hilltop Plaza, Wuse Zone 4, Abuja</a>
              <a href="tel:+2349059940714"><Phone size={16} /> +234 905 994 0714</a>
              <a href="mailto:universalskillsacademyng@gmail.com"><Mail size={16} /> universalskillsacademyng@gmail.com</a>
            </div>
          </div>
          <div className="footer-bottom section-shell">
            <span>© 2026 Universal Skills Academy Nigeria Ltd.</span>
            <span>Made for Nigeria’s future <span className="footer-dot" /></span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
