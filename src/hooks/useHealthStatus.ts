import { useEffect, useState } from 'react'
import { CONFIG } from '../config'

type Status = 'unknown' | 'ok' | 'error'

interface State {
  status: Status
  lastChecked?: string
}

export function useHealthStatus(): State {
  const [state, setState] = useState<State>({ status: 'unknown' })

  useEffect(() => {
    if (!CONFIG.ENABLE_HEALTH_FETCH) return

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
      .finally(() => clearTimeout(timeout))

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return state
}
