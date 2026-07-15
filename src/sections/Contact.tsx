import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import { PROFILE } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { validateContact, type ContactInput } from "../utils/validation";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (field: string, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const input: ContactInput = {
      name: values.name,
      email: values.email,
      message: values.message,
    };
    const result = validateContact(input);
    const nextErrors: Partial<Record<string, string>> = { ...result.errors };
    if (!values.subject.trim()) nextErrors.subject = "Subject is required";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValues(EMPTY);
      setSent(true);
    } else {
      setSent(false);
    }
  };

  const field = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition-colors focus:border-primary/60";

  return (
    <section id="contact" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          subtitle="Have a project or role in mind? Send a message and I'll get back to you."
        />
        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:col-span-2"
          >
            <h3 className="text-lg font-bold text-white">Get in touch</h3>
            <div className="mt-6 space-y-4 text-sm">
              <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 text-slate-300 hover:text-primary" data-cursor="hover">
                <FiMail className="text-primary" /> {PROFILE.email}
              </a>
              <p className="flex items-center gap-3 text-slate-300">
                <FiMapPin className="text-primary" /> {PROFILE.location}
              </p>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-primary" data-cursor="hover">
                <FiGithub className="text-primary" /> GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-primary" data-cursor="hover">
                <FiLinkedin className="text-primary" /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            noValidate
            aria-label="contact form"
            className="glass grid gap-4 p-8 md:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input className={field} placeholder="Name" value={values.name} onChange={(e) => update("name", e.target.value)} />
                {errors.name && <span role="alert" className="mt-1 block text-xs text-accent">{errors.name}</span>}
              </div>
              <div>
                <input className={field} placeholder="Email" value={values.email} onChange={(e) => update("email", e.target.value)} />
                {errors.email && <span role="alert" className="mt-1 block text-xs text-accent">{errors.email}</span>}
              </div>
            </div>
            <div>
              <input className={field} placeholder="Subject" value={values.subject} onChange={(e) => update("subject", e.target.value)} />
              {errors.subject && <span role="alert" className="mt-1 block text-xs text-accent">{errors.subject}</span>}
            </div>
            <div>
              <textarea className={`${field} min-h-32 resize-y`} placeholder="Message" value={values.message} onChange={(e) => update("message", e.target.value)} />
              {errors.message && <span role="alert" className="mt-1 block text-xs text-accent">{errors.message}</span>}
            </div>
            <button type="submit" className="btn-primary w-full" data-cursor="hover">
              <FiSend /> Send Message
            </button>
            {sent && (
              <p role="status" className="text-center text-sm text-primary">
                Thanks for reaching out! I&apos;ll reply soon.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
