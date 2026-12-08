import { FadeIn, Tag, Divider, Btn } from "../components/UI";
import Footer from "../components/Footer";

export default function About({ setPage }) {
  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 900, margin: "0 auto" }}>
        <FadeIn><Tag color="ink">About Us</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: "#0A0A0A", margin: "1.25rem 0 1.5rem" }}>
            Who we are &<br />what we do.
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ fontSize: 17, color: "#9B9186", lineHeight: 1.8, maxWidth: 620, marginBottom: "4rem" }}>
            GlobalBD Trade is a Dhaka-based company simplifying global trade. We handle everything from supplier sourcing to last-mile delivery — so you can focus on your business.
          </p>
        </FadeIn>

        <Divider />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden", margin: "3rem 0" }}>
          {[
            ["Mission", "#C44B2B", "Make global trade accessible to every Bangladeshi business with transparent pricing and expert guidance."],
            ["Vision", "#4A6741", "Become Bangladesh's most trusted import-export partner connecting local businesses to global markets."],
            ["Expertise", "#6B4F3A", "Deep knowledge of NBR, Chittagong port ops, Benapole, Dhaka inland depot, and all domestic freight routes."],
            ["Network", "#0A0A0A", "200+ verified international suppliers, freight forwarders, and customs brokers across 50+ countries."],
          ].map(([title, color, desc]) => (
            <div key={title} style={{ background: "#FDFAF5", padding: "2rem" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, color, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>{title}</div>
              <p style={{ fontSize: 13, color: "#9B9186", lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, color: "#0A0A0A", marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>Our Roadmap</h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#C8B89A" }}>
          {[
            ["Phase 1 — Now", "#C44B2B", "Professional website with lead gen, inquiry management and admin dashboard. Active."],
            ["Phase 2 — Next", "#4A6741", "Customer portal, shipment tracking, digital quotation system."],
            ["Phase 3 — Future", "#6B4F3A", "Full ERP: CRM, Inventory, Supplier Mgmt, Invoicing & Business Analytics."],
          ].map(([title, color, desc], i) => (
            <FadeIn key={title} delay={i * 0.1}>
              <div style={{ background: "#FDFAF5", padding: "1.5rem 2rem", display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#E8E3D8", letterSpacing: "-0.04em", minWidth: 40 }}>{`0${i + 1}`}</div>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color, marginBottom: 4 }}>{title}</div>
                  <p style={{ fontSize: 13, color: "#9B9186", lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3} style={{ marginTop: "3rem" }}>
          <Btn variant="filled" onClick={() => setPage("quote")}>Our Story <i className="ti ti-arrow-right" /></Btn>
        </FadeIn>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
