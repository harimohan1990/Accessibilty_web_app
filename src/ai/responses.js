export const WELCOME = {
  simple: "Hi! I'm your AI helper. Ask me about any feature on this site. You can type or use the microphone.",
  full: "Hi! I'm your AI assistant. Ask me about accessibility features—high contrast, dark mode, text size, voice input, keyboard shortcuts, and more. Type your question or use the microphone.",
}

const RESPONSES = {
  hi: (s) => (s ? 'Hello! How can I help?' : 'Hello! How can I help you today?'),
  help: (s) =>
    s
      ? 'Use the toolbar at the top. Press the ? button for shortcuts. Or ask me about a specific feature.'
      : 'Use the accessibility toolbar at the top to change settings. Press the ⌘ ? button to see all keyboard shortcuts. You can also ask me about specific features like high contrast, dark mode, or text size.',
  contrast: (s) =>
    s
      ? 'Click High Contrast in the toolbar. Or press Ctrl+1. Makes text black on white.'
      : "Click 'High Contrast' in the toolbar, or press Ctrl/Cmd + 1. This uses black text on white background for better visibility (WCAG AAA).",
  dark: (s) =>
    s
      ? 'Click Dark Mode in the toolbar. Or press Ctrl+2.'
      : "Click 'Dark Mode' in the toolbar, or press Ctrl/Cmd + 2. Reduces eye strain with a dark background.",
  font: (s) =>
    s
      ? 'Click Dyslexia Font in the toolbar. Or press Ctrl+3. Uses Lexend Deca font.'
      : "Click 'Dyslexia Font' in the toolbar, or press Ctrl/Cmd + 3. Switches to Lexend Deca, a font designed for easier reading.",
  text: (s) =>
    s
      ? 'Use the Text size dropdown. Pick 75% to 200%. Or use A− and A+ buttons. Ctrl+= and Ctrl+- work too.'
      : "Use the 'Text size' dropdown in the toolbar (10 sizes from 75% to 200%). Or use A− and A+ buttons. Keyboard: Ctrl/Cmd + = to increase, Ctrl/Cmd + - to decrease.",
  keyboard: (s) =>
    s
      ? 'Press Tab to move. Enter to click. Press ? for all shortcuts.'
      : 'Use Tab to move between elements, Enter to activate. Press ⌘ ? to see all shortcuts. Ctrl/Cmd + 1–8 toggles features, Ctrl/Cmd + 0 resets.',
  shortcuts: (s) =>
    s
      ? 'Press Ctrl+? to open shortcuts. Ctrl+1 to 8 for features. Ctrl+0 to reset.'
      : 'Press Ctrl/Cmd + ? to open the shortcuts panel. Ctrl/Cmd + 1 (contrast), 2 (dark), 3 (font), 4 (motion), 5 (reading), 6 (simple), 7 (me), 8 (screen reader). Ctrl/Cmd + 0 resets all.',
  contact: (s) =>
    s
      ? 'Scroll to Contact Us. Fill the form. Click Send.'
      : "Scroll to the 'Get in Touch' section at the bottom. Fill in the form and click 'Send Message'.",
  readPage: (s) =>
    s
      ? 'Click Read Page in the toolbar. Or press Ctrl+9. Hears the whole page.'
      : "Click 'Read Page' in the toolbar, or press Ctrl/Cmd + 9, to hear the entire page content read aloud.",
  voice: (s) =>
    s
      ? 'Click the mic to speak. Click the speaker to hear replies. Turn on voice replies for every answer.'
      : 'Click the microphone button to speak your question. Click the speaker button to hear replies. Turn on voice replies (green) to hear every AI response automatically.',
  reset: (s) =>
    s
      ? 'Click Reset All in the toolbar. Or press Ctrl+0.'
      : "Click 'Reset All' in the toolbar, or press Ctrl/Cmd + 0, to restore all settings to default.",
  accessible: (s) =>
    s
      ? 'We have: big text, high contrast, dark mode, dyslexia font, voice input, keyboard nav, screen reader, and more. Ask about any!'
      : 'This site includes: text resizing (75–200%), high contrast, dark mode, dyslexia-friendly font, line spacing, large cursor, underline links, reading mode, reduce motion, screen reader support, skip link, landmark navigation, keyboard shortcuts, and voice input. Ask about any feature!',
  ai: (s) =>
    s
      ? "I'm the AI helper. Click the AI button or press Ctrl+7. Ask me anything about this site."
      : "I'm the AI assistant. Click the green AI button (bottom left) or press Ctrl/Cmd + 7. I can help with accessibility features, navigation, and how to use this site.",
  screenReader: (s) =>
    s
      ? 'Click Screen Reader in the toolbar. Or press Ctrl+8. When on, settings changes are announced.'
      : "Click 'Screen Reader' in the toolbar, or press Ctrl/Cmd + 8. When enabled, live announcements tell you when settings change. The site also uses semantic HTML and ARIA for screen reader navigation.",
  readingMode: (s) =>
    s
      ? 'Click Reading Mode in the toolbar. Or press Ctrl+5. Hides nav and shows just content.'
      : "Click 'Reading Mode' in the toolbar, or press Ctrl/Cmd + 5. Simplifies the layout by hiding navigation and decorations for focused reading.",
  lineSpacing: (s) =>
    s
      ? 'Use the Line spacing dropdown. Pick compact, normal, or relaxed.'
      : "Use the 'Line spacing' dropdown in the toolbar. Choose compact, normal, or relaxed for comfortable reading.",
  largeCursor: (s) =>
    s
      ? 'Click Large Cursor in the toolbar. Makes the mouse pointer bigger.'
      : "Click 'Large Cursor' in the toolbar. Enlarges the mouse pointer for easier visibility.",
  underlineLinks: (s) =>
    s
      ? 'Click Underline Links in the toolbar. All links get underlined.'
      : "Click 'Underline Links' in the toolbar. Ensures all links are always underlined for better visibility.",
  reduceMotion: (s) =>
    s
      ? 'Click Reduce Motion in the toolbar. Or press Ctrl+4. Stops animations.'
      : "Click 'Reduce Motion' in the toolbar, or press Ctrl/Cmd + 4. Disables animations for users sensitive to motion.",
  simpleLanguage: (s) =>
    s
      ? 'Click Simple Language in the toolbar. Or press Ctrl+6. Uses easier words.'
      : "Click 'Simple Language' in the toolbar, or press Ctrl/Cmd + 6. Uses shorter sentences and simpler words throughout the site.",
  skipLink: (s) =>
    s
      ? 'Press Tab once when the page loads. A Skip link appears. Press Enter to jump to main content.'
      : 'Press Tab once when the page loads. A "Skip to main content" link appears at the top. Press Enter to jump past the navigation.',
  landmarks: (s) =>
    s
      ? 'Use the landmark links at the top. Jump to Main, Features, About, or Contact.'
      : 'Use the landmark navigation at the top of the page. Jump directly to Main content, Features, About, or Contact sections.',
  default: (s) =>
    s
      ? "I'm not sure. Try: high contrast, dark mode, text size, voice, shortcuts, or contact. Or ask 'what can you help with?'"
      : "I'm not sure about that. I can help with: high contrast, dark mode, text size, dyslexia font, voice input, keyboard shortcuts, screen reader, reading mode, line spacing, skip link, landmarks, and contact. Try asking about one of these!",
}

