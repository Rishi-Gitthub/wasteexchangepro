import { AnimatePresence, motion } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const showToast = useCallback((message, type = 'success') => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, message, type }])
  }, [])
  const dismissToast = useCallback((id) => setToasts((current) => current.filter((toast) => toast.id !== id)), [])

  useEffect(() => {
    if (!toasts.length) return undefined
    const timeout = setTimeout(() => dismissToast(toasts[0].id), 4500)
    return () => clearTimeout(timeout)
  }, [dismissToast, toasts])

  return <ToastContext.Provider value={showToast}>{children}<div className="pointer-events-none fixed right-4 top-20 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2"><AnimatePresence>{toasts.map((toast) => <motion.div key={toast.id} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 28 }} className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-2xl backdrop-blur-xl ${toast.type === 'error' ? 'border-rose-300/20 bg-rose-950/90 text-rose-100' : 'border-emerald-300/20 bg-emerald-950/90 text-emerald-100'}`}><span>{toast.type === 'error' ? '!' : '✓'}</span><p className="flex-1 text-sm">{toast.message}</p><button onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification" className="text-current/70 hover:text-current">×</button></motion.div>)}</AnimatePresence></div></ToastContext.Provider>
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
