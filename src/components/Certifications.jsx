import TiltCard from '../lib/TiltCard'
import { SectionHeading, FadeUp } from '../lib/ui'
import awsCert from '../image/aws-cert.png'

/**
 * Verified credentials. Each card previews the real certificate and links to
 * the source PDF (served from /public/certificates). Add more by appending here.
 */
const CERTS = [
  {
    id: 'aws-dva-c02',
    issuer: 'Amazon Web Services',
    issuerTag: 'AWS',
    title: 'AWS Certified Developer — Associate',
    track: 'Official Practice Question Set · DVA-C02',
    recipient: 'Emmanuel Obi',
    date: 'June 19, 2026',
    status: 'Completed',
    image: awsCert,
    pdf: '/certificates/aws-dva-c02.pdf',
    accent: '#ff9d2e',
    skills: ['Lambda', 'DynamoDB', 'API Gateway', 'S3', 'IAM', 'CI/CD'],
  },
]

function CertCard({ c, i }) {
  return (
    <FadeUp className="cert-card glass corners" style={{ '--ac': c.accent }} delay={i * 0.08} y={40}>
      <a className="cert-preview" href={c.pdf} target="_blank" rel="noreferrer" aria-label={`View ${c.title} certificate (PDF)`} data-hover>
        <TiltCard max={6} className="cert-frame">
          <img src={c.image} alt={`${c.title} certificate awarded to ${c.recipient}`} loading="lazy" />
          <span className="cert-view">
            <span className="cert-view-ico" aria-hidden>⤢</span>
            View certificate
          </span>
        </TiltCard>
      </a>

      <div className="cert-body">
        <div className="cert-issuer">
          <span className="cert-badge" aria-hidden>{c.issuerTag}</span>
          <div>
            <span className="cert-issuer-name">{c.issuer}</span>
            <span className="mono cert-track">{c.track}</span>
          </div>
        </div>

        <h3 className="cert-title">{c.title}</h3>

        <div className="cert-meta">
          <div className="cert-meta-row"><span className="mono">Awarded to</span><b>{c.recipient}</b></div>
          <div className="cert-meta-row"><span className="mono">Completed</span><b>{c.date}</b></div>
          <div className="cert-meta-row"><span className="mono">Status</span><b className="ok">● {c.status}</b></div>
        </div>

        {c.skills?.length > 0 && (
          <div className="cert-skills">
            {c.skills.map((s) => <span className="chip" key={s}>{s}</span>)}
          </div>
        )}

        <a className="cert-link" href={c.pdf} target="_blank" rel="noreferrer" data-hover>
          View certificate <span className="arr" aria-hidden>↗</span>
        </a>
      </div>
    </FadeUp>
  )
}

export default function Certifications() {
  return (
    <section className="section" id="credentials" aria-label="Certifications">
      <div className="container">
        <SectionHeading
          index="03"
          code="CREDENTIALS"
          lines={['Credentials,', 'verified.']}
          blurb="Proof, not just claims — industry certifications backing the engineering. Each one links to the source document."
        />
        <div className="cert-list">
          {CERTS.map((c, i) => <CertCard c={c} i={i} key={c.id} />)}
        </div>
      </div>
    </section>
  )
}