/** Strip common question prefixes to improve matching */
function normalizeQuery(q) {
  return q
    .replace(/^(how\s+do\s+i|how\s+can\s+i|how\s+to|where\s+is|where\s+can\s+i|what\s+is|what\s+are|tell\s+me\s+about|i\s+want\s+to|i\s+need\s+to)\s+/i, '')
    .replace(/\?+$/, '')
    .trim()
}

/**
 * Match patterns in order of specificity. More specific patterns first.
 * Returns the response key or null.
 */
function matchQuery(q) {
  const normalized = normalizeQuery(q)
  const both = `${q} ${normalized}`.toLowerCase()

  // Very specific phrases first
  if (/skip\s*(to\s*)?(main|content)|jump\s*to\s*content/.test(both)) return 'skipLink'
  if (/landmark|jump\s*to\s*(section|feature|about|contact)/.test(both)) return 'landmarks'
  if (/keyboard\s*shortcut|all\s*shortcut|shortcut\s*list|ctrl\s*\+\s*\?/.test(both)) return 'shortcuts'
  if (/screen\s*reader|live\s*region|aria|announce/.test(both)) return 'screenReader'
  if (/reading\s*mode|simplified\s*layout|hide\s*nav/.test(both)) return 'readingMode'
  if (/line\s*spacing|space\s*between\s*line|compact|relaxed/.test(both)) return 'lineSpacing'
  if (/large\s*cursor|big\s*cursor|mouse\s*pointer|bigger\s*pointer/.test(both)) return 'largeCursor'
  if (/underline\s*link|link\s*underline/.test(both)) return 'underlineLinks'
  if (/reduce\s*motion|stop\s*animation|no\s*animation|motion\s*sensitive/.test(both)) return 'reduceMotion'
  if (/simple\s*language|easier\s*word|simple\s*word/.test(both)) return 'simpleLanguage'

  // Feature topics
  if (/high\s*contrast|contrast\s*mode|black\s*white|bright/.test(both)) return 'contrast'
  if (/dark\s*mode|dark\s*theme|dark\s*background|night\s*mode/.test(both)) return 'dark'
  if (/dyslexia|lexend|readable\s*font|font\s*for\s*read/.test(both)) return 'font'
  if (/text\s*size|resize|bigger\s*text|smaller\s*text|zoom|font\s*size|75%|200%|percent/.test(both)) return 'text'
  if (/keyboard|tab\s*through|tab\s*nav|keyboard\s*nav/.test(both)) return 'keyboard'
  if (/shortcut|ctrl|cmd|⌘/.test(both)) return 'shortcuts'
  if (/contact|email|message|reach|form|get\s*in\s*touch|send\s*message/.test(both)) return 'contact'
  if (/read\s*(the\s*)?(whole\s*)?page|read\s*aloud|read\s*page|hear\s*page|speak\s*page/.test(both)) return 'readPage'
  if (/voice|speak|microphone|mic|talk|hear\s*reply|voice\s*reply/.test(both)) return 'voice'
  if (/reset|default|clear\s*setting|restore/.test(both)) return 'reset'
  if (/accessible|accessibility|feature|what\s*can|what\s*do\s*you|help\s*with|capable/.test(both)) return 'accessible'
  if (/^ai$|assistant|chat|bot|who\s*are\s*you|what\s*are\s*you/.test(both)) return 'ai'

  // Greetings and generic help - check last to avoid overriding specific questions
  if (/^(hi|hey|hello|yo)\s*$|^(hi|hey|hello),?\s*$/.test(both)) return 'hi'
  if (/help|assist|how\s+do\s+i|what\s+can\s+i|where\s+do\s+i/.test(both)) return 'help'

  return null
}

export function getAIResponse(input, simpleLanguage) {
  const q = input.trim()
  if (!q) return RESPONSES.default(simpleLanguage)

  const key = matchQuery(q)
  const fn = key ? RESPONSES[key] : RESPONSES.default
  return fn(simpleLanguage)
}
