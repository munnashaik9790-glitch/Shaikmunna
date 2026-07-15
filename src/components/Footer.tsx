import { FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile } from '../data/portfolio'

export const Footer = () => (
  <footer className="footer">
    <div className="section-shell footer__inner">
      <a className="footer__brand" href="#home">
        S<span>M</span>
      </a>
      <p>© {new Date().getFullYear()} Shaik Munna. Built with intention.</p>
      <div>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <FiGithub />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FiLinkedin />
        </a>
        <a href="#home" aria-label="Back to top">
          <FiArrowUp />
        </a>
      </div>
    </div>
  </footer>
)
