import { useEffect } from 'react'

export function LiveAnnouncer({ message, onClear }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => onClear?.(), 1500)
    return () => clearTimeout(t)
  }, [message, onClear])

  if (!message) return null

  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="visually-hidden">
      {message}
    </div>
  )
}
