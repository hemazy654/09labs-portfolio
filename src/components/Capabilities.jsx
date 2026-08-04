import { motion } from 'framer-motion'
import TiltCard from '../lib/TiltCard'
import { FadeUp, RevealLines, EASE } from '../lib/ui'
import { scrollToId } from '../lib/state'

const PILLARS = [
  {
    glyph: '⌘',
    title: 'Web Platforms',
    desc: 'Fullstack apps, dashboards, and PWAs — fast, scalable, and beautiful, from database schema to shader-smooth UI.',
    tags: ['React', 'Next.js', 'Node.js'],
    accent: '#3b86ff',
  },
  {
    glyph: '◉',
    title: 'AI Systems',
    desc: 'LLM-powered features, autonomous agents, and ML pipelines — intelligence wired into products where it earns its keep.',
    tags: ['Claude', 'Python', 'ML'],
    accent: '#19c6e8',
  },
  {
    glyph: '⬡',
    title: 'Mobile Apps',
    desc: 'One codebase, both stores. Native-feeling cross-platform apps engineered to ship fast and feel premium.',
    tags: ['Flutter', 'PWA'],
    accent: '#2fe0bf',
  },
  {
    glyph: '⚙',
    title: 'Automation',
    desc: 'Event-driven pipelines and AI workflows that quietly do the work of a team — no babysitting required.',
    tags: ['Agents', 'APIs', 'Queues'],
    accent: '#8b7bff',
  },
]

const STATS = [
  ['12+', 'shipped repositories'],
  ['Full-stack', '+ AI, end to end'],
  ['Production', 'live on Vercel'],
  ['Remote', 'Lagos → worldwide'],
]

export default function Capabilities() {
  return (
    <section className="section cap" id="capabilities" aria-label="What we build">
      <div className="container">
        <header className="cap-head">
          <FadeUp className="sec-kicker" y={16}>
            <span className="mono sec-kicker-label">◆ <i>//</i> WHAT WE BUILD</span>
            <span className="sec-kicker-rule" aria-hidden />
          </FadeUp>
          <RevealLines lines={['Four disciplines.', 'One studio.']} className="sec-title" />
          <FadeUp delay={0.2} y={20}>
            <p className="cap-blurb">
              09LABS is a software &amp; AI studio. We take a hard problem end-to-end —
              design, engineering, intelligence, deployment — and hand back a calm, scalable product.
            </p>
          </FadeUp>
        </header>

        <div className="cap-grid">
          {PILLARS.map((p, i) => (
            <FadeUp key={p.title} delay={(i % 4) * 0.08} y={34}>
              <TiltCard max={9} className="cap-card corners" style={{ '--ac': p.accent }}>
                <div className="cap-glyph" aria-hidden>{p.glyph}</div>
                <h3 className="cap-title">{p.title}</h3>
                <p className="cap-desc">{p.desc}</p>
                <div className="cap-tags">
                  {p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>

        <motion.div
          className="cap-stats glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {STATS.map(([v, l]) => (
            <div className="cap-stat" key={l}>
              <b>{v}</b><span>{l}</span>
            </div>
          ))}
          <button className="cap-stats-cta" onClick={() => scrollToId('#contact')} data-hover>
            Start a project <span aria-hidden>→</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
