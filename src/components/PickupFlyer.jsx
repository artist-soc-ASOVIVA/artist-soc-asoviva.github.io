import { Link } from 'react-router-dom'

export default function PickupFlyer({ title = 'ピックアップ', to = '/goods/cc64' }) {
  return (
    <Link
      className="vertical-notice-tab"
      to={to}
      aria-label={`${title}。Comic City福岡64のグッズを見る`}
    >
      <span>{title}：新作グッズ＆ガチャ情報</span>
      <span aria-hidden="true">↗</span>
    </Link>
  )
}
