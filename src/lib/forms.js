/**
 * Form delivery via Web3Forms (https://web3forms.com) — no backend required.
 *
 * Setup (2 min, free):
 *   1. Go to web3forms.com, enter obie4662@gmail.com, get an Access Key.
 *   2. Put it in a `.env` file at the project root:  VITE_WEB3FORMS_KEY=your-key
 *   3. Restart `npm run dev`. Submissions now arrive in your inbox.
 *
 * Without a key, submissions gracefully fall back to opening the visitor's
 * email client pre-addressed to you (so nothing is ever lost).
 */
import { BRAND } from './brand'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY
const ENDPOINT = 'https://api.web3forms.com/submit'

export const isDeliveryConfigured = () => !!KEY

/**
 * @param {object} payload  { subject, from_name, ...fields }
 * @returns {Promise<{ ok: boolean, fallback?: boolean }>}
 */
export async function deliver(payload) {
  if (!KEY) return mailtoFallback(payload)
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: KEY, ...payload }),
    })
    const data = await res.json().catch(() => ({}))
    if (data.success) return { ok: true }
    return mailtoFallback(payload)
  } catch {
    return mailtoFallback(payload)
  }
}

function mailtoFallback({ subject = `New message for ${BRAND.name}`, ...fields }) {
  const body = Object.entries(fields)
    .filter(([k]) => !['access_key', 'from_name', 'botcheck'].includes(k))
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
  const href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  if (typeof window !== 'undefined') window.location.href = href
  return { ok: true, fallback: true }
}
