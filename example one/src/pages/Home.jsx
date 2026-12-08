import {
  ArrowRight,
  CheckCircle,
  Globe,
  TrendingUp,
  Shield,
} from "lucide-react";
import { services } from "../data/mockData";
import { SectionTitle } from "../components/ui";

const partners = ["Samsung", "Maersk", "DHL", "Alibaba", "HSBC", "Siemens"];
const trusted = [
  "10,000+ verified suppliers",
  "Real-time shipment tracking",
  "Secure escrow payments",
  "24/7 trade support",
];

export default function Home({ setPage }) {
  return (
    <div>
      {/* HERO */}
      {/* <section className="#d3f8e3"> */}
      {/* <section className="bg-[#faf5f7]"> */}
      {/* <section className="bg-[#ebfffe]"> */}
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-slate-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Trusted by 2,400+ businesses worldwide
            </div>
            <h1 className="text-4xl lg:text-6xl font-display font-bold leading-tight mb-5">
              Global Trade,
              <br />
              <span className="text-brand-400">Simplified.</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
              TradeFlow connects importers and exporters to verified global
              suppliers, manages logistics end-to-end, and keeps your entire
              supply chain transparent.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setPage("Login")}
                className="bg-[#044dea] hover:bg-[#5442d8] font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-color text-white"
              >
                Get Started <ArrowRight size={17} />
              </button>
              <button
                onClick={() => setPage("Products")}
                className="border border-white/20 hover:border-white/40 text-white font-medium px-6 py-3 rounded-xl transition-colors"
              >
                Browse Catalog
              </button>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            {[
              {
                label: "Active Orders",
                value: "1,248",
                icon: "📦",
                color: "bg-blue-500/20 border-blue-500/30",
              },
              {
                label: "Countries",
                value: "60+",
                icon: "🌍",
                color: "bg-green-500/20 border-green-500/30",
              },
              {
                label: "Suppliers",
                value: "10K+",
                icon: "🏭",
                color: "bg-purple-500/20 border-purple-500/30",
              },
              {
                label: "Revenue Moved",
                value: "$2.1B",
                icon: "💰",
                color: "bg-amber-500/20 border-amber-500/30",
              },
            ].map((c) => (
              <div
                key={c.label}
                className={`border rounded-2xl p-5 ${c.color}`}
              >
                <div className="text-2xl mb-2">{c.icon}</div>
                <div className="text-2xl font-display font-bold text-white">
                  {c.value}
                </div>
                <div className="text-sm text-slate-400 mt-1">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* TRUSTED BY */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-10">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Trusted by
          </p>
          {partners.map((p) => (
            <span
              key={p}
              className="font-display font-semibold text-slate-400 text-sm"
            >
              {p}
            </span>
          ))}
        </div>
      </section>
      {/* SERVICES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="What we offer"
            title="Everything you need to trade globally"
            desc="From sourcing to delivery, TradeFlow handles every step of your international supply chain."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="border border-slate-200 rounded-2xl p-6 hover:border-brand-300 hover:shadow-sm transition-all group"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-display font-semibold text-slate-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* WHY TRADEFLOW */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
              Why TradeFlow
            </p>
            <h2 className="text-3xl font-display font-semibold text-slate-900 mb-5 leading-tight">
              Built for serious importers and exporters
            </h2>
            <p className="text-slate-500 leading-relaxed mb-8">
              We built TradeFlow because we saw how broken cross-border trade
              was — opaque pricing, unreliable suppliers, paperwork nightmares.
              Every feature we ship solves a real pain point.
            </p>
            <div className="space-y-3">
              {trusted.map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <CheckCircle
                    size={18}
                    className="text-green-500 flex-shrink-0"
                  />
                  <span className="text-sm text-slate-700">{t}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPage("Login")}
              className="mt-8 bg-brand-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-brand-700 transition-colors"
            >
              Start Trading →
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: Globe,
                label: "Global Network",
                desc: "Suppliers in 60+ countries",
              },
              {
                icon: Shield,
                label: "Verified Only",
                desc: "Every supplier is audited",
              },
              {
                icon: TrendingUp,
                label: "Live Analytics",
                desc: "Full order visibility",
              },
              {
                icon: CheckCircle,
                label: "Compliance",
                desc: "Built-in customs docs",
              },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-white border border-slate-200 rounded-2xl p-5"
              >
                <Icon size={22} className="text-brand-600 mb-3" />
                <p className="font-semibold text-slate-800 text-sm">{label}</p>
                <p className="text-xs text-slate-500 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="bg-brand-600 py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Ready to streamline your trade operations?
          </h2>
          <p className="text-brand-200 mb-8">
            Join 2,400+ businesses already using TradeFlow to manage their
            global supply chain.
          </p>
          <button
            onClick={() => setPage("Login")}
            className="bg-white text-brand-700 font-semibold px-8 py-3 rounded-xl hover:bg-brand-50 transition-colors"
          >
            Create Free Account
          </button>
        </div>
      </section>
      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display font-semibold text-white">
            TradeFlow
          </span>
          <p className="text-sm">© 2026 TradeFlow Inc. All rights reserved.</p>
          <div className="flex gap-5 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
