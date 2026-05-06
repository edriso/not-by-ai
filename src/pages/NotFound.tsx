import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 0' }}>
      <h1>Page not found</h1>
      <p>That route does not exist yet. Use the sidebar to find what you need.</p>
      <Link to="/">Go to home</Link>
    </div>
  )
}
