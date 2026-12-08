import { useEffect, useState } from 'react'
import PageHeading from '../components/PageHeading'
import { fetchMicrocmsList } from '../libs/microcms'

export default function NewsPage() {
  const [news, setNews] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    fetchMicrocmsList('news')
      .then((items) => {
        if (isCurrent) setNews(items)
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
        eyebrow="News"
        title="お知らせ"
        description="ASOVIVAの最新情報をお届けします。"
      />

      {isLoading ? (
        <p className="status-message" role="status">お知らせを読み込んでいます…</p>
      ) : error ? (
        <div className="empty-state" role="alert">
          <p>お知らせを読み込めませんでした。時間をおいて再度お試しください。</p>
        </div>
      ) : news.length > 0 ? (
        <ul className="news-list">
          {news.map((item) => (
            <li key={item.id}>
              {item.publishedAt && (
                <time dateTime={item.publishedAt}>
                  {new Intl.DateTimeFormat('ja-JP', { dateStyle: 'medium' }).format(
                    new Date(item.publishedAt),
                  )}
                </time>
              )}
              <span>{item.title}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <p>現在、新しいお知らせはありません。</p>
        </div>
      )}
    </main>
  )
}
