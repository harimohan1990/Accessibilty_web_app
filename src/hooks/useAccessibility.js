import { useState, useEffect, useCallback } from 'react'
import {
  STORAGE_KEYS,
  TEXT_SIZE_MIN,
  TEXT_SIZE_MAX,
  TEXT_SIZE_DEFAULT,
  TEXT_SIZE_OPTIONS,
  LINE_SPACING_OPTIONS,
} from '../constants'
import { prefersReducedMotion, prefersDarkMode } from '../utils'

export function useAccessibility() {
  const [highContrast, setHighContrast] = useState(false)
  const [textSize, setTextSize] = useState(TEXT_SIZE_DEFAULT)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [dyslexiaFont, setDyslexiaFont] = useState(false)
  const [lineSpacing, setLineSpacing] = useState('normal')
  const [largeCursor, setLargeCursor] = useState(false)
  const [underlineLinks, setUnderlineLinks] = useState(false)
  const [readingMode, setReadingMode] = useState(false)
  const [toolbarCollapsed, setToolbarCollapsed] = useState(false)
  const [simpleLanguage, setSimpleLanguage] = useState(false)
  const [screenReaderSupport, setScreenReaderSupport] = useState(true)
  const [announcement, setAnnouncement] = useState('')

  const announce = useCallback((message) => {
    if (!screenReaderSupport) return
    setAnnouncement('')
    requestAnimationFrame(() => setAnnouncement(message))
  }, [screenReaderSupport])

  // Restore preferences from localStorage on mount
  useEffect(() => {
    try {
      const saved = (key, fallback) => localStorage.getItem(key) ?? fallback
      if (saved(STORAGE_KEYS.HIGH_CONTRAST, null) === 'true') setHighContrast(true)
      const ts = saved(STORAGE_KEYS.TEXT_SIZE, null)
      if (ts) {
        const level = parseInt(ts, 10)
        if (!isNaN(level) && level >= TEXT_SIZE_MIN && level <= TEXT_SIZE_MAX) setTextSize(level)
      }
      const motion = saved(STORAGE_KEYS.REDUCE_MOTION, null)
      if (motion === 'true' || (motion !== 'false' && prefersReducedMotion())) setReduceMotion(true)
      if (saved(STORAGE_KEYS.DARK_MODE, null) === 'true') setDarkMode(true)
      else if (saved(STORAGE_KEYS.DARK_MODE, null) !== 'false' && prefersDarkMode()) setDarkMode(true)
      if (saved(STORAGE_KEYS.DYSLEXIA_FONT, null) === 'true') setDyslexiaFont(true)
      const ls = saved(STORAGE_KEYS.LINE_SPACING, 'normal')
      if (LINE_SPACING_OPTIONS.includes(ls)) setLineSpacing(ls)
      if (saved(STORAGE_KEYS.LARGE_CURSOR, null) === 'true') setLargeCursor(true)
      if (saved(STORAGE_KEYS.UNDERLINE_LINKS, null) === 'true') setUnderlineLinks(true)
      if (saved(STORAGE_KEYS.READING_MODE, null) === 'true') setReadingMode(true)
      const toolbarSaved = saved(STORAGE_KEYS.TOOLBAR_COLLAPSED, null)
      if (toolbarSaved === 'true') setToolbarCollapsed(true)
      else if (toolbarSaved === null && typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches) {
        setToolbarCollapsed(true) // Default collapsed on mobile for cleaner layout
      }
      if (saved(STORAGE_KEYS.SIMPLE_LANGUAGE, null) === 'true') setSimpleLanguage(true)
      if (saved(STORAGE_KEYS.SCREEN_READER_SUPPORT, 'true') === 'false') setScreenReaderSupport(false)
    } catch {
      // Ignore localStorage errors (private browsing, quota, etc.)
    }
  }, [])

  // Apply body classes
  useEffect(() => {
    if (highContrast) document.body.classList.add('high-contrast')
    else document.body.classList.remove('high-contrast')
    return () => document.body.classList.remove('high-contrast')
  }, [highContrast])

  useEffect(() => {
    if (reduceMotion) document.body.classList.add('reduce-motion')
    else document.body.classList.remove('reduce-motion')
    return () => document.body.classList.remove('reduce-motion')
  }, [reduceMotion])

  useEffect(() => {
    if (darkMode) document.body.classList.add('dark-mode')
    else document.body.classList.remove('dark-mode')
    return () => document.body.classList.remove('dark-mode')
  }, [darkMode])

  useEffect(() => {
    if (dyslexiaFont) document.body.classList.add('dyslexia-font')
    else document.body.classList.remove('dyslexia-font')
    return () => document.body.classList.remove('dyslexia-font')
  }, [dyslexiaFont])

  useEffect(() => {
    if (largeCursor) document.body.classList.add('large-cursor')
    else document.body.classList.remove('large-cursor')
    return () => document.body.classList.remove('large-cursor')
  }, [largeCursor])

  useEffect(() => {
    if (underlineLinks) document.body.classList.add('underline-links')
    else document.body.classList.remove('underline-links')
    return () => document.body.classList.remove('underline-links')
  }, [underlineLinks])

  useEffect(() => {
    if (readingMode) document.body.classList.add('reading-mode')
    else document.body.classList.remove('reading-mode')
    return () => document.body.classList.remove('reading-mode')
  }, [readingMode])

  useEffect(() => {
    LINE_SPACING_OPTIONS.forEach((opt) => document.body.classList.remove(`line-spacing-${opt}`))
    document.body.classList.add(`line-spacing-${lineSpacing}`)
    return () => LINE_SPACING_OPTIONS.forEach((opt) => document.body.classList.remove(`line-spacing-${opt}`))
  }, [lineSpacing])

  // Apply text size on html
  useEffect(() => {
    const html = document.documentElement
    for (let i = TEXT_SIZE_MIN; i <= TEXT_SIZE_MAX; i++) html.classList.remove(`text-size-${i}`)
    html.classList.add(`text-size-${textSize}`)
    return () => { for (let i = TEXT_SIZE_MIN; i <= TEXT_SIZE_MAX; i++) html.classList.remove(`text-size-${i}`) }
  }, [textSize])

  // Persist all to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HIGH_CONTRAST, String(highContrast))
      localStorage.setItem(STORAGE_KEYS.TEXT_SIZE, String(textSize))
      localStorage.setItem(STORAGE_KEYS.REDUCE_MOTION, String(reduceMotion))
      localStorage.setItem(STORAGE_KEYS.DARK_MODE, String(darkMode))
      localStorage.setItem(STORAGE_KEYS.DYSLEXIA_FONT, String(dyslexiaFont))
      localStorage.setItem(STORAGE_KEYS.LINE_SPACING, lineSpacing)
      localStorage.setItem(STORAGE_KEYS.LARGE_CURSOR, String(largeCursor))
      localStorage.setItem(STORAGE_KEYS.UNDERLINE_LINKS, String(underlineLinks))
      localStorage.setItem(STORAGE_KEYS.READING_MODE, String(readingMode))
      localStorage.setItem(STORAGE_KEYS.TOOLBAR_COLLAPSED, String(toolbarCollapsed))
      localStorage.setItem(STORAGE_KEYS.SIMPLE_LANGUAGE, String(simpleLanguage))
      localStorage.setItem(STORAGE_KEYS.SCREEN_READER_SUPPORT, String(screenReaderSupport))
    } catch {
      // Ignore localStorage errors
    }
  }, [highContrast, textSize, reduceMotion, darkMode, dyslexiaFont, lineSpacing, largeCursor, underlineLinks, readingMode, toolbarCollapsed, simpleLanguage, screenReaderSupport])

  // Toggle handlers with announcements
  const toggleHighContrast = useCallback(() => {
    setHighContrast((p) => !p)
    announce('High contrast mode toggled')
  }, [announce])

  const toggleReduceMotion = useCallback(() => {
    setReduceMotion((p) => !p)
    announce('Reduce motion toggled')
  }, [announce])

  const toggleDarkMode = useCallback(() => {
    setDarkMode((p) => !p)
    announce('Dark mode toggled')
  }, [announce])

  const toggleDyslexiaFont = useCallback(() => {
    setDyslexiaFont((p) => !p)
    announce('Dyslexia-friendly font toggled')
  }, [announce])

  const toggleLargeCursor = useCallback(() => {
    setLargeCursor((p) => !p)
    announce('Large cursor toggled')
  }, [announce])

  const toggleUnderlineLinks = useCallback(() => {
    setUnderlineLinks((p) => !p)
    announce('Underline links toggled')
  }, [announce])

  const toggleReadingMode = useCallback(() => {
    setReadingMode((p) => !p)
    announce('Reading mode toggled')
  }, [announce])

  const toggleSimpleLanguage = useCallback(() => {
    setSimpleLanguage((p) => !p)
    announce('Simple language toggled')
  }, [announce])

  const toggleScreenReaderSupport = useCallback(() => {
    setScreenReaderSupport((p) => {
      const next = !p
      setAnnouncement('')
      requestAnimationFrame(() =>
        setAnnouncement(next ? 'Screen reader support enabled' : 'Screen reader support disabled')
      )
      return next
    })
  }, [])

  const toggleToolbarCollapsed = useCallback(() => {
    setToolbarCollapsed((p) => !p)
    announce(toolbarCollapsed ? 'Accessibility options expanded' : 'Accessibility options collapsed')
  }, [toolbarCollapsed, announce])

  const increaseTextSize = useCallback(() => {
    setTextSize((p) => Math.min(TEXT_SIZE_MAX, p + 1))
    announce('Text size increased')
  }, [announce])

  const decreaseTextSize = useCallback(() => {
    setTextSize((p) => Math.max(TEXT_SIZE_MIN, p - 1))
    announce('Text size decreased')
  }, [announce])

  const resetTextSize = useCallback(() => {
    setTextSize(TEXT_SIZE_DEFAULT)
    announce('Text size reset')
  }, [announce])

  const setTextSizeValue = useCallback((value) => {
    const num = parseInt(value, 10)
    if (!isNaN(num) && num >= TEXT_SIZE_MIN && num <= TEXT_SIZE_MAX) {
      setTextSize(num)
      const opt = TEXT_SIZE_OPTIONS.find((o) => o.value === num)
      announce(opt ? `Text size set to ${opt.label}` : 'Text size changed')
    }
  }, [announce])

  const setLineSpacingOption = useCallback((opt) => {
    setLineSpacing(opt)
    announce(`Line spacing set to ${opt}`)
  }, [announce])

  const resetAll = useCallback(() => {
    setHighContrast(false)
    setTextSize(TEXT_SIZE_DEFAULT)
    setReduceMotion(false)
    setDarkMode(false)
    setDyslexiaFont(false)
    setLineSpacing('normal')
    setLargeCursor(false)
    setUnderlineLinks(false)
    setReadingMode(false)
    setToolbarCollapsed(false)
    setSimpleLanguage(false)
    setScreenReaderSupport(true)
    setAnnouncement('')
    requestAnimationFrame(() => setAnnouncement('All accessibility settings reset to default'))
  }, [])

  const openAIAssistant = useCallback(() => {
    window.dispatchEvent(new CustomEvent('open-ai-assistant'))
  }, [])

  const triggerReadPage = useCallback(() => {
    window.dispatchEvent(new CustomEvent('read-page'))
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case '1': e.preventDefault(); toggleHighContrast(); break
          case '2': e.preventDefault(); toggleDarkMode(); break
          case '3': e.preventDefault(); toggleDyslexiaFont(); break
          case '4': e.preventDefault(); toggleReduceMotion(); break
          case '5': e.preventDefault(); toggleReadingMode(); break
          case '6': e.preventDefault(); toggleSimpleLanguage(); break
          case '7': e.preventDefault(); openAIAssistant(); break
          case '8': e.preventDefault(); toggleScreenReaderSupport(); break
          case '9': e.preventDefault(); triggerReadPage(); break
          case '0': e.preventDefault(); resetAll(); break
          case '=': e.preventDefault(); increaseTextSize(); break
          case '-': e.preventDefault(); decreaseTextSize(); break
          default: break
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleHighContrast, toggleDarkMode, toggleDyslexiaFont, toggleReduceMotion, toggleReadingMode, toggleSimpleLanguage, toggleScreenReaderSupport, triggerReadPage, resetAll, increaseTextSize, decreaseTextSize, openAIAssistant])

  return {
    highContrast,
    textSize,
    reduceMotion,
    darkMode,
    dyslexiaFont,
    lineSpacing,
    largeCursor,
    underlineLinks,
    readingMode,
    toolbarCollapsed,
    simpleLanguage,
    screenReaderSupport,
    announcement,
    announce,
    clearAnnouncement: useCallback(() => setAnnouncement(''), []),
    toggleHighContrast,
    toggleReduceMotion,
    toggleDarkMode,
    toggleDyslexiaFont,
    toggleLargeCursor,
    toggleUnderlineLinks,
    toggleReadingMode,
    toggleSimpleLanguage,
    toggleScreenReaderSupport,
    toggleToolbarCollapsed,
    increaseTextSize,
    decreaseTextSize,
    resetTextSize,
    setTextSize: setTextSizeValue,
    setLineSpacing: setLineSpacingOption,
    resetAll,
    openAIAssistant,
  }
}
