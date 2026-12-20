// Per-process fixed-window limiter. Expired entries are removed and memory is bounded.
export function createRateLimiter(limit: number, windowMs: number, maxKeys = 10_000) {
  const entries = new Map<string, { count: number; resetAt: number }>()
  return (key: string, now = Date.now()): number => {
    for (const [id, entry] of entries) {
      if (entry.resetAt <= now) entries.delete(id)
    }
    let entry = entries.get(key)
    if (!entry) {
      if (entries.size >= maxKeys) return Math.ceil(windowMs / 1000)
      entry = { count: 0, resetAt: now + windowMs }
      entries.set(key, entry)
    }
    if (entry.count >= limit) return Math.ceil((entry.resetAt - now) / 1000)
    entry.count++
    return 0
  }
}
