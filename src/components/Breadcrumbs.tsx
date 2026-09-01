import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type BreadcrumbItem = {
  label: string
  path?: string
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  if (!items.length) {
    return null
  }

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs" style={{ margin: '16px 0 24px' }}>
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          color: '#d6d0c7',
          fontSize: '0.9rem',
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const content: ReactNode = item.path && !isLast ? (
            <Link to={item.path} style={{ color: '#d6d0c7', textDecoration: 'none' }}>
              {item.label}
            </Link>
          ) : (
            <span style={{ color: '#f5f1eb', fontWeight: 600 }}>{item.label}</span>
          )

          return (
            <li key={`${item.label}-${index}`} style={{ display: 'flex', alignItems: 'center' }}>
              {content}
              {!isLast && <span style={{ margin: '0 8px', color: '#8a7d73' }}>/</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
