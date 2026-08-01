import { Bar, Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, Legend, LinearScale, Tooltip } from 'chart.js'
import { useEffect, useState } from 'react'

import { createListing, fetchSurplusForecast } from '../services/dashboardApi.js'
import { SmartLogistics } from './SmartLogistics.jsx'

ChartJS.register(ArcElement, BarElement, CategoryScale, Legend, LinearScale, Tooltip)

const initialInventory = [
  { id: 'INV-2041', material: 'Aluminum Scrap', quantity: 18.5, purity: 96, value: 31080, status: 'Active' },
  { id: 'INV-2038', material: 'HDPE Regrind', quantity: 42, purity: 91, value: 17640, status: 'Reserved' },
  { id: 'INV-2033', material: 'Steel Offcuts', quantity: 68, purity: 99, value: 34680, status: 'Active' },
]

const demoOrders = [
  { id: 'ORD-5821', material: 'Steel Offcuts', quantity: 24, total: 12826.8, status: 'In transit' },
  { id: 'ORD-5813', material: 'Aluminum Scrap', quantity: 8, total: 13776, status: 'Escrow locked' },
]

const barOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#cbd5e1', boxWidth: 10 } } },
  scales: { x: { ticks: { color: '#94a3b8' }, grid: { display: false } }, y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,.1)' } } },
}

function UploadListingModal({ onClose, onCreated }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  async function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setIsSubmitting(true)
    try {
      const listing = await createListing({ materialCategory: form.get('materialCategory'), quantityTons: Number(form.get('quantityTons')), purityPercent: Number(form.get('purityPercent')), pricePerTon: Number(form.get('pricePerTon')) })
      onCreated(listing)
      onClose()
    } catch (error) { setMessage(error.message) } finally { setIsSubmitting(false) }
  }
  return <div className="fixed inset-0 z-[65] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm"><form onSubmit={submit} className="glass w-full max-w-md rounded-3xl p-6"><div className="flex items-center justify-between"><h3 className="text-lg font-semibold text-white">Upload surplus listing</h3><button type="button" onClick={onClose} className="text-xl text-slate-400">×</button></div><div className="mt-5 grid gap-3"><input name="materialCategory" required placeholder="Material category" className="field" /><div className="grid grid-cols-2 gap-3"><input name="quantityTons" required min="0.01" step="0.01" type="number" placeholder="Quantity (tons)" className="field" /><input name="purityPercent" required min="0" max="100" type="number" placeholder="Purity %" className="field" /></div><input name="pricePerTon" required min="1" type="number" placeholder="Price per ton (₹)" className="field" /></div>{message && <p className="mt-3 text-sm text-amber-200">{message}</p>}<button disabled={isSubmitting} className="mt-5 w-full rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-slate-950 disabled:opacity-60">{isSubmitting ? 'Publishing…' : 'Publish verified listing'}</button></form></div>
}

function SellerDashboard() {
  const [showUpload, setShowUpload] = useState(false)
  const [inventory, setInventory] = useState(initialInventory)
  const [forecast, setForecast] = useState({ predictedUploadDate: '2026-09-01', averageCadenceDays: 30, confidence: 'medium' })
  useEffect(() => {
    fetchSurplusForecast({ factoryId: 'demo-factory', uploadDates: ['2026-03-02', '2026-04-01', '2026-05-02', '2026-06-01'] }).then(setForecast).catch(() => {})
  }, [])
  const chartData = { labels: ['Mar', 'Apr', 'May', 'Jun', 'Forecast'], datasets: [{ label: 'Surplus tons', data: [38, 44, 41, 49, 49], backgroundColor: ['#0f766e', '#0f766e', '#0f766e', '#0f766e', '#34d399'], borderRadius: 8 }] }
  return <div className="grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_360px]"><section className="glass overflow-hidden rounded-2xl"><div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><h3 className="font-semibold text-white">Inventory manager</h3><p className="mt-1 text-sm text-slate-400">Current material inventory and availability</p></div><button onClick={() => setShowUpload(true)} className="rounded-lg bg-emerald-400 px-3 py-2 text-sm font-bold text-slate-950">+ Upload listing</button></div><InventoryTable rows={inventory} /></section><section className="glass rounded-2xl p-5"><p className="text-sm font-semibold text-emerald-300">AI surplus forecast</p><h3 className="mt-1 text-lg font-semibold text-white">Next batch: {forecast.predictedUploadDate}</h3><p className="mt-1 text-sm text-slate-400">{forecast.averageCadenceDays}-day cadence · {forecast.confidence} confidence</p><div className="mt-6 h-52"><Bar data={chartData} options={barOptions} /></div></section>{showUpload && <UploadListingModal onClose={() => setShowUpload(false)} onCreated={(listing) => setInventory((rows) => [{ id: listing.id, material: listing.materialCategory, quantity: listing.quantityTons, purity: listing.purityPercent, value: listing.quantityTons * listing.pricePerTon, status: 'Active' }, ...rows])} />}</div>
}

