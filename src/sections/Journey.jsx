import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import { journey } from '../data/resume'

export default function Journey() {
  const education = journey.filter((j) => j.type === 'education').reverse()
  return (
    <section id="education" className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeader index="06" label="Education" id="journey-title" title={<>Where I <em>studied</em>.</>} />
        <ol className="timeline">
          {education.map((j, i) => (
            <Reveal as="li" key={j.title} className="tl-item is-education" delay={0.05 * i}>
              <span className="tl-when">{j.when}</span>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-body">
                <h3>{j.title}</h3>
                <p className="tl-place">{j.place}</p>
                <p className="tl-detail">{j.grade}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
