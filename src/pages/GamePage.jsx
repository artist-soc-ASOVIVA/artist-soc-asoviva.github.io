import { useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading'

export default function GamePage() {
  const { game } = useParams()
  const isRunRun = game === 'runrun'
  const title = isRunRun
    ? 'ルンルンのおいしい！らっしゅ'
    : '刹那の「ワタシモイレテヨ」斬り'

  return (
    <main className="page-shell">
      <PageHeading eyebrow="Digital game" title={title} />
      <section className="game-panel">
        {isRunRun ? (
          <>
            <p>ルンルンのおいしい！らっしゅをプレイできます。</p>
            <a
              className="primary-button"
              href="https://unityroom.com/games/lunlun-delicious-rush"
              target="_blank"
              rel="noopener noreferrer"
            >
              ゲームをプレイする
              <span aria-hidden="true"> ↗</span>
            </a>
          </>
        ) : (
          <p>ゲームの詳細情報は現在準備中です。</p>
        )}
      </section>
    </main>
  )
}
