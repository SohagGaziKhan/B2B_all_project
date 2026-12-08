import { LayoutDashboard, ShoppingCart, Package, BarChart3, Settings, LogOut, Globe, ChevronRight } from 'lucide-react'

const items = [
  { icon: LayoutDashboard, label: 'Overview', key: 'Dashboard' },
  { icon: ShoppingCart, label: 'Orders', key: 'Orders' },
  { icon: Package, label: 'Products', key: 'Products' },
  { icon: BarChart3, label: 'Reports', key: 'Reports' },
  { icon: Settings, label: 'Settings', key: 'Settings' },
]

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="w-60 bg-slate-900 min-h-screen flex flex-col">
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
            <Globe size={16} className="text-white" />
          </div>
          <span className="font-display font-semibold text-white">TradeFlow</span>
        </div>
      </div>

      <div className="p-3 flex-1">
        <p className="text-xs font-medium text-slate-500 px-3 mb-2 mt-2 uppercase tracking-wider">Main Menu</p>
        {items.map(({ icon: Icon, label, key }) => (
          <button
            key={key}
            onClick={() => setPage(key)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-colors group ${
              page === key
                ? 'bg-brand-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Icon size={17} />
            {label}
            {page === key && <ChevronRight size={14} className="ml-auto" />}
          </button>
        ))}
      </div>

      <div className="p-3 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">SG</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Sohag Gazi</p>
            <p className="text-xs text-slate-500 truncate">Admin</p>
          </div>
        </div>
        <button
          onClick={() => setPage('Home')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
