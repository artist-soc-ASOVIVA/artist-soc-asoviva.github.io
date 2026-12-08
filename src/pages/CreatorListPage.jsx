import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import { fetchMicrocmsList } from '../libs/microcms'

export default function CreatorListPage() {
  const [creators, setCreators] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    fetchMicrocmsList('creators')
      .then((items) => {
        if (isCurrent) setCreators(items)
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
        eyebrow="Creators"
        title="クリエイター"
        description="ASOVIVAの活動に参加しているクリエイターをご紹介します。"
      />

      {isLoading ? (
        <p className="status-message" role="status">クリエイターを読み込んでいます…</p>
      ) : error ? (
        <div className="empty-state" role="alert">
          <p>クリエイター情報を読み込めませんでした。再度お試しください。</p>
        </div>
      ) : creators.length > 0 ? (
        <div className="creator-grid">
          {creators.map((creator) => (
            <Link
              className="creator-card"
              to={`/creators/${creator.id}`}
              key={creator.id}
            >
              {creator.profileImage?.url && (
                <img src={creator.profileImage.url} alt="" loading="lazy" />
              )}
              <h2>{creator.name}</h2>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>クリエイター情報は現在準備中です。</p>
        </div>
      )}
    </main>
  )
}
