# Accessible for All (React)

An inclusive React website with comprehensive accessibility features for people with disabilities. WCAG 2.1 Level AA compliant.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## All Features

### Visual
| Feature | Description |
|---------|-------------|
| **High Contrast** | Black/white/yellow for low vision (WCAG AAA) |
| **Dark Mode** | Reduces eye strain, respects system preference |
| **Dyslexia Font** | Lexend Deca for improved readability |
| **Text Resize** | 10 levels (75%–200%) via dropdown |
| **Line Spacing** | Compact, normal, or relaxed |
| **Large Cursor** | Bigger pointer for motor impairment |
| **Underline Links** | Always underline for visibility |
| **Reading Mode** | Simplified layout, hide nav/decorations |

### Navigation & Interaction
| Feature | Description |
|---------|-------------|
| **Skip Link** | Jump to main content (Tab once) |
| **Landmark Nav** | Jump to Features, About, Contact |
| **Keyboard Shortcuts** | Ctrl/Cmd + 1–9, =, -, 0 |
| **Full Keyboard** | Tab through all interactive elements |
| **Focus Indicators** | Visible focus rings (never removed) |
| **Responsive** | Mobile, tablet, desktop; touch targets 44px+ |

### Screen Reader & Voice
| Feature | Description |
|---------|-------------|
| **Screen Reader Support** | Toggle live announcements for settings changes |
| **Read Page Aloud** | Hear entire page spoken (Ctrl+9) |
| **Live Regions** | Announcements when settings change |
| **Semantic HTML** | Proper landmarks, headings, ARIA |
| **Form Labels** | All inputs properly labeled |

### Motion & Preferences
| Feature | Description |
|---------|-------------|
| **Reduce Motion** | Respects system + manual toggle |
| **Toolbar Collapse** | Collapse accessibility toolbar |
| **Reset All** | One-click reset to defaults |

### AI Support
| Feature | Description |
|---------|-------------|
| **AI Assistant** | Chat for help with accessibility, navigation |
| **Voice Input** | Speak questions via Web Speech API |
| **Voice Replies** | Hear AI responses spoken aloud |
| **Ctrl/Cmd + 7** | Open AI assistant |

### Content & Forms
| Feature | Description |
|---------|-------------|
| **Simple Language** | Shorter sentences, easier words (Ctrl+6) |
| **Form Validation** | Accessible errors with aria-invalid, focus management |
| **Print Styles** | Clean print layout, hide toolbar |
| **Accessible Loader** | Screen reader support for loading states |

### Web App (PWA)
| Feature | Description |
|---------|-------------|
| **Installable** | Add to Home Screen on mobile/desktop |
| **Standalone** | Runs in app window when installed |
| **Theme Color** | Matches brand in browser chrome |

### Keyboard Shortcuts
Platform-specific: **Ctrl** on Windows/Linux, **⌘ (Cmd)** on Mac. Press `?` to open the shortcuts panel.
- `Ctrl/Cmd + 1` — High contrast
- `Ctrl/Cmd + 2` — Dark mode
- `Ctrl/Cmd + 3` — Dyslexia font
- `Ctrl/Cmd + 4` — Reduce motion
- `Ctrl/Cmd + 5` — Reading mode
- `Ctrl/Cmd + 6` — Simple language
- `Ctrl/Cmd + 7` — Open AI assistant
- `Ctrl/Cmd + 8` — Screen reader support
- `Ctrl/Cmd + 9` — Read page aloud
- `Ctrl/Cmd + =` — Increase text
- `Ctrl/Cmd + -` — Decrease text
- `Ctrl/Cmd + 0` — Reset all

## Libraries

| Library | Purpose |
|---------|---------|
| **@radix-ui/react-dialog** | Accessible dialogs (AI, shortcuts) |
| **@radix-ui/react-select** | Accessible line spacing select |
| **react-hook-form** | Form state management |
| **zod** | Schema validation |
| **@hookform/resolvers** | Zod integration for react-hook-form |
| **framer-motion** | Animations (respects reduce-motion) |
| **lucide-react** | Accessible icons |

## Project Structure

```
src/
├── main.jsx
├── App.jsx
├── index.css
├── components/
│   ├── layout/           # Page structure
│   │   ├── SkipLink.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── index.js
│   ├── accessibility/    # A11y controls
│   │   ├── AccessibilityToolbar.jsx
│   │   ├── AccessibleLoader.jsx
│   │   ├── LandmarkNav.jsx
│   │   ├── LiveAnnouncer.jsx
│   │   ├── ReadPage.jsx
│   │   ├── KeyboardShortcutsHelp.jsx
│   │   └── index.js
│   ├── ai/               # AI assistant
│   │   ├── AIAssistant.jsx
│   │   └── index.js
│   ├── sections/         # Page content
│   │   ├── Features.jsx
│   │   ├── About.jsx
│   │   ├── ContactForm.jsx
│   │   └── index.js
│   └── index.js          # Barrel exports
├── ai/
│   └── responses.js      # AI response logic
├── constants/
│   ├── storage.js
│   ├── shortcuts.js
│   ├── features.js
│   ├── landmarks.js
│   └── index.js
├── hooks/
│   ├── useAccessibility.js
│   └── index.js
├── schemas/
│   └── contactForm.js    # Zod validation
└── utils/
    ├── mediaQueries.js
    ├── speech.js       # TTS voice quality
    └── index.js
```

## Web App Manifest

`public/manifest.json` enables "Add to Home Screen" on supported browsers. Includes theme color, standalone display, and app metadata.
