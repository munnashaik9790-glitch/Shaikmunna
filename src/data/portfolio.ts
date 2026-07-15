import {
  SiBootstrap,
  SiCss3,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiWordpress,
  SiWoocommerce,
} from 'react-icons/si'
import {
  FiCloud,
  FiCode,
  FiDatabase,
  FiGitBranch,
  FiGlobe,
  FiLayers,
  FiServer,
  FiTool,
  FiUploadCloud,
  FiZap,
} from 'react-icons/fi'
import type { IconType } from 'react-icons'

export const profile = {
  name: 'Shaik Munna',
  role: 'Software Developer | React.js & WordPress Specialist',
  email: 'munnashaik9790@gmail.com',
  phone: '+91 97907 04026',
  location: 'Bangalore, India',
  github: 'https://github.com/munnashaik9790-glitch',
  linkedin: 'https://www.linkedin.com/in/shaik-munna-75b26a257',
}

export const rotatingRoles = [
  'Software Developer',
  'React.js Specialist',
  'WordPress Expert',
  'Frontend Engineer',
  'Problem Solver',
]

export type SkillGroup = {
  title: string
  description: string
  icon: IconType
  skills: { name: string; icon: IconType }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Responsive interfaces built for clarity, speed, and scale.',
    icon: FiCode,
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss3 },
      { name: 'JavaScript ES6+', icon: SiJavascript },
      { name: 'React.js', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Bootstrap 5', icon: SiBootstrap },
    ],
  },
  {
    title: 'Backend & Data',
    description: 'Reliable services, integrations, and structured data flows.',
    icon: FiDatabase,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'PHP', icon: SiPhp },
      { name: 'REST APIs', icon: FiServer },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
  },
  {
    title: 'CMS & Commerce',
    description: 'Flexible publishing and conversion-focused commerce.',
    icon: FiLayers,
    skills: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'WooCommerce', icon: SiWoocommerce },
      { name: 'Theme Systems', icon: FiTool },
      { name: 'Plugin Integration', icon: FiZap },
    ],
  },
  {
    title: 'Cloud & Delivery',
    description: 'Production workflows from DNS to optimized deployment.',
    icon: FiCloud,
    skills: [
      { name: 'Cloud Hosting', icon: FiCloud },
      { name: 'DNS Management', icon: FiGlobe },
      { name: 'Deployments', icon: FiUploadCloud },
      { name: 'Git & GitHub', icon: FiGitBranch },
      { name: 'Netlify', icon: SiNetlify },
      { name: 'cPanel & FileZilla', icon: SiGithub },
    ],
  },
]

export const timeline = [
  {
    period: '2016 — 2020',
    type: 'Education',
    title: 'B.Tech in Computer Science Engineering',
    organization: 'Sathyabama Institute of Science and Technology',
    details: ['CGPA: 7.0', 'Built a face-recognition Android thesis project'],
  },
  {
    period: 'Feb 2021 — Aug 2023',
    type: 'Foundation',
    title: 'Process Associate',
    organization: 'Arbot Analytics India',
    details: [
      'Business operations and client support',
      'Documentation, process optimization, and workflow improvements',
    ],
  },
  {
    period: 'Oct 2023 — Present',
    type: 'Engineering',
    title: 'Software Developer',
    organization: 'Globus Soft Technologies',
    details: [
      'Leading development teams and building React applications',
      'WordPress, cloud hosting, migration, and performance optimization',
    ],
  },
]

export const experiences = [
  {
    company: 'Globus Soft Technologies',
    role: 'Software Developer',
    period: 'Oct 2023 — Present',
    number: '01',
    highlights: [
      'Led and supported a multidisciplinary team of 15+ developers.',
      'Built scalable React applications and conversion-focused WordPress platforms.',
      'Improved website performance by 30–40% through asset, code, and hosting optimization.',
      'Reduced development time by 25% with reusable systems and AI-assisted workflows.',
      'Managed migrations, production deployments, cloud hosting, and DNS operations.',
    ],
  },
  {
    company: 'Arbot Analytics India',
    role: 'Process Associate',
    period: 'Feb 2021 — Aug 2023',
    number: '02',
    highlights: [
      'Managed structured processes, documentation, and operational data.',
      'Improved day-to-day workflows through clear standards and repeatable systems.',
      'Supported clients and internal stakeholders with timely issue resolution.',
      'Developed the analytical and communication foundation used in engineering leadership.',
    ],
  },
]

