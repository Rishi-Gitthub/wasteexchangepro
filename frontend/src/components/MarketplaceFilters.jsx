export function MarketplaceFilters({ filters, materialOptions, onChange, onReset }) {
  return (
    <aside className="glass h-fit rounded-2xl p-5 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-white">Filters</h2>
        <button onClick={onReset} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">Reset</button>
      </div>
      <div className="mt-5 space-y-5">
        <label className="block text-sm font-medium text-slate-200">Material type
          <select value={filters.material} onChange={(event) => onChange('material', event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-emerald-400/70">
            <option value="All">All materials</option>
            {materialOptions.map((material) => <option key={material} value={material}>{material}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-200">Distance radius <span className="float-right text-emerald-300">{filters.radius} km</span>
          <input type="range" min="25" max="500" step="25" value={filters.radius} onChange={(event) => onChange('radius', Number(event.target.value))} className="mt-3 w-full accent-emerald-400" />
        </label>
        <label className="block text-sm font-medium text-slate-200">Minimum purity <span className="float-right text-emerald-300">{filters.purity}%</span>
          <input type="range" min="0" max="100" step="5" value={filters.purity} onChange={(event) => onChange('purity', Number(event.target.value))} className="mt-3 w-full accent-emerald-400" />
        </label>
        <div>
          <p className="text-sm font-medium text-slate-200">Price per ton</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <input aria-label="Minimum price" type="number" value={filters.minPrice} onChange={(event) => onChange('minPrice', event.target.value)} placeholder="Min ₹" className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400/70" />
            <input aria-label="Maximum price" type="number" value={filters.maxPrice} onChange={(event) => onChange('maxPrice', event.target.value)} placeholder="Max ₹" className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400/70" />
          </div>
        </div>
      </div>
    </aside>
  )
}
