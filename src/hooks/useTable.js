import { useState, useEffect } from 'react'

export function useTable() {
  const [table, setTable]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/table')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      // If our scraper returned debug info instead of real data, surface it as an error
      if (data._debug) throw new Error(data._message)
      setTable(data)
    } catch (err) {
      setError(err.message ?? 'Failed to load league table')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  return { table, loading, error, refetch: load }
}
