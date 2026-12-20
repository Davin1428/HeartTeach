import { Link } from 'react-router'

export function NotFoundScreen() {
  return (
    <div className="screen">
      <section className="card">
        <h1 tabIndex={-1}>Page not found</h1>
        <p>We couldn&rsquo;t find that page.</p>
        <Link className="button button--primary" to="/">
          Go to Home
        </Link>
      </section>
    </div>
  )
}
