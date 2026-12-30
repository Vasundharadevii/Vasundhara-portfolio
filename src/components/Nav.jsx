import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const items = [
  { href: 'about', label: 'About' },
  { href: 'crickbid', label: 'CrickBid' },
  { href: 'work', label: 'Work' },
  { href: 'skills', label: 'Skills' },
  { href: 'recognition', label: 'Recognition' },
  { href: 'education', label: 'Education' },
  { href: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled || open || pathname !== '/' ? 'is-solid' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="wordmark" aria-label={`${profile.name}, home`}>
          <span className="wordmark-mark">V</span>
          <span className="wordmark-text">Vasundhara <em>Somarouthu</em></span>
        </Link>

        <nav aria-label="Primary" className="nav-links">
          {items.map((it) => (
            <Link key={it.href} to={`/#${it.href}`}>{it.label}</Link>
          ))}
          <a className="nav-cta" href={profile.resume} download={profile.resumeFileName}>
            Resume
          </a>
        </nav>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={`burger ${open ? 'is-open' : ''}`} aria-hidden="true"><span /><span /></span>
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile" className="container">
          {items.map((it, i) => (
            <Link key={it.href} to={`/#${it.href}`} onClick={() => setOpen(false)}>
              <span className="mobile-index">{String(i + 1).padStart(2, '0')}</span>
              {it.label}
            </Link>
          ))}
          <a href={profile.resume} download={profile.resumeFileName} className="mobile-resume">
            Download resume
          </a>
        </nav>
      </div>
    </header>
  )
}
