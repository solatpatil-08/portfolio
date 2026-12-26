import Link from 'next/link'
import { FormEvent, KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react'
import type { ChatLinkAction, ChatProjectPreview } from '../data/portfolio'
import { GithubIcon } from './Icons'

type ChatRole = 'assistant' | 'user'

type ChatMessage = {
  id: string
  role: ChatRole
  content: string
  timestamp: string
  source?: 'openai' | 'fallback'
  suggestedPrompts?: string[]
  relatedLinks?: ChatLinkAction[]
  projectCard?: ChatProjectPreview
  feedback?: 'up' | 'down'
}

const getTimeLabel = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const createWelcomeMessage = (): ChatMessage => ({
  id: 'welcome',
  role: 'assistant',
  timestamp: 'Now',
  content:
    'Hi! I’m Pratap’s interactive portfolio assistant. Ask me about any of his **10 engineering projects**, cloud & AI stack, **NBK Software Solutions** experience, or hiring availability.',
  suggestedPrompts: [
    'Tell me about CloudDeploy',
    'Tell me about AURA',
    'What technologies does Pratap use?',
    'Is Pratap available for work?',
  ],
})

const quickTabs = [
  { label: 'Projects', prompt: 'Show me relevant projects' },
  { label: 'Cloud & CI/CD', prompt: 'Tell me about CloudDeploy' },
  { label: 'Local AI', prompt: 'Tell me about AURA' },
  { label: 'ML', prompt: 'Tell me about Student ML Predictor' },
  { label: 'Hire Me', prompt: 'Is Pratap available for work?' },
]

/**
 * Safely renders lightweight inline markdown (**bold**, `code`, bullet lists)
 * without dangerouslySetInnerHTML.
 */
function renderInlineTokens(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded-md bg-slate-200/80 px-1 py-0.5 font-mono text-[10.5px] text-brand-700 dark:bg-white/[0.08] dark:text-cyan-300"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

function RichMessageContent({ content, isUser }: { content: string; isUser: boolean }) {
  if (isUser) {
    return <p className="whitespace-pre-wrap">{content}</p>
  }

  const lines = content.split('\n')
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim()
        if (!line) return null

        const isBullet = line.startsWith('• ') || line.startsWith('- ')
        if (isBullet) {
          return (
            <div key={index} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500 dark:bg-cyan-400" />
              <p className="leading-relaxed">{renderInlineTokens(line.slice(2))}</p>
            </div>
          )
        }

        return (
          <p key={index} className="leading-relaxed">
            {renderInlineTokens(line)}
          </p>
        )
      })}
    </div>
  )
}

