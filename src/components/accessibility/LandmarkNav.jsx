import { LANDMARKS } from '../../constants'

export function LandmarkNav() {
  return (
    <nav className="landmark-nav" aria-label="Page landmarks">
      <h2 className="visually-hidden">Jump to section</h2>
      <ul className="landmark-list">
        {LANDMARKS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="landmark-link">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
