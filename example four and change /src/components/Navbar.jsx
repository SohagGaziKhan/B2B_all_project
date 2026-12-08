import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { T } from "../data/translations";

const NAV_KEYS = ["home","about","services","import","export","products","tracking","pricing","faq","quote","contact"];

export default function Navbar({ page, setPage }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme, lang, toggleLang } = useTheme();
  const [mob, setMob] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const tr = T[lang].nav;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const isDark = theme === "dark";
  const bg = isDark ? (scrolled ? "#141414" : "#0A0A0A") : (scrolled ? "#FDFAF5" : "#F5F2EC");
  const border = scrolled ? (isDark ? "#2a2a2a" : "#C8B89A") : "transparent";

  function nav(p) { setPage(p); setMob(false); window.scrollTo({ top: 0, behavior: "smooth" }); }

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: bg, borderBottom: `1px solid ${border}`, transition: "all 0.3s" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, background: "#C44B2B", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <i className="ti ti-world" style={{ color: "#fff", fontSize: 15 }} />
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontSize: 15, fontWeight: 700, color: isDark ? "#F5F2EC" : "#0A0A0A", letterSpacing: "-0.02em" }}>GlobalBD</span>
        </button>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "nowrap" }}>
          {NAV_KEYS.map(k => (
            <button key={k} onClick={() => nav(k)}
              style={{ background: page === k ? (isDark ? "#1e1e1e" : "#E8E3D8") : "none", border: "none", cursor: "pointer", padding: "5px 10px", borderRadius: 3, fontSize: 12, color: page === k ? (isDark ? "#F5F2EC" : "#0A0A0A") : "#9B9186", fontWeight: page === k ? 500 : 400, fontFamily: "inherit", transition: "all 0.15s", whiteSpace: "nowrap" }}>
              {tr[k]}
            </button>
          ))}

          <div style={{ width: 1, height: 18, background: isDark ? "#2a2a2a" : "#C8B89A", margin: "0 8px" }} />

          {/* Lang toggle */}
          <div style={{ display: "flex", gap: 1, background: isDark ? "#2a2a2a" : "#C8B89A", borderRadius: 3, overflow: "hidden", marginRight: 6 }}>
            {["en", "bn"].map(l => (
              <button key={l} onClick={toggleLang}
                style={{ padding: "4px 9px", fontSize: 11, fontWeight: 600, fontFamily: "inherit", border: "none", cursor: "pointer", background: lang === l ? "#0A0A0A" : "transparent", color: lang === l ? "#F5F2EC" : "#9B9186", transition: "all 0.15s", textTransform: "uppercase" }}>
                {l}
              </button>
            ))}
          </div>

          {/* Dark mode toggle */}
          <button onClick={toggleTheme}
            style={{ background: isDark ? "#1e1e1e" : "#E8E3D8", border: "none", cursor: "pointer", width: 30, height: 30, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 8 }}>
            <i className={`ti ${isDark ? "ti-sun" : "ti-moon"}`} style={{ fontSize: 14, color: isDark ? "#F5D76E" : "#6B4F3A" }} />
          </button>

          <div style={{ width: 1, height: 18, background: isDark ? "#2a2a2a" : "#C8B89A", marginRight: 8 }} />

          {user ? (
            <>
              <button onClick={() => nav("client")}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#4A6741", fontWeight: 500, padding: "5px 8px", fontFamily: "inherit" }}>
                <i className="ti ti-user" style={{ marginRight: 4, fontSize: 12 }} />{user.name.split(" ")[0]}
              </button>
              {user.role === "admin" && (
                <button onClick={() => nav("admin")}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#C44B2B", fontWeight: 500, padding: "5px 8px", fontFamily: "inherit" }}>
                  <i className="ti ti-shield" style={{ marginRight: 4 }} />Admin
                </button>
              )}
              <button onClick={logout}
                style={{ background: "none", border: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}`, cursor: "pointer", fontSize: 12, color: "#9B9186", padding: "5px 12px", borderRadius: 3, fontFamily: "inherit" }}>
                {tr.logout}
              </button>
            </>
          ) : (
            <>
              <button onClick={() => nav("login")}
                style={{ background: "none", border: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}`, cursor: "pointer", fontSize: 12, color: "#9B9186", padding: "5px 12px", borderRadius: 3, fontFamily: "inherit", marginRight: 6 }}>
                {tr.login}
              </button>
              <button onClick={() => nav("register")}
                style={{ background: "#C44B2B", border: "none", cursor: "pointer", fontSize: 12, color: "#fff", padding: "5px 14px", borderRadius: 3, fontFamily: "inherit", fontWeight: 500 }}>
                {tr.register}
              </button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMob(!mob)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9B9186", padding: 4, display: "none" }} className="mobile-only">
          <i className={`ti ${mob ? "ti-x" : "ti-menu-2"}`} style={{ fontSize: 22 }} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mob && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden", background: isDark ? "#141414" : "#FDFAF5", borderTop: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}` }}>
            <div style={{ padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: 3 }}>
              {NAV_KEYS.map(k => (
                <button key={k} onClick={() => nav(k)}
                  style={{ textAlign: "left", background: page === k ? (isDark ? "#1e1e1e" : "#E8E3D8") : "none", border: "none", cursor: "pointer", padding: "9px 12px", borderRadius: 3, fontSize: 14, color: isDark ? "#F5F2EC" : "#0A0A0A", fontFamily: "inherit" }}>
                  {tr[k]}
                </button>
              ))}
              <div style={{ display: "flex", gap: 8, paddingTop: 8, borderTop: `1px solid ${isDark ? "#2a2a2a" : "#E8E3D8"}`, flexWrap: "wrap" }}>
                <button onClick={toggleLang} style={{ padding: "7px 14px", borderRadius: 3, border: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}`, background: "transparent", color: "#9B9186", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                  {lang === "en" ? "বাংলা" : "English"}
                </button>
                <button onClick={toggleTheme} style={{ padding: "7px 14px", borderRadius: 3, border: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}`, background: "transparent", color: "#9B9186", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                  {isDark ? "☀️ Light" : "🌙 Dark"}
                </button>
                {user ? (
                  <button onClick={logout} style={{ padding: "7px 14px", borderRadius: 3, border: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}`, background: "transparent", color: "#9B9186", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                    {tr.logout}
                  </button>
                ) : (
                  <>
                    <button onClick={() => nav("login")} style={{ padding: "7px 14px", borderRadius: 3, border: `1px solid ${isDark ? "#2a2a2a" : "#C8B89A"}`, background: "transparent", color: "#9B9186", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>{tr.login}</button>
                    <button onClick={() => nav("register")} style={{ padding: "7px 14px", borderRadius: 3, border: "none", background: "#C44B2B", color: "#fff", fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}>{tr.register}</button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
