/**
 * Small wrapper around the browser's localStorage.
 *
 * Everything saved here stays on this device only. It is never sent anywhere.
 * If storage is blocked (for example in some private browsing modes), values
 * are kept in memory for this visit and `isPersistent()` returns false so the
 * screen can say so, instead of losing data silently.
 */

const PREFIX = 'heartteach:'
const memory = new Map<string, string>()
let persistent = true

function storage(): Storage | null {
  try {
    const s = window.localStorage
    const probe = `${PREFIX}__probe`
    s.setItem(probe, '1')
    s.removeItem(probe)
    return s
  } catch {
    persistent = false
    return null
  }
}

export function readJson<T>(key: string, fallback: T): T {
  const s = storage()
  const raw = s ? s.getItem(PREFIX + key) : (memory.get(PREFIX + key) ?? null)
  if (raw === null) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeJson<T>(key: string, value: T): void {
  const raw = JSON.stringify(value)
  const s = storage()
  if (s) {
    try {
      s.setItem(PREFIX + key, raw)
      return
    } catch {
      persistent = false
    }
  }
  memory.set(PREFIX + key, raw)
}

export function removeKey(key: string): void {
  storage()?.removeItem(PREFIX + key)
  memory.delete(PREFIX + key)
}

/** False when the browser blocked storage and data lasts only for this visit. */
export function isPersistent(): boolean {
  storage()
  return persistent
}
