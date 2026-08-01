import { motion } from 'framer-motion'

export function NavigationBar() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 shadow-[0_12px_48px_rgba(2,6,23,0.45)] sm:px-5"
        aria-label="Primary navigation"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="WasteXchange home">
          <span className="grid size-9 place-items-center rounded-xl bg-emerald-400 text-lg font-black text-slate-950 shadow-[0_0_24px_rgba(52,211,153,0.45)]">
            W
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Waste<span className="text-emerald-400">X</span>change
          </span>
        </a>

        <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a className="transition hover:text-white" href="#impact">Impact</a>
          <a className="transition hover:text-white" href="#how-it-works">How it works</a>
          <a className="transition hover:text-white" href="#marketplace">Marketplace</a>
        </div>

        <div className="flex items-center gap-2">
          <button className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 sm:block">
            Log in
          </button>
          <button className="rounded-lg bg-emerald-400 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.35)]">
            Dashboard
          </button>
        </div>
      </motion.nav>
    </header>
  )
}
