import { motion } from 'framer-motion'
import { FiArrowUpRight, FiLayers, FiTarget, FiZap } from 'react-icons/fi'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'

const principles = [
  {
    icon: FiLayers,
    title: 'Scalable by design',
    text: 'Reusable systems that stay clear as products and teams grow.',
  },
  {
    icon: FiZap,
    title: 'Performance-minded',
    text: 'Fast experiences engineered across code, assets, and hosting.',
  },
  {
    icon: FiTarget,
    title: 'Outcome focused',
    text: 'Every design and technical decision supports a real business goal.',
  },
]

export const About = () => (
  <section id="about" className="section section--about">
    <div className="section-shell">
      <SectionTitle
        eyebrow="01 / About"
        title="Engineering with purpose. Designing with taste."
        description="More than five years across operations and software have shaped a practical, people-aware approach to digital product delivery."
      />
      <div className="about-grid">
        <Reveal className="about-copy">
          <p className="about-copy__lead">
            I enjoy creating scalable software solutions and visually
            compelling user experiences.
          </p>
          <p>
            My expertise spans frontend engineering, WordPress ecosystems,
            cloud hosting, migrations, performance, and modern AI-assisted
            development workflows. I care about the entire journey—from the
            first interaction to a confident production launch.
          </p>
          <a href="#contact">
            Let&apos;s build what&apos;s next <FiArrowUpRight />
          </a>
        </Reveal>
        <div className="about-principles">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            return (
              <Reveal key={principle.title} delay={index * 0.08}>
                <motion.article
                  className="principle-card glass-card"
                  whileHover={{ y: -8 }}
                >
                  <span className="principle-card__number">0{index + 1}</span>
                  <Icon />
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  </section>
)
