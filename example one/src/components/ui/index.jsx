export function Badge({ status }) {
  const map = {
    Delivered: 'bg-green-100 text-green-700',
    'In Transit': 'bg-blue-100 text-blue-700',
    Processing: 'bg-yellow-100 text-yellow-700',
    Pending: 'bg-slate-100 text-slate-600',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${map[status] || 'bg-slate-100 text-slate-600'}`}>
      {status}
    </span>
  )
}

export function StatCard({ label, value, change, up }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <p className="text-sm text-slate-500 font-medium mb-1">{label}</p>
      <p className="text-2xl font-display font-semibold text-slate-900">{value}</p>
      <p className={`text-xs mt-1 font-medium ${up ? 'text-green-600' : 'text-red-500'}`}>
        {up ? '↑' : '↓'} {change} vs last month
      </p>
    </div>
  )
}

export function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-2">{eyebrow}</p>}
      <h2 className="text-3xl font-display font-semibold text-slate-900 mb-3">{title}</h2>
      {desc && <p className="text-slate-500 max-w-xl mx-auto">{desc}</p>}
    </div>
  )
}
