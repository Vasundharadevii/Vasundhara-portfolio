import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import { skills } from '../data/resume'

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          index="04"
          label="Technical skills"
          id="skills-title"
          title={<>The tools I <em>build</em> with.</>}
          intro="Grouped by where they sit in a product — no percentages, just what I have worked with in my projects and coursework."
        />
        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal key={s.title} className="skill-group" delay={0.05 * (i % 3)}>
              <h3><span>{String(i + 1).padStart(2, '0')}</span>{s.title}</h3>
              <ul>
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
