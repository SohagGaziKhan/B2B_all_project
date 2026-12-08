import { useTheme } from "../context/ThemeContext";

export default function Footer({ setPage }) {
  const { theme, lang } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer style={{ background: "#0A0A0A", padding: "4rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: "2.5rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1rem" }}>
              <div style={{ width: 28, height: 28, background: "#C44B2B", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="ti ti-world" style={{ color: "#fff", fontSize: 14 }} />
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#F5F2EC", fontSize: 15 }}>GlobalBD Trade</span>
            </div>
            <p style={{ fontSize: 12, color: "#9B9186", lineHeight: 1.8, maxWidth: 220, marginBottom: "1.5rem" }}>
              {lang === "bn" ? "বাংলাদেশভিত্তিক আন্তর্জাতিক আমদানি, রপ্তানি ও লজিস্টিক্স সেবা।" : "Bangladesh-based international import, export, and logistics solutions for businesses worldwide."}
            </p>
            <div style={{ display: "flex", gap: 6 }}>
              {["ti-brand-facebook", "ti-brand-linkedin", "ti-brand-whatsapp", "ti-brand-instagram"].map(ic => (
                <div key={ic} style={{ width: 28, height: 28, background: "rgba(255,255,255,0.06)", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <i className={`ti ${ic}`} style={{ fontSize: 12, color: "#9B9186" }} />
                </div>
              ))}
            </div>
          </div>

          {[
            ["Services", [["Import Services","import"],["Export Services","export"],["Logistics","services"],["Tracking","tracking"],["Pricing","pricing"]]],
            ["Company", [["About Us","about"],["Products","products"],["FAQ","faq"],["Contact Us","contact"]]],
            ["Legal", [["Privacy Policy","contact"],["Terms of Service","contact"],["Refund Policy","contact"]]],
            ["Account", [["Login","login"],["Register","register"],["Client Area","client"],["Get Quote","quote"]]],
          ].map(([title, links]) => (
            <div key={title}>
              <p style={{ fontSize: 11, color: "#C8B89A", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>{title}</p>
              {links.map(([label, pg]) => (
                <button key={label} onClick={() => setPage(pg)}
                  style={{ display: "block", background: "none", border: "none", color: "#9B9186", fontSize: 12, padding: "3px 0", cursor: "pointer", fontFamily: "inherit", textAlign: "left", transition: "color 0.15s" }}
                  onMouseEnter={e => e.target.style.color = "#F5F2EC"}
                  onMouseLeave={e => e.target.style.color = "#9B9186"}>
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#9B9186" }}>© 2025 GlobalBD Trade. All rights reserved.</span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <span style={{ fontSize: 11, color: "#9B9186" }}>📍 Dhaka, Bangladesh</span>
            <span style={{ fontSize: 11, color: "#9B9186" }}>📞 +880 1712-345678</span>
            <span style={{ fontSize: 11, color: "#9B9186" }}>✉️ info@globalbd.trade</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
