import { useState } from 'react'
import { orders } from '../data/mockData'
import { Badge } from '../components/ui'
import { Search, Download, Eye } from 'lucide-react'

const statuses = ['All', 'Delivered', 'In Transit', 'Processing', 'Pending']

export default function Orders() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = orders.filter(o =>
    (filter === 'All' || o.status === filter) &&
    (o.id.toLowerCase().includes(search.toLowerCase()) || o.product.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-slate-900">Orders</h1>
          <p className="text-slate-500 text-sm mt-1">Track and manage all your trade orders</p>
        </div>
        <button className="flex items-center gap-2 border border-slate-300 rounded-xl px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition">
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Search + status filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by order ID or product…"
              className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === s ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {['Order ID', 'Product', 'Qty', 'Total (USD)', 'Destination', 'Date', 'Status', ''].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-brand-600 font-medium">{o.id}</td>
                  <td className="px-5 py-4 text-slate-800 font-medium max-w-[180px] truncate">{o.product}</td>
                  <td className="px-5 py-4 text-slate-600">{o.qty}</td>
                  <td className="px-5 py-4 text-slate-900 font-semibold">${o.total.toLocaleString()}</td>
                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap">{o.destination}</td>
                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap">{o.date}</td>
                  <td className="px-5 py-4"><Badge status={o.status} /></td>
                  <td className="px-5 py-4">
                    <button className="p-1.5 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <p className="text-3xl mb-3">📋</p>
            <p className="font-medium">No orders match your search</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filtered.length} of {orders.length} orders</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-slate-200 hover:bg-slate-50 transition">Previous</button>
            <button className="px-3 py-1 rounded border border-brand-500 bg-brand-50 text-brand-600">1</button>
            <button className="px-3 py-1 rounded border border-slate-200 hover:bg-slate-50 transition">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
