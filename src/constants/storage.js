export const STORAGE_KEYS = {
  HIGH_CONTRAST: 'accessible-high-contrast',
  TEXT_SIZE: 'accessible-text-size',
  REDUCE_MOTION: 'accessible-reduce-motion',
  DARK_MODE: 'accessible-dark-mode',
  DYSLEXIA_FONT: 'accessible-dyslexia-font',
  LINE_SPACING: 'accessible-line-spacing',
  LARGE_CURSOR: 'accessible-large-cursor',
  UNDERLINE_LINKS: 'accessible-underline-links',
  READING_MODE: 'accessible-reading-mode',
  TOOLBAR_COLLAPSED: 'accessible-toolbar-collapsed',
  SIMPLE_LANGUAGE: 'accessible-simple-language',
  SCREEN_READER_SUPPORT: 'accessible-screen-reader-support',
}

export const TEXT_SIZE_MIN = 1
export const TEXT_SIZE_MAX = 10
export const TEXT_SIZE_DEFAULT = 3

/** Text size options: value 1-10 maps to 75% through 200% */
export const TEXT_SIZE_OPTIONS = [
  { value: 1, label: '75%', labelSimple: 'Smallest' },
  { value: 2, label: '87%', labelSimple: 'Very small' },
  { value: 3, label: '100%', labelSimple: 'Normal' },
  { value: 4, label: '112%', labelSimple: 'Slightly large' },
  { value: 5, label: '125%', labelSimple: 'Large' },
  { value: 6, label: '137%', labelSimple: 'Larger' },
  { value: 7, label: '150%', labelSimple: 'Very large' },
  { value: 8, label: '162%', labelSimple: 'Extra large' },
  { value: 9, label: '175%', labelSimple: 'Huge' },
  { value: 10, label: '200%', labelSimple: 'Maximum' },
]

export const LINE_SPACING_OPTIONS = ['compact', 'normal', 'relaxed']
