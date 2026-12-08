import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'

const games = [
  {
    title: '刹那の「ワタシモイレテヨ」斬り',
    description: 'ワタシモイレテヨの世界を楽しむデジタルゲーム。',
    to: '/games/watashimo',
  },
  {
    title: 'ルンルンのおいしい！らっしゅ',
    description: 'ルンルンのおいしい！らっしゅをプレイ。',
    to: '/games/runrun',
  },
]

export default function SpecialPage() {
  return (
    <main className="page-shell">
      <PageHeading
        eyebrow="Special"
        title="スペシャル"
        description="ASOVIVAのゲームやデジタルコンテンツをお楽しみください。"
      />

      <div className="special-grid">
        {games.map((game, index) => (
          <Link className="special-card" to={game.to} key={game.to}>
            <span className="special-card__number">{String(index + 1).padStart(2, '0')}</span>
            <h2>{game.title}</h2>
            <p>{game.description}</p>
            <span className="special-card__link">コンテンツを見る <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </main>
  )
}
