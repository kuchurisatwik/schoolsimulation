import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/icons'

export function NotFound({ message = 'We could not find that page.' }: { message?: string }) {
  return (
    <div className="page">
      <div className="empty-state" style={{ marginTop: 'var(--s-9)' }}>
        <p className="eyebrow">404</p>
        <p className="empty-state__title" style={{ fontSize: 'var(--t-xl)' }}>
          {message}
        </p>
        <p>Head back to the class list and pick up from there.</p>
        <Link to="/classes" className="btn btn--primary" style={{ marginTop: 'var(--s-5)' }}>
          Choose a class
          <ArrowRightIcon size={15} />
        </Link>
      </div>
    </div>
  )
}
