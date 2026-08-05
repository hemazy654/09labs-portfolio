import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Magnetic from '../lib/Magnetic'
import TiltCard from '../lib/TiltCard'
import { SectionHeading, FadeUp, EASE } from '../lib/ui'
import { BRAND } from '../lib/brand'
import { deliver } from '../lib/forms'

const EMAIL = BRAND.email

export default function Contact() {
  const [state, setState] = useState('idle') // idle | sending | sent
  const [viaFallback, setViaFallback] = useState(false)
  const [copied, setCopied] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (state !== 'idle') return
    const fd = new FormData(e.currentTarget)
    setState('sending')
    const res = await deliver({
      subject: `New project enquiry — ${fd.get('name') || 'someone'}`,
      from_name: fd.get('name')?.toString() || 'Website visitor',
      email: fd.get('email')?.toString() || '',
      message: fd.get('message')?.toString() || '',
    })
    setViaFallback(!!res.fallback)
    setState('sent')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable — the address is visible to select */ }
  }

  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="container">
        <SectionHeading
          index="07"
          code="UPLINK"
          lines={['Open a channel.']}
          blurb="Have a product to build, a system to automate, or an idea that needs intelligence? Transmit the brief — I respond within 24 hours."
        />

        <div className="contact-grid">
          <FadeUp>
            <div className="glass corners console">
              <div className="console-bar">
                <span className="fd" /><span className="fd" /><span className="fd" />
                <span className="mono">SECURE CHANNEL <i>//</i> END-TO-END</span>
              </div>
              <div className="console-body">
                <AnimatePresence mode="wait">
                  {state === 'sent' ? (
                    <motion.div
                      key="sent"
                      className="console-sent"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      <div className="sent-ring" aria-hidden>
                        <svg width="92" height="92" viewBox="0 0 92 92">
                          <circle cx="46" cy="46" r="40" fill="none" stroke="rgba(157,184,255,0.15)" strokeWidth="2" />
                          <motion.circle
                            className="c" cx="46" cy="46" r="40" fill="none" strokeWidth="2"
                            strokeDasharray="251"
                            initial={{ strokeDashoffset: 251 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{ duration: 1.1, ease: EASE }}
                          />
                        </svg>
                        <span className="check">✓</span>
                      </div>
                      {viaFallback ? (
                        <>
                          <h3>Almost there</h3>
                          <p>
                            Your email app should now be open with the message ready — just hit send.
                            {import.meta.env.DEV && (
                              <span className="sent-note mono">DEV NOTE — set VITE_WEB3FORMS_KEY for one-tap inbox delivery</span>
                            )}
                          </p>
                        </>
                      ) : (
                        <>
                          <h3>Transmission received</h3>
                          <p>Your message is in the queue. Expect a response within 24 hours.</p>
                        </>
                      )}
                      <button className="again" onClick={() => setState('idle')} data-hover>
                        Send another transmission
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={submit}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <div className="field">
                        <label htmlFor="c-name">Ident / Name</label>
                        <input id="c-name" name="name" type="text" placeholder="Who is transmitting?" required autoComplete="name" />
                        <span className="bar" aria-hidden />
                      </div>
                      <div className="field">
                        <label htmlFor="c-mail">Channel / Email</label>
                        <input id="c-mail" name="email" type="email" placeholder="Where do I respond?" required autoComplete="email" />
                        <span className="bar" aria-hidden />
                      </div>
                      <div className="field">
                        <label htmlFor="c-msg">Transmission / Message</label>
                        <textarea id="c-msg" name="message" placeholder="The mission brief — product, system, timeline…" required rows={4} />
                        <span className="bar" aria-hidden />
                      </div>
                      <Magnetic>
                        <button className="btn btn--primary" type="submit" data-hover disabled={state === 'sending'}>
                          <span className="btn-dot" aria-hidden />
                          {state === 'sending' ? 'Transmitting…' : 'Transmit message'}
                        </button>
                      </Magnetic>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </FadeUp>

          <div className="contact-cards">
            <FadeUp delay={0.1}>
              <TiltCard max={5} className="glass corners contact-card">
                <span className="mono">Direct frequency</span>
                <a className="contact-mail grad-text" href={`mailto:${EMAIL}`} data-hover>{EMAIL}</a>
                <button className="copy-btn" onClick={copy} data-hover>
                  {copied ? '✓ Copied to clipboard' : '⧉ Copy address'}
                </button>
              </TiltCard>
            </FadeUp>

            <FadeUp delay={0.18}>
              <TiltCard max={5} className="glass corners contact-card">
                <span className="mono">Direct lines</span>
                <div className="socials">
                  <a className="social-link" href={BRAND.whatsapp} target="_blank" rel="noreferrer" data-hover>
                    WhatsApp
                    <span>WA / CHAT ↗</span>
                  </a>
                  <a className="social-link" href={BRAND.phoneHref} data-hover>
                    {BRAND.phoneDisplay}
                    <span>TEL / CALL ↗</span>
                  </a>
                  <a className="social-link" href={BRAND.linkedin} target="_blank" rel="noreferrer" data-hover>
                    LinkedIn
                    <span>IN / CONNECT ↗</span>
                  </a>
                  <a className="social-link" href={BRAND.github} target="_blank" rel="noreferrer" data-hover>
                    GitHub
                    <span>GH / SOURCE ↗</span>
                  </a>
                  <a className="social-link" href={BRAND.x} target="_blank" rel="noreferrer" data-hover>
                    X
                    <span>@09_LABS ↗</span>
                  </a>
                  <a className="social-link" href={BRAND.instagram} target="_blank" rel="noreferrer" data-hover>
                    Instagram
                    <span>@09LABS ↗</span>
                  </a>
                </div>
              </TiltCard>
            </FadeUp>

            <FadeUp delay={0.26}>
              <TiltCard max={5} className="glass corners contact-card">
                <span className="mono">Current status</span>
                <p style={{ color: 'var(--ink-dim)', fontSize: 15 }}>
                  <span style={{ color: 'var(--teal)' }}>●</span>&nbsp; Accepting select projects for
                  <strong style={{ color: 'var(--ink)' }}> Q3 2026</strong> — AI systems, platforms, and automation builds.
                </p>
              </TiltCard>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
