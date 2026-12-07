/**
 * Robust API Client with automatic reconnection, health monitoring,
 * and offline-first fallback.
 */

const BASE = '/api'
const TIMEOUT_MS = 3500
const HEALTH_CHECK_INTERVAL_MS = 10000

export type ConnectionStatus = 'online' | 'offline' | 'checking'

let currentStatus: ConnectionStatus = 'checking'
let nextAllowedCheck = 0
const listeners = new Set<(status: ConnectionStatus) => void>()

function setStatus(next: ConnectionStatus): void {
  if (currentStatus === next) return
  currentStatus = next
  for (const listener of listeners) listener(next)
}

async function request<T>(path: string, init?: RequestInit): Promise<T | null> {
  const now = Date.now()
  // If we recently failed, don't spam network, but allow retries after 3 seconds
  if (currentStatus === 'offline' && now < nextAllowedCheck) {
    return null
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller && typeof window !== 'undefined' ? window.setTimeout(() => controller.abort(), TIMEOUT_MS) : null

  try {
    const response = await fetch(`${BASE}${path}`, {
      ...init,
      signal: controller?.signal,
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    })

    if (!response.ok) {
      if (response.status === 404 && path.startsWith('/health')) {
        setStatus('offline')
      }
      return null
    }

    setStatus('online')
    return (await response.json()) as T
  } catch {
    setStatus('offline')
    nextAllowedCheck = Date.now() + 3000
    return null
  } finally {
    if (timer) window.clearTimeout(timer)
  }
}

// Background health check monitor
if (typeof window !== 'undefined' && typeof setInterval !== 'undefined') {
  const checkHealth = async () => {
    try {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
      const timer = controller ? setTimeout(() => controller.abort(), 2500) : null
      const res = await fetch(`${BASE}/health`, { signal: controller?.signal })
      if (timer) clearTimeout(timer)
      if (res && res.ok) {
        setStatus('online')
      } else {
        setStatus('offline')
      }
    } catch {
      setStatus('offline')
    }
  }

  // Initial check
  void checkHealth()
  // Periodic background check
  setInterval(checkHealth, HEALTH_CHECK_INTERVAL_MS)
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  put: <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  getStatus: (): ConnectionStatus => currentStatus,
  subscribeStatus: (listener: (status: ConnectionStatus) => void): () => void => {
    listeners.add(listener)
    listener(currentStatus)
    return () => listeners.delete(listener)
  },
}
