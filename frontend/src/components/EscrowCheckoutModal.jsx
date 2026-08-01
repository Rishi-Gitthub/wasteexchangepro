import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import { createEscrowOrder } from '../services/dashboardApi.js'
import { useToast } from './ToastProvider.jsx'

const currency = (amount) => `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export function EscrowCheckoutModal({ listing, onClose }) {
  const showToast = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const financials = useMemo(() => {
    if (!listing) return null
    const baseMaterialCost = listing.quantityTons * listing.pricePerTon
    const buyerFee = baseMaterialCost * 0.025
    return { baseMaterialCost, buyerFee, buyerTotal: baseMaterialCost + buyerFee }
  }, [listing])

  async function submitCheckout() {
    setIsSubmitting(true)
    setMessage('')
    try {
      const order = await createEscrowOrder(listing.id)
      setMessage(`Escrow locked. Order ${order.id.slice(-6)} is ready for logistics.`)
      showToast('Escrow funded and listing locked.', 'success')
    } catch (error) {
      setMessage(error.message)
      showToast(error.message, 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return <AnimatePresence>{listing && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><motion.div initial={{ opacity: 0, scale: 0.96, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 14 }} className="glass w-full max-w-md rounded-3xl p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">Protected escrow</p><h2 id="checkout-title" className="mt-2 text-xl font-semibold text-white">Review your purchase</h2></div><button onClick={onClose} aria-label="Close checkout" className="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white">×</button></div><div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/45 p-4"><p className="font-semibold text-white">{listing.materialCategory}</p><p className="mt-1 text-sm text-slate-400">{listing.quantityTons} tons · {listing.purityPercent}% purity</p></div><div className="mt-5 space-y-3 text-sm"><div className="flex justify-between text-slate-300"><span>Base material cost</span><span>{currency(financials.baseMaterialCost)}</span></div><div className="flex justify-between text-slate-300"><span>Platform fee <span className="text-slate-500">(2.5%)</span></span><span>{currency(financials.buyerFee)}</span></div><div className="border-t border-white/10 pt-3"><div className="flex justify-between text-base font-semibold text-white"><span>Escrow total</span><span>{currency(financials.buyerTotal)}</span></div></div></div><p className="mt-5 rounded-xl border border-emerald-300/15 bg-emerald-400/10 px-3 py-2.5 text-xs leading-5 text-emerald-100">Funds remain protected until delivery is confirmed. Seller payout is released after a 3% platform commission.</p>{message && <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">{message}</p>}<button onClick={submitCheckout} disabled={isSubmitting || message.startsWith('Escrow locked')} className="mt-5 w-full rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? 'Locking escrow…' : 'Confirm and fund escrow'}</button></motion.div></motion.div>}</AnimatePresence>
}