export default function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [hasUnreadPulse, setHasUnreadPulse] = useState(true)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const sendMessageRef = useRef<(value?: string) => Promise<void>>(async () => {})

  useEffect(() => {
    if (isOpen) {
      setHasUnreadPulse(false)
      const timer = setTimeout(() => inputRef.current?.focus(), 60)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, isLoading])

  // Allow other components (e.g., ProjectModal "Ask AI") to open chat with a pre-seeded prompt
  useEffect(() => {
    const handleAskEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ prompt?: string }>
      const prompt = customEvent.detail?.prompt?.trim()
      setIsOpen(true)
      setHasUnreadPulse(false)
      if (prompt) {
        setTimeout(() => {
          void sendMessageRef.current(prompt)
        }, 120)
      }
    }

    window.addEventListener('portfolio-chat:ask', handleAskEvent)
    return () => window.removeEventListener('portfolio-chat:ask', handleAskEvent)
  }, [])

  const clearChat = () => {
    setMessages([createWelcomeMessage()])
    setError(null)
    setInput('')
    inputRef.current?.focus()
  }

  const handleCopy = (id: string, text: string) => {
    const cleanText = text.replace(/\*\*/g, '')
    void navigator.clipboard.writeText(cleanText)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1800)
  }

  const handleFeedback = (id: string, value: 'up' | 'down') => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, feedback: msg.feedback === value ? undefined : value }
          : msg,
      ),
    )
  }

  const sendMessage = async (value = input) => {
    const message = value.trim()

    if (!message || isLoading) {
      return
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: getTimeLabel(),
    }
    const conversation = [...messages, userMessage]

    setMessages(conversation)
    setInput('')
    setError(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: conversation
            .filter((item) => item.id !== 'welcome')
            .slice(-6)
            .map(({ role, content }) => ({ role, content })),
        }),
      })

      const data = (await response.json()) as {
        reply?: string
        source?: 'openai' | 'fallback'
        suggestedPrompts?: string[]
        relatedLinks?: ChatLinkAction[]
        projectCard?: ChatProjectPreview
        error?: string
      }

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'I could not answer that just now.')
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.reply!,
          timestamp: getTimeLabel(),
          source: data.source,
          suggestedPrompts: data.suggestedPrompts,
          relatedLinks: data.relatedLinks,
          projectCard: data.projectCard,
        },
      ])
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'I could not answer that just now. Please try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  sendMessageRef.current = sendMessage

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsOpen(false)
    }
  }

  const latestAssistantId = [...messages].reverse().find((m) => m.role === 'assistant')?.id

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          id="portfolio-chat"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-chat-title"
          className={`mb-3 flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl backdrop-blur-2xl transition-all duration-300 dark:border-white/[0.12] dark:bg-[#0b1020]/95 animate-slideUp ${
            isExpanded
              ? 'h-[min(46rem,calc(100vh-6rem))] w-[calc(100vw-2rem)] sm:w-[32rem]'
              : 'h-[min(39rem,calc(100vh-6.5rem))] w-[calc(100vw-2rem)] max-w-[25.5rem]'
          }`}
        >
          {/* Header */}
          <div className="border-b border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-indigo-50/50 px-4 py-3 dark:border-white/[0.08] dark:from-[#0f162b] dark:via-[#0d1324] dark:to-[#111936]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-accent-cyan text-white shadow-glow-sm">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0f162b]"
                    title="Online"
                  />
                </div>
                <div className="min-w-0">
                  <h2
                    id="portfolio-chat-title"
                    className="truncate text-sm font-bold text-slate-900 dark:text-white"
                  >
                    Ask Pratap AI
                  </h2>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Online · Grounded in 10 projects
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  className="hidden sm:inline-flex rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
                  aria-label={isExpanded ? 'Collapse chat window' : 'Expand chat window'}
                  title={isExpanded ? 'Compact view' : 'Expand view'}
                >
                  {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={clearChat}
                  className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-brand-600 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-brand-400"
                  aria-label="Clear chat"
                  title="Reset conversation"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick-switch topic pills */}
            <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              {quickTabs.map((tab) => (
                <button
                  key={tab.label}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(tab.prompt)}
                  className="shrink-0 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1 text-[10.5px] font-semibold text-slate-700 transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700 disabled:opacity-50 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-brand-500/50 dark:hover:bg-brand-500/15 dark:hover:text-brand-300"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 space-y-4 overflow-y-auto px-3.5 py-4" aria-live="polite">
            {messages.map((message) => {
              const isUser = message.role === 'user'
              const isLatestAssistant = message.id === latestAssistantId

              return (
                <div
                  key={message.id}
                  className={`flex flex-col gap-1.5 animate-fadeIn ${
                    isUser ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs ${
                      isUser
                        ? 'rounded-br-sm bg-gradient-to-tr from-brand-600 to-indigo-500 text-white font-medium shadow-md shadow-brand-900/20'
                        : 'rounded-bl-sm border border-slate-200/80 bg-slate-50/90 text-slate-800 shadow-sm dark:border-white/[0.08] dark:bg-[#131a30] dark:text-slate-200'
                    }`}
                  >
                    <RichMessageContent content={message.content} isUser={isUser} />

                    {/* Embedded Project Preview Card */}
                    {message.projectCard && (
                      <div className="mt-3 overflow-hidden rounded-xl border border-slate-200/90 bg-white dark:border-white/[0.1] dark:bg-[#0b1020]">
                        <div className="relative h-28 overflow-hidden bg-slate-950">
                          <img
                            src={message.projectCard.image}
                            alt={message.projectCard.name}
                            className="h-full w-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                          <span className="absolute left-2 top-2 rounded-md border border-white/15 bg-slate-950/75 px-2 py-0.5 text-[9.5px] font-mono font-semibold text-white backdrop-blur-md">
                            {message.projectCard.categoryLabel}
                          </span>
                          <span className="absolute bottom-2 left-2 right-2 truncate text-[11px] font-bold text-white">
                            {message.projectCard.name}
                          </span>
                        </div>
                        <div className="space-y-2 p-2.5">
                          <div className="flex flex-wrap gap-1">
                            {message.projectCard.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9.5px] text-slate-600 dark:bg-white/[0.06] dark:text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                              {message.projectCard.metric}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {message.projectCard.github && (
                                <a
                                  href={message.projectCard.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[10px] font-semibold text-slate-700 hover:border-brand-400 hover:text-brand-600 dark:border-white/[0.1] dark:text-slate-200 dark:hover:text-brand-300"
                                >
                                  <GithubIcon className="h-3 w-3" />
                                  Code
                                </a>
                              )}
                              <Link
                                href={`/projects#${message.projectCard.id}`}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-0.5 rounded-md bg-brand-600 px-2 py-1 text-[10px] font-semibold text-white hover:bg-brand-700"
                              >
                                Details
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Quick Action Links */}
                    {message.relatedLinks && message.relatedLinks.length > 0 && !message.projectCard && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-2 dark:border-white/[0.07]">
                        {message.relatedLinks.map((link) =>
                          link.external ? (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-brand-200/90 bg-brand-50/70 px-2 py-1 text-[10.5px] font-semibold text-brand-700 transition-colors hover:bg-brand-100 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300 dark:hover:bg-brand-500/20"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : (
                            <Link
                              key={link.label}
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1 rounded-lg border border-brand-200/90 bg-brand-50/70 px-2 py-1 text-[10.5px] font-semibold text-brand-700 transition-colors hover:bg-brand-100 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300 dark:hover:bg-brand-500/20"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </div>

                  {/* Metadata & Micro-Actions Row */}
                  <div
                    className={`flex items-center gap-2 px-1 text-[9.5px] text-slate-400 dark:text-slate-500 ${
                      isUser ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span>{message.timestamp}</span>
                    {!isUser && message.id !== 'welcome' && (
                      <>
                        {message.source && (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-500 dark:bg-white/[0.05] dark:text-slate-400">
                            {message.source === 'openai' ? 'Live AI' : 'Verified KB'}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopy(message.id, message.content)}
                          className="rounded p-0.5 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
                          aria-label="Copy response"
                          title="Copy answer"
                        >
                          {copiedId === message.id ? (
                            <Check className="h-3 w-3 text-emerald-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFeedback(message.id, 'up')}
                          className={`rounded p-0.5 transition-colors ${
                            message.feedback === 'up'
                              ? 'text-emerald-500'
                              : 'hover:text-emerald-500'
                          }`}
                          aria-label="Helpful"
                          title="Helpful"
                        >
                          <ThumbsUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFeedback(message.id, 'down')}
                          className={`rounded p-0.5 transition-colors ${
                            message.feedback === 'down' ? 'text-rose-500' : 'hover:text-rose-500'
                          }`}
                          aria-label="Not helpful"
                          title="Needs improvement"
                        >
                          <ThumbsDown className="h-3 w-3" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Dynamic Follow-Up Chips on latest assistant message */}
                  {isLatestAssistant &&
                    !isLoading &&
                    message.suggestedPrompts &&
                    message.suggestedPrompts.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1.5 pl-0.5">
                        {message.suggestedPrompts.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => void sendMessage(prompt)}
                            className="rounded-xl border border-brand-200/80 bg-brand-50/70 px-2.5 py-1.5 text-left text-[10.5px] font-medium text-brand-700 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-100 dark:border-brand-500/25 dark:bg-brand-950/50 dark:text-brand-300 dark:hover:border-brand-400/50 dark:hover:bg-brand-900/50"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              )
            })}

            {/* Thinking / Typing state */}
            {isLoading && (
              <div className="flex items-start animate-fadeIn">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-slate-100/90 px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#131a30]">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-500 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-cyan" />
                  </span>
                  <span className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
                    Thinking…
                  </span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200"
              >
                {error} You can also reach Pratap directly on the{' '}
                <Link href="/contact" className="font-semibold underline">
                  Contact page
                </Link>
                .
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.08] dark:bg-[#090e1c]"
          >
            <label htmlFor="portfolio-chat-input" className="sr-only">
              Ask a question about Pratap&apos;s portfolio
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white p-1.5 transition-all focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 dark:border-white/[0.1] dark:bg-[#0f162a]">
              <input
                ref={inputRef}
                id="portfolio-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                maxLength={800}
                placeholder="Ask about CloudDeploy, AURA, skills…"
                className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-xs text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed dark:text-white"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 text-white shadow-sm transition-all hover:scale-105 hover:from-brand-700 hover:to-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 flex items-center justify-center gap-1.5 text-[9.5px] text-slate-400 dark:text-slate-500">
              <span>Grounded strictly in verified portfolio data</span>
              <span>·</span>
              <span className="font-mono">Esc to close</span>
            </p>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat"
        className="group relative ml-auto flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-cyan px-5 text-xs sm:text-sm font-bold text-white shadow-xl shadow-brand-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
      >
        {hasUnreadPulse && !isOpen && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-950" />
          </span>
        )}
        {isOpen ? (
          <X className="h-4 w-4 transition-transform group-hover:rotate-90" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" aria-hidden="true" />
        )}
        <span>{isOpen ? 'Close' : 'Ask AI'}</span>
      </button>
    </div>
  )
}
