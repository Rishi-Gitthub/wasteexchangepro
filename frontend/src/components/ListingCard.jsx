import { motion } from 'framer-motion'

const badgeStyles = {
  'Best Match': 'border-emerald-300/30 bg-emerald-400/15 text-emerald-200',
  Verified: 'border-sky-300/25 bg-sky-400/10 text-sky-200',
}

export function ListingCard({ listing, onBuy }) {
  const badges = listing.aiBadges?.length ? listing.aiBadges : ['Verified']

  return (
    <motion.article
      layout
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 330, damping: 22 }}
      className="group rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">{listing.materialCategory}</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{listing.quantityTons.toLocaleString('en-IN')} tons available</h3>
        </div>
        <div className="grid size-11 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-400/10 text-emerald-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
            <path d="M4 16.5V5.8A1.8 1.8 0 0 1 5.8 4h7.7A1.5 1.5 0 0 1 15 5.5V20" />
            <path d="M15 9h3.2l2 3v5H15" /><circle cx="7.5" cy="17.5" r="1.5" /><circle cx="17.5" cy="17.5" r="1.5" />
          </svg>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {badges.map((badge) => (
          <span key={badge} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${badgeStyles[badge] ?? 'border-white/10 bg-white/5 text-slate-300'}`}>
            {badge === 'Verified' && '✓ '}{badge}
          </span>
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-white/8 py-4 text-sm">
        <div><dt className="text-slate-500">Purity</dt><dd className="mt-1 font-semibold text-slate-100">{listing.purityPercent}%</dd></div>
        <div><dt className="text-slate-500">Distance</dt><dd className="mt-1 font-semibold text-slate-100">{listing.distanceKm ? `${Math.round(listing.distanceKm)} km` : 'Verified'}</dd></div>
        <div><dt className="text-slate-500">Match</dt><dd className="mt-1 font-semibold text-emerald-300">{listing.matchScore ? `${Math.round(listing.matchScore)}%` : '—'}</dd></div>
      </dl>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div><p className="text-xs text-slate-500">Per metric ton</p><p className="mt-1 text-xl font-bold tracking-tight text-white">₹{listing.pricePerTon.toLocaleString('en-IN')}</p></div>
        <button onClick={() => onBuy(listing)} className="rounded-xl border border-emerald-300/20 bg-emerald-400/15 px-3.5 py-2 text-sm font-semibold text-emerald-200 transition group-hover:bg-emerald-400 group-hover:text-slate-950">
          Buy material
        </button>
      </div>
    </motion.article>
  )
}
