/** Civic Workshop design reminder: show grounded, hands-on learning through editorial composition, technical labels, and warm workshop imagery. */
import { ArrowRight, Check, Compass, HeartHandshake, Lightbulb, ShieldCheck, Sparkles, Target, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero, PageLayout } from "@/components/SiteChrome";

const trainings = [
  ["01", "Fashion & Tailoring", "Modern fashion design and industrial sewing techniques.", "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=900&q=85"],
  ["02", "Agricultural Skills", "Modern farming techniques and agricultural extension training.", "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=85"],
  ["03", "ICT & Digital Skills", "Computer training, programming, and digital literacy programs.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85"],
];

const values = [["Excellence", "We strive for the highest standards in every program.", Target], ["Inclusivity", "Every Nigerian deserves access to skills development.", UsersRound], ["Innovation", "We embrace new methods and technologies for learning.", Lightbulb], ["Integrity", "We remain transparent and ethical in all our operations.", ShieldCheck]];

export default function About() {
  return <PageLayout>
    <PageHero eyebrow="OUR STORY / EST. 2022" title={<>About Universal<br /><em>Skills Academy.</em></>} copy="Established on 5 December 2022, we are dedicated to transforming Nigeria through comprehensive human capacity development." image="/assets/nigeria-vocational-workshop.jpeg" variant="about" />
    <section className="inner-section section-shell about-intro">
      <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <p className="section-tag">SKILLS WE DEVELOP</p><h2>Empowering through<br /><em>practical training.</em></h2>
      </motion.div>
      <p className="lead-copy">Hands-on skills acquisition programs designed to create self-reliant, employable Nigerians—and equip each person to take part in the country’s productive future.</p>
    </section>
    <section className="training-strip section-shell">
      {trainings.map(([index, title, copy, image], position) => <motion.article className="training-card" key={title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: position * .08 }}>
        <img src={image} alt={title} /><div className="training-card-overlay" /><span>{index}</span><div><h3>{title}</h3><p>{copy}</p></div>
      </motion.article>)}
    </section>
    <section className="institution-section">
      <div className="section-shell institution-grid">
        <div className="institution-stamp"><div className="stamp-ring"><Compass size={40} /></div><strong>USA</strong><span>BUILDING SKILLS<br />BUILDING NIGERIA</span><small>ABUJA / NIGERIA</small></div>
        <div><p className="section-tag section-tag--light">WHO WE ARE</p><h2>A human capacity<br />development <em>institution.</em></h2><p className="lead-copy lead-copy--light">Universal Skills Academy Nigeria Ltd is a pioneering institution focused on skills acquisition and industrialization. We believe that Nigeria’s prosperity relies on citizens with practical, marketable skills.</p><p className="institution-detail">Our approach brings together training, advocacy, and hands-on workshops to create a generation of skilled professionals and entrepreneurs who will drive Nigeria’s industrial revolution.</p></div>
      </div>
    </section>
    <section className="inner-section section-shell activity-section"><div><p className="section-tag">OUR ACTIVITIES</p><h2>What we do,<br />in <em>practice.</em></h2></div><div className="activity-list">{["Training & Teaching", "Advocacy Programs", "Seminars & Workshops", "Talent Discovery", "Skills Development", "Workforce Enhancement"].map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><Check size={16} />{item}</div>)}</div></section>
    <section className="values-section"><div className="section-shell"><p className="section-tag">WHAT GUIDES US</p><h2>Our core values.</h2><div className="value-grid">{values.map(([title, copy, Icon], index) => { const ValueIcon = Icon as typeof Target; return <motion.article key={title as string} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}><ValueIcon size={25} /><span>{String(index + 1).padStart(2, "0")}</span><h3>{title as string}</h3><p>{copy as string}</p></motion.article> })}</div><a className="button button--green" href="/contact">Be part of the work <ArrowRight size={18} /></a></div></section>
  </PageLayout>;
}
