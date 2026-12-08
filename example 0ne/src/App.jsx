import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// ── Icons (inline SVGs to avoid dependencies) ──────────────────────────────
const Icon = ({ name, className = "w-6 h-6" }) => {
  const icons = {
    globe: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    ship: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M2 20h20M6 20V10l6-6 6 6v10M10 20v-5h4v5"/></svg>,
    package: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>,
    truck: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
    arrow: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    check: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
    mail: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    phone: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    location: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    menu: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    close: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    star: <svg className={className} fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    plane: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21 4 19.5 2.5c-1.5-1.5-3.5-1.5-5 0L11 6 2.8 7.2c-.5.1-.9.6-.8 1.1l1.4 4.9c.1.5.6.8 1.1.7L8 13l-1 3.5v1l3.5-1L10 20l.5 1.5 4.9 1.4c.5.1 1-.3 1.1-.8l1.3-2.9z"/></svg>,
    users: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    shield: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    zap: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  };
  return icons[name] || null;
};

// ── Data ─────────────────────────────────────────────────────────────────────
const importCountries = [
  { name: "China", flag: "🇨🇳", products: "Electronics, Machinery, Textiles" },
  { name: "USA", flag: "🇺🇸", products: "Technology, Food, Chemicals" },
  { name: "India", flag: "🇮🇳", products: "Pharmaceuticals, Spices, Fabrics" },
  { name: "UAE", flag: "🇦🇪", products: "Gold, Petroleum, Luxury Goods" },
  { name: "Germany", flag: "🇩🇪", products: "Machinery, Auto Parts, Chemicals" },
  { name: "Japan", flag: "🇯🇵", products: "Electronics, Vehicles, Precision Tools" },
];

const exportCountries = [
  { name: "USA", flag: "🇺🇸", products: "Garments, Textiles, Seafood" },
  { name: "UK", flag: "🇬🇧", products: "RMG, Jute Products, Leather" },
  { name: "Canada", flag: "🇨🇦", products: "Clothing, Handicrafts, Tea" },
  { name: "Australia", flag: "🇦🇺", products: "Garments, Shrimp, Jute" },
  { name: "Germany", flag: "🇩🇪", products: "Textiles, Leather Goods, Rice" },
  { name: "France", flag: "🇫🇷", products: "RMG, Jute Bags, Handicrafts" },
];

const products = [
  { name: "Garments & RMG", emoji: "👔", desc: "World-class ready-made garments from Bangladesh's leading factories" },
  { name: "Jute Products", emoji: "🌿", desc: "Premium jute bags, rope, and eco-friendly export goods" },
  { name: "Leather Goods", emoji: "👜", desc: "Handcrafted leather bags, shoes, and accessories" },
  { name: "Rice & Grains", emoji: "🌾", desc: "High-quality Bangladeshi rice and agricultural produce" },
  { name: "Tea", emoji: "🍵", desc: "Premium Sylhet tea sourced from the finest gardens" },
  { name: "Handicrafts", emoji: "🏺", desc: "Authentic artisan crafts and traditional Bangladeshi art" },
  { name: "Seafood", emoji: "🦐", desc: "Fresh frozen shrimp, fish, and premium seafood exports" },
  { name: "Pharmaceuticals", emoji: "💊", desc: "High-quality generic medicines and healthcare products" },
];

const couriers = ["DHL", "FedEx", "UPS", "Aramex", "TNT", "EMS"];

const testimonials = [
  { name: "Rafiq Ahmed", company: "Dhaka Electronics Ltd.", text: "They handled our entire China import flawlessly — from sourcing to doorstep delivery in 12 days. Exceptional service.", country: "🇧🇩" },
  { name: "Sarah Johnson", company: "NY Fashion Group", text: "Our garment exports from Bangladesh are now smooth and reliable. Great documentation support and on-time shipping.", country: "🇺🇸" },
  { name: "Mohammed Al-Farsi", company: "Dubai Trade Co.", text: "Professional logistics team. They know every detail of Bangladesh customs — our shipments never get delayed.", country: "🇦🇪" },
];

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "50+", label: "Countries Served" },
  { value: "10K+", label: "Shipments Completed" },
  { value: "8+", label: "Years Experience" },
];

