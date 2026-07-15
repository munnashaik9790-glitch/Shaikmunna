import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false)
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 })
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    setEnabled(finePointer.matches)

    const move = (event: PointerEvent) => {
      x.set(event.clientX - 10)
      y.set(event.clientY - 10)
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!enabled) return null

  return <motion.div className="custom-cursor" style={{ x, y }} />
}
