import Reveal from './Reveal'

export default function SectionHeader({ index, label, title, intro, id, tone }) {
  return (
    <Reveal className={`section-header ${tone === 'dark' ? 'is-dark' : ''}`}>
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-rule" aria-hidden="true" />
        {label}
      </p>
      <h2 id={id} className="section-title">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </Reveal>
  )
}
