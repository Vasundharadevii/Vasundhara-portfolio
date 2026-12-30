import { useState } from 'react'
import Reveal from '../components/Reveal'
import { profile } from '../data/profile'
import { ArrowUpRight, Copy, Download, GitHub, LinkedIn, Mail } from '../components/Icons'

// The form composes an email in the visitor's own mail app (no backend,
// nothing stored), so it works on any static host.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please add a valid email address.'
    if (form.message.trim().length < 10) errs.message = 'Please write a short message (10+ characters).'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const subject = `Portfolio enquiry from ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should now open with the message ready to send.')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <Reveal className="contact-intro">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-index">07</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            Contact
          </p>
          <h2 id="contact-title" className="contact-title">
            Let’s build something <em>useful</em>.
          </h2>
          <p className="contact-lede">
            I’m open to software developer roles across AI engineering and full-stack development.
            The quickest way to reach me is email.
          </p>

          <ul className="contact-list">
            <li>
              <Mail />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
                <Copy /> <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </li>
            <li><LinkedIn /><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn profile <ArrowUpRight /></a></li>
            {profile.github && (
              <li><GitHub /><a href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight /></a></li>
            )}
            <li><Download /><a href={profile.resume} download={profile.resumeFileName}>Download resume (PDF)</a></li>
          </ul>
        </Reveal>

        <Reveal className="contact-form-wrap" delay={0.1}>
          <form className="contact-form" onSubmit={submit} noValidate>
            <p className="form-title">Send a message</p>
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" autoComplete="name" value={form.name} onChange={update('name')}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined} />
              {errors.name && <p className="field-error" id="cf-name-err">{errors.name}</p>}
            </div>
            <div className="field">
              <label htmlFor="cf-email">Your email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update('email')}
                aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-err' : undefined} />
              {errors.email && <p className="field-error" id="cf-email-err">{errors.email}</p>}
            </div>
            <div className="field">
              <label htmlFor="cf-msg">Message</label>
              <textarea id="cf-msg" name="message" rows="5" value={form.message} onChange={update('message')}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-msg-err' : undefined} />
              {errors.message && <p className="field-error" id="cf-msg-err">{errors.message}</p>}
            </div>
            <button type="submit" className="btn btn-terracotta">Compose email <ArrowUpRight /></button>
            <p className="form-note" role="status">{status || 'Opens your email app with the message filled in.'}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
