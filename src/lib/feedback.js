/** Tiny event bus so any button can open the feedback/testimonial form. */
const EVT = '09labs:feedback-open'

export function openFeedback() {
  window.dispatchEvent(new CustomEvent(EVT))
}

export function onOpenFeedback(handler) {
  window.addEventListener(EVT, handler)
  return () => window.removeEventListener(EVT, handler)
}
