/**
 * Detect OS for platform-specific shortcut display.
 * Mac uses Cmd (⌘), Windows/Linux use Ctrl.
 */
export function isMac() {
  if (typeof navigator === 'undefined') return false
  const p = navigator.platform?.toLowerCase() ?? ''
  const ua = navigator.userAgent?.toLowerCase() ?? ''
  return (
    p.includes('mac') ||
    p === 'iphone' ||
    p === 'ipad' ||
    ua.includes('mac os') ||
    ua.includes('macintosh')
  )
}

/** Modifier key label: "⌘" on Mac, "Ctrl" on Windows/Linux */
export function getModifierKey() {
  return isMac() ? '⌘' : 'Ctrl'
}

/** Full modifier for shortcuts help: "⌘ (Cmd)" on Mac, "Ctrl" on Windows/Linux */
export function getModifierLabel() {
  return isMac() ? '⌘ (Cmd)' : 'Ctrl'
}
