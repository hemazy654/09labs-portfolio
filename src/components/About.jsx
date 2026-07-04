import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TiltCard from '../lib/TiltCard'
import { SectionHeading, FadeUp, Counter } from '../lib/ui'
import { BRAND } from '../lib/brand'

gsap.registerPlugin(ScrollTrigger)

const PHASES = [
  {
    phase: 'PHASE 01 — FOUNDATIONS',
    title: 'The web platform, mastered',
    desc: 'Semantic HTML, modern CSS, and JavaScript deep-cuts. Performance, accessibility, and craft from day one.',
  },
  {
    phase: 'PHASE 02 — FULLSTACK SYSTEMS',
    title: 'End-to-end product engineering',
    desc: 'React frontends wired to Node.js, Express, and MongoDB backends. REST APIs, authentication, realtime data.',
  },
  {
    phase: 'PHASE 03 — MOBILE',
    title: 'One codebase, every pocket',
    desc: 'Flutter apps engineered for both stores — native feel, shared logic, shipped fast.',
  },
  {
    phase: 'PHASE 04 — INTELLIGENCE',
    title: 'Software that thinks',
    desc: 'LLM-powered features, AI integrations, and smart automation pipelines that remove humans from repetitive loops.',
  },
  {
    phase: 'PHASE 05 — PRODUCTS',
    title: 'Systems with users and outcomes',
    desc: 'TestNova, Project Mike, EduPrep CBT — real platforms with real uptime, real users, and measurable results.',
  },
]

export default function About() {
  const railRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // The rail draws itself as you scroll through the story
      gsap.to(railRef.current.querySelector('i'), {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 72%',
          end: 'bottom 45%',
          scrub: 0.6,
        },
      })
      // Nodes ignite as each chapter passes the activation line
      listRef.current.querySelectorAll('.tl-item').forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 68%',
          onEnter: () => item.classList.add('active'),
          onLeaveBack: () => item.classList.remove('active'),
        })
      })
    }, listRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="about" aria-label="About Hemazy">
      <div className="container">
        <SectionHeading
          index="01"
          code="IDENTITY"
          lines={['The founder behind', '09LABS.']}
        />

        <div className="about-grid">
          <FadeUp>
            <TiltCard max={5} className="glass corners id-card">
              <span className="scanline" aria-hidden />
              <div className="id-photo">
                <img src={BRAND.profile} alt="Obi Emmanuel, founder of 09LABS" width="104" height="104" />
                <span className="pin" aria-hidden />
              </div>
              <div className="id-name">Obi Emmanuel</div>
              <p className="id-role">Founder · Software Engineer · AI Builder</p>
              <div className="id-rows">
                <div className="id-row"><span>Designation</span><b>FOUNDER / ENGINEER</b></div>
                <div className="id-row"><span>Studio</span><b>09LABS</b></div>
                <div className="id-row"><span>Base</span><b>REMOTE — WORLDWIDE</b></div>
                <div className="id-row"><span>Focus</span><b>AI SYSTEMS &amp; PLATFORMS</b></div>
                <div className="id-row"><span>Status</span><b className="hl">● SHIPPING</b></div>
              </div>
            </TiltCard>
          </FadeUp>

          <div className="about-copy">
            <FadeUp delay={0.1}>
              <p>
                I'm Obi Emmanuel — founder of <strong>09LABS</strong>, a software &amp; AI studio built
                around one question: <strong>how intelligent can software get?</strong>
              </p>
            </FadeUp>
            <FadeUp delay={0.18}>
              <p>
                Under 09LABS I design and ship systems end-to-end: scalable platforms, automation tools,
                AI assistants, and products that feel like the future. From database schemas to
                shader-smooth interfaces, I own the whole stack and sweat every detail.
              </p>
            </FadeUp>
            <FadeUp delay={0.26}>
              <p>
                The studio lives at the intersection of <strong>engineering rigor and product taste</strong> —
                systems that are fast, reliable, and quietly intelligent.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="stats">
                <div className="stat">
                  <div className="stat-val grad-text"><Counter to={11} /></div>
                  <div className="stat-label">Open-source repos</div>
                </div>
                <div className="stat">
                  <div className="stat-val grad-text"><Counter to={5} suffix="+" /></div>
                  <div className="stat-label">Years building</div>
                </div>
                <div className="stat">
                  <div className="stat-val grad-text"><Counter to={6} /></div>
                  <div className="stat-label">Project domains</div>
                </div>
                <div className="stat">
                  <div className="stat-val grad-text">∞</div>
                  <div className="stat-label">Curiosity</div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>

        <div className="timeline" ref={listRef}>
          <div className="timeline-rail" ref={railRef} aria-hidden><i /></div>
          {PHASES.map((p) => (
            <FadeUp className="tl-item" key={p.phase} y={26}>
              <span className="tl-node" aria-hidden><i /></span>
              <div className="tl-phase mono">{p.phase}</div>
              <h3 className="tl-title">{p.title}</h3>
              <p className="tl-desc">{p.desc}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
