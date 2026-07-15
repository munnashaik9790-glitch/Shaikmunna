import { useCallback, useRef, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiMaximize2 } from 'react-icons/fi'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { projects, type Project } from '../data/portfolio'

const ProjectCard = ({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: (project: Project) => void
}) => {
  const ref = useRef<HTMLElement>(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    setRotate({ x: y * -7, y: x * 7 })
  }

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <motion.article
        ref={ref}
        className={`project-card project-card--${project.accent}`}
        style={{ transformPerspective: 1000 }}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        onMouseMove={handleMove}
        onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      >
        <div className="project-card__visual">
          <span className="project-card__index">0{index + 1}</span>
          <div className="project-card__rings">
            <span />
            <span />
            <span />
          </div>
          <div className="project-card__window">
            <div className="project-card__window-bar">
              <i />
              <i />
              <i />
            </div>
            <div className="project-card__window-content">
              <span />
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
        <div className="project-card__content">
          <div className="project-card__topline">
            <span>{project.category}</span>
            <FiArrowUpRight />
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="project-card__tags">
            {project.tech.slice(0, 3).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <button type="button" onClick={() => onOpen(project)}>
            Explore case study <FiMaximize2 />
          </button>
        </div>
      </motion.article>
    </Reveal>
  )
}

export const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null)
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" className="section section--projects">
      <div className="section-shell">
        <SectionTitle
          eyebrow="04 / Selected work"
          title="Platforms built to perform in the real world."
          description="A selection of product, operations, commerce, and immersive web experiences shaped around measurable outcomes."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  )
}
