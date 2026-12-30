import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="notfound container">
      <p className="eyebrow"><span className="eyebrow-index">404</span><span className="eyebrow-rule" />Not found</p>
      <h1 className="section-title">This page doesn’t exist.</h1>
      <Link to="/" className="btn btn-primary">Back to the portfolio</Link>
    </section>
  )
}
