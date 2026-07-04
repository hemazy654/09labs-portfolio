import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE } from '../lib/ui'
import { addTestimonial } from '../lib/testimonials'
import { onOpenFeedback } from '../lib/feedback'

// Ask every 40s while idle. Append ?fb=fast to the URL to preview the nudge in ~3s.
const FAST = typeof window !== 'undefined' && /[?&]fb=fast\b/.test(window.location.search)
const INTERVAL = FAST ? 3000 : 40000
const OPTOUT_KEY = '09labs.feedback.optout'

const optedOut = () => {
  try { return localStorage.getItem(OPTOUT_KEY) === '1' } catch { return false }
}
const setOptOut = () => {
  try { localStorage.setItem(OPTOUT_KEY, '1') } catch { /* private mode */ }
}

export default function FeedbackPrompt() {
  // phase: 'idle' | 'nudge' | 'form' | 'sent'
  const [phase, setPhase] = useState('idle')
  const [rating, setRating] = useState(5)
  const [hover, setHover] = useState(0)
  const [busy, setBusy] = useState(false)
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  // The 40s nudge (skips if the visitor opted out or already has a panel open)
  useEffect(() => {
    if (optedOut()) return
    const tick = () => { if (phaseRef.current === 'idle') setPhase('nudge') }
    const id = setInterval(tick, INTERVAL)
    const first = setTimeout(tick, INTERVAL)
    return () => { clearInterval(id); clearTimeout(first) }
  }, [])

  // Any "Leave a transmission" button opens the form directly
  useEffect(() => onOpenFeedback(() => setPhase('form')), [])

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const fd = new FormData(e.currentTarget)
    const quote = fd.get('quote')?.toString().trim()
    if (!quote) return
    setBusy(true)
    await addTestimonial({
      name: fd.get('name')?.toString(),
      role: fd.get('role')?.toString(),
      quote,
      rating,
    })
    setOptOut() // don't keep nagging someone who just contributed
    setBusy(false)
    setPhase('sent')
    setTimeout(() => setPhase('idle'), 2600)
  }

  const dismissForever = () => { setOptOut(); setPhase('idle') }

  return (
    <AnimatePresence>
      {phase === 'nudge' && (
        <motion.div
          key="nudge"
          className="fb-nudge glass"
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.55, ease: EASE }}
          role="dialog"
          aria-label="Share your experience with 09LABS"
        >
          <div className="fb-nudge-head">
            <span className="fb-orb" aria-hidden />
            <span className="mono">09LABS <i>//</i> FEEDBACK</span>
            <button className="fb-x" onClick={() => setPhase('idle')} aria-label="Dismiss">✕</button>
          </div>
          <p className="fb-nudge-q">Has 09LABS built something for you?</p>
          <div className="fb-nudge-actions">
            <button className="btn btn--primary fb-btn-sm" onClick={() => setPhase('form')} data-hover>
              Yes — leave a word
            </button>
            <button className="fb-ghost" onClick={() => setPhase('idle')} data-hover>Not yet</button>
          </div>
          <button className="fb-mute mono" onClick={dismissForever}>Don't ask again</button>
        </motion.div>
      )}

      {(phase === 'form' || phase === 'sent') && (
        <motion.div
          key="modal"
          className="fb-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget && phase === 'form') setPhase('idle') }}
        >
          <motion.div
            className="fb-modal glass corners"
            initial={{ opacity: 0, y: 34, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Leave a testimonial"
          >
            {phase === 'sent' ? (
              <div className="fb-sent">
                <div className="fb-sent-ring" aria-hidden>✓</div>
                <h3>Transmission received</h3>
                <p>Thank you — your words are now live on the 09LABS field.</p>
              </div>
            ) : (
              <>
                <div className="fb-modal-head">
                  <span className="mono">SECURE CHANNEL <i>//</i> TESTIMONIAL</span>
                  <button className="fb-x" onClick={() => setPhase('idle')} aria-label="Close">✕</button>
                </div>
                <h3 className="fb-title">Leave a transmission</h3>
                <p className="fb-sub">Tell the world what 09LABS built for you. It posts to the site instantly.</p>

                <form onSubmit={submit}>
                  <div className="fb-rate" role="radiogroup" aria-label="Rating">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        type="button"
                        key={n}
                        className={`fb-star ${(hover || rating) >= n ? 'on' : ''}`}
                        onMouseEnter={() => setHover(n)}
                        onMouseLeave={() => setHover(0)}
                        onClick={() => setRating(n)}
                        aria-label={`${n} star${n > 1 ? 's' : ''}`}
                        aria-checked={rating === n}
                        role="radio"
                      >★</button>
                    ))}
                  </div>

                  <div className="fb-row">
                    <div className="field fb-field">
                      <label htmlFor="fb-name">Name</label>
                      <input id="fb-name" name="name" type="text" placeholder="Your name" autoComplete="name" />
                      <span className="bar" aria-hidden />
                    </div>
                    <div className="field fb-field">
                      <label htmlFor="fb-role">Role / Company</label>
                      <input id="fb-role" name="role" type="text" placeholder="Founder — Acme" />
                      <span className="bar" aria-hidden />
                    </div>
                  </div>

                  <div className="field fb-field">
                    <label htmlFor="fb-quote">Your words</label>
                    <textarea id="fb-quote" name="quote" rows={3} required placeholder="What did 09LABS build, and how did it go?" />
                    <span className="bar" aria-hidden />
                  </div>

                  <button className="btn btn--primary" type="submit" disabled={busy} data-hover>
                    <span className="btn-dot" aria-hidden />
                    {busy ? 'Transmitting…' : 'Post my transmission'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
