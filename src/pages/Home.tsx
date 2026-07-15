import { About } from '../sections/About'
import { Achievements } from '../sections/Achievements'
import { Contact } from '../sections/Contact'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Skills } from '../sections/Skills'
import { Stats } from '../sections/Stats'
import { Testimonials } from '../sections/Testimonials'
import { Timeline } from '../sections/Timeline'

export const Home = () => (
  <main>
    <Hero />
    <About />
    <Timeline />
    <Experience />
    <Projects />
    <Stats />
    <Skills />
    <Achievements />
    <Testimonials />
    <Contact />
  </main>
)
