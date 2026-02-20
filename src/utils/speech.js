/**
 * Shared speech synthesis utilities for better voice quality.
 * Selects high-quality voices and applies optimal settings.
 */

let cachedVoice = null

/** Prefer these voice name patterns (higher quality, more natural) */
const PREFERRED_VOICE_PATTERNS = [
  /google.*english/i,
  /microsoft.*(zira|david|mark|sabina)/i,
  /samantha|alex|karen|daniel|moira|victoria/i,
  /enhanced|premium|natural|neural/i,
  /amazon.*polly|aws/i,
]

function getVoices() {
  return window.speechSynthesis?.getVoices() ?? []
}

function selectBestVoice() {
  if (cachedVoice) return cachedVoice
  const voices = getVoices()
  if (!voices.length) return null

  // Prefer en-US
  const enUs = voices.filter((v) => v.lang.startsWith('en-US'))
  const pool = enUs.length ? enUs : voices

  // Try preferred patterns first
  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const match = pool.find((v) => pattern.test(v.name))
    if (match) {
      cachedVoice = match
      return match
    }
  }

  // Fall back to default or first en-US
  const defaultVoice = pool.find((v) => v.default)
  cachedVoice = defaultVoice ?? pool[0]
  return cachedVoice
}

/**
 * Speak text with optimized voice quality.
 * @param {string} text - Text to speak
 * @param {object} options - { rate, volume, pitch, onEnd }
 */
export function speak(text, options = {}) {
  if (!text?.trim() || !window.speechSynthesis) return

  const {
    rate = 0.92,
    volume = 1,
    pitch = 1,
    onEnd,
  } = options

  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text.trim())
  utterance.lang = 'en-US'
  utterance.rate = rate
  utterance.volume = volume
  utterance.pitch = pitch

  const voice = selectBestVoice()
  if (voice) utterance.voice = voice

  if (onEnd) {
    utterance.onend = onEnd
    utterance.onerror = onEnd
  }

  window.speechSynthesis.speak(utterance)
}

/** Ensure voices are loaded (Chrome/Safari need voiceschanged) */
export function ensureVoicesLoaded(callback) {
  if (!window.speechSynthesis) {
    callback?.()
    return
  }
  const voices = getVoices()
  if (voices.length > 0) {
    callback?.()
    return
  }
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    cachedVoice = null
    selectBestVoice()
    callback?.()
  }, { once: true })
}
