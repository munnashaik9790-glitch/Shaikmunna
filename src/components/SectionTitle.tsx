import { Reveal } from './Reveal'

type SectionTitleProps = {
  eyebrow: string
  title: string
  description?: string
}

export const SectionTitle = ({
  eyebrow,
  title,
  description,
}: SectionTitleProps) => (
  <Reveal className="section-heading">
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
    {description && <p>{description}</p>}
  </Reveal>
)