// ── Components ────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage, user, setUser }) => {
  const [open, setOpen] = useState(false);
  const links = ["Home", "Services", "Products", "Countries", "About", "Contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => setPage("Home")} className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-lg flex items-center justify-center">
              <Icon name="globe" className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900 text-sm leading-tight">BD Global</div>
              <div className="text-[10px] text-gray-500 leading-tight">Trade & Logistics</div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <button
                key={l}
                onClick={() => setPage(l)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  page === l ? "bg-[#C8102E] text-white" : "text-gray-700 hover:text-gray-900 hover:bg-slate-50"
                }`}
              >{l}</button>
            ))}
            <button
              onClick={() => setPage("Quote")}
              className="ml-2 px-4 py-2 bg-gradient-to-r from-[#C8102E] to-[#E03050] text-white rounded-lg text-sm font-semibold shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
            >Get Quote</button>
            {user ? (
              <div className="flex items-center gap-2 ml-1">
                <button onClick={() => setPage(user.role === "admin" ? "AdminDashboard" : "UserDashboard")}
                  className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition-all">
                  <div className="w-5 h-5 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-full flex items-center justify-center text-white text-[10px] font-bold">{(user.name||"U")[0]}</div>
                  Dashboard
                </button>
              </div>
            ) : (
              <button onClick={() => setPage("Login")}
                className="ml-1 px-4 py-2 border-2 border-[#C8102E] text-[#C8102E] rounded-lg text-sm font-semibold hover:bg-red-50 transition-all">
                Login
              </button>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-700">
            <Icon name={open ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-3 flex flex-col gap-1">
          {links.map(l => (
            <button key={l} onClick={() => { setPage(l); setOpen(false); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-all ${
                page === l ? "bg-[#C8102E] text-white" : "text-gray-700 hover:bg-slate-50"
              }`}>{l}</button>
          ))}
          <button onClick={() => { setPage("Quote"); setOpen(false); }}
            className="mt-1 px-4 py-2 bg-gradient-to-r from-[#C8102E] to-[#E03050] text-white rounded-lg text-sm font-semibold">
            Get Quote
          </button>
          {user ? (
            <button onClick={() => { setPage(user.role==="admin"?"AdminDashboard":"UserDashboard"); setOpen(false); }}
              className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
              📊 Dashboard
            </button>
          ) : (
            <button onClick={() => { setPage("Login"); setOpen(false); }}
              className="px-3 py-2 border-2 border-[#C8102E] text-[#C8102E] rounded-lg text-sm font-semibold">
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

// ── HOME PAGE ─────────────────────────────────────────────────────────────────
const HomePage = ({ setPage }) => (
  <div>
    {/* Hero */}
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#006A4E] via-[#C8102E] to-[#A50D24]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px"}} />
      </div>
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#006A4E]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#C8102E]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <span className="w-2 h-2 bg-[#006A4E] rounded-full animate-pulse" />
              Bangladesh's Trusted Trade Partner
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Global Import,
              <span className="block bg-gradient-to-r from-[#C8102E] to-[#E03050] bg-clip-text text-transparent">
                Export & Logistics
              </span>
              Solutions
            </h1>
            <p className="text-lg text-red-100 mb-8 leading-relaxed max-w-lg">
              We help businesses import products into Bangladesh and export Bangladeshi products worldwide — end-to-end, stress-free.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => setPage("Quote")}
                className="px-6 py-3 bg-gradient-to-r from-[#C8102E] to-[#E03050] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-2">
                Get Import Quote <Icon name="arrow" className="w-4 h-4" />
              </button>
              <button onClick={() => setPage("Quote")}
                className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/20 transition-all flex items-center gap-2">
                Get Export Quote <Icon name="arrow" className="w-4 h-4" />
              </button>
            </div>
            {/* Courier logos */}
            <div className="mt-10">
              <p className="text-red-300 text-sm mb-3">Logistics partners</p>
              <div className="flex flex-wrap gap-2">
                {couriers.map(c => (
                  <span key={c} className="px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-lg border border-white/20">{c}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all">
                <div className="text-3xl font-extrabold text-white mb-1">{s.value}</div>
                <div className="text-red-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">What We Do</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Our Core Services</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Comprehensive trade and logistics solutions tailored for Bangladesh's growing international business community.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "package", title: "Import Services", color: "from-[#C8102E] to-[#A50D24]", bg: "bg-red-50", border: "border-red-100",
              desc: "Import products from China, USA, UAE, India, Germany, and 50+ countries. We handle sourcing, shipping, customs, and last-mile delivery.",
              features: ["Supplier Sourcing", "Customs Clearance", "Door-to-Door Delivery", "Import Documentation"] },
            { icon: "ship", title: "Export Services", color: "from-[#006A4E] to-[#008A64]", bg: "bg-green-50", border: "border-green-100",
              desc: "Export Bangladeshi products — garments, jute, leather, seafood — to global markets with full documentation and logistics support.",
              features: ["Buyer Connection", "Export Documentation", "International Freight", "Trade Compliance"] },
            { icon: "truck", title: "Logistics Support", color: "from-[#C8102E] to-[#E03050]", bg: "bg-rose-50", border: "border-rose-100",
              desc: "Air freight, sea freight, and courier services via DHL, FedEx, UPS, and Aramex with full customs and freight forwarding support.",
              features: ["Air & Sea Freight", "Courier Services", "Freight Forwarding", "Customs Support"] },
          ].map((s, i) => (
            <div key={i} className={`${s.bg} border ${s.border} rounded-2xl p-8 hover:shadow-lg transition-all group`}>
              <div className={`w-14 h-14 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform`}>
                <Icon name={s.icon} className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <Icon name="check" className="w-4 h-4 text-gray-700 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Simple Process</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">How It Works</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Submit Inquiry", desc: "Fill out our quote form with your product, quantity, and requirements." },
            { step: "02", title: "Get Quotation", desc: "Our team reviews your request and sends a detailed cost breakdown within 24 hours." },
            { step: "03", title: "Confirm & Ship", desc: "Approve the quote and we handle everything — supplier, freight, customs." },
            { step: "04", title: "Track & Receive", desc: "Monitor your shipment and receive delivery at your specified location." },
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className="bg-slate-50 rounded-2xl p-6 h-full">
                <div className="text-4xl font-black text-slate-200 mb-4">{item.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
              {i < 3 && <div className="hidden lg:block absolute top-8 -right-3 z-10 text-slate-300"><Icon name="arrow" className="w-5 h-5" /></div>}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Export Products */}
    <section className="py-20 bg-gradient-to-br from-[#006A4E] to-[#C8102E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-3">Made in Bangladesh</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Products We Export</h2>
          <p className="text-red-200 max-w-xl mx-auto">Bangladesh-origin products trusted by global buyers across 50+ countries.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <div key={i} className="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-5 hover:bg-white/15 transition-all group text-center">
              <div className="text-4xl mb-3">{p.emoji}</div>
              <h3 className="text-white font-semibold text-sm mb-2">{p.name}</h3>
              <p className="text-red-200 text-xs leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Countries */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Global Reach</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Countries We Serve</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2"><span>📦</span> Import From</h3>
            <div className="space-y-3">
              {importCountries.map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-red-50 border border-red-100 rounded-xl hover:border-red-200 transition-all">
                  <span className="text-2xl">{c.flag}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{c.name}</div>
                    <div className="text-gray-500 text-xs">{c.products}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2"><span>✈️</span> Export To</h3>
            <div className="space-y-3">
              {exportCountries.map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-green-50 border border-green-100 rounded-xl hover:border-green-200 transition-all">
                  <span className="text-2xl">{c.flag}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{c.name}</div>
                    <div className="text-gray-500 text-xs">{c.products}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Client Stories</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-all border border-slate-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => <Icon key={j} name="star" className="w-4 h-4 text-amber-500" />)}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name} {t.country}</div>
                  <div className="text-gray-500 text-xs">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-gradient-to-r from-[#006A4E] to-[#008A64]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Ready to Start Trading Globally?</h2>
        <p className="text-emerald-100 mb-8 text-lg">Get a free quote for your import or export requirement. Our experts respond within 24 hours.</p>
        <button onClick={() => setPage("Quote")}
          className="px-8 py-4 bg-white text-[#006A4E] font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
          Get a Free Quote Today →
        </button>
      </div>
    </section>
  </div>
);

// ── QUOTE PAGE ─────────────────────────────────────────────────────────────────
const QuotePage = () => {
  const [form, setForm] = useState({ name: "", company: "", country: "", type: "", product: "", quantity: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.name || !form.email || !form.product) return;
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="min-h-screen pt-24 bg-slate-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-12 shadow-lg max-w-md w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="check" className="w-8 h-8 text-green-700" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Inquiry Submitted!</h2>
        <p className="text-gray-500 mb-6">Thank you, <strong>{form.name}</strong>. Our team will review your request and get back to you within 24 hours at <strong>{form.email}</strong>.</p>
        <button onClick={() => setSubmitted(false)} className="px-6 py-3 bg-[#C8102E] text-white rounded-xl font-semibold hover:bg-[#a00e24] transition-colors">
          Submit Another Inquiry
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 bg-slate-50 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Free Consultation</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Get Your Quote</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Fill in the details below and our trade specialists will respond with a full cost breakdown within 24 hours.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { label: "Full Name *", name: "name", type: "text", placeholder: "Your full name" },
              { label: "Company Name", name: "company", type: "text", placeholder: "Your company (optional)" },
              { label: "Your Country *", name: "country", type: "text", placeholder: "e.g. Bangladesh, USA" },
              { label: "Phone Number", name: "phone", type: "tel", placeholder: "+880 or international" },
              { label: "Email Address *", name: "email", type: "email", placeholder: "you@example.com" },
              { label: "Product Name *", name: "product", type: "text", placeholder: "e.g. Mobile Accessories, Garments" },
              { label: "Quantity / Weight", name: "quantity", type: "text", placeholder: "e.g. 500 pcs, 2 tons" },
            ].map(f => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">{f.label}</label>
                <input
                  type={f.type} name={f.name} value={form[f.name]} onChange={handle}
                  placeholder={f.placeholder}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1.5">Service Type *</label>
              <select name="type" value={form.type} onChange={handle}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all appearance-none">
                <option value="">Select service...</option>
                <option>Import to Bangladesh</option>
                <option>Export from Bangladesh</option>
                <option>Logistics / Courier</option>
                <option>Customs Clearance</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-800 mb-1.5">Additional Message</label>
            <textarea name="message" value={form.message} onChange={handle} rows={4}
              placeholder="Any extra details about your shipment, timeline, or special requirements..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all resize-none"
            />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
            <button onClick={submit}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2">
              Submit Inquiry <Icon name="arrow" className="w-4 h-4" />
            </button>
            <p className="text-slate-400 text-xs text-center sm:text-left">We respond within 24 hours. Your information is secure and never shared.</p>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { icon: "shield", label: "Secure & Confidential" },
            { icon: "zap", label: "24-Hour Response" },
            { icon: "users", label: "Expert Trade Team" },
          ].map((b, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-4 flex flex-col items-center gap-2 text-center">
              <Icon name={b.icon} className="w-6 h-6 text-gray-900" />
              <span className="text-gray-700 text-xs font-medium">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── SERVICES PAGE ─────────────────────────────────────────────────────────────
const ServicesPage = ({ setPage }) => (
  <div className="min-h-screen pt-24 pb-16 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Our Services</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">End-to-end import, export, and logistics solutions for businesses and individuals.</p>
      </div>

      {[
        { icon: "package", color: "from-[#C8102E] to-[#A50D24]", title: "Import Services", tag: "Import Into Bangladesh",
          desc: "We manage the full import lifecycle — from finding the right supplier overseas to delivering products at your doorstep in Bangladesh.",
          steps: ["Supplier identification and vetting", "Purchase coordination and negotiation", "Freight booking (air / sea / courier)", "Bangladesh customs clearance", "Duty & tax calculation and payment", "Warehouse handling and local delivery"],
          example: "Example: A Dhaka retailer needs 1,000 mobile accessories from Shenzhen, China. We source the supplier, confirm product specs, book sea freight, clear customs at Chittagong Port, and deliver to their Dhaka warehouse in 18–25 days." },
        { icon: "ship", color: "from-[#006A4E] to-[#008A64]", title: "Export Services", tag: "Export from Bangladesh",
          desc: "We connect Bangladeshi manufacturers and sellers with international buyers and manage the entire export chain.",
          steps: ["Buyer sourcing and connection", "Export documentation (LC, Bill of Lading, COO)", "Factory quality coordination", "International freight management", "Customs export clearance", "Destination delivery coordination"],
          example: "Example: A garment factory in Gazipur needs to ship 5,000 T-shirts to a buyer in New York. We handle LC documentation, book cargo space, get export clearance, and coordinate DHL or sea freight to the USA." },
        { icon: "truck", color: "from-[#C8102E] to-[#E03050]", title: "Logistics & Courier", tag: "Worldwide Logistics",
          desc: "Whether it's a small parcel or a full container load, we provide end-to-end logistics support via world-leading courier and freight partners.",
          steps: ["DHL, FedEx, UPS, Aramex bookings", "Air freight and sea freight", "FCL and LCL container shipments", "Import / export customs support", "Freight forwarding and brokerage", "Shipment tracking and updates"],
          example: "Example: A UK-based Bangladeshi sending goods back home. We pick up the parcel in London, book with DHL or Aramex, handle Bangladesh customs clearance, and deliver to the recipient's address." },
      ].map((s, i) => (
        <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm mb-8">
          <div className={`bg-gradient-to-r ${s.color} px-8 py-6 flex items-center gap-4`}>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Icon name={s.icon} className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-white/70 text-xs font-medium uppercase tracking-widest">{s.tag}</div>
              <h2 className="text-white text-2xl font-extrabold">{s.title}</h2>
            </div>
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">{s.desc}</p>
              <h3 className="font-bold text-gray-900 mb-4">What's Included</h3>
              <ul className="space-y-2">
                {s.steps.map(st => (
                  <li key={st} className="flex items-start gap-3 text-sm text-gray-700">
                    <Icon name="check" className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    {st}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Real Example</h3>
              <p className="text-gray-700 text-sm leading-relaxed italic">{s.example}</p>
              <button onClick={() => setPage("Quote")}
                className="mt-6 w-full py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white rounded-xl font-semibold text-sm hover:shadow-md transition-all">
                Get a Quote for This Service
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ── PRODUCTS PAGE ─────────────────────────────────────────────────────────────
const ProductsPage = ({ setPage }) => (
  <div className="min-h-screen pt-24 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Bangladesh Exports</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Exportable Products</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Bangladesh produces world-class goods across multiple industries. We help you source and export them globally.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center group">
            <div className="text-5xl mb-4">{p.emoji}</div>
            <h3 className="font-bold text-gray-900 mb-2">{p.name}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.desc}</p>
            <button onClick={() => setPage("Quote")}
              className="text-gray-900 text-sm font-semibold hover:underline flex items-center gap-1 mx-auto">
              Request Quote <Icon name="arrow" className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-gradient-to-r from-[#C8102E] to-[#006A4E] rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Don't see your product?</h2>
        <p className="text-red-100 mb-6">We handle a wide range of Bangladeshi export goods. Contact us and we'll find what you need.</p>
        <button onClick={() => setPage("Quote")} className="px-8 py-3 bg-white text-[#C8102E] font-bold rounded-xl hover:shadow-md transition-all">
          Contact Our Team
        </button>
      </div>
    </div>
  </div>
);

// ── COUNTRIES PAGE ─────────────────────────────────────────────────────────────
const CountriesPage = ({ setPage }) => (
  <div className="min-h-screen pt-24 pb-16 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Worldwide Coverage</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Countries We Serve</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">We operate across 50+ countries for import sourcing and global export delivery.</p>
      </div>
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
            <span className="text-2xl">📦</span> Import Source Countries
          </h2>
          <div className="space-y-4">
            {importCountries.map((c, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-100 hover:border-red-200 transition-all">
                <span className="text-3xl">{c.flag}</span>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{c.name}</div>
                  <div className="text-gray-500 text-sm">{c.products}</div>
                </div>
                <button onClick={() => setPage("Quote")} className="px-3 py-1.5 bg-[#C8102E] text-white text-xs font-semibold rounded-lg hover:bg-[#a00e24] transition-colors">
                  Quote
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
            <span className="text-2xl">✈️</span> Export Destination Countries
          </h2>
          <div className="space-y-4">
            {exportCountries.map((c, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100 hover:border-green-200 transition-all">
                <span className="text-3xl">{c.flag}</span>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{c.name}</div>
                  <div className="text-gray-500 text-sm">{c.products}</div>
                </div>
                <button onClick={() => setPage("Quote")} className="px-3 py-1.5 bg-[#006A4E] text-white text-xs font-semibold rounded-lg hover:bg-[#005038] transition-colors">
                  Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ── ABOUT PAGE ─────────────────────────────────────────────────────────────────
const AboutPage = ({ setPage }) => (
  <div className="min-h-screen pt-24 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#006A4E] to-[#C8102E] rounded-2xl p-12 text-white mb-14 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">About BD Global Trade</h1>
        <p className="text-red-200 max-w-2xl mx-auto text-lg leading-relaxed">
          A Bangladesh-based international trade and logistics company helping businesses connect with the world — reliably, transparently, and efficiently.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-5">Our Story</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>Founded with a mission to simplify international trade for Bangladeshi businesses, BD Global Trade has grown into a full-service import, export, and logistics company serving clients across 50+ countries.</p>
            <p>We bridge the gap between Bangladesh's booming manufacturing sector and the global marketplace — while also helping domestic businesses source the best products from international markets.</p>
            <p>Our team of customs experts, freight forwarders, and trade specialists ensure every shipment is handled with precision, compliance, and care.</p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-5">Why Choose Us</h2>
          <div className="space-y-4">
            {[
              { icon: "shield", title: "Fully Licensed & Compliant", desc: "Registered trade and logistics company with all necessary Bangladesh customs and trade licenses." },
              { icon: "zap", title: "Fast Turnaround", desc: "Express import options and quick quote responses. Most inquiries processed within 24 hours." },
              { icon: "globe", title: "Global Network", desc: "Partnerships with DHL, FedEx, UPS, Aramex, and 100+ international freight operators." },
              { icon: "users", title: "Expert Team", desc: "8+ years of experience in customs clearance, trade documentation, and international logistics." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-10 h-10 bg-[#C8102E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={f.icon} className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{f.title}</div>
                  <div className="text-gray-500 text-sm">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        {stats.map((s, i) => (
          <div key={i} className="bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-2xl p-6 text-center text-white">
            <div className="text-3xl font-extrabold mb-1">{s.value}</div>
            <div className="text-red-200 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button onClick={() => setPage("Quote")}
          className="px-8 py-4 bg-gradient-to-r from-[#C8102E] to-[#E03050] text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
          Work With Us →
        </button>
      </div>
    </div>
  </div>
);

// ── CONTACT PAGE ──────────────────────────────────────────────────────────────
const ContactPage = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="text-gray-900 font-semibold text-sm uppercase tracking-widest mb-3">Reach Out</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Have a question? Our team is ready to help with any trade or logistics inquiry.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info */}
          <div className="space-y-4">
            {[
              { icon: "location", title: "Office Address", val: "House 12, Road 5, Gulshan-1\nDhaka-1212, Bangladesh" },
              { icon: "phone", title: "Phone", val: "+880 1700-000000\n+880 1800-000000" },
              { icon: "mail", title: "Email", val: "info@bdglobaltrade.com\nsupport@bdglobaltrade.com" },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-100 p-5 flex gap-4">
                <div className="w-10 h-10 bg-[#C8102E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={c.icon} className="w-5 h-5 text-gray-900" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{c.title}</div>
                  <div className="text-gray-500 text-xs whitespace-pre-line">{c.val}</div>
                </div>
              </div>
            ))}
            <div className="bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-xl p-5 text-white text-sm">
              <div className="font-semibold mb-1">Business Hours</div>
              <div className="text-red-200">Sunday – Thursday: 9am – 6pm</div>
              <div className="text-red-200">Friday – Saturday: Closed</div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="check" className="w-7 h-7 text-green-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-5 px-5 py-2 border border-slate-200 rounded-lg text-sm text-gray-700 hover:bg-slate-50">Send another</button>
              </div>
            ) : (
              <>
                <h2 className="font-bold text-gray-900 text-xl mb-6">Send a Message</h2>
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  {[
                    { label: "Your Name", placeholder: "Full name" },
                    { label: "Email", placeholder: "email@example.com" },
                    { label: "Phone", placeholder: "+880..." },
                    { label: "Subject", placeholder: "How can we help?" },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="block text-sm font-medium text-gray-800 mb-1.5">{f.label}</label>
                      <input type="text" placeholder={f.placeholder}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all" />
                    </div>
                  ))}
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-800 mb-1.5">Message</label>
                  <textarea rows={4} placeholder="Tell us about your requirement..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all resize-none" />
                </div>
                <button onClick={() => setSent(true)}
                  className="w-full py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl hover:shadow-lg transition-all hover:-translate-y-0.5">
                  Send Message →
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── FOOTER ────────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer className="bg-[#006A4E] text-white/70">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-[#006A4E] to-[#C8102E] rounded-lg flex items-center justify-center">
              <Icon name="globe" className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">BD Global Trade</div>
              <div className="text-[10px] text-white/60">Import · Export · Logistics</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed">Bangladesh's trusted international trade and logistics partner since 2017.</p>
        </div>

        {[
          { title: "Services", links: ["Import Services", "Export Services", "Logistics Support", "Customs Clearance"] },
          { title: "Company", links: ["About Us", "Countries", "Products", "Contact"] },
          { title: "Contact", links: ["Dhaka, Bangladesh", "+880 1700-000000", "info@bdglobaltrade.com"] },
        ].map((col, i) => (
          <div key={i}>
            <h4 className="text-white font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map(l => (
                <li key={l}>
                  <span className="text-sm hover:text-white cursor-pointer transition-colors">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/50">
        <span>© 2024 BD Global Trade & Logistics. All rights reserved.</span>
        <span>Dhaka, Bangladesh · Licensed Trade Operator</span>
      </div>
    </div>
  </footer>
);

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("Home");
  const [user, setUser] = useState(null);

  const isDashboard = page === "AdminDashboard" || page === "UserDashboard";
  const isAuthPage = page === "Login" || page === "Register";

  const renderPage = () => {
    switch (page) {
      case "Home": return <HomePage setPage={setPage} />;
      case "Quote": return <QuotePage />;
      case "Services": return <ServicesPage setPage={setPage} />;
      case "Products": return <ProductsPage setPage={setPage} />;
      case "Countries": return <CountriesPage setPage={setPage} />;
      case "About": return <AboutPage setPage={setPage} />;
      case "Contact": return <ContactPage />;
      case "Login": return <LoginPage setPage={setPage} setUser={setUser} />;
      case "Register": return <RegisterPage setPage={setPage} setUser={setUser} />;
      case "Profile": return <ProfilePage user={user} setUser={setUser} setPage={setPage} />;
      case "UserDashboard": return <UserDashboard user={user} setPage={setPage} setUser={setUser} />;
      case "AdminDashboard": return <AdminDashboard user={user} setPage={setPage} setUser={setUser} />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {!isDashboard && !isAuthPage && <Navbar page={page} setPage={setPage} user={user} setUser={setUser} />}
      <main>{renderPage()}</main>
      {!isDashboard && !isAuthPage && <Footer setPage={setPage} />}
    </div>
  );
}
