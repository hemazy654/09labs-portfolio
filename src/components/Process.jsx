import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionHeading, FadeUp } from '../lib/ui'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    code: 'P/01',
    title: 'Signal',
    desc: 'Every system starts as a problem worth solving. Deep discovery: who hurts, why, and what "solved" actually measures.',
    chips: ['Scope map', 'Success metrics', 'Constraints'],
  },
  {
    code: 'P/02',
    title: 'Blueprint',
    desc: 'Interface and experience designed before a line of code — flows, states, and motion choreographed like a product film.',
    chips: ['UX flows', 'Design system', 'Prototype'],
  },
  {
    code: 'P/03',
    title: 'Engine room',
    desc: 'Architecture that survives success: data models, API contracts, auth, queues — boring on purpose, scalable by design.',
    chips: ['Schema design', 'API contracts', 'Infrastructure'],
  },
  {
    code: 'P/04',
    title: 'Assembly',
    desc: 'Frontend, backend, and intelligence built in vertical slices. AI integrations and automations wired in where they earn their keep.',
    chips: ['Fullstack build', 'AI integration', 'QA loops'],
  },
  {
    code: 'P/05',
    title: 'Launch & evolve',
    desc: 'Ship, observe, automate. Monitoring, CI/CD, and feedback loops keep the system improving after day one.',
    chips: ['Deployment', 'Monitoring', 'Iteration'],
  },
]

export default function Process() {
  const ref = useRef(null)
  const railRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(railRef.current.querySelector('i'), {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: 0.6,
        },
      })
      ref.current.querySelectorAll('.flow-step').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 66%',
          onEnter: () => step.classList.add('active'),
          onLeaveBack: () => step.classList.remove('active'),
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="process" aria-label="Process">
      <div className="container">
        <SectionHeading
          index="05"
          code="PROTOCOL"
          lines={['From signal', 'to shipped.']}
          blurb="A disciplined pipeline turns ideas into production systems — concept to design to backend to deployment, with no step skipped."
          align="center"
        />

        <div className="flow" ref={ref}>
          <div className="flow-rail" ref={railRef} aria-hidden><i /></div>
          {STEPS.map((s, i) => (
            <FadeUp className="flow-step" key={s.code} y={30} delay={i * 0.04}>
              <div className="flow-dot">{s.code}</div>
              <div className="flow-card glass corners">
                <span className="mono">STAGE {String(i + 1).padStart(2, '0')} / 05</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="flow-chips">
                  {s.chips.map((c) => <span className="chip" key={c}>{c}</span>)}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