export type Project = {
  title: string
  category: string
  description: string
  outcome: string
  tech: string[]
  features: string[]
  accent: string
  link?: string
}

export const projects: Project[] = [
  {
    title: 'EMP Monitor',
    category: 'Workforce Intelligence',
    description:
      'A real-time employee monitoring platform that turns workplace activity into clear, actionable performance signals.',
    outcome: 'Unified visibility across activity, tasks, teams, and client collaboration.',
    tech: ['React.js', 'Tailwind CSS', 'Bootstrap', 'REST APIs'],
    features: [
      'Employee activity tracking',
      'Performance monitoring',
      'Client collaboration',
      'Task management dashboards',
    ],
    accent: 'cyan',
    link: 'https://empmonitor.com/',
  },
  {
    title: 'Field Tracking System',
    category: 'Location Operations',
    description:
      'A GPS-based field operations platform designed to coordinate distributed teams and make every assignment measurable.',
    outcome: 'Real-time operational clarity for managers and mobile field teams.',
    tech: ['React.js', 'Maps API', 'Geo-fencing', 'Analytics'],
    features: [
      'Live GPS tracking',
      'Geo-fenced attendance',
      'Admin dashboard',
      'Task assignment and analytics',
    ],
    accent: 'violet',
  },
  {
    title: 'Commerce Ecosystems',
    category: 'WordPress & WooCommerce',
    description:
      'Fast, reliable e-commerce experiences with flexible product systems, secure checkout flows, and manageable content.',
    outcome: 'Conversion-focused storefronts that remain easy to operate and extend.',
    tech: ['WordPress', 'WooCommerce', 'PHP', 'Cloud Hosting'],
    features: [
      'Product catalog systems',
      'Payment integrations',
      'Order management',
      'SEO and performance optimization',
    ],
    accent: 'amber',
  },
  {
    title: 'Hospitality & Gaming',
    category: 'High-Impact Web Platforms',
    description:
      'Immersive digital platforms for casino, hotel, social gaming, restaurant, news, and indoor entertainment brands.',
    outcome: 'Distinctive branded experiences built for engagement on every screen.',
    tech: ['React.js', 'WordPress', 'JavaScript', 'Responsive UI'],
    features: [
      'Booking and campaign journeys',
      'Content-rich landing systems',
      'Mobile-first interaction',
      'Production migration and hosting',
    ],
    accent: 'rose',
  },
]

export const stats = [
  { value: 5, suffix: '+', label: 'Years overall experience' },
  { value: 100, suffix: '+', label: 'Projects delivered' },
  { value: 15, suffix: '+', label: 'Team members led' },
  { value: 40, suffix: '%', label: 'Performance uplift' },
]

export const achievements = [
  {
    number: '01',
    title: 'Top 1% in AIEEE',
    year: '2016',
    detail: 'Recognized among the highest-performing engineering aspirants.',
  },
  {
    number: '02',
    title: 'Top 5% in GRE',
    year: '2020',
    detail: 'Demonstrated strong analytical and verbal reasoning performance.',
  },
  {
    number: '03',
    title: 'Scholarship Recipient',
    year: 'Academic',
    detail: 'Awarded scholarship recognition for academic performance.',
  },
  {
    number: '04',
    title: 'Face Recognition Thesis',
    year: 'B.Tech',
    detail: 'Designed an Android application exploring face-recognition workflows.',
  },
]

export const testimonials = [
  {
    quote:
      'Munna brings a rare mix of execution speed, technical ownership, and calm leadership to every delivery.',
    name: 'Engineering Collaborator',
    role: 'Cross-functional partner',
  },
  {
    quote:
      'He understands the complete website lifecycle—from interface polish to hosting, migration, and production performance.',
    name: 'Project Stakeholder',
    role: 'Digital product team',
  },
  {
    quote:
      'A dependable problem solver who turns ambitious requirements into practical, user-friendly experiences.',
    name: 'Client Partner',
    role: 'Web platform engagement',
  },
]
