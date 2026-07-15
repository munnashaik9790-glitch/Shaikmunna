import { motion } from 'framer-motion'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { skillGroups } from '../data/portfolio'

export const Skills = () => (
  <section id="skills" className="section">
    <div className="section-shell">
      <SectionTitle
        eyebrow="05 / Capabilities"
        title="A versatile toolkit. One coherent standard."
        description="Technology choices change. The focus on performance, maintainability, and user experience does not."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const GroupIcon = group.icon
          return (
            <Reveal key={group.title} delay={index * 0.07}>
              <motion.article
                className="skill-card glass-card"
                whileHover={{ y: -8 }}
              >
                <div className="skill-card__header">
                  <GroupIcon />
                  <span>0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-card__list">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon
                    return (
                      <div key={skill.name}>
                        <Icon />
                        <span>{skill.name}</span>
                      </div>
                    )
                  })}
                </div>
              </motion.article>
            </Reveal>
          )
        })}
      </div>
    </div>
  </section>
)
