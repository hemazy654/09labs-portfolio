import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TiltCard from '../lib/TiltCard'
import Magnetic from '../lib/Magnetic'
import { SectionHeading, FadeUp, EASE } from '../lib/ui'
import { getTestimonials, subscribe, fetchRemote, remoteEnabled } from '../lib/testimonials'
import { openFeedback } from '../lib/feedback'

function Stars({ n = 5 }) {
  return (
    <div className="testi-stars" aria-label={`${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < n ? 'on' : ''}>★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [list, setList] = useState(getTestimonials)

  useEffect(() => {
    const unsub = subscribe(setList)
    fetchRemote()
    return unsub
  }, [])

  return (
    <section className="section" id="transmissions" aria-label="Testimonials">
      <div className="container">
        <SectionHeading
          index="06"
          code="TRANSMISSIONS"
          lines={['Signals from', 'the field.']}
          blurb={remoteEnabled()
            ? 'Live client transmissions — verified and broadcast straight to the studio.'
            : 'Real words from people 09LABS has built for. Worked with the studio? Add yours.'}
        />

        {list.length === 0 && (
          <FadeUp className="testi-empty glass corners">
            <p>No transmissions yet — be the first to leave one.</p>
          </FadeUp>
        )}

        <div className="testi-grid">
          <AnimatePresence mode="popLayout">
            {list.map((t, i) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, delay: Math.min(i, 3) * 0.08, ease: EASE }}
              >
                <TiltCard max={6} className="glass corners testi" style={{ '--fd': `${(i % 3) * -2.6}s` }}>
                  {t.fresh && <span className="testi-new mono">NEW</span>}
                  <Stars n={t.rating} />
                  <p>{t.quote}</p>
                  <div className="testi-foot">
                    <span className="testi-ava" aria-hidden>{t.initials}</span>
                    <div>
                      <b>{t.name}</b>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <FadeUp className="testi-cta" delay={0.1}>
          <span className="mono">Worked with 09LABS?</span>
          <Magnetic>
            <button className="btn btn--primary" onClick={openFeedback} data-hover>
              <span className="btn-dot" aria-hidden /> Leave a transmission
            </button>
          </Magnetic>
        </FadeUp>
      </div>
    </section>
  )
}
