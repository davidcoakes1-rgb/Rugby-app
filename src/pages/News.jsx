// News.jsx — latest articles from the Premiership Rugby RSS feed.
//
// Each card shows headline, optional thumbnail, date, and excerpt.
// Tapping opens the full article in a new browser tab.
// Source: premiershiprugby.com RSS, converted to JSON by rss2json.com.

import React from 'react'
import { useNews }    from '../hooks/useNews'
import { formatDate } from '../utils/api'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage   from '../components/ErrorMessage'
import PageHeader     from '../components/PageHeader'

export default function News() {
  const { articles, loading, error, refetch } = useNews()

  if (loading) return (
    <>
      <PageHeader title="News" subtitle="Latest headlines" />
      <LoadingSpinner message="Loading news…" />
    </>
  )

  if (error) return (
    <>
      <PageHeader title="News" subtitle="Latest headlines" />
      <ErrorMessage
        message="Couldn't load news right now. The RSS feed may be temporarily unavailable."
        onRetry={refetch}
      />
    </>
  )

  return (
    <div className="page-enter">
      <PageHeader title="News" subtitle="Latest from Premiership Rugby" />

      <div className="p-4 space-y-3">
        {articles.length === 0 ? (
          <p className="text-white/30 text-center py-12">No articles available</p>
        ) : (
          articles.map((article, i) => (
            <NewsCard key={i} article={article} />
          ))
        )}
      </div>
    </div>
  )
}

function NewsCard({ article }) {
  // Strip HTML tags from the description/excerpt that RSS feeds often include
  const rawExcerpt = article.description ?? ''
  const excerpt = rawExcerpt
    .replace(/<[^>]*>/g, '')  // Remove HTML tags
    .replace(/&nbsp;/g, ' ')   // Replace HTML entities
    .replace(/&amp;/g, '&')
    .trim()
    .slice(0, 160)

  // rss2json puts the thumbnail inside article.enclosure.link
  const thumbnail = article.enclosure?.link ?? article.thumbnail ?? null

  return (
    // Opens full article in a new tab — rel="noopener noreferrer" is a
    // security best practice when opening external links
    <a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      className="card block overflow-hidden transition-colors
                 hover:border-purple-500/40 active:scale-[0.99] active:opacity-90"
    >
      {/* Thumbnail if available */}
      {thumbnail && (
        <img
          src={thumbnail}
          alt={article.title}
          className="w-full h-40 object-cover"
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none' }}
        />
      )}

      <div className="p-4">
        <p className="text-white/35 text-[11px] mb-1.5">{formatDate(article.pubDate)}</p>
        <h3 className="font-bold text-sm leading-snug mb-2">{article.title}</h3>
        {excerpt && (
          <p className="text-white/50 text-xs leading-relaxed line-clamp-3">
            {excerpt}
          </p>
        )}
        <p className="text-purple-400 text-xs font-semibold mt-3">Read more →</p>
      </div>
    </a>
  )
}
