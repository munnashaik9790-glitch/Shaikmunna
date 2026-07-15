import { motion } from 'framer-motion'
import { FiAward, FiArrowUpRight } from 'react-icons/fi'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { achievements } from '../data/portfolio'

export const Achievements = () => (
  <section className="section">
    <div className="section-shell">
      <SectionTitle
        eyebrow="06 / Milestones"
        title="Curiosity backed by consistent effort."
        description="Academic recognition and technical exploration established the learning mindset that continues to drive every project."
      />
      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <Reveal key={achievement.title} delay={index * 0.07}>
            <motion.article
              className="achievement-card"
              whileHover={{ y: -7 }}
            >
              <div className="achievement-card__top">
                <span>{achievement.number}</span>
                <FiArrowUpRight />
              </div>
              <FiAward className="achievement-card__icon" />
              <p>{achievement.year}</p>
              <h3>{achievement.title}</h3>
              <div className="achievement-card__detail">{achievement.detail}</div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)
