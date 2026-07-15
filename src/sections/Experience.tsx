import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { experiences } from '../data/portfolio'

export const Experience = () => (
  <section id="experience" className="section">
    <div className="section-shell">
      <SectionTitle
        eyebrow="03 / Experience"
        title="Ownership beyond the code."
        description="Building interfaces is one part of the work. Leading people, improving systems, and shipping reliably complete the picture."
      />
      <div className="experience-list">
        {experiences.map((experience, index) => (
          <Reveal key={experience.company} delay={index * 0.1}>
            <motion.article
              className="experience-card glass-card"
              whileHover={{ borderColor: 'rgba(0,245,255,.35)' }}
            >
              <div className="experience-card__meta">
                <span>{experience.number}</span>
                <div>
                  <p>{experience.period}</p>
                  <h3>{experience.company}</h3>
                  <h4>{experience.role}</h4>
                </div>
              </div>
              <ul>
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>
                    <FiCheck />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)
