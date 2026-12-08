import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, Tag } from "../components/UI";
import Footer from "../components/Footer";
import { PRODUCTS } from "../data/constants";

const CATS = ["All", "Textile", "Natural", "Food", "Artisan"];

export default function Products({ setPage }) {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);

  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn><Tag>Bangladeshi Exports</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#0A0A0A", margin: "1rem 0 2.5rem" }}>
            What we export.
          </h1>
        </FadeIn>

        {/* Category filters */}
        <div style={{ display: "flex", gap: 8, marginBottom: "2rem", flexWrap: "wrap" }}>
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              style={{ padding: "7px 16px", borderRadius: 3, border: `1px solid ${cat === c ? "#0A0A0A" : "#C8B89A"}`, background: cat === c ? "#0A0A0A" : "transparent", color: cat === c ? "#F5F2EC" : "#9B9186", fontSize: 12, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>
              {c}
            </button>
          ))}
        </div>

        <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden" }}>
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div key={p.name} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, delay: i * 0.03 }}>
                <motion.div whileHover={{ background: "#E8E3D8" }} onClick={() => setPage("quote")}
                  style={{ background: "#FDFAF5", padding: "1.75rem", cursor: "pointer", transition: "background 0.2s", height: "100%" }}>
                  <div style={{ fontSize: 28, marginBottom: "0.75rem" }}>{p.emoji}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#0A0A0A", marginBottom: 4 }}>{p.name}</div>
                  <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 2, fontSize: 10, background: "#C8B89A", color: "#0A0A0A", textTransform: "uppercase", letterSpacing: "0.06em" }}>{p.category}</span>
                  <p style={{ fontSize: 11, color: "#9B9186", lineHeight: 1.6, marginTop: "0.75rem" }}>{p.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
