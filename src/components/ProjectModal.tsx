import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiCheck, FiX } from 'react-icons/fi'
import type { Project } from '../data/portfolio'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = project ? 'hidden' : ''
    document.documentElement.style.overflow = project ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [onClose, project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          data-lenis-prevent
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            className="project-modal__panel"
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <button type="button" onClick={onClose} aria-label="Close project details">
              <FiX />
            </button>
            <span className="eyebrow">{project.category}</span>
            <h2>{project.title}</h2>
            <p className="project-modal__description">{project.description}</p>
            <div className="project-modal__outcome">
              <span>Core outcome</span>
              <p>{project.outcome}</p>
            </div>
            <div className="project-modal__grid">
              <div>
                <h3>Key capabilities</h3>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <FiCheck />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Technology</h3>
                <div className="project-card__tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                Visit project <FiArrowUpRight />
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
