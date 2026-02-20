/**
 * Accessible loader with screen reader support.
 * Uses role="status", aria-live="polite", and aria-busy for announcements.
 */
export function AccessibleLoader({ loading, label = 'Loading...', className = '' }) {
  if (!loading) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
      className={`accessible-loader ${className}`.trim()}
    >
      <span className="visually-hidden">{label}</span>
      <span className="loader-spinner" aria-hidden="true" />
    </div>
  )
}
