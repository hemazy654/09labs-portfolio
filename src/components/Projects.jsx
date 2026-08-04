import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TiltCard from '../lib/TiltCard'
import { SectionHeading, FadeUp } from '../lib/ui'
import { BRAND } from '../lib/brand'
import abrahamShot from '../image/abraham-portfolio.png'

gsap.registerPlugin(ScrollTrigger)

const OWNER = 'hemazy654'
const REPO = (slug) => `https://github.com/${OWNER}/${slug}`

/* ---------- animated terminal preview (real output per repo) ---------- */

function Terminal({ cmd, lines }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    let i = 0
    let timer
    const step = () => {
      i += 1
      setShown(i)
      if (i <= lines.length) {
        timer = setTimeout(step, 620)
      } else {
        // hold the full output, then replay
        timer = setTimeout(() => { i = 0; setShown(0); timer = setTimeout(step, 550) }, 2800)
      }
    }
    timer = setTimeout(step, 500)
    return () => clearTimeout(timer)
  }, [lines])

  return (
    <div className="term" aria-hidden>
      <div className="term-line term-cmd">
        <span className="term-prompt">$</span> {cmd}
      </div>
      {lines.slice(0, shown).map((l, i) => (
        <div className={`term-line ${l.startsWith('#') ? 'term-hi' : ''}`} key={i}>
          {l ? l.replace(/^#/, '') : ' '}
        </div>
      ))}
      {shown <= lines.length && <span className="term-cursor" aria-hidden />}
    </div>
  )
}

/* ---------- data (real repos + real output) ---------- */
// Lines prefixed with '#' render in the accent colour (the "result" line).

const PROJECTS = [
  {
    slug: 'ARCHVISION',
    name: 'ARCHVISION',
    tagline: 'AI-native 3D architectural design, in the browser',
    problem: 'Architectural design is locked behind heavyweight desktop CAD — expensive, hard to learn, and impossible to open on a phone or share as a quick walkthrough.',
    solution: 'A production PWA to draft floor plans in 2D, view them in cinematic 3D, walk through them in first person, and generate whole layouts with AI — installable and offline-capable.',
    stack: ['Next.js 15', 'TypeScript', 'Three.js', 'Claude AI', 'Supabase'],
    metrics: [['2D → 3D', 'live design'], ['first-person', 'walkthrough'], ['AI', 'layout generation']],
    accent: '#8b7bff',
    term: {
      cmd: 'generate  "2-bed apartment, 65m²"',
      lines: ['Claude Opus → structured layout ✓',
              '  rooms: living · kitchen · 2 bed · bath',
              '  walls 24   doors 6   windows 8',
              '# rendered in 3D — walkable in first person'],
    },
  },
  {
    slug: 'ocenstar-artworks',
    name: 'Ocenstar Artworks',
    tagline: 'Portfolio site for a Lagos design studio',
    problem: 'A working artist needs a portfolio that lets the work breathe — striking, fast, and easy to browse — without the interface competing with the art.',
    solution: 'A bold editorial site: a filterable work gallery, case studies, fluid motion, and a clear hire path — designed, built, and shipped to production on Vercel.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
    metrics: [['11', 'case studies'], ['Live', 'on Vercel'], ['gallery', 'filterable']],
    accent: '#ffb454',
    live: 'https://abraham-portfolio-mauve.vercel.app/',
    host: 'abraham-portfolio-mauve.vercel.app',
    preview: abrahamShot,
  },
  {
    slug: 'benne',
    name: 'Benne',
    tagline: 'Liveness-aware multimodal biometric auth',
    problem: 'A password or a single face scan is trivially spoofed — a printed photo or a stolen image is enough to get in.',
    solution: 'Register with face AND palm; authenticate only when both match and pass liveness — an active open-palm/fist gesture a photo can’t perform.',
    stack: ['Python', 'FastAPI', 'MediaPipe', 'ONNX'],
    metrics: [['face + palm', 'dual factor'], ['active', 'liveness'], ['on-device', 'ONNX models']],
    accent: '#3b86ff',
    term: {
      cmd: 'python -m scripts.cli register',
      lines: ['[face]  liveness ✓   SFace embedding stored',
              '[palm]  gesture: open ✓ → fist ✓',
              '# registered → BN-2026-000042',
              '$ authenticate  → face ✓ palm ✓ live ✓',
              '# ACCESS GRANTED — BN-2026-000042'],
    },
  },
  {
    slug: 'neural-net-from-scratch',
    name: 'Neural Net from Scratch',
    tagline: 'Backprop by hand, NumPy only',
    problem: 'Frameworks hide how learning actually works — the gradients, the chain rule, the optimisation are all a black box.',
    solution: 'A full feed-forward network with hand-derived backpropagation and SGD momentum, in pure NumPy. Every gradient is visible and auditable.',
    stack: ['Python', 'NumPy'],
    metrics: [['0.97', 'test accuracy'], ['1,186', 'parameters'], ['no', 'framework']],
    accent: '#19c6e8',
    term: {
      cmd: 'python train.py',
      lines: ['architecture: [2, 32, 32, 2]  params: 1,186',
              'epoch   40  loss 0.0563  acc 0.974',
              'epoch   80  loss 0.0512  acc 0.977',
              'epoch  120  loss 0.0484  acc 0.977',
              '# test   acc 0.971  loss 0.076'],
    },
  },
  {
    slug: 'churn-prediction-pipeline',
    name: 'Churn Prediction Pipeline',
    tagline: 'Production scikit-learn, one artifact',
    problem: 'A model in a notebook isn’t a product — preprocessing drifts from training to serving and quietly corrupts predictions.',
    solution: 'One scikit-learn Pipeline holds imputation, scaling, encoding and gradient boosting — cross-validated, explainable, and serialised to a single file.',
    stack: ['Python', 'scikit-learn', 'pandas'],
    metrics: [['0.85', 'ROC-AUC'], ['5-fold', 'cross-val'], ['1 file', 'to deploy']],
    accent: '#2fe0bf',
    term: {
      cmd: 'python train.py',
      lines: ['5-fold CV ROC-AUC: 0.842 ± 0.011',
              'holdout ROC-AUC: 0.849',
              'top drivers:  tenure_months 0.48',
              '              monthly_charges 0.18',
              '# saved pipeline → model.joblib'],
    },
  },
  {
    slug: 'movie-recommender',
    name: 'Movie Recommender',
    tagline: 'Collaborative filtering from a ratings matrix',
    problem: 'Recommending well means learning taste from behaviour alone — with no genres, tags, or metadata to lean on.',
    solution: 'User- and item-based collaborative filtering with mean-centred cosine similarity, cancelling each user’s personal rating bias.',
    stack: ['Python', 'NumPy'],
    metrics: [['user + item', 'CF'], ['cosine', 'mean-centred'], ['taste', 'from ratings']],
    accent: '#8aa6ff',
    term: {
      cmd: 'python recommend.py --user alice',
      lines: ['alice  →  top 3 (user-based)',
              '  4.54  Mad Max',
              '  3.87  Blade Runner',
              '# similar to "The Matrix": Inception 0.80'],
    },
  },
  {
    slug: 'kmeans-from-scratch',
    name: 'K-Means from Scratch',
    tagline: 'Segmentation with k-means++ and the elbow',
    problem: 'Naive k-means lands in bad local minima and gives no honest way to choose the number of clusters.',
    solution: 'k-means++ seeding, the elbow method, and a silhouette score — clean NumPy, applied to real customer segmentation.',
    stack: ['Python', 'NumPy'],
    metrics: [['k-means++', 'seeding'], ['elbow', '+ silhouette'], ['4', 'segments found']],
    accent: '#3b86ff',
    term: {
      cmd: 'python segment_customers.py',
      lines: ['converged in 9 iters   silhouette 0.59',
              'segment 0  spend 3127  visits 48',
              'segment 1  spend 2579  visits  9',
              '# discovered 4 distinct segments'],
    },
  },
  {
    slug: 'logistic-regression-classifier',
    name: 'Logistic Regression',
    tagline: 'Classification + metrics, hand-rolled',
    problem: 'It’s easy to call `.fit()` — harder to actually understand the loss, the probabilities, and the metrics under the hood.',
    solution: 'Sigmoid, binary cross-entropy and gradient descent from scratch, plus precision/recall/F1 and a rank-sum ROC-AUC with no scikit-learn.',
    stack: ['Python', 'NumPy'],
    metrics: [['0.74', 'ROC-AUC'], ['P/R/F1', 'from scratch'], ['L2', 'regularised']],
    accent: '#19c6e8',
    term: {
      cmd: 'python predict_default.py',
      lines: ['accuracy  0.70    ROC-AUC 0.74',
              'precision 0.62    recall 0.46',
              'coefficients:  credit_score -0.76',
              '# default risk scored per applicant'],
    },
  },
  {
    slug: 'naive-bayes-text-classifier',
    name: 'Naive Bayes Classifier',
    tagline: 'Spam filtering, pure standard library',
    problem: 'Text classification usually means pulling in heavy NLP stacks for what is, at heart, simple probability.',
    solution: 'A multinomial Naive Bayes filter in pure Python — Laplace smoothing and log-space inference, zero dependencies.',
    stack: ['Python', 'stdlib'],
    metrics: [['log-space', 'inference'], ['Laplace', 'smoothing'], ['0 deps', 'pure stdlib']],
    accent: '#2fe0bf',
    term: {
      cmd: 'python classify.py "free prize"',
      lines: ['held-out accuracy: 87.5%',
              '[SPAM 100%]  claim your free prize now',
              '[HAM   85%]  see you at lunch tomorrow',
              '# message: SPAM (99.7% confidence)'],
    },
  },
  {
    slug: 'textrank-summarizer',
    name: 'TextRank Summarizer',
    tagline: 'PageRank over sentences, no models',
    problem: 'Summarisation is assumed to require huge transformer models and API calls for even the simplest use case.',
    solution: 'Extractive TextRank — PageRank run over a graph of sentence similarities — picks the most central sentences. Pure stdlib.',
    stack: ['Python', 'stdlib'],
    metrics: [['PageRank', 'on sentences'], ['extractive', 'summary'], ['0 deps', 'pure stdlib']],
    accent: '#8aa6ff',
    term: {
      cmd: 'python summarize.py article.txt',
      lines: ['— summary (3 of 9 sentences) —',
              '• Developers now describe what they want…',
              '• Researchers work to make models truthful…',
              '# most central sentences, in order'],
    },
  },
  {
    slug: 'url-shortener',
    name: 'URL Shortener Service',
    tagline: 'A real web service, no framework',
    problem: 'Even a small backend usually drags in Flask or FastAPI and a pile of dependencies before it does anything.',
    solution: 'A complete URL shortener — REST API, 302 redirects, base62 codes and click analytics — on Python’s http.server alone.',
    stack: ['Python', 'http.server', 'SQLite'],
    metrics: [['base62', 'codes'], ['302 + stats', 'redirects'], ['no', 'framework']],
    accent: '#3b86ff',
    term: {
      cmd: 'curl -X POST /api/shorten -d url=…',
      lines: ['{"code":"JBaZ9","short_url":"…/JBaZ9"}',
              '$ curl -I /JBaZ9',
              '# 302  Location: https://example.com/long',
              'clicks tracked: 2'],
    },
  },
  {
    slug: 'expense-tracker-cli',
    name: 'Expense Tracker CLI',
    tagline: 'SQLite budgets in your terminal',
    problem: 'Personal finance tools are heavyweight and cloud-bound for what is really just a ledger with categories.',
    solution: 'A SQLite-backed CLI with monthly reports, category budgets, progress bars and over-budget warnings — pure standard library.',
    stack: ['Python', 'SQLite'],
    metrics: [['SQLite', 'storage'], ['budgets', '+ reports'], ['0 deps', 'pure stdlib']],
    accent: '#2fe0bf',
    term: {
      cmd: 'python expenses.py report',
      lines: ['— report 2026-06 —',
              'food       182.50  [#######-----] 61%',
              'transport   60.00  [############] OVER',
              '# total this month: 337.70'],
    },
  },
  {
    slug: 'linear-regression-engine',
    name: 'Linear Regression Engine',
    tagline: 'Two solvers, full diagnostics',
    problem: 'A single R² tells you almost nothing about whether a regression can be trusted or explained.',
    solution: 'Linear regression via gradient descent AND the exact normal equation, with R², adjusted R², RMSE and per-feature coefficients.',
    stack: ['Python', 'NumPy'],
    metrics: [['2 solvers', 'GD + normal eq'], ['R² 0.98', 'housing'], ['diagnostics', 'built in']],
    accent: '#19c6e8',
    term: {
      cmd: 'python predict_housing.py',
      lines: ['solver: gradient       R²=0.978',
              'RMSE=$15,062   MAE=$12,055',
              'size_sqft  +97,952   dist_km -27,640',
              '# both solvers agree exactly'],
    },
  },
]

/* ---------- section ---------- */

function GitHubMark() {
  return (
    <svg className="proj-gh" viewBox="0 0 16 16" width="15" height="15" aria-hidden>
      <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
    </svg>
  )
}

function GlobeMark() {
  return (
    <svg className="proj-gh" viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path d="M1 8h14M8 1c2.2 2 2.2 12 0 14M8 1C5.8 3 5.8 13 8 15" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ProjectRow({ p, i }) {
  const isLive = !!p.live
  return (
    <FadeUp
      className={`proj-row glass corners ${i % 2 ? 'flip' : ''}`}
      y={48}
      style={{ '--ac': p.accent }}
    >
      <div className="proj-text">
        <div className="proj-idx">
          <span className="mono" style={{ color: 'var(--ac)' }}>PRJ.{String(i + 1).padStart(2, '0')}</span>
          <span className="rule" aria-hidden />
          <span className="mono">{isLive ? 'LIVE SITE' : 'REPOSITORY'}</span>
        </div>
        <h3 className="proj-name">{p.name}</h3>
        <p className="proj-tagline">{p.tagline}</p>

        <div className="proj-block">
          <span className="label">The problem</span>
          <p>{p.problem}</p>
        </div>
        <div className="proj-block">
          <span className="label">The system</span>
          <p>{p.solution}</p>
        </div>

        <div className="proj-stack">
          {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>

        <div className="proj-metrics">
          {p.metrics.map(([v, l]) => (
            <div className="proj-metric" key={l}><b>{v}</b><span>{l}</span></div>
          ))}
        </div>

        <a className="proj-link" href={isLive ? p.live : REPO(p.slug)} target="_blank" rel="noreferrer" data-hover>
          {isLive ? <GlobeMark /> : <GitHubMark />}
          {isLive ? 'Visit live site' : 'View on GitHub'} <span className="arr" aria-hidden>↗</span>
        </a>
      </div>

      <div className="proj-stage">
        <div className="proj-stage-inner">
          <TiltCard max={5} className="frame">
            <div className="frame-bar">
              <span className="fd" /><span className="fd" /><span className="fd" />
              <span className="frame-url">{isLive ? p.host : <>{OWNER}/<b>{p.slug}</b></>}</span>
            </div>
            {isLive ? (
              <a className="frame-body frame-body--shot" href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live`}>
                <img className="frame-shot" src={p.preview} alt={`${p.name} — live website preview`} loading="lazy" />
                <span className="frame-shot-badge mono">LIVE ↗</span>
              </a>
            ) : (
              <div className="frame-body frame-body--term">
                <Terminal cmd={p.term.cmd} lines={p.term.lines} />
              </div>
            )}
          </TiltCard>
        </div>
      </div>
    </FadeUp>
  )
}

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.proj-stage-inner').forEach((el) => {
        gsap.fromTo(el, { y: 40 }, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('.proj-row'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="work" aria-label="Featured projects" ref={ref}>
      <div className="container">
        <SectionHeading
          index="04"
          code="WHAT WE SHIP"
          lines={['Systems we design,', 'build, and ship.']}
          blurb="From client platforms to open-source engineering — the studio's work, shipped. Every preview is real, and every card links to the thing itself."
        />
        <div className="proj-list">
          {PROJECTS.map((p, i) => <ProjectRow p={p} i={i} key={p.slug} />)}
        </div>
      </div>
    </section>
  )
}
