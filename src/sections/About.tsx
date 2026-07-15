import { motion } from "framer-motion";
import { FiCode, FiCloud, FiZap, FiLayers } from "react-icons/fi";
import { PROFILE } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { fadeUp, stagger } from "../animations/variants";

const HIGHLIGHTS = [
  { Icon: FiCode, title: "Frontend Engineering", text: "React.js, Next.js & modern UI." },
  { Icon: FiLayers, title: "WordPress Ecosystems", text: "WooCommerce & custom themes." },
  { Icon: FiCloud, title: "Cloud & Hosting", text: "Migrations & deployments." },
  { Icon: FiZap, title: "Performance", text: "30–40% faster experiences." },
];

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-px">
        <SectionHeading eyebrow="About Me" title="Crafting digital experiences" />
        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:col-span-3"
          >
            <p className="text-lg leading-relaxed text-slate-300">{PROFILE.about}</p>
            <p className="mt-4 leading-relaxed text-slate-400">{PROFILE.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="chip">📍 {PROFILE.location}</span>
              <span className="chip">💼 5+ years experience</span>
              <span className="chip">⚡ React & WordPress</span>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 md:col-span-2"
          >
            {HIGHLIGHTS.map(({ Icon, title, text }) => (
              <motion.div key={title} variants={fadeUp} className="glass-card">
                <Icon className="mb-3 text-2xl text-primary" />
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
