import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import { ArrowRight, Download, LinkedIn, GitHub } from '../components/Icons'

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (d) =>
    reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] } }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p className="hero-eyebrow" {...rise(0.05)}>
            Class of 2026
          </motion.p>
          <motion.h1 id="hero-title" className="hero-name" {...rise(0.12)}>
            Vasundhara Devi <em>Somarouthu</em>
          </motion.h1>
          <motion.p className="hero-roles" {...rise(0.22)}>
            {profile.roles.map((r, i) => (
              <span key={r}>
                {r}
                {i < profile.roles.length - 1 && <span className="sep" aria-hidden="true">|</span>}
              </span>
            ))}
          </motion.p>
          <motion.p className="hero-intro" {...rise(0.3)}>
            I build practical software products and AI-powered applications — from a live
            cricket auction platform built for a real client, to RAG pipelines and multi-agent systems.
          </motion.p>

          <motion.div className="hero-actions" {...rise(0.4)}>
            <Link to="/#work" className="btn btn-primary">
              View projects <ArrowRight />
            </Link>
            <a href={profile.resume} download={profile.resumeFileName} className="btn btn-outline">
              <Download /> Download resume
            </a>
          </motion.div>

          <motion.ul className="hero-social" {...rise(0.48)} aria-label="Profiles">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedIn /> LinkedIn</a>
            </li>
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer"><GitHub /> GitHub</a>
              </li>
            )}
          </motion.ul>
        </div>

        <motion.figure
          className="hero-portrait"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-frame">
            <img
              src={profile.photo}
              alt="Portrait of Vasundhara Devi Somarouthu"
              width="764"
              height="955"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </motion.figure>
      </div>
    </section>
  )
}
