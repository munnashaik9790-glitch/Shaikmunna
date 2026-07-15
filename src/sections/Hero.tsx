import { motion } from "framer-motion";
import {
  SiReact,
  SiWordpress,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiNextdotjs,
} from "react-icons/si";
import { FiArrowDown } from "react-icons/fi";
import { PROFILE } from "../data/portfolio";
import { useTypewriter } from "../hooks/useTypewriter";
import { MagneticButton } from "../components/MagneticButton";

const FLOATING = [
  { Icon: SiReact, className: "left-[8%] top-[24%]", delay: 0 },
  { Icon: SiWordpress, className: "right-[10%] top-[20%]", delay: 0.4 },
  { Icon: SiTailwindcss, className: "left-[14%] bottom-[22%]", delay: 0.8 },
  { Icon: SiJavascript, className: "right-[14%] bottom-[26%]", delay: 1.2 },
  { Icon: SiNodedotjs, className: "left-[46%] top-[12%]", delay: 1.6 },
  { Icon: SiNextdotjs, className: "right-[42%] bottom-[14%]", delay: 2 },
];

export function Hero() {
  const typed = useTypewriter(PROFILE.rotatingRoles);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {FLOATING.map(({ Icon, className, delay }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1 + delay }}
          className={`pointer-events-none absolute hidden text-4xl text-primary/40 md:block ${className}`}
        >
          <span className="inline-block animate-float" style={{ animationDelay: `${delay}s` }}>
            <Icon />
          </span>
        </motion.div>
      ))}

      <div className="container-px relative z-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="chip mx-auto mb-6"
        >
          <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
          Available for freelance & full-time
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-white sm:text-6xl md:text-7xl"
        >
          {PROFILE.headline.replace(/\.$/, "")}
          <span className="text-gradient">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-6 text-lg text-slate-400"
        >
          I&apos;m Shaik Munna —{" "}
          <span className="font-semibold text-primary">
            {typed}
            <span className="ml-0.5 animate-pulse">|</span>
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mx-auto mt-4 max-w-2xl text-slate-400"
        >
          {PROFILE.subHeading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#projects">View Projects</MagneticButton>
          <MagneticButton href="#contact" variant="outline">
            Contact Me
          </MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl text-primary"
      >
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
