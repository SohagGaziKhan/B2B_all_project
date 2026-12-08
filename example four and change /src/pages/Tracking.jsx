import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, Tag, Btn, Field } from "../components/UI";
import Footer from "../components/Footer";

const DEMO_SHIPMENTS = {
  "GBD-2024-001": {
    id: "GBD-2024-001", product: "Mobile Accessories", type: "import", from: "China", to: "Dhaka, BD",
    status: "In Transit", eta: "Dec 28, 2024", carrier: "DHL Express", weight: "45 kg",
    steps: [
      { label: "Order Confirmed", date: "Dec 10, 2024", time: "09:15 AM", done: true, desc: "Inquiry approved and supplier confirmed." },
      { label: "Picked Up from Supplier", date: "Dec 12, 2024", time: "02:30 PM", done: true, desc: "Cargo collected from Shenzhen warehouse." },
      { label: "Customs Clearance (China)", date: "Dec 13, 2024", time: "11:00 AM", done: true, desc: "Export customs cleared at Shenzhen port." },
      { label: "In Transit — Air Freight", date: "Dec 14, 2024", time: "06:00 AM", done: true, desc: "Flight PVG→DAC via DHL Express." },
      { label: "Arrived at Dhaka Airport", date: "Dec 15, 2024", time: "03:20 AM", done: false, desc: "Pending Bangladesh customs clearance.", active: true },
      { label: "Customs Clearance (BD)", date: "Est. Dec 16", time: "", done: false, desc: "NBR customs processing." },
      { label: "Out for Delivery", date: "Est. Dec 17", time: "", done: false, desc: "Last-mile delivery within Dhaka." },
      { label: "Delivered", date: "Est. Dec 18", time: "", done: false, desc: "Delivered to your address." },
    ],
  },
  "GBD-2024-002": {
    id: "GBD-2024-002", product: "Garments (Knitwear)", type: "export", from: "Dhaka, BD", to: "London, UK",
    status: "Delivered", eta: "Dec 5, 2024", carrier: "Maersk Sea Freight", weight: "1,200 kg",
    steps: [
      { label: "Order Confirmed", date: "Nov 1, 2024", time: "10:00 AM", done: true, desc: "Export order approved." },
      { label: "Factory Pickup", date: "Nov 5, 2024", time: "09:00 AM", done: true, desc: "Cargo collected from Gazipur factory." },
      { label: "Quality Inspection", date: "Nov 6, 2024", time: "02:00 PM", done: true, desc: "Pre-shipment inspection passed." },
      { label: "Customs Export Clearance", date: "Nov 8, 2024", time: "11:30 AM", done: true, desc: "Export cleared at Chittagong port." },
      { label: "Departed Chittagong", date: "Nov 10, 2024", time: "08:00 AM", done: true, desc: "Vessel CGP→FXT via Maersk." },
      { label: "Arrived Felixstowe, UK", date: "Dec 1, 2024", time: "06:00 AM", done: true, desc: "UK customs cleared." },
      { label: "Out for Delivery", date: "Dec 4, 2024", time: "09:00 AM", done: true, desc: "Final mile UK delivery partner." },
      { label: "Delivered", date: "Dec 5, 2024", time: "02:15 PM", done: true, desc: "Successfully delivered to buyer in London." },
    ],
  },
};

