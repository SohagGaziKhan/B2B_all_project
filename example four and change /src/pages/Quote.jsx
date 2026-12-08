import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, Tag, Field, Btn } from "../components/UI";
import Footer from "../components/Footer";
import { storage } from "../data/storage";
import { useAuth } from "../context/AuthContext";

const BLANK = { name: "", company: "", country: "", type: "import", product: "", quantity: "", phone: "", email: "", message: "" };

export default function Quote({ setPage }) {
  const { user } = useAuth();
  const [form, setForm] = useState(BLANK);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const ch = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  function submit() {
    if (!form.name || !form.email || !form.phone || !form.product) {
      setError("Please fill name, email, phone and product.");
      return;
    }
    storage.addLead({ ...form, id: Date.now(), date: new Date().toISOString(), status: "New", userId: user?.id || null });
    setDone(true);
    setError("");
  }

  if (done) return (
    <div style={{ paddingTop: 60, minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "5rem 2rem" }}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ width: 64, height: 64, background: "#4A6741", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
          <i className="ti ti-check" style={{ fontSize: 28, color: "#fff" }} />
        </div>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#0A0A0A", marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>Inquiry Received.</h2>
        <p style={{ color: "#9B9186", marginBottom: "2rem", lineHeight: 1.7 }}>
          Thank you, <strong>{form.name}</strong>. Our team will contact you within 24 hours.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn variant="outline" onClick={() => { setDone(false); setForm(BLANK); }}>Submit Another</Btn>
          {user && <Btn variant="filled" onClick={() => setPage("client")}>My Dashboard <i className="ti ti-arrow-right" /></Btn>}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div style={{ paddingTop: 60 }}>
      <div style={{ padding: "5rem 2rem", maxWidth: 720, margin: "0 auto" }}>
        <FadeIn><Tag color="rust">Free Quote</Tag></FadeIn>
        <FadeIn delay={0.1}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#0A0A0A", margin: "1rem 0 0.5rem" }}>
            Get a quote.
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ color: "#9B9186", marginBottom: "2.5rem" }}>We respond within 24 hours with a detailed, no-commitment quote.</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div style={{ background: "#FDFAF5", border: "1px solid #C8B89A", borderRadius: 4, padding: "2.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Field label="Full Name" name="name" value={form.name} onChange={ch} placeholder="Your name" required />
              <Field label="Company" name="company" value={form.company} onChange={ch} placeholder="Optional" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Field label="Your Country" name="country" value={form.country} onChange={ch} placeholder="e.g. Bangladesh" />
              <Field label="Service Type" type="select" name="type" value={form.type} onChange={ch}
                options={[{ value: "import", label: "Import into Bangladesh" }, { value: "export", label: "Export from Bangladesh" }, { value: "logistics", label: "Logistics / Courier" }]} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Field label="Product Name" name="product" value={form.product} onChange={ch} placeholder="e.g. Mobile Accessories" required />
              <Field label="Quantity / Weight" name="quantity" value={form.quantity} onChange={ch} placeholder="e.g. 500 kg" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Field label="Phone / WhatsApp" type="tel" name="phone" value={form.phone} onChange={ch} placeholder="+880..." required />
              <Field label="Email" type="email" name="email" value={form.email} onChange={ch} placeholder="you@example.com" required />
            </div>
            <div style={{ marginBottom: 24 }}>
              <Field label="Details / Message" type="textarea" name="message" value={form.message} onChange={ch}
                placeholder="Origin, destination, timeline, special requirements..." />
            </div>
            {error && <p style={{ color: "#C44B2B", fontSize: 13, marginBottom: 12 }}>{error}</p>}
            <Btn variant="rust" onClick={submit} fullWidth>
              <i className="ti ti-send" />Submit Inquiry
            </Btn>
            <p style={{ textAlign: "center", fontSize: 11, color: "#9B9186", marginTop: 12, letterSpacing: "0.04em" }}>NO COMMITMENT · 24HR RESPONSE</p>
          </div>
        </FadeIn>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}
