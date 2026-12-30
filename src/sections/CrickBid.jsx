import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import { Screenshot, Lightbox } from '../components/Gallery'
import useLightbox from '../hooks/useLightbox'
import { ArrowRight, ArrowUpRight, GitHub } from '../components/Icons'
import { crickbid as p } from '../data/projects'

// The home page shows the essentials; the case study page has everything.
const keyFeatures = p.features.slice(0, 4)

export default function CrickBid() {
  const lb = useLightbox()
  const [main, ...rest] = p.images

  return (
    <section id="crickbid" className="section crickbid" aria-labelledby="crickbid-title">
      <div className="container">
        <SectionHeader
          tone="dark"
          index="02"
          label="Featured product · Real client"
          id="crickbid-title"
          title={<>CrickBid — built <em>with</em> a client, used on auction day.</>}
          intro={p.tagline}
        />

        <div className="cb-showcase">
          <Reveal className="cb-main">
            <Screenshot image={main} onOpen={() => lb.open(0)} />
          </Reveal>
          <div className="cb-side">
            {rest.map((img, i) => (
              <Reveal key={img.src} delay={0.08 * (i + 1)}>
                <Screenshot image={img} onOpen={() => lb.open(i + 1)} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="cb-story">
          <Reveal className="cb-brief">
            <p className="cb-kicker">The brief</p>
            <p className="cb-brief-text">{p.brief}</p>
          </Reveal>

          <div className="cb-process">
            <Reveal as="p" className="cb-kicker">How I worked with the client</Reveal>
            <ol>
              {p.process.map((s, i) => (
                <Reveal as="li" key={s.title} delay={0.06 * i}>
                  <span className="cb-step">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <ul className="cb-features">
          {keyFeatures.map((f, i) => (
            <Reveal as="li" key={f.title} delay={0.05 * i}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="cb-footer">
          <ul className="tags tags-dark" aria-label="Technologies">
            {p.stack.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="cb-actions">
            <a href={p.links.live} target="_blank" rel="noreferrer" className="btn btn-light">
              Live demo <ArrowUpRight />
            </a>
            {p.links.github && (
              <a href={p.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost-light">
                <GitHub /> Code
              </a>
            )}
            <Link to="/projects/crickbid" className="btn btn-ghost-light">
              Full case study <ArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>

      {lb.index !== null && (
        <Lightbox images={p.images} index={lb.index} onClose={lb.close} onIndex={lb.setIndex} />
      )}
    </section>
  )
}
