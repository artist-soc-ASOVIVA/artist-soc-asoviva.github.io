import { useEffect, useState } from 'react'
import PageHeading from '../components/PageHeading'
import { fetchMicrocmsList } from '../libs/microcms'

export default function GoodsTopPage() {
  const [goodsList, setGoodsList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    fetchMicrocmsList('goods')
      .then((items) => {
        if (isCurrent) setGoodsList(items)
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
        eyebrow="Goods"
        title="頒布グッズ一覧"
        description="イベントで頒布しているグッズをご紹介します。"
      />

      {isLoading ? (
        <p className="status-message" role="status">グッズを読み込んでいます…</p>
      ) : error ? (
        <div className="empty-state" role="alert">
          <p>{error}</p>
        </div>
      ) : goodsList.length > 0 ? (
        <div className="goods-list">
          {goodsList.map((goods) => (
            <article key={goods.id} className="goods-item">
              {goods.image?.url && (
                <div className="goods-item__image">
                  <img
                    src={goods.image.url}
                    alt={goods.title ?? 'グッズ画像'}
                    loading="lazy"
                  />
                </div>
              )}
              <div className="goods-item__details">
                <h2>{goods.title}</h2>
                {goods.price !== undefined && goods.price !== null && goods.price !== '' && (
                  <p className="goods-item__price">{goods.price}円</p>
                )}
                {goods.description && <p className="goods-item__description">{goods.description}</p>}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>グッズ情報は現在準備中です。</p>
        </div>
      )}
    </main>
  )
}
