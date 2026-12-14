export function noteSuppressed(label, err) {
  const out = typeof console !== 'undefined' ? console : null
  if (!out || typeof out.debug !== 'function') return
  out.debug(`[dsh-grok-xsearch] suppressed (${label}):`, err?.message || err)
}
