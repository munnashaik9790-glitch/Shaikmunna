import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi'
import { MagneticButton } from '../components/MagneticButton'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/portfolio'

export const Contact = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(data.get('subject')))
    const body = encodeURIComponent(
      `Hi Munna,\n\n${String(data.get('message'))}\n\nFrom: ${String(data.get('name'))}\nEmail: ${String(data.get('email'))}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-shell">
        <Reveal className="contact-heading">
          <span className="eyebrow">08 / Contact</span>
          <h2>
            Have an ambitious idea?
            <br />
            <span className="text-gradient">Let&apos;s make it real.</span>
          </h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-details">
            <p>
              I&apos;m open to high-impact frontend, React, WordPress, and
              digital platform opportunities. Tell me what you&apos;re building.
            </p>
            <div className="contact-details__links">
              <a href={`mailto:${profile.email}`}>
                <FiMail />
                <span>
                  Email
                  <strong>{profile.email}</strong>
                </span>
                <FiArrowUpRight />
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                <FiPhone />
                <span>
                  Phone
                  <strong>{profile.phone}</strong>
                </span>
                <FiArrowUpRight />
              </a>
              <div>
                <FiMapPin />
                <span>
                  Location
                  <strong>{profile.location}</strong>
                </span>
              </div>
            </div>
            <div className="contact-socials">
              <MagneticButton href={profile.github} variant="secondary" target="_blank">
                <FiGithub /> GitHub
              </MagneticButton>
              <MagneticButton href={profile.linkedin} variant="secondary" target="_blank">
                <FiLinkedin /> LinkedIn
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.form
              className="contact-form glass-card"
              onSubmit={handleSubmit}
              whileHover={{ borderColor: 'rgba(0,245,255,.25)' }}
            >
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input name="name" type="text" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                  />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input
                  name="subject"
                  type="text"
                  placeholder="What would you like to build?"
                  required
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Share the opportunity, challenge, or idea..."
                  required
                />
              </label>
              <button type="submit">
                {sent ? 'Opening your email app' : 'Send message'}
                <FiSend />
              </button>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
