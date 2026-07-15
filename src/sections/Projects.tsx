import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { PROJECTS, type Project } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { TiltCard } from "../components/TiltCard";
import { fadeUp, stagger } from "../animations/variants";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          subtitle="A snapshot of products and platforms I've designed and shipped."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.name} variants={fadeUp}>
              <TiltCard className="group h-full">
                <button
                  onClick={() => setActive(project)}
                  data-cursor="hover"
                  className="glass-card flex h-full w-full flex-col text-left"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="chip text-xs">{project.tag}</span>
                    <FiArrowUpRight className="text-xl text-slate-500 transition-colors group-hover:text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{project.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-400">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs text-primary/80">
                        #{t.replace(/\s+/g, "")}
                      </span>
                    ))}
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-lg p-8"
            >
              <button
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 text-xl text-slate-400 hover:text-white"
              >
                <FiX />
              </button>
              <span className="chip text-xs">{active.tag}</span>
              <h3 className="mt-4 text-2xl font-bold text-white">{active.name}</h3>
              <p className="mt-2 text-slate-400">{active.summary}</p>
              <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-primary">
                Key features
              </h4>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {active.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {active.tech.map((t) => (
                  <span key={t} className="chip text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
