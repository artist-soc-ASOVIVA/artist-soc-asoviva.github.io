export default function PageHeading({ eyebrow, title, description }) {
  return (
    <header className="page-heading">
      <span className="page-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  )
}
