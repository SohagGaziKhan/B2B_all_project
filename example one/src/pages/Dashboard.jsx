import { stats, orders, recentActivity } from '../data/mockData'
import { StatCard, Badge } from '../components/ui'
import { Bell, Package, TrendingUp, Clock } from 'lucide-react'

const activityIcons = { order: Package, product: TrendingUp, shipping: Clock, payment: TrendingUp }

export default function Dashboard({ setPage }) {
  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm text-slate-500">Wednesday, June 10, 2026</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">Good morning, Sohag 👋</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-9 h-9 bg-white border border-slate-200 rounded-lg flex items-center justify-center hover:bg-slate-50 transition">
            <Bell size={16} className="text-slate-600" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center">3</span>
          </button>
          <button
            onClick={() => setPage('Orders')}
            className="bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
          >
            + New Order
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h2 className="font-display font-semibold text-slate-800">Recent Orders</h2>
            <button onClick={() => setPage('Orders')} className="text-xs text-brand-600 hover:underline font-medium">View all →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left">
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.slice(0, 4).map(o => (
                  <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5 font-mono text-xs text-brand-600">{o.id}</td>
                    <td className="px-6 py-3.5 text-slate-700 font-medium truncate max-w-[160px]">{o.product}</td>
                    <td className="px-6 py-3.5 text-slate-900 font-semibold">${o.total.toLocaleString()}</td>
                    <td className="px-6 py-3.5"><Badge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white border border-slate-200 rounded-2xl">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-display font-semibold text-slate-800">Recent Activity</h2>
          </div>
          <div className="p-4 space-y-1">
            {recentActivity.map((a, i) => {
              const Icon = activityIcons[a.type] || Package
              return (
                <div key={i} className="flex gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={14} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-700 leading-snug">{a.action}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick metrics */}
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        {[
          { label: 'Pending clearance', value: '7 shipments', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
          { label: 'Invoices overdue', value: '2 invoices', color: 'text-red-600', bg: 'bg-red-50 border-red-200' },
          { label: 'New supplier requests', value: '14 pending', color: 'text-brand-600', bg: 'bg-brand-50 border-brand-200' },
        ].map(m => (
          <div key={m.label} className={`rounded-xl border p-4 ${m.bg}`}>
            <p className="text-xs text-slate-500 font-medium mb-1">{m.label}</p>
            <p className={`text-lg font-display font-semibold ${m.color}`}>{m.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
