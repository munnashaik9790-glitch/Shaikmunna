import { motion } from "framer-motion";
import { TIMELINE } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";

export function Timeline() {
  return (
    <section id="journey" className="section-pad">
      <div className="container-px">
        <SectionHeading eyebrow="Background" title="My journey so far" />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent sm:left-1/2" />
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative mb-10 pl-12 sm:w-1/2 sm:pl-0 ${
                i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:ml-auto sm:pl-12"
              }`}
            >
              <span
                className={`absolute top-2 h-3 w-3 rounded-full bg-primary shadow-glow left-[10px] sm:left-auto ${
                  i % 2 === 0 ? "sm:-right-[6px]" : "sm:-left-[6px]"
                }`}
              />
              <div className="glass-card">
                <p className="text-sm font-semibold text-primary">{item.period}</p>
                <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-slate-400">{item.org}</p>
                {item.detail && <p className="mt-1 text-sm text-accent">{item.detail}</p>}
                <ul className="mt-3 space-y-1 text-sm text-slate-400">
                  {item.points.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
