import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import { apiBaseUrl } from '../services/marketplaceApi.js'

const websocketUrl = import.meta.env.VITE_WS_URL ?? `${apiBaseUrl.replace(/^http/, 'ws')}/ws/guidance`

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [connected, setConnected] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const socket = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined
    const connection = new WebSocket(websocketUrl)
    socket.current = connection
    connection.onopen = () => setConnected(true)
    connection.onmessage = (event) => {
      const message = JSON.parse(event.data)
      setMessages((current) => [...current, message])
    }
    connection.onerror = () => setConnected(false)
    connection.onclose = () => setConnected(false)
    return () => connection.close()
  }, [isOpen])

  function sendMessage(event) {
    event.preventDefault()
    const content = input.trim()
    if (!content) return
    setMessages((current) => [...current, { role: 'user', content }])
    setInput('')
    if (socket.current?.readyState === WebSocket.OPEN) socket.current.send(content)
    else setMessages((current) => [...current, { role: 'assistant', content: 'Guidance is reconnecting. Please start the FastAPI service and try again.' }])
  }

  return <div className="fixed bottom-5 right-5 z-[60] sm:bottom-6 sm:right-6"><AnimatePresence>{isOpen && <motion.section initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.96 }} className="glass mb-3 flex h-[min(530px,calc(100vh-7rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl shadow-2xl"><header className="flex items-center justify-between border-b border-white/10 p-4"><div><p className="font-semibold text-white">WasteXchange Guide</p><p className="mt-0.5 text-xs text-emerald-300">{connected ? '● Live assistance' : '○ Connecting...'}</p></div><button onClick={() => setIsOpen(false)} className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-white/10">×</button></header><div className="flex-1 space-y-3 overflow-y-auto p-4">{messages.length === 0 && <p className="rounded-xl bg-white/5 p-3 text-sm text-slate-300">Ask: “How do I upload e-waste?”</p>}{messages.map((message, index) => <div key={`${message.role}-${index}`} className={`max-w-[85%] rounded-2xl px-3 py-2.5 text-sm leading-5 ${message.role === 'user' ? 'ml-auto bg-emerald-400 text-slate-950' : 'bg-white/8 text-slate-200'}`}>{message.content}</div>)}</div><form onSubmit={sendMessage} className="flex gap-2 border-t border-white/10 p-3"><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about your materials..." className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400" /><button className="rounded-xl bg-emerald-400 px-3 text-sm font-bold text-slate-950">Send</button></form></motion.section>}</AnimatePresence><button onClick={() => setIsOpen((current) => !current)} aria-label="Open WasteXchange guidance chatbot" className="ml-auto grid size-14 place-items-center rounded-full bg-emerald-400 text-xl font-bold text-slate-950 shadow-[0_12px_35px_rgba(16,185,129,.45)] transition hover:scale-105">{isOpen ? '×' : '✦'}</button></div>
}
