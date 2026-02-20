import { useState, useCallback, useEffect } from 'react'
import { Volume2, Square } from 'lucide-react'
import { speak, ensureVoicesLoaded } from '../../utils/speech'

/**
 * Extracts readable text from the page in logical order for screen readers / TTS.
 */
function getPageText() {
  const parts = []
  const header = document.querySelector('.site-header')
  const main = document.getElementById('main-content')
  const footer = document.querySelector('.site-footer')

  if (header) {
    const headerText = header.innerText?.trim()
    if (headerText) parts.push(headerText)
  }
  if (main) {
    const mainText = main.innerText?.trim()
    if (mainText) parts.push(mainText)
  }
  if (footer) {
    const footerText = footer.innerText?.trim()
    if (footerText) parts.push(footerText)
  }

  return parts.filter(Boolean).join('. ')
}

export function ReadPage({ simpleLanguage }) {
  const [isReading, setIsReading] = useState(false)
  const [supported, setSupported] = useState(false)

  const stopReading = useCallback(() => {
    window.speechSynthesis?.cancel()
    setIsReading(false)
  }, [])

  const readPage = useCallback(() => {
    if (!window.speechSynthesis) return
    if (isReading) {
      stopReading()
      return
    }

    const text = getPageText()
    if (!text?.trim()) return

    speak(text, {
      rate: 0.9,
      volume: 1,
      onEnd: () => setIsReading(false),
    })
    setIsReading(true)
  }, [isReading, stopReading])

  useEffect(() => {
    setSupported(!!window.speechSynthesis)
    ensureVoicesLoaded()
  }, [])

  useEffect(() => {
    const handleReadPage = () => readPage()
    window.addEventListener('read-page', handleReadPage)
    return () => window.removeEventListener('read-page', handleReadPage)
  }, [readPage])

  useEffect(() => {
    return () => window.speechSynthesis?.cancel()
  }, [])

  if (!supported) return null

  return (
    <button
      type="button"
      onClick={readPage}
      aria-label={
        isReading
          ? simpleLanguage
            ? 'Stop reading page'
            : 'Stop reading page aloud'
          : simpleLanguage
            ? 'Read whole page aloud'
            : 'Read whole page aloud - hear all content spoken'
      }
      aria-pressed={isReading}
      className={`read-page-btn ${isReading ? 'reading' : ''}`}
    >
      {isReading ? (
        <Square size={18} aria-hidden />
      ) : (
        <Volume2 size={18} aria-hidden />
      )}
      <span aria-hidden="true">{isReading ? 'Stop' : 'Read Page'}</span>
    </button>
  )
}
