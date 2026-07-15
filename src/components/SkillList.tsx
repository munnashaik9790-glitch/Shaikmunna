import { pluralize, slugify } from "../utils/format";

interface SkillListProps {
  skills: string[];
}

export function SkillList({ skills }: SkillListProps) {
  if (skills.length === 0) {
    return <p className="skill-list-empty">No skills to show yet.</p>;
  }

  return (
    <section className="skill-list">
      <h2>{pluralize(skills.length, "Skill")}</h2>
      <ul>
        {skills.map((skill) => (
          <li key={slugify(skill)} data-testid={`skill-${slugify(skill)}`}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
