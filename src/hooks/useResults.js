import { useState, useEffect } from 'react'

export function useResults() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/results')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      if (data._debug) throw new Error(data._message)
      setResults(data)
    } catch (err) {
      setError(err.message ?? 'Failed to load results')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  return { results, loading, error, refetch: load }
}
