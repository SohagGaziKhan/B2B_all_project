import { motion } from "framer-motion";
import { FadeIn, Tag, Divider, Btn } from "../components/UI";
import Footer from "../components/Footer";

export default function Home({ setPage }) {
  const stats = [["500+", "Clients"], ["50+", "Countries"], ["10k+", "Shipments"], ["8 yrs", "Experience"]];

  return (
    <div style={{ paddingTop: 60 }}>
      {/* ── Hero ── */}
      <section style={{ minHeight: "90vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 2rem 3rem", maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn><Tag color="rust">Bangladesh · Global Trade · Logistics</Tag></FadeIn>

        <div style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
          <FadeIn delay={0.1}>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(3rem,7vw,6rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "#0A0A0A" }}>
              We move<br />goods
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(3rem,7vw,6rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "#0A0A0A" }}>
              worldwide.
            </h1>
          </FadeIn>
        </div>

        <div style={{ display: "flex", gap: "3rem", alignItems: "flex-start", flexWrap: "wrap" }}>
          <FadeIn delay={0.3}>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#9B9186", maxWidth: 420 }}>
              End-to-end import, export, and logistics from Bangladesh to the world — and back.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: "1.5rem", flexWrap: "wrap" }}>
              <Btn variant="filled" onClick={() => setPage("quote")}>
                <i className="ti ti-arrow-right" />Get a Free Quote
              </Btn>
              <Btn variant="outline" onClick={() => setPage("services")}>Our Services</Btn>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#C8B89A", border: "1px solid #C8B89A", borderRadius: 4, overflow: "hidden" }}>
              {stats.map(([n, l]) => (
                <div key={l} style={{ background: "#FDFAF5", padding: "1.25rem 1.75rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.03em" }}>{n}</div>
                  <div style={{ fontSize: 12, color: "#9B9186", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.06em" }}>{l}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <Divider />

      {/* ── Marquee ── */}
      <div style={{ overflow: "hidden", padding: "1rem 0", background: "#0A0A0A" }}>
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          style={{ display: "flex", gap: "4rem", whiteSpace: "nowrap", width: "max-content" }}
        >
          {[...Array(4)].map((_, i) =>
            ["IMPORT", "EXPORT", "LOGISTICS", "CUSTOMS", "FREIGHT", "AIR", "SEA", "COURIER", "DHL", "FEDEX", "UPS", "ARAMEX"].map((w) => (
              <span key={`${w}-${i}`} style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 600, color: i % 2 === 0 ? "#F5F2EC" : "#C44B2B", letterSpacing: "0.12em" }}>{w}</span>
            ))
          )}
        </motion.div>
      </div>

      <Divider />

      {/* ── Services ── */}
      <section style={{ padding: "5rem 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
          <FadeIn>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: "#0A0A0A" }}>
              Three ways<br />we help you.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Btn variant="ghost" onClick={() => setPage("services")} small>All Services <i className="ti ti-arrow-right" /></Btn>
          </FadeIn>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "#C8B89A", border: "1px solid #C8B89A", borderRadius: 4, overflow: "hidden" }}>
          {[
            { num: "01", title: "Import", icon: "ti-arrow-down-circle", desc: "Source any product from China, USA, UAE, India and 50+ countries. Supplier vetting, customs, last-mile delivery.", color: "#C44B2B", page: "import" },
            { num: "02", title: "Export", icon: "ti-arrow-up-circle", desc: "Get Bangladeshi products into global markets. We connect manufacturers with verified buyers and manage full documentation.", color: "#4A6741", page: "export" },
            { num: "03", title: "Logistics", icon: "ti-truck", desc: "Air freight, sea freight, DHL, FedEx, UPS, Aramex and full customs brokerage. Any size, anywhere.", color: "#6B4F3A", page: "services" },
          ].map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.1}>
              <motion.div whileHover={{ background: "#E8E3D8" }} onClick={() => setPage(s.page)}
                style={{ background: "#FDFAF5", padding: "2.5rem 2rem", cursor: "pointer", transition: "background 0.2s", height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
                  <span style={{ fontFamily: "Syne, sans-serif", fontSize: 12, fontWeight: 600, color: "#9B9186", letterSpacing: "0.1em" }}>{s.num}</span>
                  <i className={`ti ${s.icon}`} style={{ fontSize: 20, color: s.color }} />
                </div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, color: "#0A0A0A", marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "#9B9186", lineHeight: 1.7 }}>{s.desc}</p>
                <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: s.color, fontWeight: 500 }}>
                  Learn more <i className="ti ti-arrow-right" style={{ fontSize: 12 }} />
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── Products strip ── */}
      <section style={{ padding: "5rem 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#9B9186", marginBottom: "0.75rem" }}>Bangladeshi Products We Export</p>
        </FadeIn>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
          {["Garments 👔", "Knitwear 🧶", "Jute Bags 🌿", "Leather Goods 👜", "Frozen Shrimp 🦐", "Rice 🌾", "Tea 🍵", "Handicrafts 🏺"].map((p, i) => (
            <FadeIn key={p} delay={i * 0.05}>
              <motion.div whileHover={{ background: "#0A0A0A", color: "#F5F2EC" }} onClick={() => setPage("products")}
                style={{ border: "1px solid #C8B89A", borderRadius: 3, padding: "8px 16px", fontSize: 13, color: "#0A0A0A", cursor: "pointer", transition: "all 0.2s", background: "#FDFAF5" }}>
                {p}
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── Why Us ── */}
      <section style={{ padding: "5rem 2rem", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
        <FadeIn>
          <Tag color="sage">Why Choose Us</Tag>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: "#0A0A0A", marginTop: "1rem", marginBottom: "1.5rem" }}>
            We take trade<br />seriously.
          </h2>
          <p style={{ fontSize: 15, color: "#9B9186", lineHeight: 1.8, marginBottom: "2rem" }}>
            8 years of Bangladesh trade expertise. Every shipment is tracked, insured, and handled by specialists who know customs inside-out.
          </p>
          <Btn variant="filled" onClick={() => setPage("about")}>Our Story <i className="ti ti-arrow-right" /></Btn>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#C8B89A" }}>
          {[
            ["ti-certificate", "Licensed & NBR-registered", "Fully compliant with Bangladesh National Board of Revenue regulations."],
            ["ti-headset", "Dedicated trade officer", "One point of contact from inquiry to delivery."],
            ["ti-shield", "Fully insured shipments", "Every cargo covered with real-time tracking updates."],
            ["ti-clock", "24hr quote turnaround", "Submit an inquiry today, receive a detailed quote tomorrow."],
          ].map(([ic, t, d]) => (
            <div key={t} style={{ background: "#FDFAF5", padding: "1.25rem 1.5rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div style={{ width: 36, height: 36, borderRadius: 3, background: "#E8E3D8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <i className={`ti ${ic}`} style={{ fontSize: 16, color: "#C44B2B" }} />
              </div>
              <div>
                <div style={{ fontWeight: 500, fontSize: 13, color: "#0A0A0A", marginBottom: 3 }}>{t}</div>
                <div style={{ fontSize: 12, color: "#9B9186", lineHeight: 1.6 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── CTA ── */}
      <section style={{ background: "#0A0A0A", padding: "5rem 2rem", textAlign: "center" }}>
        <FadeIn>
          <Tag color="sand">Free. No commitment.</Tag>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#F5F2EC", margin: "1.25rem 0 1rem" }}>
            Ready to ship?
          </h2>
          <p style={{ fontSize: 16, color: "#C8B89A", marginBottom: "2rem" }}>Tell us what you need. We respond within 24 hours.</p>
          <Btn variant="rust" onClick={() => setPage("quote")}>
            <i className="ti ti-send" />Get a Free Quote
          </Btn>
        </FadeIn>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}
