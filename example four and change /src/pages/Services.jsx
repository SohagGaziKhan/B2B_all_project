import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, Tag, Btn } from "../components/UI";
import Footer from "../components/Footer";
import { SERVICES_DATA } from "../data/constants";

export default function Services({ setPage }) {
  const [tab, setTab] = useState("import");
  const d = SERVICES_DATA[tab];

  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn><Tag>Our Services</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#0A0A0A", margin: "1rem 0 2.5rem" }}>
            What we offer.
          </h1>
        </FadeIn>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden", marginBottom: "2rem", width: "fit-content" }}>
          {Object.entries(SERVICES_DATA).map(([key, val]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{ padding: "10px 20px", background: tab === key ? "#0A0A0A" : "#FDFAF5", color: tab === key ? "#F5F2EC" : "#9B9186", border: "none", cursor: "pointer", fontSize: 13, fontWeight: tab === key ? 500 : 400, transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
              <i className={`ti ${val.icon}`} style={{ fontSize: 14, color: tab === key ? "#F5F2EC" : val.color }} />
              {val.title.split(" ")[0]}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.3 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ background: "#FDFAF5", padding: "3rem 2.5rem" }}>
              <i className={`ti ${d.icon}`} style={{ fontSize: 36, color: d.color, display: "block", marginBottom: "1.5rem" }} />
              <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 26, fontWeight: 800, color: "#0A0A0A", marginBottom: "1rem", letterSpacing: "-0.02em" }}>{d.title}</h2>
              <p style={{ fontSize: 14, color: "#9B9186", lineHeight: 1.8, marginBottom: "2rem" }}>{d.desc}</p>
              <Btn variant="filled" onClick={() => setPage("quote")}>
                <i className="ti ti-arrow-right" />Request Service
              </Btn>
            </div>
            <div style={{ background: "#E8E3D8", padding: "3rem 2.5rem" }}>
              <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#9B9186", marginBottom: "1.5rem" }}>Included</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                {d.features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ width: 16, height: 16, borderRadius: 2, background: d.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <i className="ti ti-check" style={{ fontSize: 10, color: "#fff" }} />
                    </div>
                    <span style={{ fontSize: 12, color: "#0A0A0A", lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
