import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function IndustrialNetwork() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.8, ease: 'easeOut' }}
      className="glass relative mx-auto mt-14 aspect-[1.45/1] w-full max-w-xl overflow-hidden rounded-3xl p-4 shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
      aria-label="Industrial materials exchange network illustration"
      role="img"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.16),transparent_48%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.25)_1px,transparent_1px)] [background-size:32px_32px]" />
      <svg viewBox="0 0 560 390" className="relative size-full" fill="none">
        <defs>
          <linearGradient id="line-gradient" x1="0" x2="1">
            <stop stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#6EE7B7" stopOpacity="0.95" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0.1" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <motion.path d="M92 108 L280 194 L466 95 M92 108 L150 296 L280 194 L416 286 L466 95" stroke="url(#line-gradient)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.65, duration: 1.6 }} />
        <motion.path d="M92 108 L280 194 L466 95 M92 108 L150 296 L280 194 L416 286 L466 95" stroke="#34D399" strokeWidth="2" strokeDasharray="8 20" opacity="0.75" initial={{ strokeDashoffset: 120 }} animate={{ strokeDashoffset: 0 }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }} />
        <g filter="url(#glow)">
          <circle cx="92" cy="108" r="17" fill="#10B981" /><circle cx="280" cy="194" r="26" fill="#A7F3D0" />
          <circle cx="466" cy="95" r="17" fill="#10B981" /><circle cx="150" cy="296" r="15" fill="#34D399" />
          <circle cx="416" cy="286" r="15" fill="#34D399" />
        </g>
        <circle cx="92" cy="108" r="7" fill="#0F172A" /><circle cx="280" cy="194" r="11" fill="#065F46" />
        <circle cx="466" cy="95" r="7" fill="#0F172A" /><circle cx="150" cy="296" r="6" fill="#0F172A" />
        <circle cx="416" cy="286" r="6" fill="#0F172A" />
        <text x="60" y="151" fill="#CBD5E1" fontSize="13">Source</text>
        <text x="246" y="246" fill="#ECFDF5" fontSize="15" fontWeight="700">WasteXchange</text>
        <text x="436" y="137" fill="#CBD5E1" fontSize="13">Buyer</text>
        <text x="108" y="337" fill="#94A3B8" fontSize="12">Recycler</text>
        <text x="383" y="327" fill="#94A3B8" fontSize="12">Logistics</text>
      </svg>
      <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> Live network
      </div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate px-5 pb-20 pt-20 sm:px-6 sm:pt-24 lg:pb-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_58%)]" />
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-6xl text-center">
        <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-200">
          <span className="size-1.5 rounded-full bg-emerald-300" /> The industrial circular economy, connected
        </motion.div>
        <motion.h1 variants={item} className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
          Turn industrial surplus into{' '}
          <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">measurable value.</span>
        </motion.h1>
        <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          WasteXchange is the trusted B2B marketplace for verified materials, AI-guided valuation, transparent escrow, and ESG impact you can report.
        </motion.p>
        <motion.div variants={item} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button className="rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_32px_rgba(16,185,129,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(16,185,129,0.42)]">
            Explore the marketplace <span aria-hidden="true">→</span>
          </button>
          <button className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            List industrial surplus
          </button>
        </motion.div>
        <IndustrialNetwork />
      </motion.div>
    </section>
  )
}
