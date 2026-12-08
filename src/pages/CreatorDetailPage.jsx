import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import { fetchMicrocmsDetail } from '../libs/microcms'

export default function CreatorDetailPage() {
  const { id } = useParams()
  const [creator, setCreator] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true
    setIsLoading(true)
    setError('')

    fetchMicrocmsDetail('creators', id)
      .then((item) => {
        if (isCurrent) setCreator(item)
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
  }, [id])

  if (isLoading) {
    return (
      <main className="page-shell">
        <p className="status-message" role="status">クリエイター情報を読み込んでいます…</p>
      </main>
    )
  }

  if (error || !creator) {
    return (
      <main className="page-shell">
        <div className="empty-state" role={error ? 'alert' : 'status'}>
          <p>{error ? 'クリエイター情報を読み込めませんでした。' : '該当するクリエイターが見つかりません。'}</p>
        </div>
      </main>
    )
  }

  return (
    <main className="page-shell creator-detail">
      {creator.profileImage?.url && (
        <img src={creator.profileImage.url} alt="" />
      )}
      <PageHeading eyebrow="Creator" title={creator.name} />
      {creator.profile && <p>{creator.profile}</p>}
    </main>
  )
}
