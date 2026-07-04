/**
 * Smoke test: drives the production build in real Chrome,
 * scrolls the full page (triggering reveal animations),
 * captures section screenshots + console errors.
 *
 *   node scripts/smoke.mjs [url]
 */
import puppeteer from 'puppeteer-core'

const URL = process.argv[2] || 'http://localhost:4173/?instant'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-first-run', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })

const errors = []
page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`CONSOLE: ${m.text()}`)
})

await page.goto(URL, { waitUntil: 'networkidle0', timeout: 60000 })
await new Promise((r) => setTimeout(r, 3500))

// Walk the page so whileInView/ScrollTrigger animations fire
const height = await page.evaluate(() => document.body.scrollHeight)
for (let y = 0; y <= height; y += 700) {
  await page.evaluate((py) => window.scrollTo(0, py), y)
  await new Promise((r) => setTimeout(r, 120))
}
await new Promise((r) => setTimeout(r, 1200))

// Capture each section
const ids = ['top', 'about', 'skills', 'work', 'process', 'transmissions', 'contact']
for (const id of ids) {
  await page.evaluate((sid) => {
    document.getElementById(sid)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, id)
  await new Promise((r) => setTimeout(r, 1600))
  await page.screenshot({ path: `/tmp/sec-${id}.png` })
  console.log(`captured /tmp/sec-${id}.png`)
}

console.log('page height:', height)
console.log('webgl canvas present:', await page.evaluate(() => !!document.querySelector('.webgl canvas')))
if (errors.length) {
  console.log('--- ERRORS ---')
  errors.forEach((e) => console.log(e))
} else {
  console.log('--- NO CONSOLE/PAGE ERRORS ---')
}

await browser.close()
