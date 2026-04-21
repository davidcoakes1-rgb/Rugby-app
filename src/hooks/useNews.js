import { useState, useEffect } from 'react'
import { fetchNews } from '../utils/api'

export function useNews() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchNews()
      setArticles(data)
    } catch (err) {
      setError(err.message ?? 'Failed to load news articles')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return { articles, loading, error, refetch: load }
}
