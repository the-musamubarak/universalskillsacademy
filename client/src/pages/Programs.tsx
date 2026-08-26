/** Civic Workshop design reminder: programs should read like a purposeful national capability system, using clear durations, practical outcomes, and route signals. */
import { ArrowRight, Clock3, Factory, Leaf, Lightbulb, Microscope, Settings2, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero, PageLayout } from "@/components/SiteChrome";

const programs = [
  ["youth", "12 weeks", "Youth Problem Solving Training", "Equipping young Nigerians with critical thinking and problem-solving skills essential for the modern workforce.", ["Critical Thinking", "Innovation Workshops", "Team Collaboration", "Real-world Projects"], UsersRound],
  ["agriculture", "16 weeks", "Agricultural Extension Officers Training", "Comprehensive training for agricultural officers to revolutionize farming practices across Nigeria.", ["Modern Farming Techniques", "Crop Management", "Agricultural Technology", "Field Practicals"], Leaf],
  ["vocational", "8 weeks", "Vocational Centre Management", "Training administrators and instructors to effectively run vocational training centres.", ["Centre Administration", "Curriculum Development", "Quality Assurance", "Student Management"], Settings2],
  ["opportunity", "10 weeks", "Opportunity Recognition Programs", "Helping entrepreneurs identify and capitalize on business opportunities in various sectors.", ["Market Analysis", "Business Planning", "Financial Management", "Pitch Development"], Lightbulb],
  ["stem", "Ongoing", "STEM Education Promotion", "Advancing science, technology, engineering, and mathematics education for Nigeria’s future.", ["Lab Sessions", "Research Projects", "Tech Workshops", "Industry Visits"], Microscope],
  ["industrial", "20 weeks", "Industrialization Initiatives", "Driving Nigeria’s industrial growth through targeted skills development and manufacturing training.", ["Manufacturing Skills", "Quality Control", "Industrial Safety", "Process Optimization"], Factory],
];

export default function Programs() {
  return <PageLayout>
    <PageHero eyebrow="OUR PROGRAMS" title={<>Transformative<br /><em>learning programs.</em></>} copy="Comprehensive skill development programs designed to equip Nigerians with practical, industry-relevant expertise." image="/assets/nigeria-vocational-youth.jpg" variant="programs" />
    <section className="inner-section section-shell programs-page-intro"><div><p className="section-tag">LEARNING THAT LEADS SOMEWHERE</p><h2>Skills for the<br /><em>work ahead.</em></h2></div><p className="lead-copy">Each programme is built around practical output—knowledge learners can use, grow, and carry into the organisations and communities around them.</p></section>
    <section className="section-shell program-list">{programs.map(([id, duration, title, copy, tags, Icon], index) => { const ProgramIcon = Icon as typeof UsersRound; return <motion.article className="program-detail" id={id as string} key={title as string} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><div className="program-index"><span>{String(index + 1).padStart(2, "0")}</span><ProgramIcon size={24} /></div><div className="program-duration"><Clock3 size={15} />{duration as string}</div><div className="program-main"><h3>{title as string}</h3><p>{copy as string}</p><div className="skills-row">{(tags as string[]).map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="program-arrow" href="/contact" aria-label={`Ask about ${title as string}`}><ArrowRight size={19} /></a></motion.article> })}</section>
    <section className="program-cta"><div className="section-shell"><span>READY TO PUT YOUR POTENTIAL TO WORK?</span><h2>Interested in our<br /><em>programs?</em></h2><p>Contact us to learn more about enrollment opportunities and upcoming training sessions.</p><a className="button button--saffron" href="mailto:universalskillsacademyng@gmail.com">Contact the academy <ArrowRight size={18} /></a></div></section>
  </PageLayout>;
}
