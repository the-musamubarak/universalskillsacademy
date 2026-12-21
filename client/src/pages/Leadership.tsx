/** Civic Workshop design reminder: make leadership information feel credible and legible with a civic dossier rhythm, not generic profile cards. */
import { BriefcaseBusiness, GraduationCap, Quote, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero, PageLayout } from "@/components/SiteChrome";

const leaders = [
  ["IT", "Alh. Ibrahim Tafida", "Chairman", "ABU Zaria (1980), Accounting", "Former NDIC Director, UBA (1982–1994)", ["Corporate Governance", "Financial Management", "Strategic Planning"]],
  ["MA", "Musa Abdulaziz Adaba", "Managing Director / CEO", "Obafemi Awolowo University (Accounting)", "DG, Paramount Business School; Public & Private Sector Experience", ["Management", "Entrepreneurship", "Skills Development"]],
  ["SI", "Shaibu Ibrahim", "Director, Finance & Administration", "University of Ibadan (Economics), ABU (Business Administration)", "MD/CEO, Market Profiles Ltd (FOREX); Banking Operations", ["Finance", "Investment", "Administration"]],
  ["CI", "Dr. C.N. Iheama-Chanma PhD", "Projects Consultant", "MA Political Science, MA Development Studies, PhD Public Administration", "Retired Director, CMD, OHCSF / OSSAP-MDGs", ["Project Management", "Policy Development", "Training"]],
];
const faculty = ["Prof. Seth Akutson", "Dr. Mallam Ismaila Olotu Abdullahi", "Dr. Aminu A. Anas", "Dr. Helen Afang Andow", "Salihu Hussaina", "Dr. Abubakar Umar"];

export default function Leadership() {
  return <PageLayout>
    <PageHero eyebrow="OUR TEAM" title={<>Leadership<br />&amp; <em>team.</em></>} copy="Meet the experienced professionals guiding our mission to transform Nigeria." image="/assets/usa-nigerian-leadership-hero.webp" variant="leadership" />
    <section className="inner-section section-shell leadership-heading"><p className="section-tag">BOARD OF DIRECTORS</p><h2>Guidance rooted in<br /><em>real experience.</em></h2><p className="lead-copy">Our leadership brings education, finance, governance, policy, and enterprise into one practical commitment to the country.</p></section>
    <section className="section-shell leader-grid">{leaders.map(([initials, name, role, education, experience, skills], index) => <motion.article className="leader-card" key={name as string} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}><div className="leader-initials">{initials}</div><div><p className="leader-number">DIRECTOR / {String(index + 1).padStart(2, "0")}</p><h3>{name}</h3><strong>{role}</strong><p className="leader-detail"><GraduationCap size={15} />{education}</p><p className="leader-detail"><BriefcaseBusiness size={15} />{experience}</p><div className="skills-row">{(skills as string[]).map(skill => <span key={skill}>{skill}</span>)}</div></div></motion.article>)}</section>
    <section className="faculty-section"><div className="section-shell"><div className="faculty-heading"><div><p className="section-tag section-tag--light">OUR EXPERTS</p><h2>Faculty with<br /><em>depth.</em></h2></div><p>Skilled people make skills practical. Our faculty network brings the insight and hands-on guidance learners can carry forward.</p></div><div className="faculty-grid">{faculty.map((person, index) => <div key={person}><span>{String(index + 1).padStart(2, "0")}</span><h3>{person}</h3><p>{index === 0 ? "Senior Faculty" : index === 1 ? "Accounting, ABU Zaria, Joint Tax Board" : index === 2 ? "Dual PhD, ex-TETFUND Director HR" : index === 3 ? "Senior Consultant" : index === 4 ? "Faculty Member" : "Senior Consultant"}</p></div>)}</div></div></section>
    <section className="section-shell ceo-message"><div className="ceo-identity"><span>MA</span><p>MUSA ABDULAZIZ ADABA<br /><small>MANAGING DIRECTOR / CEO</small></p></div><blockquote><Quote size={40} />“At Universal Skills Academy, we believe that every Nigerian has the potential to contribute meaningfully to our nation’s development. The Skill and Industrialize Nigeria Campaign is our commitment to turning Nigeria from a consuming nation into a producing nation.”</blockquote><div className="ceo-rule"><ShieldCheck size={18} /> A MESSAGE FOR A PRODUCTIVE FUTURE</div></section>
  </PageLayout>;
}
