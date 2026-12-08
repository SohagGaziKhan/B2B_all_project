import { Package, Menu, X, Globe } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false)
  const links = ['Home', 'Products', 'Login']

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => setPage('Home')} className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Globe size={16} className="text-white" />
            </div>
            <span className="font-display font-700 text-lg text-slate-900">TradeFlow</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <button
                key={l}
                onClick={() => setPage(l)}
                className={`text-sm font-medium transition-colors ${page === l ? 'text-brand-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {l}
              </button>
            ))}
            <button
              onClick={() => setPage('Dashboard')}
              className="bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
            >
              Dashboard
            </button>
          </div>

          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            {links.map(l => (
              <button key={l} onClick={() => { setPage(l); setOpen(false) }} className="text-sm font-medium text-slate-700 text-left py-1">{l}</button>
            ))}
            <button onClick={() => { setPage('Dashboard'); setOpen(false) }} className="bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg w-fit">Dashboard</button>
          </div>
        )}
      </div>
    </nav>
  )
}
