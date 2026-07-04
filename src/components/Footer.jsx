import { FadeUp } from '../lib/ui'
import { scrollToId } from '../lib/state'

export default function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <FadeUp y={50}>
          <div
            className="footer-mark"
            aria-hidden
            onClick={() => scrollToId('#top')}
            data-hover
            style={{ cursor: 'pointer' }}
            title="Back to top"
          >
            09LABS
          </div>
        </FadeUp>
        <div className="footer-row">
          <span className="mono">© {new Date().getFullYear()} 09LABS — OBI EMMANUEL · ENGINEERED, NOT TEMPLATED</span>
          <span className="mono"><span className="ok">●</span> ALL SYSTEMS OPERATIONAL</span>
          <button className="mono" onClick={() => scrollToId('#top')} data-hover style={{ letterSpacing: '0.22em' }}>
            ↑ RETURN TO SURFACE
          </button>
        </div>
      </div>
    </footer>
  )
}
