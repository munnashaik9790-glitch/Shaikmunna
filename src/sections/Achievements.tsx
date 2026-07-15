import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { ACHIEVEMENTS } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { fadeUp, stagger } from "../animations/variants";

export function Achievements() {
  return (
    <section id="achievements" className="section-pad">
      <div className="container-px">
        <SectionHeading eyebrow="Achievements" title="Milestones & recognition" />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ACHIEVEMENTS.map((item) => (
            <motion.div key={item.title} variants={fadeUp} className="glass-card">
              <FiAward className="mb-3 text-2xl text-accent" />
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
