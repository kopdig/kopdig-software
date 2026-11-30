import { useCallback, useEffect, useState } from 'react'
import { CONFIG } from '../config'

type Status = 'unknown' | 'ok' | 'error'

interface State {
  status: Status
  lastChecked?: string
  loading?: boolean
}

export function useHealthStatus(): State & { refetch: () => void } {
  const [state, setState] = useState<State>({
    status: 'unknown',
    // A live probe is already in flight when auto-fetch is enabled.
    loading: CONFIG.ENABLE_HEALTH_FETCH,
  })

  const runProbe = useCallback(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)

    fetch(CONFIG.BACKEND_HEALTH_URL, { signal: controller.signal })
      .then(async (res) => {
        if (res.status === 404 || res.status === 401) {
          setState({ status: 'unknown', lastChecked: new Date().toISOString() })
          return
        }
        const body = await res.json().catch(() => null)
        const ok = body?.ok === true
        setState({
          status: ok ? 'ok' : 'error',
          lastChecked: new Date().toISOString(),
        })
      })
      .catch(() => {
        setState({ status: 'error', lastChecked: new Date().toISOString() })
      })
      .finally(() => {
        clearTimeout(timeout)
        setState((prev) => ({ ...prev, loading: false }))
      })
  }, [])

  useEffect(() => {
    if (!CONFIG.ENABLE_HEALTH_FETCH) return
    runProbe()
  }, [runProbe])

  const refetch = useCallback(() => {
    // Manual retry is always allowed, even when auto-fetch is disabled.
    setState((prev) => ({ ...prev, loading: true }))
    runProbe()
  }, [runProbe])

  return { ...state, refetch }
}
