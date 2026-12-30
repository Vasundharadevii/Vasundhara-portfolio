import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Diagram from '../components/Diagram'
import { Screenshot, Lightbox } from '../components/Gallery'
import useLightbox from '../hooks/useLightbox'
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHub } from '../components/Icons'
import { allProjects } from '../data/projects'
import useDocumentTitle from '../hooks/useDocumentTitle'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const idx = allProjects.findIndex((p) => p.slug === slug)
  const p = allProjects[idx]
  const lb = useLightbox()
  useDocumentTitle(p?.title, p?.tagline)

  if (!p) return <NotFound />
  const next = allProjects[(idx + 1) % allProjects.length]
  const isCrickBid = p.slug === 'crickbid'

  return (
    <article className="detail">
      <header className={`detail-hero ${isCrickBid ? 'is-dark' : ''}`}>
        <div className="container">
          <Link to={isCrickBid ? '/#crickbid' : '/#work'} className="back-link"><ArrowLeft /> Back to portfolio</Link>
          <Reveal>
            <p className="detail-kind">
              {isCrickBid ? 'Featured product · Real client' : p.kind.join(' · ')}
            </p>
            <h1 className="detail-title">
              {p.title}
              {p.altTitle && <span className="detail-alt"> / {p.altTitle}</span>}
            </h1>
            <p className="detail-tagline">{p.tagline}</p>
            <div className="detail-actions">
              {p.links.live && (
                <a className={`btn ${isCrickBid ? 'btn-light' : 'btn-primary'}`} href={p.links.live} target="_blank" rel="noreferrer">
                  Visit live site <ArrowUpRight />
                </a>
              )}
              {p.links.github && (
                <a className={`btn ${isCrickBid ? 'btn-ghost-light' : 'btn-outline'}`} href={p.links.github} target="_blank" rel="noreferrer">
                  <GitHub /> View source
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </header>

      <div className="container detail-body">
        {p.images?.length ? (
          <section aria-label="Screenshots" className="detail-gallery">
            {p.images.map((img, i) => (
              <Reveal key={img.src} delay={0.05 * i}>
                <Screenshot image={img} onOpen={() => lb.open(i)} eager={i === 0} />
              </Reveal>
            ))}
            {p.imageNote && <p className="detail-note">{p.imageNote}</p>}
          </section>
        ) : (
          <Reveal className="detail-diagram">
            <Diagram steps={p.diagram} title={p.title} />
          </Reveal>
        )}

        <div className="detail-columns">
          <div className="detail-main">
            {isCrickBid ? (
              <>
                <Reveal as="section">
                  <h2>The brief</h2>
                  <p>{p.brief}</p>
                  <p><strong>Client:</strong> {p.client}.</p>
                </Reveal>
                <Reveal as="section">
                  <h2>Working with the client</h2>
                  <ol className="detail-steps">
                    {p.process.map((s) => (
                      <li key={s.title}><strong>{s.title}.</strong> {s.text}</li>
                    ))}
                  </ol>
                </Reveal>
                <Reveal as="section">
                  <h2>Features</h2>
                  <ul className="detail-features">
                    {p.features.map((f) => (
                      <li key={f.title}><strong>{f.title}</strong><span>{f.text}</span></li>
                    ))}
                  </ul>
                </Reveal>
              </>
            ) : (
              <>
                <Reveal as="section">
                  <h2>Overview</h2>
                  <p>{p.overview}</p>
                </Reveal>
                <Reveal as="section">
                  <h2>The problem</h2>
                  <p>{p.problem}</p>
                </Reveal>
              </>
            )}
            <Reveal as="section">
              <h2>My contribution</h2>
              <ul className="detail-list">
                {p.contributions.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Reveal>
          </div>

          <aside className="detail-aside">
            <Reveal>
              <h2 className="aside-title">Technology</h2>
              <ul className="tags">
                {p.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Reveal>
          </aside>
        </div>

        <Link to={`/projects/${next.slug}`} className="next-project">
          <span>Next project</span>
          <strong>{next.title} <ArrowRight /></strong>
        </Link>
      </div>

      {lb.index !== null && (
        <Lightbox images={p.images} index={lb.index} onClose={lb.close} onIndex={lb.setIndex} />
      )}
    </article>
  )
}
