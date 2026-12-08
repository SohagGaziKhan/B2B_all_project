import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, Tag, Btn } from "../components/UI";
import Footer from "../components/Footer";

const PLANS = [
  {
    name: "Starter", price: { import: "৳ 5,000", export: "৳ 4,500", logistics: "৳ 2,500" },
    desc: "Perfect for individuals and small businesses making occasional shipments.",
    color: "#6B4F3A", bg: "#F5F0EC",
    features: ["Up to 50 kg per shipment", "Single country sourcing", "Standard customs clearance", "Email support", "Basic shipment tracking", "7-day quote turnaround"],
    cta: "Get Started",
  },
  {
    name: "Business", price: { import: "৳ 15,000", export: "৳ 12,000", logistics: "৳ 8,000" },
    desc: "For growing businesses with regular import/export needs.",
    color: "#C44B2B", bg: "#FDF0EC",
    features: ["Up to 500 kg per shipment", "Multi-country sourcing", "Priority customs clearance", "Dedicated trade officer", "Real-time tracking", "24hr quote turnaround", "Cargo insurance included", "Monthly trade reports"],
    cta: "Most Popular", popular: true,
  },
  {
    name: "Enterprise", price: { import: "Custom", export: "Custom", logistics: "Custom" },
    desc: "Full-service trade management for large corporations and high-volume exporters.",
    color: "#4A6741", bg: "#EFF5EE",
    features: ["Unlimited shipment size", "Global multi-country network", "Dedicated customs broker", "24/7 priority support", "Full ERP integration", "Same-day quote", "Full cargo insurance", "Quarterly business review", "Custom SLA agreement"],
    cta: "Contact Sales",
  },
];

const SERVICES_TAB = [
  { key: "import", label: "Import" },
  { key: "export", label: "Export" },
  { key: "logistics", label: "Logistics" },
];

export default function Pricing({ setPage }) {
  const [tab, setTab] = useState("import");

  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn><Tag color="rust">Transparent Pricing</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text,#0A0A0A)", margin: "1rem 0 0.5rem" }}>
            Simple, clear pricing.
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ color: "#9B9186", marginBottom: "2.5rem", maxWidth: 500 }}>
            No hidden fees. Starting prices vary by service type. Contact us for a custom quote tailored to your exact needs.
          </p>
        </FadeIn>

        {/* Service tab */}
        <FadeIn delay={0.2}>
          <div style={{ display: "flex", gap: 1, background: "#C8B89A", borderRadius: 3, width: "fit-content", marginBottom: "3rem", overflow: "hidden" }}>
            {SERVICES_TAB.map(s => (
              <button key={s.key} onClick={() => setTab(s.key)}
                style={{ padding: "9px 22px", background: tab === s.key ? "#0A0A0A" : "transparent", color: tab === s.key ? "#F5F2EC" : "#9B9186", border: "none", cursor: "pointer", fontSize: 13, fontWeight: tab === s.key ? 500 : 400, fontFamily: "inherit", transition: "all 0.2s" }}>
                {s.label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Plans */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "#C8B89A", borderRadius: 4, overflow: "hidden", marginBottom: "4rem" }}>
          {PLANS.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1}>
              <div style={{ background: p.popular ? "#0A0A0A" : "var(--paper,#FDFAF5)", padding: "2.5rem 2rem", display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
                {p.popular && (
                  <div style={{ position: "absolute", top: 16, right: 16, background: "#C44B2B", color: "#fff", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 2, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Popular
                  </div>
                )}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 700, color: p.popular ? "#C44B2B" : p.color, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{p.name}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 30, fontWeight: 800, color: p.popular ? "#F5F2EC" : "var(--text,#0A0A0A)", letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
                    {p.price[tab]}
                    {p.price[tab] !== "Custom" && <span style={{ fontSize: 14, fontWeight: 400, color: "#9B9186" }}>/shipment</span>}
                  </div>
                  <p style={{ fontSize: 13, color: p.popular ? "#9B9186" : "#9B9186", lineHeight: 1.6 }}>{p.desc}</p>
                </div>

                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2rem" }}>
                  {p.features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ width: 16, height: 16, borderRadius: 2, background: p.popular ? "#C44B2B" : p.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <i className="ti ti-check" style={{ fontSize: 10, color: "#fff" }} />
                      </div>
                      <span style={{ fontSize: 12, color: p.popular ? "#C8B89A" : "var(--text,#0A0A0A)", lineHeight: 1.5 }}>{f}</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => setPage(p.name === "Enterprise" ? "contact" : "quote")}
                  style={{ width: "100%", padding: "11px", borderRadius: 3, border: p.popular ? "none" : `1.5px solid ${p.color}`, background: p.popular ? "#C44B2B" : "transparent", color: p.popular ? "#fff" : p.color, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
                  {p.cta} <i className="ti ti-arrow-right" style={{ fontSize: 12, marginLeft: 4 }} />
                </button>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Addons */}
        <FadeIn>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 800, color: "var(--text,#0A0A0A)", letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>Add-on Services</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden" }}>
          {[
            ["Cargo Insurance", "0.3–0.5% of cargo value", "Full marine cargo insurance with claim support."],
            ["Quality Inspection", "৳ 3,500 / inspection", "Pre-shipment quality check at supplier warehouse."],
            ["Express Customs", "৳ 2,000 surcharge", "Priority customs clearance within 24 hours."],
            ["Warehousing", "৳ 500 / pallet / week", "Short-term storage at Dhaka or Chittagong depot."],
          ].map(([t, p, d]) => (
            <div key={t} style={{ background: "var(--paper,#FDFAF5)", padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 14, color: "var(--text,#0A0A0A)" }}>{t}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#C44B2B", whiteSpace: "nowrap" }}>{p}</span>
              </div>
              <p style={{ fontSize: 12, color: "#9B9186", lineHeight: 1.5 }}>{d}</p>
            </div>
          ))}
        </div>

        <FadeIn delay={0.2} style={{ marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "#9B9186", marginBottom: "1rem", fontSize: 14 }}>Need a custom quote for your specific requirements?</p>
          <Btn variant="rust" onClick={() => setPage("quote")}><i className="ti ti-send" />Get Custom Quote</Btn>
        </FadeIn>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
