import { motion } from "framer-motion";
import { SKILL_GROUPS } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { fadeUp, stagger } from "../animations/variants";

export function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          subtitle="A versatile toolkit spanning frontend, backend, CMS, databases, and DevOps."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_GROUPS.map((group) => (
            <motion.div key={group.category} variants={fadeUp} className="glass-card">
              <h3 className="mb-4 text-lg font-bold text-white">
                <span className="text-gradient">{group.category}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="chip transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
