// Typographic pipeline diagram for projects without screenshots.
// Labelled as a diagram so it is never mistaken for product evidence.
export default function Diagram({ steps, title }) {
  return (
    <figure className="diagram" aria-label={`${title} architecture diagram`}>
      <span className="diagram-label">Architecture · diagram</span>
      <ol>
        {steps.map((s, i) => (
          <li key={s}>
            <span className="diagram-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="diagram-step">{s}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
