import { ContactForm } from "./components/ContactForm";
import { Counter } from "./components/Counter";
import { SkillList } from "./components/SkillList";
import { ContactInput } from "./utils/validation";

const SKILLS = [
  "React.js",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Bootstrap",
  "Redux",
  "Responsive Web Design",
  "Git & GitHub",
  "WordPress",
  "Elementor",
  "WooCommerce",
  "Node.js (Basic)",
  "Express.js (Basic)",
  "MongoDB (Basic)",
];

export default function App() {
  const handleContact = (input: ContactInput) => {
    console.log("Contact submitted", input);
  };

  return (
    <main className="app">
      <header>
        <h1>Shaik Munna</h1>
        <p>Frontend Developer with 2.9+ years of experience.</p>
      </header>
      <SkillList skills={SKILLS} />
      <Counter initial={0} min={0} max={10} />
      <ContactForm onSubmit={handleContact} />
    </main>
  );
}
