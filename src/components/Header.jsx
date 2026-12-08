import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import logoUrl from '../../official-shop/src/assets/img/common/asoviva_logo.png'

const goodsEvents = [
  {
    number: '65',
    to: '/goods/cc65',
  },
  {
    number: '64',
    to: '/goods/cc64',
  },
  {
    number: '63↗',
    href: 'https://sites.google.com/ryukyugame.page/asoviva-mg-project/ccfukuoka63_flyer',
  },
  {
    number: '62↗',
    href: 'https://sites.google.com/ryukyugame.page/asoviva-mg-project/ccfukuoka62_flyer',
  },
]

const games = [
  { title: '刹那の「ワタシモイレテヨ」斬り', to: '/games/watashimo' },
  { title: 'ルンルンのおいしい！らっしゅ', to: '/games/runrun' },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isGoodsMenuOpen, setIsGoodsMenuOpen] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    function closeMenus(event) {
      if (!headerRef.current?.contains(event.target)) {
        setIsMobileMenuOpen(false)
        setIsGoodsMenuOpen(false)
      }
    }

    document.addEventListener('click', closeMenus)
    return () => document.removeEventListener('click', closeMenus)
  }, [])

  function closeMenus() {
    setIsMobileMenuOpen(false)
    setIsGoodsMenuOpen(false)
  }

  return (
    <header className="cune-header" ref={headerRef}>
      <svg className="paint-decoration-left" viewBox="0 0 200 120" aria-hidden="true">
        <path className="paint-pink" d="M-30 80 L120 -20" strokeWidth="26" strokeLinecap="round" />
        <path className="paint-blue" d="M-10 110 L150 -10" strokeWidth="20" strokeLinecap="round" />
      </svg>
      <svg className="paint-decoration-right" viewBox="0 0 200 120" aria-hidden="true">
        <path className="paint-pink" d="M50 140 L210 20" strokeWidth="24" strokeLinecap="round" />
        <path className="paint-blue" d="M80 150 L230 40" strokeWidth="18" strokeLinecap="round" />
      </svg>

      <div className="cune-header-container">
        <Link
          to="/"
          className="asoviva_logo"
          aria-label="ASOVIVAトップ"
          onClick={closeMenus}
        >
          <img src={logoUrl} alt="ASOVIVA" />
        </Link>

        <nav
          className={`cune-nav ${isMobileMenuOpen ? 'is-open' : ''}`}
          aria-label="メインナビゲーション"
        >
          <ul className="cune-nav-list">
            <li className={`has-megamenu ${isGoodsMenuOpen ? 'is-active' : ''}`}>
              <button
                type="button"
                className="nav-item nav-button"
                aria-expanded={isGoodsMenuOpen}
                onClick={() => setIsGoodsMenuOpen((isOpen) => !isOpen)}
              >
                各種商品
                <span aria-hidden="true">{isGoodsMenuOpen ? '−' : '＋'}</span>
              </button>
              <div className="mega-menu">
                <div className="mega-menu-inner">
                  <section className="mega-menu-column" aria-labelledby="goods-menu-title">
                    <h2 className="mega-menu-title" id="goods-menu-title">グッズ販売</h2>
                    <ul className="mega-menu-list">
                      {goodsEvents.map((event) => (
                        <li key={event.number}>
                          {event.to ? (
                            <Link to={event.to} onClick={closeMenus}>
                              Comic City福岡{event.number}
                            </Link>
                          ) : (
                            <a
                              href={event.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={closeMenus}
                            >
                              Comic City福岡{event.number}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mega-menu-column" aria-labelledby="game-menu-title">
                    <h2 className="mega-menu-title" id="game-menu-title">デジタルゲーム</h2>
                    <ul className="mega-menu-list">
                      {games.map((game) => (
                        <li key={game.to}>
                          <Link to={game.to} onClick={closeMenus}>{game.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            </li>
            <li className="nav-divider" aria-hidden="true" />
            <li><Link to="/events" className="nav-item" onClick={closeMenus}>イベント</Link></li>
            <li className="nav-divider" aria-hidden="true" />
            <li><Link to="/features" className="nav-item" onClick={closeMenus}>特集</Link></li>
            <li className="nav-divider" aria-hidden="true" />
            <li><Link to="/news" className="nav-item" onClick={closeMenus}>ニュース</Link></li>
            <li className="nav-divider" aria-hidden="true" />
            <li><Link to="/special" className="nav-item" onClick={closeMenus}>スペシャル</Link></li>
            <li className="nav-divider" aria-hidden="true" />
            <li><Link to="/creators" className="nav-item" onClick={closeMenus}>クリエイター</Link></li>
          </ul>
        </nav>

        <div className="cune-actions">
          <a
            href="https://x.com/Asoviva2024"
            target="_blank"
            rel="noopener noreferrer"
            className="twitter-btn"
            aria-label="ASOVIVA公式X（新しいタブで開く）"
          >
            X
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={isMobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => {
              setIsMobileMenuOpen((isOpen) => !isOpen)
              setIsGoodsMenuOpen(false)
            }}
          >
            <span aria-hidden="true">{isMobileMenuOpen ? '×' : '☰'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
