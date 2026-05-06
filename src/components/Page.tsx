import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { flatNav } from '../data/nav'
import './Page.css'

type Props = {
  title: string
  intro?: ReactNode
  children: ReactNode
  path: string
}

export default function Page({ title, intro, children, path }: Props) {
  const idx = flatNav.findIndex((item) => item.path === path)
  const prev = idx > 0 ? flatNav[idx - 1] : null
  const next = idx >= 0 && idx < flatNav.length - 1 ? flatNav[idx + 1] : null

  return (
    <article className="page">
      <header className="page-header">
        <h1>{title}</h1>
        {intro ? <p className="page-intro">{intro}</p> : null}
      </header>
      <div className="page-body">{children}</div>
      <nav className="page-nav" aria-label="Page navigation">
        {prev ? (
          <Link to={prev.path} className="page-nav-link prev">
            <span className="page-nav-label">Previous</span>
            <span className="page-nav-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={next.path} className="page-nav-link next">
            <span className="page-nav-label">Next</span>
            <span className="page-nav-title">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}
