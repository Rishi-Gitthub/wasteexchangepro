import { useState } from 'react'
import { Dashboard } from './components/Dashboard.jsx'
import { EscrowCheckoutModal } from './components/EscrowCheckoutModal.jsx'
import { Hero } from './components/Hero.jsx'
import { LiveImpact } from './components/LiveImpact.jsx'
import { Marketplace } from './components/Marketplace.jsx'
import { NavigationBar } from './components/NavigationBar.jsx'
import { FloatingChatbot } from './components/FloatingChatbot.jsx'
import { ToastProvider } from './components/ToastProvider.jsx'

function App() {
  const [checkoutListing, setCheckoutListing] = useState(null)

  return (
    <ToastProvider>
      <main className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
        <NavigationBar />
        <Hero />
        <LiveImpact />
        <Marketplace onCheckout={setCheckoutListing} />
        <Dashboard />
        <EscrowCheckoutModal listing={checkoutListing} onClose={() => setCheckoutListing(null)} />
        <FloatingChatbot />
      </main>
    </ToastProvider>
  )
}

export default App
