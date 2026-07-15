import { useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '../utils/cn'

type MagneticButtonProps = {
  children: ReactNode
  href: string
  variant?: 'primary' | 'secondary' | 'ghost'
  download?: boolean
  target?: '_blank'
}

export const MagneticButton = ({
  children,
  href,
  variant = 'primary',
  download,
  target,
}: MagneticButtonProps) => {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 })

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.2)
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.2)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      className={cn('magnetic-button', `magnetic-button--${variant}`)}
      href={href}
      download={download}
      target={target}
      rel={target ? 'noreferrer' : undefined}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      <span>{children}</span>
    </motion.a>
  )
}
