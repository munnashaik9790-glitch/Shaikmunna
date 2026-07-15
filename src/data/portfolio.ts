export interface NavLink {
  label: string;
  href: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  detail?: string;
  points: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
}

export interface Project {
  name: string;
  summary: string;
  features: string[];
  tech: string[];
  tag: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Achievement {
  title: string;
  detail: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export const PROFILE = {
  name: "Shaik Munna",
  role: "Software Developer | React.js & WordPress Specialist",
  location: "Bangalore, India",
  email: "munnashaik9790@gmail.com",
  github: "https://github.com/munnashaik9790-glitch",
  linkedin: "https://www.linkedin.com/in/shaik-munna",
  headline: "Transforming Ideas Into Modern Digital Experiences.",
  rotatingRoles: [
    "Software Developer",
    "React.js Specialist",
    "WordPress Expert",
    "Frontend Engineer",
    "Problem Solver",
  ],
  subHeading:
    "Building scalable applications, premium web experiences, and high-performance platforms through modern technologies.",
  summary:
    "Results-driven Software Developer with 5+ years of overall experience across React.js development, WordPress ecosystems, frontend engineering, website migration, cloud hosting, and performance optimization. Passionate about building scalable, high-performance digital products and continuously learning modern technologies.",
  about:
    "I enjoy creating scalable software solutions and visually appealing user experiences. My expertise spans frontend engineering, WordPress ecosystems, cloud hosting, migrations, and modern development workflows.",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "2016 – 2020",
    title: "B.Tech, Computer Science Engineering",
    org: "Sathyabama Institute of Science and Technology",
    detail: "CGPA: 7.0",
    points: ["Bachelor of Technology in Computer Science Engineering"],
  },
  {
    period: "Feb 2021 – Aug 2023",
    title: "Process Associate",
    org: "Arbot Analytics India",
    points: [
      "Business operations",
      "Process optimization",
      "Documentation",
      "Workflow improvements",
    ],
  },
  {
    period: "Oct 2023 – Present",
    title: "Software Developer",
    org: "Globus Soft Technologies",
    points: [
      "Leading development teams",
      "Building React applications",
      "WordPress development",
      "Website migration",
      "Cloud hosting",
      "Performance optimization",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap 5",
    ],
  },
  { category: "Backend", skills: ["Node.js", "PHP", "REST APIs"] },
  { category: "CMS", skills: ["WordPress", "WooCommerce"] },
  { category: "Database", skills: ["PostgreSQL"] },
  {
    category: "Hosting & DevOps",
    skills: [
      "Cloud Hosting",
      "DNS Management",
      "Production Deployments",
      "Website Migration",
    ],
  },
  {
    category: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "AI Development Tools",
      "Netlify",
      "cPanel",
      "FileZilla",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Globus Soft Technologies",
    role: "Software Developer",
    period: "Oct 2023 – Present",
    points: [
      "Led 15+ developers across projects",
      "Built scalable React applications",
      "Optimized performance by 30–40%",
      "Reduced development time by 25%",
      "Managed deployments and cloud hosting",
    ],
  },
  {
    company: "Arbot Analytics India",
    role: "Process Associate",
    period: "Feb 2021 – Aug 2023",
    points: [
      "Process management",
      "Documentation",
      "Workflow improvements",
      "Client support",
      "Data handling",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    name: "EMP Monitor",
    summary: "Real-time employee monitoring platform.",
    features: [
      "Employee activity tracking",
      "Performance monitoring",
      "Client collaboration",
      "Task management dashboards",
    ],
    tech: ["React.js", "Tailwind CSS", "Bootstrap"],
    tag: "Product",
  },
  {
    name: "Employee Field Tracking System",
    summary: "Field-force tracking with live location and geo-fencing.",
    features: [
      "GPS tracking",
      "Geo-fencing",
      "Admin dashboard",
      "Task assignment",
      "Analytics",
    ],
    tech: ["React.js", "Maps API"],
    tag: "Product",
  },
  {
    name: "Casino & Hotel Websites",
    summary: "High-conversion marketing sites for hospitality & gaming.",
    features: ["Premium UI", "Booking flows", "SEO optimized"],
    tech: ["WordPress", "WooCommerce"],
    tag: "Web",
  },
  {
    name: "Social Gaming Platforms",
    summary: "Engaging social gaming experiences with leaderboards.",
    features: ["Real-time interactions", "Leaderboards", "Responsive UI"],
    tech: ["React.js", "REST APIs"],
    tag: "Web",
  },
  {
    name: "E-Commerce Websites",
    summary: "Scalable storefronts with payments and inventory.",
    features: ["Product catalogs", "Cart & checkout", "Payment integration"],
    tech: ["WordPress", "WooCommerce"],
    tag: "E-Commerce",
  },
  {
    name: "News & Restaurant Portals",
    summary: "Content-rich portals with fast, responsive layouts.",
    features: ["CMS-driven content", "Menus & reservations", "SEO"],
    tech: ["WordPress", "PHP"],
    tag: "Web",
  },
];

export const STATS: Stat[] = [
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 15, suffix: "+", label: "Team Members Led" },
  { value: 40, suffix: "%", label: "Performance Boost" },
];

export const ACHIEVEMENTS: Achievement[] = [
  { title: "Top 1% in AIEEE 2016", detail: "National-level engineering entrance." },
  { title: "Top 5% in GRE 2020", detail: "Graduate Record Examination." },
  { title: "Scholarship Award Recipient", detail: "Recognized for academic merit." },
  {
    title: "B.Tech Thesis",
    detail: "Face Recognition Android Application.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Munna consistently delivers polished, high-performance frontends. His attention to detail and ownership stand out.",
    name: "Team Lead",
    title: "Globus Soft Technologies",
  },
  {
    quote:
      "Reliable, fast, and thoughtful. He migrated our site with zero downtime and improved load times dramatically.",
    name: "Product Manager",
    title: "Client Project",
  },
  {
    quote:
      "A strong React developer who cares about UX. Great collaborator and a genuine problem solver.",
    name: "Senior Engineer",
    title: "Peer Review",
  },
];
