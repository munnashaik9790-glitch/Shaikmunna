import { AnimatePresence, motion } from 'framer-motion'

type LoaderProps = {
  visible: boolean
}

export const Loader = ({ visible }: LoaderProps) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        className="loader"
        initial={{ opacity: 1 }}
        exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      >
        <motion.div
          className="loader__mark"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          SM
        </motion.div>
        <div className="loader__track">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.25, ease: 'easeInOut' }}
          />
        </div>
        <p>Designing the experience</p>
      </motion.div>
    )}
  </AnimatePresence>
)
