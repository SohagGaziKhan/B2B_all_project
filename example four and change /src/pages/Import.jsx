import { motion } from "framer-motion";
import { FadeIn, Tag, Btn } from "../components/UI";
import Footer from "../components/Footer";
import { IMPORT_COUNTRIES } from "../data/constants";

export default function Import({ setPage }) {
  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn><Tag color="rust">Import Services</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#0A0A0A", margin: "1rem 0 1rem" }}>
            Import into<br />Bangladesh.
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ fontSize: 16, color: "#9B9186", maxWidth: 500, lineHeight: 1.7, marginBottom: "3rem" }}>
            Source any product from any country. We handle supplier vetting, purchasing, shipping, customs and final delivery.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden", marginBottom: "3rem" }}>
          {IMPORT_COUNTRIES.map((c, i) => (
            <FadeIn key={c.name} delay={i * 0.05}>
              <motion.div whileHover={{ background: "#E8E3D8" }} onClick={() => setPage("quote")}
                style={{ background: "#FDFAF5", padding: "1.5rem", cursor: "pointer", transition: "background 0.2s" }}>
                <span style={{ fontSize: 28 }}>{c.flag}</span>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "#0A0A0A", margin: "0.5rem 0 0.25rem" }}>{c.name}</div>
                <p style={{ fontSize: 11, color: "#9B9186", lineHeight: 1.5 }}>{c.products}</p>
                <div style={{ fontSize: 11, color: "#C44B2B", marginTop: "0.75rem", fontWeight: 500 }}>Get Quote →</div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn style={{ textAlign: "center" }}>
          <Btn variant="filled" onClick={() => setPage("quote")}>
            <i className="ti ti-arrow-down-circle" />Request Import Service
          </Btn>
        </FadeIn>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
