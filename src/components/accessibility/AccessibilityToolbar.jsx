import * as Select from '@radix-ui/react-select'
import { ChevronDown } from 'lucide-react'
import { TEXT_SIZE_OPTIONS } from '../../constants'
import { ReadPage } from './ReadPage'

export function AccessibilityToolbar({
  highContrast,
  reduceMotion,
  darkMode,
  dyslexiaFont,
  textSize,
  lineSpacing,
  largeCursor,
  underlineLinks,
  readingMode,
  simpleLanguage,
  screenReaderSupport,
  toolbarCollapsed,
  onToggleContrast,
  onToggleMotion,
  onToggleDarkMode,
  onToggleDyslexiaFont,
  onToggleLargeCursor,
  onToggleUnderlineLinks,
  onToggleReadingMode,
  onToggleSimpleLanguage,
  onToggleScreenReaderSupport,
  onToggleToolbar,
  onTextIncrease,
  onTextDecrease,
  onTextReset,
  onTextSizeChange,
  onLineSpacingChange,
  onResetAll,
}) {
  return (
    <div
      className={`accessibility-toolbar ${toolbarCollapsed ? 'toolbar-collapsed' : ''}`}
      role="region"
      aria-label="Accessibility controls"
      aria-expanded={!toolbarCollapsed}
    >
      <h2 className="visually-hidden">Accessibility Options</h2>
      <div className="toolbar-header">
        <button
          type="button"
          onClick={onToggleToolbar}
          aria-expanded={!toolbarCollapsed}
          aria-label={toolbarCollapsed ? 'Expand accessibility options' : 'Collapse accessibility options'}
          className="toolbar-toggle"
        >
          <span aria-hidden="true">{toolbarCollapsed ? '☰ Open' : '✕ Close'}</span>
        </button>
      </div>
      <div className="toolbar-controls">
        <div className="toolbar-group" role="group" aria-label="Visual options">
          <button
            type="button"
            onClick={onToggleContrast}
            aria-pressed={highContrast}
            aria-label="Toggle high contrast mode"
          >
            <span aria-hidden="true">High Contrast</span>
          </button>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-pressed={darkMode}
            aria-label="Toggle dark mode"
          >
            <span aria-hidden="true">Dark Mode</span>
          </button>
          <button
            type="button"
            onClick={onToggleDyslexiaFont}
            aria-pressed={dyslexiaFont}
            aria-label="Toggle dyslexia-friendly font"
          >
            <span aria-hidden="true">Dyslexia Font</span>
          </button>
          <button
            type="button"
            onClick={onToggleUnderlineLinks}
            aria-pressed={underlineLinks}
            aria-label="Always underline links"
          >
            <span aria-hidden="true">Underline Links</span>
          </button>
          <button
            type="button"
            onClick={onToggleLargeCursor}
            aria-pressed={largeCursor}
            aria-label="Large cursor"
          >
            <span aria-hidden="true">Large Cursor</span>
          </button>
          <button
            type="button"
            onClick={onToggleReadingMode}
            aria-pressed={readingMode}
            aria-label="Reading mode - simplified layout"
          >
            <span aria-hidden="true">Reading Mode</span>
          </button>
          <button
            type="button"
            onClick={onToggleSimpleLanguage}
            aria-pressed={simpleLanguage}
            aria-label="Simple language - easier words"
          >
            <span aria-hidden="true">Simple Language</span>
          </button>
          <button
            type="button"
            onClick={onToggleScreenReaderSupport}
            aria-pressed={screenReaderSupport}
            aria-label="Screen reader support - live announcements for settings changes"
          >
            <span aria-hidden="true">Screen Reader</span>
          </button>
        </div>
        <div className="toolbar-group" role="group" aria-label="Text size">
          <Select.Root value={String(textSize)} onValueChange={onTextSizeChange}>
            <Select.Trigger className="radix-select-trigger" aria-label="Text size">
              <Select.Value />
              <Select.Icon>
                <ChevronDown size={14} aria-hidden />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="radix-select-content" position="popper">
                <Select.Viewport>
                  {TEXT_SIZE_OPTIONS.map((opt) => (
                    <Select.Item key={opt.value} value={String(opt.value)} className="radix-select-item">
                      {simpleLanguage ? opt.labelSimple : opt.label}
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
          <button type="button" onClick={onTextDecrease} aria-label="Decrease text size">
            <span aria-hidden="true">A−</span>
          </button>
          <button type="button" onClick={onTextReset} aria-label="Reset text size">
            <span aria-hidden="true">A</span>
          </button>
          <button type="button" onClick={onTextIncrease} aria-label="Increase text size">
            <span aria-hidden="true">A+</span>
          </button>
        </div>
        <div className="toolbar-group" role="group" aria-label="Line spacing">
          <Select.Root value={lineSpacing} onValueChange={onLineSpacingChange}>
            <Select.Trigger className="radix-select-trigger" aria-label="Line spacing">
              <Select.Value />
              <Select.Icon>
                <ChevronDown size={14} aria-hidden />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="radix-select-content" position="popper">
                <Select.Viewport>
                  <Select.Item value="compact" className="radix-select-item">Compact</Select.Item>
                  <Select.Item value="normal" className="radix-select-item">Normal</Select.Item>
                  <Select.Item value="relaxed" className="radix-select-item">Relaxed</Select.Item>
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        </div>
        <div className="toolbar-group" role="group" aria-label="Motion">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={reduceMotion}
            aria-label="Reduce motion"
          >
            <span aria-hidden="true">Reduce Motion</span>
          </button>
        </div>
        <div className="toolbar-group" role="group" aria-label="Read aloud">
          <ReadPage simpleLanguage={simpleLanguage} />
        </div>
        <div className="toolbar-group">
          <button
            type="button"
            onClick={onResetAll}
            aria-label="Reset all accessibility settings"
          >
            <span aria-hidden="true">Reset All</span>
          </button>
        </div>
      </div>
    </div>
  )
}
