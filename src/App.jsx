import {
  SkipLink,
  Header,
  Footer,
  AccessibilityToolbar,
  LandmarkNav,
  LiveAnnouncer,
  KeyboardShortcutsHelp,
  AIAssistant,
  Features,
  About,
  ContactForm,
} from './components'
import { useAccessibility } from './hooks'

function App() {
  const {
    highContrast,
    reduceMotion,
    darkMode,
    dyslexiaFont,
    lineSpacing,
    largeCursor,
    underlineLinks,
    readingMode,
    simpleLanguage,
    screenReaderSupport,
    toolbarCollapsed,
    announcement,
    announce,
    clearAnnouncement,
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
    textSize,
    increaseTextSize,
    decreaseTextSize,
    resetTextSize,
    setTextSize,
    setLineSpacing,
    resetAll,
  } = useAccessibility()

  return (
    <>
      <LiveAnnouncer message={announcement} onClear={clearAnnouncement} />
      <SkipLink />
      <AccessibilityToolbar
        highContrast={highContrast}
        reduceMotion={reduceMotion}
        darkMode={darkMode}
        dyslexiaFont={dyslexiaFont}
        textSize={textSize}
        lineSpacing={lineSpacing}
        largeCursor={largeCursor}
        underlineLinks={underlineLinks}
        readingMode={readingMode}
        simpleLanguage={simpleLanguage}
        screenReaderSupport={screenReaderSupport}
        toolbarCollapsed={toolbarCollapsed}
        onToggleContrast={toggleHighContrast}
        onToggleMotion={toggleReduceMotion}
        onToggleDarkMode={toggleDarkMode}
        onToggleDyslexiaFont={toggleDyslexiaFont}
        onToggleLargeCursor={toggleLargeCursor}
        onToggleUnderlineLinks={toggleUnderlineLinks}
        onToggleReadingMode={toggleReadingMode}
        onToggleSimpleLanguage={toggleSimpleLanguage}
        onToggleScreenReaderSupport={toggleScreenReaderSupport}
        onToggleToolbar={toggleToolbarCollapsed}
        onTextIncrease={increaseTextSize}
        onTextDecrease={decreaseTextSize}
        onTextReset={resetTextSize}
        onTextSizeChange={setTextSize}
        onLineSpacingChange={setLineSpacing}
        onResetAll={resetAll}
      />
      <LandmarkNav />
      <Header />
      <main id="main-content" role="main" tabIndex={-1}>
        <Features simpleLanguage={simpleLanguage} announce={announce} />
        <About simpleLanguage={simpleLanguage} />
        <ContactForm simpleLanguage={simpleLanguage} />
      </main>
      <Footer />
      <KeyboardShortcutsHelp />
      <AIAssistant simpleLanguage={simpleLanguage} />
    </>
  )
}

export default App
