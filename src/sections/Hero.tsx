import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { gsap } from 'gsap'
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiMessageCircle,
} from 'react-icons/fi'
import { SiReact, SiTailwindcss, SiWordpress } from 'react-icons/si'
import { MagneticButton } from '../components/MagneticButton'
import { rotatingRoles } from '../data/portfolio'

export const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const pointerX = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 })
  const pointerY = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 })

  useEffect(() => {
    const interval = window.setInterval(
      () => setRoleIndex((index) => (index + 1) % rotatingRoles.length),
      2200,
    )
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!titleRef.current) return
    const words = titleRef.current.querySelectorAll('span')
    gsap.fromTo(
      words,
      { y: 90, opacity: 0, rotateX: -50 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.15,
        stagger: 0.08,
        ease: 'power4.out',
        delay: 1.25,
      },
    )
  }, [])

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    pointerX.set((event.clientX / window.innerWidth - 0.5) * 28)
    pointerY.set((event.clientY / window.innerHeight - 0.5) * 28)
  }

  return (
    <section id="home" className="hero" onPointerMove={handlePointerMove}>
      <div className="hero__orb hero__orb--one" />
      <div className="hero__orb hero__orb--two" />
      <motion.div
        className="hero__tech hero__tech--react"
        style={{ x: pointerX, y: pointerY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <SiReact />
      </motion.div>
      <motion.div
        className="hero__tech hero__tech--wordpress"
        style={{ x: pointerX, y: pointerY }}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <SiWordpress />
      </motion.div>
      <motion.div
        className="hero__tech hero__tech--tailwind"
        style={{ x: pointerX, y: pointerY }}
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity }}
      >
        <SiTailwindcss />
      </motion.div>

      <div className="hero__content section-shell">
        <motion.div
          className="hero__status"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25 }}
        >
          <span />
          Bangalore, India · Open to ambitious work
        </motion.div>
        <h1 ref={titleRef}>
          <span>Transforming</span>{' '}
          <span className="text-gradient">Ideas</span>
          <br />
          <span>Into Modern Digital</span>
          <br />
          <span>Experiences.</span>
        </h1>
        <div className="hero__lower">
          <motion.div
            className="hero__intro"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.75 }}
          >
            <p>
              Building scalable applications, premium web experiences, and
              high-performance platforms through modern technologies.
            </p>
            <div className="hero__role">
              <span>Currently shaping</span>
              <motion.strong
                key={rotatingRoles[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {rotatingRoles[roleIndex]}
              </motion.strong>
            </div>
          </motion.div>
          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.85, duration: 0.75 }}
          >
            <MagneticButton href="#projects">
              View projects <FiArrowUpRight />
            </MagneticButton>
            <MagneticButton
              href="/shaik-munna-resume.pdf"
              variant="secondary"
              download
            >
              Resume <FiDownload />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Contact <FiMessageCircle />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
      <a className="hero__scroll" href="#about" aria-label="Scroll to about">
        <span>Scroll to explore</span>
        <FiArrowDown />
      </a>
    </section>
  )
}
