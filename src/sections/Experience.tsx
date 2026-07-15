import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { EXPERIENCE } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-px">
        <SectionHeading eyebrow="Experience" title="Where I've made an impact" />
        <div className="grid gap-6 md:grid-cols-2">
          {EXPERIENCE.map((item, i) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                  <FiBriefcase />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">{item.role}</h3>
                  <p className="text-sm text-slate-400">{item.company}</p>
                </div>
              </div>
              <p className="mb-4 text-sm font-semibold text-accent">{item.period}</p>
              <ul className="space-y-2 text-sm text-slate-300">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
