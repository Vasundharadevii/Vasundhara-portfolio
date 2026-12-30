import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import { achievements, certifications } from '../data/resume'

export default function Achievements() {
  return (
    <section id="recognition" className="section recognition" aria-labelledby="recognition-title">
      <div className="container">
        <SectionHeader
          index="05"
          label="Achievements & recognition"
          id="recognition-title"
          title={<>Leadership <em>on campus</em>.</>}
        />

        <div className="ach-grid">
          {achievements.map((a, i) => (
            <Reveal as="article" key={a.org} className="ach-card" delay={0.08 * i}>
              <span className="ach-numeral" aria-hidden="true">{a.numeral}</span>
              <p className="ach-role">{a.role}</p>
              <h3 className="ach-org">{a.org}</h3>
              {a.orgFull && <p className="ach-orgfull">{a.orgFull}</p>}
              <p className="ach-summary">{a.summary}</p>
              <p className="ach-context">{a.context}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="certs">
          <h3 className="certs-title">Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.title}>
                <span className="cert-date">{c.date}</span>
                <div>
                  <p className="cert-name">{c.title}</p>
                  <p className="cert-issuer">{c.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
