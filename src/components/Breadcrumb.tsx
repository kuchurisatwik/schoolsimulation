import { Link } from 'react-router-dom'
import { ChevronRightIcon, HomeIcon } from './icons'

export interface Crumb {
  label: string
  to?: string
}

/**
 * Breadcrumb trail: Home → Class 8 → Physics → Force and Pressure.
 * The last crumb is always the current page and is never a link.
 */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link className="breadcrumb__link" to="/">
        <HomeIcon size={14} />
        <span className="sr-only">Home</span>
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <span key={`${item.label}-${index}`} style={{ display: 'inline-flex', alignItems: 'center', minWidth: 0 }}>
            <ChevronRightIcon size={13} className="breadcrumb__sep" />
            {isLast || !item.to ? (
              <span className="breadcrumb__current" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link className="breadcrumb__link" to={item.to}>
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
