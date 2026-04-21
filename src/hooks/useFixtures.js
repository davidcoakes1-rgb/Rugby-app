import { useState, useEffect } from 'react'

export function useFixtures() {
  const [fixtures, setFixtures] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/fixtures')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      if (data._debug) throw new Error(data._message)
      setFixtures(data)
    } catch (err) {
      setError(err.message ?? 'Failed to load fixtures')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  return { fixtures, loading, error, refetch: load }
}