export default function Tracking({ setPage }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function track() {
    const id = input.trim().toUpperCase();
    if (!id) { setError("Please enter a tracking ID."); return; }
    const found = DEMO_SHIPMENTS[id];
    if (!found) { setError(`No shipment found for "${id}". Try GBD-2024-001 or GBD-2024-002`); setResult(null); return; }
    setResult(found); setError("");
  }

  const activeStep = result?.steps.findIndex(s => s.active);
  const progress = result ? (result.steps.filter(s => s.done).length / result.steps.length) * 100 : 0;

  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 860, margin: "0 auto" }}>
        <FadeIn><Tag color="rust">Shipment Tracking</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text,#0A0A0A)", margin: "1rem 0 0.5rem" }}>
            Track your shipment.
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ color: "#9B9186", marginBottom: "2.5rem" }}>Enter your GlobalBD tracking ID to get real-time status updates.</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div style={{ display: "flex", gap: 12, marginBottom: "2.5rem", flexWrap: "wrap" }}>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && track()}
              placeholder="e.g. GBD-2024-001"
              style={{ flex: 1, minWidth: 240, background: "var(--paper,#FDFAF5)", border: "1px solid var(--border,#C8B89A)", borderRadius: 3, padding: "11px 16px", fontSize: 14, color: "var(--text,#0A0A0A)", fontFamily: "inherit" }}
            />
            <Btn variant="filled" onClick={track}><i className="ti ti-search" />Track</Btn>
          </div>
          {error && <p style={{ color: "#C44B2B", fontSize: 13, marginBottom: "1.5rem" }}>{error}</p>}
        </FadeIn>

        <AnimatePresence>
          {result && (
            <motion.div key={result.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Summary card */}
              <div style={{ background: "var(--paper,#FDFAF5)", border: "1px solid var(--border,#C8B89A)", borderRadius: 4, padding: "1.75rem", marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div>
                    <div style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 800, color: "var(--text,#0A0A0A)" }}>{result.product}</div>
                    <div style={{ fontSize: 13, color: "#9B9186", marginTop: 3 }}>
                      {result.id} · {result.carrier} · {result.weight}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                    <span style={{
                      padding: "4px 12px", borderRadius: 2, fontSize: 12, fontWeight: 600,
                      background: result.status === "Delivered" ? "#4A6741" : result.status === "In Transit" ? "#C44B2B" : "#6B4F3A",
                      color: "#fff", textTransform: "uppercase", letterSpacing: "0.06em"
                    }}>{result.status}</span>
                    <div style={{ fontSize: 11, color: "#9B9186" }}>ETA: {result.eta}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
                  {[["From", result.from], ["To", result.to], ["Type", result.type.toUpperCase()]].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: 10, color: "#9B9186", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{k}</div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text,#0A0A0A)" }}>{v}</div>
                    </div>
                  ))}
                </div>
                {/* Progress bar */}
                <div style={{ height: 4, background: "var(--mist,#E8E3D8)", borderRadius: 2, overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1, ease: "easeOut" }}
                    style={{ height: "100%", background: result.status === "Delivered" ? "#4A6741" : "#C44B2B", borderRadius: 2 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5, fontSize: 11, color: "#9B9186" }}>
                  <span>0%</span><span>{Math.round(progress)}% complete</span><span>100%</span>
                </div>
              </div>

              {/* Timeline */}
              <div style={{ background: "var(--paper,#FDFAF5)", border: "1px solid var(--border,#C8B89A)", borderRadius: 4, padding: "1.75rem" }}>
                <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#9B9186", marginBottom: "1.5rem" }}>Shipment Timeline</p>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {result.steps.map((step, i) => (
                    <div key={i} style={{ display: "flex", gap: "1rem", paddingBottom: i < result.steps.length - 1 ? "1.25rem" : 0 }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                        <div style={{
                          width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
                          background: step.done ? "#4A6741" : step.active ? "#C44B2B" : "var(--mist,#E8E3D8)",
                          border: step.active ? "2px solid #C44B2B" : "none",
                          boxShadow: step.active ? "0 0 0 3px rgba(196,75,43,0.2)" : "none",
                        }} />
                        {i < result.steps.length - 1 && (
                          <div style={{ width: 2, flex: 1, background: step.done ? "#4A6741" : "var(--mist,#E8E3D8)", marginTop: 3 }} />
                        )}
                      </div>
                      <div style={{ paddingBottom: i < result.steps.length - 1 ? "0.25rem" : 0 }}>
                        <div style={{ fontWeight: step.active ? 600 : step.done ? 500 : 400, fontSize: 13, color: step.done || step.active ? "var(--text,#0A0A0A)" : "#9B9186" }}>
                          {step.label}
                        </div>
                        <div style={{ fontSize: 11, color: "#9B9186", marginTop: 1 }}>
                          {step.date}{step.time && ` · ${step.time}`}
                        </div>
                        {(step.done || step.active) && step.desc && (
                          <div style={{ fontSize: 12, color: "#9B9186", marginTop: 3, lineHeight: 1.5 }}>{step.desc}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Demo hint */}
        {!result && (
          <FadeIn delay={0.3}>
            <div style={{ border: "1px dashed #C8B89A", borderRadius: 3, padding: "2rem", textAlign: "center" }}>
              <i className="ti ti-package" style={{ fontSize: 32, color: "#C8B89A", display: "block", marginBottom: "0.75rem" }} />
              <p style={{ color: "#9B9186", fontSize: 14, marginBottom: "0.5rem" }}>Enter your tracking ID above</p>
              <p style={{ color: "#C8B89A", fontSize: 12 }}>Demo IDs: <strong>GBD-2024-001</strong> or <strong>GBD-2024-002</strong></p>
            </div>
          </FadeIn>
        )}
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
