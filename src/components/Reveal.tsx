import { motion, type HTMLMotionProps } from 'framer-motion'
import { reveal } from '../animations/motion'

type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number
}

export const Reveal = ({ children, delay = 0, ...props }: RevealProps) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.18 }}
    variants={reveal}
    transition={{ delay }}
    {...props}
  >
    {children}
  </motion.div>
)
