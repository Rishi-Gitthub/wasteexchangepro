import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

import { ListingCard } from './ListingCard.jsx'
import { MarketplaceFilters } from './MarketplaceFilters.jsx'
import { fetchKnnMatches, fetchListings } from '../services/marketplaceApi.js'
import { useToast } from './ToastProvider.jsx'

const defaultFilters = { material: 'All', radius: 500, purity: 0, minPrice: '', maxPrice: '' }
const buyerLocation = { type: 'Point', coordinates: [72.8777, 19.076] }

export function Marketplace({ onCheckout }) {
  const showToast = useToast()
  const [listings, setListings] = useState([])
  const [filters, setFilters] = useState(defaultFilters)
  const [isLoading, setIsLoading] = useState(true)
  const [isAiSorting, setIsAiSorting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    fetchListings()
      .then((data) => { if (active) setListings(data) })
      .catch(() => { if (active) { const message = 'Marketplace inventory is unavailable. Start the FastAPI service to load live listings.'; setError(message); showToast(message, 'error') } })
      .finally(() => { if (active) setIsLoading(false) })
    return () => { active = false }
  }, [])

  const materialOptions = useMemo(() => [...new Set(listings.map((listing) => listing.materialCategory))].sort(), [listings])
  const filteredListings = useMemo(() => listings.filter((listing) => (
    (filters.material === 'All' || listing.materialCategory === filters.material)
    && listing.purityPercent >= filters.purity
    && (!filters.minPrice || listing.pricePerTon >= Number(filters.minPrice))
    && (!filters.maxPrice || listing.pricePerTon <= Number(filters.maxPrice))
    && (!listing.distanceKm || listing.distanceKm <= filters.radius)
  )), [filters, listings])

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }))

  async function applyAiSorting() {
    if (filters.material === 'All') {
      setNotice('Choose a material type to receive a KNN-ranked match list.')
      return
    }
    setIsAiSorting(true)
    setNotice('')
    try {
      const matches = await fetchKnnMatches({ materialCategory: filters.material, volumeTons: 1, location: buyerLocation, maxResults: 50 })
      const matchById = new Map(matches.map((match) => [match.listingId, match]))
      setListings((current) => [
        ...matches.map((match) => ({ ...current.find((listing) => listing.id === match.listingId), ...match, id: match.listingId })),
        ...current.filter((listing) => !matchById.has(listing.id)),
      ])
      setNotice(matches.length ? 'Feed ranked by the WasteXchange KNN Matchmaker.' : 'No matching inventory found for this requirement.')
    } catch {
      const message = 'AI matchmaking is unavailable; showing the current marketplace order.'
      setNotice(message)
      showToast(message, 'error')
    } finally {
      setIsAiSorting(false)
    }
  }

  return (
    <section id="marketplace" className="bg-slate-950 px-5 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Verified marketplace</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Discover high-value industrial surplus.</h2><p className="mt-3 max-w-2xl text-slate-400">Filter verified inventory and use the AI matchmaker to rank supplier listings for your needs.</p></div>
          <button onClick={applyAiSorting} disabled={isAiSorting || !listings.length} className="rounded-xl border border-emerald-300/25 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-400 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50">
            {isAiSorting ? 'Ranking inventory…' : '✦ Rank with AI'}
          </button>
        </div>
        <div className="mt-9 grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <MarketplaceFilters filters={filters} materialOptions={materialOptions} onChange={updateFilter} onReset={() => setFilters(defaultFilters)} />
          <div>
            {notice && <p className="mb-4 rounded-xl border border-emerald-300/15 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{notice}</p>}
            {error && <p className="mb-4 rounded-xl border border-amber-300/15 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">{error}</p>}
            <div className="mb-4 flex items-center justify-between"><p className="text-sm text-slate-400">{isLoading ? 'Loading inventory…' : `${filteredListings.length} verified listings`}</p><p className="text-xs text-slate-500">Prices in INR / metric ton</p></div>
            <AnimatePresence mode="popLayout">
              {isLoading ? <div className="grid gap-4 md:grid-cols-2">{[1, 2, 3, 4].map((item) => <div key={item} className="h-72 animate-pulse rounded-2xl border border-white/5 bg-slate-900/60" />)}</div>
                : filteredListings.length > 0 ? <motion.div layout className="grid gap-4 md:grid-cols-2">{filteredListings.map((listing) => <ListingCard key={listing.id} listing={listing} onBuy={onCheckout} />)}</motion.div>
                  : <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-400">No listings meet these filters. Adjust the criteria and try again.</div>}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
