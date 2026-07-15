import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { timeline } from '../data/portfolio'

export const Timeline = () => (
  <section className="section">
    <div className="section-shell">
      <SectionTitle
        eyebrow="02 / Journey"
        title="A career built layer by layer."
        description="The path from analytical operations to technical leadership created a rare blend of structure, empathy, and execution."
      />
      <div className="timeline">
        <div className="timeline__line" />
        {timeline.map((item, index) => (
          <Reveal key={item.period} delay={index * 0.08}>
            <motion.article
              className="timeline-item"
              whileHover={{ x: 8 }}
              transition={{ type: 'spring', stiffness: 220 }}
            >
              <div className="timeline-item__dot" />
              <div className="timeline-item__period">{item.period}</div>
              <div className="timeline-item__body">
                <span>{item.type}</span>
                <h3>{item.title}</h3>
                <h4>{item.organization}</h4>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
              <FiArrowUpRight />
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)
