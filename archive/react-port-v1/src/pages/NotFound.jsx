import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page Not Found - Behzad Dental Clinic' })

  return (
    <section className="page-header">
      <div className="page-header-container">
        <h1>Page Not Found</h1>
        <p>
          <Link to="/">Return to the home page</Link>
        </p>
      </div>
    </section>
  )
}
