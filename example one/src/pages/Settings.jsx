import { useState } from 'react'
import { Save, Bell, Shield, Globe, Building } from 'lucide-react'

export default function Settings() {
  const [saved, setSaved] = useState(false)
  const [notifs, setNotifs] = useState({ orders: true, shipping: true, invoices: false, alerts: true })

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account and platform preferences</p>
      </div>

      {/* Company Profile */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-5">
        <div className="flex items-center gap-2 mb-5">
          <Building size={17} className="text-brand-600" />
          <h2 className="font-display font-semibold text-slate-800">Company Profile</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Company Name', value: 'Gazi Traders Ltd.' },
            { label: 'Trade License No.', value: 'BD-2021-TL-88231' },
            { label: 'Contact Email', value: 'sohag@gazitraders.com' },
            { label: 'Phone', value: '+880 1700-000000' },
            { label: 'Country', value: 'Bangladesh' },
            { label: 'City', value: 'Dhaka' },
          ].map(f => (
            <div key={f.label}>
              <label className="block text-xs font-medium text-slate-500 mb-1">{f.label}</label>
              <input
                defaultValue={f.value}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-5">
        <div className="flex items-center gap-2 mb-5">
          <Bell size={17} className="text-brand-600" />
          <h2 className="font-display font-semibold text-slate-800">Notifications</h2>
        </div>
        <div className="space-y-4">
          {Object.entries(notifs).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700 capitalize">{key === 'orders' ? 'Order updates' : key === 'shipping' ? 'Shipment tracking' : key === 'invoices' ? 'Invoice reminders' : 'System alerts'}</p>
                <p className="text-xs text-slate-400 mt-0.5">{key === 'orders' ? 'New orders and status changes' : key === 'shipping' ? 'Real-time shipment events' : key === 'invoices' ? 'Due dates and payment confirmations' : 'Platform and security notifications'}</p>
              </div>
              <button
                onClick={() => setNotifs(n => ({ ...n, [key]: !n[key] }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${val ? 'bg-brand-600' : 'bg-slate-200'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${val ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <Shield size={17} className="text-brand-600" />
          <h2 className="font-display font-semibold text-slate-800">Security</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Current Password</label>
            <input type="password" placeholder="••••••••" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">New Password</label>
            <input type="password" placeholder="••••••••" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
        >
          <Save size={15} /> Save Changes
        </button>
        {saved && <span className="text-sm text-green-600 font-medium">✓ Saved successfully</span>}
      </div>
    </div>
  )
}
