import { useState, useEffect } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Keyboard } from 'lucide-react'
import { SHORTCUTS } from '../../constants'
import { getModifierLabel, isMac } from '../../utils/platform'

export function KeyboardShortcutsHelp() {
  const [open, setOpen] = useState(false)
  const mod = getModifierLabel()

  useEffect(() => {
    const handleHelp = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '?' || e.key === '/')) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener('keydown', handleHelp)
    return () => document.removeEventListener('keydown', handleHelp)
  }, [])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={`Show keyboard shortcuts (${isMac() ? 'Cmd' : 'Ctrl'}+?)`}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="shortcuts-help-btn"
        >
          <Keyboard size={20} aria-hidden />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="shortcuts-modal-overlay" />
        <Dialog.Content className="shortcuts-modal">
          <Dialog.Title className="visually-hidden">Keyboard Shortcuts</Dialog.Title>
          <h2 id="shortcuts-title">Keyboard Shortcuts</h2>
          <p className="shortcuts-platform-hint">
            {isMac() ? 'Mac: Use ⌘ (Command)' : 'Windows/Linux: Use Ctrl'}
          </p>
          <ul className="shortcuts-list">
            {SHORTCUTS.map(({ key, action }) => (
              <li key={key}>
                <kbd>{`${mod} + ${key}`}</kbd>
                <span>{action}</span>
              </li>
            ))}
          </ul>
          <Dialog.Close asChild>
            <button type="button" className="shortcuts-close" aria-label="Close keyboard shortcuts">
              Close
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
