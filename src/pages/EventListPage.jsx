import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'

const events = [
  { number: '65', link: '/goods/cc65', status: '公開中' },
  { number: '64', link: '/goods/cc64', status: '公開中' },
  {
    number: '63',
    link: 'https://sites.google.com/ryukyugame.page/asoviva-mg-project/ccfukuoka63_flyer',
    status: '外部ページ',
  },
  {
    number: '62',
    link: 'https://sites.google.com/ryukyugame.page/asoviva-mg-project/ccfukuoka62_flyer',
    status: '外部ページ',
  },
]

export default function EventListPage() {
  return (
    <main className="page-shell">
      <PageHeading
        eyebrow="Goods"
        title="イベント"
        description="開催イベントごとのグッズ・フライヤーをご覧いただけます。"
      />

      <div className="event-grid">
        {events.map((event) => {
          const content = (
            <>
              <span>Comic City福岡</span>
              <strong>CC{event.number}</strong>
              <small>{event.status}</small>
            </>
          )

          return event.link.startsWith('http') ? (
            <a
              className="event-card"
              href={event.link}
              key={event.number}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content}
            </a>
          ) : (
            <Link className="event-card" to={event.link} key={event.number}>
              {content}
            </Link>
          )
        })}
      </div>
    </main>
  )
}
