/**
 * Live testimonials ("Transmissions") store.
 *
 * Three layers, best-effort and independent:
 *  1. Optimistic UI  — a new submission shows on the site instantly.
 *  2. Persistence    — Supabase if configured (visible to EVERY visitor, forever),
 *                      otherwise localStorage (this browser only — fine for demos).
 *  3. Notification   — a copy is emailed to you via Web3Forms so you can moderate.
 *
 * Make submissions public to everyone (recommended):
 *  1. Create a free project at supabase.com.
 *  2. SQL editor → run:
 *       create table testimonials (
 *         id uuid primary key default gen_random_uuid(),
 *         name text, role text, quote text, rating int,
 *         approved boolean default true,
 *         created_at timestamptz default now()
 *       );
 *       alter table testimonials enable row level security;
 *       create policy "read approved" on testimonials for select using (approved);
 *       create policy "anyone can submit" on testimonials for insert with check (true);
 *  3. Put the project URL + anon key in `.env`:
 *       VITE_SUPABASE_URL=...   VITE_SUPABASE_ANON_KEY=...
 *  Tip: set `approved` default to false and flip rows true in the dashboard if you
 *  want to vet comments before they appear.
 */
import { deliver } from './forms'

const SB_URL = import.meta.env.VITE_SUPABASE_URL
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const TABLE = 'testimonials'
const LS_KEY = '09labs.transmissions.v1'

export const remoteEnabled = () => !!(SB_URL && SB_KEY)

/* Real transmissions only — seeded empty. Entries arrive via the feedback form. */
const SEED = []

const initialsOf = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() || '').join('') || '09'

const decorate = (t) => ({ rating: 5, ...t, initials: t.initials || initialsOf(t.name) })

let submitted = loadLocal()
const listeners = new Set()

function loadLocal() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]') } catch { return [] }
}
function saveLocal() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(submitted)) } catch { /* private mode */ }
}
function emit() {
  const all = getTestimonials()
  listeners.forEach((fn) => fn(all))
}

/** Newest submissions first, then the curated seeds. */
export function getTestimonials() {
  const seen = new Set()
  return [...submitted, ...SEED].map(decorate).filter((t) => {
    if (seen.has(t.id)) return false
    seen.add(t.id)
    return true
  })
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** Pull public testimonials from Supabase (if configured) and merge them in. */
export async function fetchRemote() {
  if (!remoteEnabled()) return
  try {
    const res = await fetch(
      `${SB_URL}/rest/v1/${TABLE}?select=id,name,role,quote,rating&approved=eq.true&order=created_at.desc`,
      { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } },
    )
    if (!res.ok) return
    const rows = await res.json()
    const localIds = new Set(submitted.map((t) => t.id))
    const incoming = rows.filter((r) => !localIds.has(r.id))
    if (incoming.length) {
      submitted = [...incoming, ...submitted]
      emit()
    }
  } catch { /* offline — seeds + local still render */ }
}

async function persistRemote(item) {
  if (!remoteEnabled()) return
  try {
    await fetch(`${SB_URL}/rest/v1/${TABLE}`, {
      method: 'POST',
      headers: {
        apikey: SB_KEY,
        Authorization: `Bearer ${SB_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ name: item.name, role: item.role, quote: item.quote, rating: item.rating }),
    })
  } catch { /* best-effort */ }
}

/** Submit a new testimonial. Shows instantly, persists, and emails you a copy. */
export async function addTestimonial({ name, role, quote, rating = 5 }) {
  const item = decorate({
    id: `local-${Date.now()}`,
    name: name?.trim() || 'Anonymous',
    role: role?.trim() || 'Client',
    quote: quote.trim(),
    rating,
    fresh: true,
  })
  submitted = [item, ...submitted]
  saveLocal()
  emit()

  persistRemote(item)
  deliver({
    subject: `New 09LABS testimonial from ${item.name}`,
    from_name: item.name,
    role: item.role,
    rating: `${rating}/5`,
    testimonial: item.quote,
  })

  return item
}
