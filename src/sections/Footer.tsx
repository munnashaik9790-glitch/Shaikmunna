import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { PROFILE } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-px flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {PROFILE.name}. Built with React & Tailwind.
        </p>
        <div className="flex items-center gap-5 text-lg text-slate-400">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary" data-cursor="hover">
            <FiGithub />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary" data-cursor="hover">
            <FiLinkedin />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="hover:text-primary" data-cursor="hover">
            <FiMail />
          </a>
          <a href="#home" aria-label="Back to top" className="hover:text-primary" data-cursor="hover">
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
