import { motion, useScroll, useTransform } from 'framer-motion'

const particles = [
  ['8%', '18%', 5, 0.2],
  ['17%', '62%', 3, 0.45],
  ['34%', '30%', 4, 0.7],
  ['49%', '74%', 5, 0.1],
  ['65%', '16%', 3, 0.55],
  ['75%', '58%', 4, 0.3],
  ['89%', '27%', 5, 0.8],
  ['94%', '79%', 3, 0.4],
] as const

export const AmbientBackground = () => {
  const { scrollYProgress } = useScroll()
  const meshY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])

  return (
    <div className="ambient" aria-hidden="true">
      <motion.div className="ambient__mesh ambient__mesh--one" style={{ y: meshY }} />
      <motion.div className="ambient__mesh ambient__mesh--two" style={{ y: meshY }} />
      <div className="ambient__grid" />
      {particles.map(([left, top, size, delay]) => (
        <motion.span
          key={`${left}-${top}`}
          className="ambient__particle"
          style={{ left, top, width: size, height: size }}
          animate={{ y: [0, -22, 0], opacity: [0.25, 0.8, 0.25] }}
          transition={{ duration: 4 + delay * 2, delay, repeat: Infinity }}
        />
      ))}
    </div>
  )
}
