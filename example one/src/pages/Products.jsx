import { useState } from 'react'
import { products } from '../data/mockData'
import { Search, SlidersHorizontal, Star, ShoppingCart } from 'lucide-react'

const categories = ['All', 'Raw Materials', 'Electronics', 'Textiles', 'Energy', 'Chemicals', 'Auto']

export default function Products({ setPage }) {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = products.filter(p =>
    (cat === 'All' || p.category === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-slate-900">Product Catalog</h1>
        <p className="text-slate-500 text-sm mt-1">Browse and source from verified global suppliers</p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products…"
            className="w-full border border-slate-300 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center gap-2 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition">
          <SlidersHorizontal size={15} /> Filters
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              cat === c ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(p => (
          <div key={p.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-slate-300 transition-all group">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 h-36 flex items-center justify-center text-4xl">
              {p.category === 'Raw Materials' ? '🏗️' : p.category === 'Electronics' ? '💡' : p.category === 'Textiles' ? '🧵' : p.category === 'Energy' ? '⚡' : p.category === 'Chemicals' ? '🧪' : '🔧'}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{p.category}</span>
                  <h3 className="font-display font-semibold text-slate-900 mt-2 text-sm leading-snug">{p.name}</h3>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                <span className="text-xs text-slate-500">{p.rating} · Origin: {p.origin}</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-lg font-display font-bold text-slate-900">${p.price.toLocaleString()}</p>
                  <p className="text-xs text-slate-400">{p.unit} · MOQ: {p.moq}</p>
                </div>
                <button className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors">
                  <ShoppingCart size={13} /> Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <p className="text-4xl mb-3">📦</p>
          <p className="font-medium">No products found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
