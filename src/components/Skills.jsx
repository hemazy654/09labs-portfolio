import { motion } from 'framer-motion'
import TiltCard from '../lib/TiltCard'
import { SectionHeading, EASE } from '../lib/ui'

const SKILLS = [
  { name: 'Python', tag: 'LANGUAGE / ML', glyph: 'Py', lvl: 95 },
  { name: 'JavaScript', tag: 'CORE LANGUAGE', glyph: 'JS', lvl: 96 },
  { name: 'React', tag: 'FRONTEND', glyph: '⬡', lvl: 94 },
  { name: 'Node.js', tag: 'BACKEND', glyph: 'N', lvl: 93 },
  { name: 'Express.js', tag: 'BACKEND', glyph: 'EX', lvl: 92 },
  { name: 'MongoDB', tag: 'DATA LAYER', glyph: 'M', lvl: 90 },
  { name: 'AI Integrations', tag: 'INTELLIGENCE', glyph: '◉', lvl: 91 },
  { name: 'APIs', tag: 'SYSTEMS', glyph: '⇄', lvl: 95 },
  { name: 'Automation', tag: 'INTELLIGENCE', glyph: '⚙', lvl: 89 },
  { name: 'Swift', tag: 'MOBILE / iOS', glyph: 'Sw', lvl: 83 },
  { name: 'Kotlin', tag: 'MOBILE / ANDROID', glyph: 'Kt', lvl: 83 },
  { name: 'HTML', tag: 'FOUNDATION', glyph: '<>', lvl: 98 },
  { name: 'CSS', tag: 'FOUNDATION', glyph: '#', lvl: 95 },
]

const TICKER = [
  'REST APIs', 'LLM Orchestration', 'Realtime Systems', 'WebSockets', 'Auth & Security',
  'CI/CD Pipelines', 'Smart Automation', 'Prompt Engineering', 'Data Modelling',
  'Performance Tuning', 'Three.js', 'Motion Design', 'System Architecture',
]

export default function Skills() {
  return (
    <section className="section" id="skills" aria-label="Skills">
      <div className="container">
        <SectionHeading
          index="02"
          code="CAPABILITIES"
          lines={['An arsenal built for', 'intelligent products.']}
          blurb="Every layer of the stack, treated as a craft — from pixel-perfect interfaces to resilient backends to AI pipelines that quietly do the work of teams."
        />

        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: EASE }}
              onViewportEnter={(entry) => entry?.target.querySelector('.skill-card')?.classList.add('in-view')}
            >
              <TiltCard max={10} className="skill-card corners" style={{ '--fd': `${(i % 5) * -1.4}s` }}>
                <div className="skill-glyph" aria-hidden>{s.glyph}</div>
                <div className="skill-name">{s.name}</div>
                <div className="skill-tag mono">{s.tag}</div>
                <div className="skill-bar" style={{ '--lvl': `${s.lvl}%` }} aria-hidden><i /></div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span className="mq-item" key={i}><i>◆</i>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
