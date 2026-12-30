import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeader
          index="03"
          label="Selected work"
          id="work-title"
          title={<>AI systems and <em>full-stack</em> builds.</>}
        />
        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={0.05 * (i % 2)}>
              <ProjectCard project={p} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
