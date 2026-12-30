import { Link } from 'react-router-dom'
import Diagram from './Diagram'
import { ArrowRight, ArrowUpRight, GitHub } from './Icons'

export default function ProjectCard({ project, index }) {
  const cover = project.images?.[0]
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className="project-media" tabIndex={-1} aria-hidden="true">
        {cover ? (
          <img src={cover.src} alt="" width="1400" height="875" loading="lazy" decoding="async" />
        ) : (
          <Diagram steps={project.diagram} title={project.title} />
        )}
      </Link>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-num">{String(index).padStart(2, '0')}</span>
          <span className="project-kinds">{project.kind.join(' · ')}</span>
        </div>
        <h3 className="project-title">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="project-tagline">{project.tagline}</p>

        <ul className="tags" aria-label="Technologies">
          {project.stack.slice(0, 6).map((t) => <li key={t}>{t}</li>)}
        </ul>

        <div className="project-links">
          <Link to={`/projects/${project.slug}`} className="text-link">
            Details <ArrowRight />
          </Link>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="text-link">
              Live <ArrowUpRight />
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer" className="text-link">
              <GitHub /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
