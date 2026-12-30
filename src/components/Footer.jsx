import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-name">{profile.name}</p>
        <p className="footer-roles">{profile.roles.join('  ·  ')}</p>
        <nav aria-label="Footer" className="footer-links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          <a href={profile.resume} download={profile.resumeFileName}>Resume</a>
          <Link to="/#top">Back to top ↑</Link>
        </nav>
        <p className="footer-small">© {YEAR} {profile.name}. Designed and built with React.</p>
      </div>
    </footer>
  )
}
