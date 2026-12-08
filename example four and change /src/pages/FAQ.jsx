import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, Tag, Btn } from "../components/UI";
import Footer from "../components/Footer";

const FAQS = [
  { q: "How do I start an import order?", a: "Simply submit a quote request with your product details, quantity, and origin country. Our team will respond within 24 hours with supplier options and pricing." },
  { q: "What countries do you import from?", a: "We import from 50+ countries including China, USA, UAE, India, Germany, Japan, Turkey, Malaysia, and more. If you need a product from a specific country, contact us and we'll arrange it." },
  { q: "How long does shipping take?", a: "Air freight: 3–7 business days. Sea freight (FCL): 15–30 days. Sea freight (LCL): 20–35 days. Express courier (DHL/FedEx): 1–5 business days. Times vary by origin country." },
  { q: "Do you handle customs clearance?", a: "Yes. We provide full customs brokerage at Chittagong port, Dhaka inland container depot (ICD), and Benapole land port. We handle all NBR documentation, duty calculation, and clearance." },
  { q: "What payment methods do you accept?", a: "We support Letter of Credit (L/C), Telegraphic Transfer (TT), advance payment, and deferred payment terms depending on the transaction size and supplier agreement." },
  { q: "Can you help export Bangladeshi products?", a: "Absolutely. We export RMG, knitwear, jute products, leather goods, frozen seafood, rice, tea, and handicrafts to 50+ countries. We handle buyer sourcing, documentation (B/L, L/C), customs, and freight." },
  { q: "Is my shipment insured?", a: "Yes. All shipments can be covered under marine cargo insurance. We arrange insurance on your behalf and assist with any claims in case of damage or loss." },
  { q: "How do I track my shipment?", a: "Once your shipment is dispatched, we provide a GlobalBD tracking ID. Use our Tracking page to get real-time updates at every stage — from pickup to delivery." },
  { q: "What is your minimum order size?", a: "There is no strict minimum. We handle both small parcels (courier) and full container loads (FCL). Rates are adjusted based on volume and freight mode." },
  { q: "How do I get a price quote?", a: "Go to our Get Quote page, fill in your product details, quantity, and requirements. Our team will respond within 24 hours with a detailed quote. It's free and non-binding." },
];

function Item({ q, a, open, onToggle }) {
  return (
    <div style={{ borderBottom: "1px solid var(--border,#C8B89A)" }}>
      <button onClick={onToggle} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 0", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "inherit", gap: "1rem" }}>
        <span style={{ fontWeight: 500, fontSize: 15, color: "var(--text,#0A0A0A)", lineHeight: 1.4 }}>{q}</span>
        <motion.i className="ti ti-chevron-down" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ fontSize: 18, color: "#9B9186", flexShrink: 0 }} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
            <p style={{ fontSize: 14, color: "#9B9186", lineHeight: 1.8, paddingBottom: "1.25rem" }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ setPage }) {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 760, margin: "0 auto" }}>
        <FadeIn><Tag>FAQ</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text,#0A0A0A)", margin: "1rem 0 0.5rem" }}>
            Common questions.
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ color: "#9B9186", marginBottom: "3rem" }}>Everything you need to know about our import, export, and logistics services.</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div>
            {FAQS.map((f, i) => (
              <Item key={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.3} style={{ marginTop: "3rem", textAlign: "center" }}>
          <p style={{ color: "#9B9186", marginBottom: "1rem", fontSize: 14 }}>Still have questions?</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn variant="filled" onClick={() => setPage("contact")}><i className="ti ti-message" />Contact Us</Btn>
            <Btn variant="outline" onClick={() => setPage("quote")}><i className="ti ti-file-invoice" />Get a Quote</Btn>
          </div>
        </FadeIn>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
