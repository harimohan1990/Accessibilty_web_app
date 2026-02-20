import { useState, useRef, useEffect } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Bot, Mic, Send, Volume2, VolumeX, X } from 'lucide-react'
import { AccessibleLoader } from '../accessibility'
import { speak, ensureVoicesLoaded } from '../../utils/speech'
import { WELCOME, getAIResponse } from '../../ai/responses'

/** Suggested prompts to help users discover what they can ask */
const SUGGESTED_PROMPTS = [
  'How do I make text bigger?',
  'Where is dark mode?',
  'What keyboard shortcuts are there?',
  'What can you help with?',
]

const speakText = (text, onEnd) => speak(text, { rate: 0.92, onEnd })

export function AIAssistant({ simpleLanguage }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const [voiceReplies, setVoiceReplies] = useState(false)
  const [loading, setLoading] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const [ttsSupported, setTtsSupported] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const recognitionRef = useRef(null)

  useEffect(() => {
    setSpeechSupported(!!(window.SpeechRecognition || window.webkitSpeechRecognition))
    setTtsSupported(!!window.speechSynthesis)
    ensureVoicesLoaded()
  }, [])

  useEffect(() => {
    const handleOpen = () => {
      setOpen(true)
      setMessages((m) =>
        m.length === 0 ? [{ role: 'assistant', content: simpleLanguage ? WELCOME.simple : WELCOME.full }] : m
      )
    }
    window.addEventListener('open-ai-assistant', handleOpen)
    return () => window.removeEventListener('open-ai-assistant', handleOpen)
  }, [simpleLanguage])

  useEffect(() => {
    if (!open) window.speechSynthesis?.cancel()
  }, [open])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
  }, [open])

  const sendMessage = (text) => {
    const trimmed = text?.trim()
    if (!trimmed) return
    const userMsg = { role: 'user', content: trimmed }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setLoading(true)
    setTimeout(() => {
      const reply = getAIResponse(trimmed, simpleLanguage)
      setMessages((m) => [...m, { role: 'assistant', content: reply }])
      setLoading(false)
      if (voiceReplies && reply) speakText(reply)
    }, 300)
  }

  const toggleListening = () => {
    if (!speechSupported) return
    if (listening) {
      recognitionRef.current?.stop()
      return
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'
    recognition.onresult = (e) => sendMessage(e.results[0][0].transcript)
    recognition.onend = () => setListening(false)
    recognition.onerror = () => setListening(false)
    recognitionRef.current = recognition
    recognition.start()
    setListening(true)
  }

  const openChat = () => {
    setOpen(true)
    if (messages.length === 0) {
      setMessages([{ role: 'assistant', content: simpleLanguage ? WELCOME.simple : WELCOME.full }])
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          onClick={openChat}
          aria-label="Open AI assistant"
          aria-expanded={open}
          className="ai-assistant-btn"
        >
          <Bot size={20} aria-hidden />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="ai-assistant-overlay" />
        <Dialog.Content className="ai-assistant-panel" aria-describedby="ai-messages">
          <Dialog.Title className="visually-hidden">AI Assistant</Dialog.Title>
          <div className="ai-assistant-header">
            <h2 id="ai-assistant-title">AI Assistant</h2>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close AI assistant" className="ai-close-btn">
                <X size={18} aria-hidden />
              </button>
            </Dialog.Close>
          </div>
          <div id="ai-messages" className="ai-messages" role="log" aria-live="polite" aria-busy={loading}>
            {messages.map((msg, i) => (
              <div key={i} className={`ai-message ai-message-${msg.role}`}>
                <span className="ai-message-text">{msg.content}</span>
                {msg.role === 'assistant' && ttsSupported && (
                  <button
                    type="button"
                    onClick={() => speakText(msg.content)}
                    aria-label="Listen to this reply"
                    className="ai-speak-btn"
                  >
                    <Volume2 size={14} aria-hidden />
                  </button>
                )}
              </div>
            ))}
            {messages.length <= 1 && (
              <div className="ai-suggestions" role="group" aria-label="Suggested questions">
                <p className="ai-suggestions-label">{simpleLanguage ? 'Try asking:' : 'Try asking:'}</p>
                <div className="ai-suggestions-list">
                  {SUGGESTED_PROMPTS.map((prompt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="ai-suggestion-chip"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <AccessibleLoader loading={loading} label={simpleLanguage ? 'Loading...' : 'Loading reply...'} className="ai-loader" />
            <div ref={messagesEndRef} />
          </div>
          <div className="ai-input-area">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage(input))}
              placeholder={simpleLanguage ? "Type your question..." : "Type your question or use voice..."}
              aria-label="Message to AI assistant"
              className="ai-input"
            />
            {speechSupported && (
              <button
                type="button"
                onClick={toggleListening}
                aria-label={listening ? 'Stop listening' : 'Start voice input'}
                aria-pressed={listening}
                className={`ai-voice-btn ${listening ? 'listening' : ''}`}
              >
                <Mic size={18} aria-hidden />
              </button>
            )}
            {ttsSupported && (
              <button
                type="button"
                onClick={() => setVoiceReplies((v) => !v)}
                aria-label={voiceReplies ? 'Turn off voice replies' : 'Turn on voice replies - hear AI responses spoken aloud'}
                aria-pressed={voiceReplies}
                className={`ai-voice-btn ${voiceReplies ? 'voice-on' : ''}`}
              >
                {voiceReplies ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
              </button>
            )}
            <button type="button" onClick={() => sendMessage(input)} aria-label="Send message" className="ai-send-btn">
              <Send size={18} aria-hidden />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
