/** Civic Workshop design reminder: gallery is a living record of people doing useful work; use civic index language, warm documentary images, and functional filtering. */
import { ArrowUpRight, Camera, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { PageHero, PageLayout } from "@/components/SiteChrome";

const filters = ["All", "Training Sessions", "Workshops", "Volunteer Activities", "Leadership Meetings", "Graduation Ceremonies"];
const moments = [
  ["Training Sessions", "Youth Skills Training", "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85"],
  ["Workshops", "Agricultural Workshop", "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=85"],
  ["Volunteer Activities", "Community Outreach", "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85"],
  ["Leadership Meetings", "Board Meeting", "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85"],
  ["Training Sessions", "Vocational Training", "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=85"],
  ["Graduation Ceremonies", "Certificate Award", "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85"],
  ["Workshops", "STEM Workshop", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85"],
  ["Volunteer Activities", "State Campaign", "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1000&q=85"],
  ["Training Sessions", "Computer Training", "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"],
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visible = activeFilter === "All" ? moments : moments.filter(([category]) => category === activeFilter);
  return <PageLayout>
    <PageHero eyebrow="OUR MOMENTS" title={<>Fieldwork<br /><em>in focus.</em></>} copy="Capturing moments of transformation and empowerment across Nigeria." image="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1800&q=90" variant="gallery" />
    <section className="inner-section section-shell gallery-heading"><div><p className="section-tag">THE WORK, IN MOTION</p><h2>A record of<br /><em>possibility.</em></h2></div><p className="lead-copy">Every session, workshop, meeting, and graduation tells part of a wider story: Nigerians learning, building, and moving forward together.</p></section>
    <section className="section-shell gallery-tools"><Filter size={18} /><div>{filters.map(filter => <button onClick={() => setActiveFilter(filter)} className={filter === activeFilter ? "is-active" : ""} key={filter}>{filter}</button>)}</div></section>
    <section className="section-shell gallery-grid">{visible.map(([category, title, image], index) => <motion.article className={`gallery-card gallery-card--${index % 5}`} key={title} layout initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }}><img loading="lazy" src={image} alt={title} /><div className="gallery-shade" /><div><p>{category}</p><h3>{title}</h3></div><span><Camera size={15} /><ArrowUpRight size={15} /></span></motion.article>)}</section>
    <section className="gallery-close"><span>FROM THE FIELD / FROM THE WORKSHOP / FROM THE COMMUNITY / </span></section>
  </PageLayout>;
}
