import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchMicrocmsList } from '../libs/microcms'

const goodsCategories = [
  { id: 'all', label: 'すべて' },
  { id: 'game', label: 'ゲーム' },
  { id: 'goods', label: 'グッズ' },
  { id: 'others', label: 'その他' },
]

function getMicrocmsEventCode(event) {
  return event.toUpperCase().replace(/^CC(?=\d)/, 'CCF')
}

function getGoodsCategory(category) {
  if (category === 'game') return 'game'
  if (!category || category === 'others') return 'others'
  return 'goods'
}

export default function GoodsEventPage() {
  const { event = 'cc64' } = useParams()
  const eventCode = getMicrocmsEventCode(event)
  const [goods, setGoods] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('recommended')
  const [visibleCount, setVisibleCount] = useState(8)
  const eventNumber = event.match(/\d+$/)?.[0] ?? event

  useEffect(() => {
    let isCurrent = true
    setIsLoading(true)
    setError('')
    setGoods([])

    fetchMicrocmsList('goods', { filters: `event[contains]${eventCode}` })
      .then((items) => {
        if (isCurrent) {
          setGoods(items)
        }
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
  }, [eventCode])

  useEffect(() => {
    setActiveCategory('all')
    setSortOrder('recommended')
    setVisibleCount(8)
  }, [event])

  const matchingGoods = goods
    .filter((item) => activeCategory === 'all' || getGoodsCategory(item.category) === activeCategory)
    .slice()

  if (sortOrder === 'newest') {
    matchingGoods.sort((a, b) => Date.parse(b.publishedAt ?? b.createdAt) - Date.parse(a.publishedAt ?? a.createdAt))
  } else if (sortOrder === 'price-ascending') {
    matchingGoods.sort((a, b) => Number(a.price) - Number(b.price))
  } else if (sortOrder === 'price-descending') {
    matchingGoods.sort((a, b) => Number(b.price) - Number(a.price))
  }

  const visibleItems = matchingGoods.slice(0, visibleCount)

  return (
    <main className="goods-catalog">
      <section className="goods-catalog__hero" aria-labelledby="goods-catalog-title">
        <span className="goods-catalog__shape goods-catalog__shape--blue" aria-hidden="true" />
        <span className="goods-catalog__shape goods-catalog__shape--pink" aria-hidden="true" />
        <span className="goods-catalog__shape goods-catalog__shape--yellow" aria-hidden="true" />
        <svg className="goods-catalog__controller" viewBox="0 0 128 88" aria-hidden="true">
          <path d="M36 17h56c13 0 23 9 26 22l8 29c2 9-8 16-16 10L89 62H39L18 78C10 84 1 77 3 68l8-29c3-13 12-22 25-22Z" fill="white" />
          <path d="M33 35v20M23 45h20" stroke="#111318" strokeLinecap="round" strokeWidth="7" />
          <circle cx="92" cy="38" r="4" fill="#1688e8" />
          <circle cx="104" cy="46" r="4" fill="#f0448a" />
          <circle cx="91" cy="53" r="4" fill="#ffca28" />
          <circle cx="80" cy="45" r="4" fill="#19a76f" />
        </svg>
        <div className="goods-catalog__hero-copy">
          <h1 id="goods-catalog-title">GOODS</h1>
          <p>商品一覧</p>
        </div>
      </section>

      <div className="goods-catalog__content">
        <nav className="goods-catalog__breadcrumb" aria-label="パンくずリスト">
          <Link to="/">HOME</Link>
          <span aria-hidden="true">›</span>
          <Link to="/goods">GOODS</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Comic City福岡{eventNumber}</span>
        </nav>

        <div className="goods-catalog__toolbar">
          <div className="goods-catalog__filters" role="group" aria-label="商品カテゴリで絞り込む">
            {goodsCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                className={activeCategory === category.id ? 'is-active' : ''}
                aria-pressed={activeCategory === category.id}
                onClick={() => {
                  setActiveCategory(category.id)
                  setVisibleCount(8)
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
          <label className="goods-catalog__sort">
            <span className="visually-hidden">商品を並び替える</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="recommended">おすすめ順</option>
              <option value="newest">新着順</option>
              <option value="price-ascending">価格が安い順</option>
              <option value="price-descending">価格が高い順</option>
            </select>
          </label>
        </div>

        {error ? (
          <div className="empty-state" role="alert">
            <p>{error}</p>
          </div>
        ) : isLoading ? (
          <p className="status-message" role="status">商品情報を読み込んでいます…</p>
        ) : matchingGoods.length > 0 ? (
          <>
            <div className="goods-catalog__grid">
              {visibleItems.map((item) => {
                const publishedTime = Date.parse(item.publishedAt ?? item.createdAt)
                const isNew = Number.isFinite(publishedTime)
                  && Date.now() - publishedTime < 30 * 24 * 60 * 60 * 1000
                  && publishedTime <= Date.now()

                return (
                  <article className="goods-catalog__card" key={item.id}>
                    <div className="goods-catalog__image">
                      {item.image?.url ? (
                        <img
                          src={item.image.url}
                          alt={item.title ?? item.name ?? 'グッズ画像'}
                          loading="lazy"
                        />
                      ) : (
                        <span>画像準備中</span>
                      )}
                      {isNew && <span className="goods-catalog__new">NEW</span>}
                    </div>
                    <span className="goods-catalog__category">
                      {goodsCategories.find((category) => category.id === getGoodsCategory(item.category))?.label}
                    </span>
                    <h2>{item.title ?? item.name}</h2>
                    {item.price !== undefined && item.price !== null && item.price !== '' && (
                      <p className="goods-catalog__price">¥{Number(item.price).toLocaleString('ja-JP')}</p>
                    )}
                    {item.description && <p className="goods-catalog__description">{item.description}</p>}
                  </article>
                )
              })}
            </div>
            {visibleItems.length < matchingGoods.length && (
              <button
                type="button"
                className="goods-catalog__more"
                onClick={() => setVisibleCount((count) => count + 8)}
              >
                もっと見る <span aria-hidden="true">→</span>
              </button>
            )}
          </>
        ) : (
          <div className="empty-state">
            <p>商品情報は現在準備中です。</p>
          </div>
        )}

        <aside className="goods-catalog__event">
          <div>
            <span>EVENT INFORMATION</span>
            <h2>Comic City福岡{eventNumber}</h2>
            <p>イベントの最新情報はこちらからご確認ください。</p>
            <Link to="/events">イベント情報を見る <span aria-hidden="true">→</span></Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
