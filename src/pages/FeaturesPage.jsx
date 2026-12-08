import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import { fetchMicrocmsList } from '../libs/microcms'

export default function FeaturesPage() {
  const [features, setFeatures] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    fetchMicrocmsList('features')
      .then((items) => {
        if (isCurrent) setFeatures(items)
      })
      .catch((reason) => {
        if (isCurrent) setError(reason.message)
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false)
      })

    return () => {
      isCurrent = false
    }
  }, [])

  return (
    <main className="page-shell">
      <PageHeading
        eyebrow="Features"
        title="特集"
        description="ASOVIVAの企画やピックアップコンテンツをご紹介します。"
      />

      {isLoading ? (
        <p className="status-message" role="status">特集を読み込んでいます…</p>
      ) : error ? (
        <div className="empty-state" role="alert">
          <p>特集を読み込めませんでした。時間をおいて再度お試しください。</p>
        </div>
      ) : features.length > 0 ? (
        <div className="feature-grid">
          {features.map((feature) => (
            <article
              className={`feature-card ${feature.image?.url ? '' : 'is-text-only'}`}
              key={feature.id}
            >
              {feature.image?.url && (
                <img src={feature.image.url} alt="" loading="lazy" />
              )}
              <div>
                <h2>{feature.title}</h2>
                {feature.description && <p>{feature.description}</p>}
                {feature.link && (
                  <a href={feature.link} target="_blank" rel="noopener noreferrer">
                    詳しく見る <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>特集コンテンツは現在準備中です。</p>
          <Link className="text-link" to="/events">イベント情報を見る <span aria-hidden="true">→</span></Link>
        </div>
      )}
    </main>
  )
}