function InventoryTable({ rows }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-white/[0.03] text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Material</th><th className="px-3 py-3">Qty</th><th className="px-3 py-3">Purity</th><th className="px-3 py-3">Value</th><th className="px-5 py-3">Status</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id} className="border-t border-white/5 text-slate-200"><td className="px-5 py-4"><p className="font-medium text-white">{row.material}</p><p className="mt-0.5 text-xs text-slate-500">{row.id}</p></td><td className="px-3 py-4">{row.quantity} t</td><td className="px-3 py-4">{row.purity}%</td><td className="px-3 py-4">₹{row.value.toLocaleString('en-IN')}</td><td className="px-5 py-4"><span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-200">{row.status}</span></td></tr>)}</tbody></table></div>
}

function BuyerDashboard() {
  const chartData = { labels: ['Carbon offset', 'Trees saved', 'Waste diverted'], datasets: [{ label: 'Impact index', data: [74, 62, 91], backgroundColor: ['#34d399', '#5eead4', '#0f766e'], borderWidth: 0 }] }
  const options = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1', boxWidth: 10 } } } }
  return <><div className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)]"><section className="glass rounded-2xl p-5"><p className="text-sm font-semibold text-emerald-300">Your ESG impact</p><h3 className="mt-1 text-lg font-semibold text-white">Verified circularity metrics</h3><div className="mx-auto mt-5 h-56 max-w-xs"><Doughnut data={chartData} options={options} /></div><div className="mt-5 grid grid-cols-2 gap-3"><Metric label="Carbon offset" value="18.6 t CO₂" /><Metric label="Trees saved" value="854" /></div></section><section className="glass overflow-hidden rounded-2xl"><div className="border-b border-white/10 px-5 py-4"><h3 className="font-semibold text-white">Active orders</h3><p className="mt-1 text-sm text-slate-400">Track escrow and delivery progress</p></div><OrdersTable /></section></div><SmartLogistics order={demoOrders[0]} /></>
}

function Metric({ label, value }) { return <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">{label}</p><p className="mt-1 font-semibold text-white">{value}</p></div> }

function OrdersTable() { return <div className="overflow-x-auto"><table className="w-full min-w-[570px] text-left text-sm"><thead className="bg-white/[0.03] text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Order</th><th className="px-3 py-3">Quantity</th><th className="px-3 py-3">Escrow total</th><th className="px-5 py-3">Status</th></tr></thead><tbody>{demoOrders.map((order) => <tr key={order.id} className="border-t border-white/5 text-slate-200"><td className="px-5 py-4"><p className="font-medium text-white">{order.material}</p><p className="mt-0.5 text-xs text-slate-500">{order.id}</p></td><td className="px-3 py-4">{order.quantity} t</td><td className="px-3 py-4">₹{order.total.toLocaleString('en-IN')}</td><td className="px-5 py-4"><span className="rounded-full bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-200">{order.status}</span></td></tr>)}</tbody></table></div> }

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('seller')
  return <section id="dashboard" className="border-t border-white/10 bg-slate-900/50 px-5 py-20 sm:px-6 lg:py-28"><div className="mx-auto max-w-6xl"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Operations hub</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Dashboards made for material flow.</h2></div><div className="flex rounded-xl border border-white/10 bg-slate-950/50 p-1"><button onClick={() => setActiveTab('seller')} className={`rounded-lg px-3 py-2 text-sm font-medium ${activeTab === 'seller' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'}`}>Seller dashboard</button><button onClick={() => setActiveTab('buyer')} className={`rounded-lg px-3 py-2 text-sm font-medium ${activeTab === 'buyer' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'}`}>Buyer dashboard</button></div></div><div className="mt-8">{activeTab === 'seller' ? <SellerDashboard /> : <BuyerDashboard />}</div></div></section>
}
