import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { STATS, type Stat } from "../data/portfolio";
import { useCountUp } from "../hooks/useCountUp";

function StatCard({ stat, active }: { stat: Stat; active: boolean }) {
  const value = useCountUp(stat.value, active);
  return (
    <div className="glass-card text-center">
      <p className="text-4xl font-bold text-gradient sm:text-5xl">
        {value}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-pad">
      <div className="container-px" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} active={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
