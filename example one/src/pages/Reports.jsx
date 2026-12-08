import { TrendingUp, TrendingDown, BarChart3, Download } from 'lucide-react'

const monthly = [
  { month: 'Jan', revenue: 320000, orders: 89 },
  { month: 'Feb', revenue: 410000, orders: 102 },
  { month: 'Mar', revenue: 380000, orders: 95 },
  { month: 'Apr', revenue: 520000, orders: 134 },
  { month: 'May', revenue: 490000, orders: 128 },
  { month: 'Jun', revenue: 610000, orders: 155 },
]

const maxRev = Math.max(...monthly.map(m => m.revenue))

const topProducts = [
  { name: 'Industrial Steel Pipes', revenue: 248000, share: 32 },
  { name: 'Solar Panels 400W', revenue: 105000, share: 22 },
  { name: 'Electronic Components', revenue: 190000, share: 18 },
  { name: 'Organic Cotton Fabric', revenue: 71200, share: 15 },
  { name: 'Automotive Parts Set', revenue: 32000, share: 13 },
]

export default function Reports() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-slate-900">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Performance overview for Q2 2026</p>
        </div>
        <button className="flex items-center gap-2 border border-slate-300 rounded-xl px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition">
          <Download size={15} /> Export Report
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Q2 Revenue', value: '$1.6M', change: '+18%', up: true },
          { label: 'Orders Placed', value: '514', change: '+23%', up: true },
          { label: 'Avg Order Value', value: '$3,113', change: '+6%', up: true },
          { label: 'Return Rate', value: '1.2%', change: '-0.3%', up: true },
        ].map(k => (
          <div key={k.label} className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">{k.label}</p>
            <p className="text-2xl font-display font-semibold text-slate-900">{k.value}</p>
            <p className={`text-xs mt-1 flex items-center gap-1 font-medium ${k.up ? 'text-green-600' : 'text-red-500'}`}>
              {k.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />} {k.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Bar chart — revenue */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display font-semibold text-slate-800">Monthly Revenue</h2>
              <p className="text-xs text-slate-400 mt-0.5">Jan – Jun 2026</p>
            </div>
            <BarChart3 size={18} className="text-slate-400" />
          </div>
          <div className="flex items-end gap-3 h-48">
            {monthly.map(m => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-slate-500 font-medium">${(m.revenue / 1000).toFixed(0)}k</span>
                <div
                  className="w-full bg-brand-500 rounded-t-lg transition-all hover:bg-brand-600 cursor-pointer"
                  style={{ height: `${(m.revenue / maxRev) * 100}%` }}
                  title={`$${m.revenue.toLocaleString()}`}
                />
                <span className="text-xs text-slate-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display font-semibold text-slate-800 mb-4">Top Products</h2>
          <div className="space-y-4">
            {topProducts.map(p => (
              <div key={p.name}>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs text-slate-700 font-medium truncate pr-2">{p.name}</span>
                  <span className="text-xs text-slate-500 flex-shrink-0">{p.share}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className="bg-brand-500 h-1.5 rounded-full"
                    style={{ width: `${p.share}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-0.5">${p.revenue.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shipment status */}
      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="font-display font-semibold text-slate-800 mb-4">Shipment Status Breakdown</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Delivered', count: 28, color: 'bg-green-100 text-green-700' },
            { label: 'In Transit', count: 6, color: 'bg-blue-100 text-blue-700' },
            { label: 'Processing', count: 3, color: 'bg-yellow-100 text-yellow-700' },
            { label: 'Pending', count: 1, color: 'bg-slate-100 text-slate-600' },
          ].map(s => (
            <div key={s.label} className={`rounded-xl p-4 text-center ${s.color}`}>
              <p className="text-3xl font-display font-bold">{s.count}</p>
              <p className="text-xs font-medium mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
