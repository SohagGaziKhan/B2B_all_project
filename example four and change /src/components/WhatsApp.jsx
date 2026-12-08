import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function WhatsApp() {
  const [open, setOpen] = useState(false);
  const phone = "8801712345678";
  const message = encodeURIComponent("Hello! I'd like to inquire about your import/export services.");

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            style={{
              position: "fixed", bottom: 88, right: 24, zIndex: 998,
              background: "#fff", borderRadius: 12, padding: "1.25rem",
              boxShadow: "0 8px 40px rgba(0,0,0,0.15)", width: 280,
              border: "1px solid #E8E3D8",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "0.875rem" }}>
              <div style={{ width: 40, height: 40, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="ti ti-brand-whatsapp" style={{ color: "#fff", fontSize: 20 }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#0A0A0A" }}>GlobalBD Trade</div>
                <div style={{ fontSize: 11, color: "#4A6741" }}>● Online now</div>
              </div>
            </div>
            <div style={{ background: "#F5F2EC", borderRadius: 8, padding: "0.75rem", marginBottom: "0.875rem", fontSize: 13, color: "#0A0A0A", lineHeight: 1.5 }}>
              👋 Hi! How can we help you today? We're available for import, export & logistics queries.
            </div>
            <a
              href={`https://wa.me/${phone}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                background: "#25D366", color: "#fff", padding: "10px", borderRadius: 8,
                textDecoration: "none", fontSize: 13, fontWeight: 600,
              }}
            >
              <i className="ti ti-brand-whatsapp" style={{ fontSize: 16 }} />
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 999,
          width: 52, height: 52, background: "#25D366", borderRadius: "50%",
          border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        }}
        aria-label="WhatsApp Chat"
      >
        <i className={`ti ${open ? "ti-x" : "ti-brand-whatsapp"}`} style={{ color: "#fff", fontSize: 22 }} />
      </motion.button>
    </>
  );
}
