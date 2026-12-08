import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, Btn } from "../components/UI";
import { useAuth } from "../context/AuthContext";
import { storage } from "../data/storage";

const STATUS_COLOR = { New: "#C44B2B", "In Progress": "#6B4F3A", Closed: "#9B9186" };
const TYPE_COLOR = { import: "ink", export: "sage", logistics: "sand" };

export default function ClientDashboard({ setPage }) {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const myLeads = storage.getLeads().filter((l) => l.userId === user?.id);

  if (!user) return (
    <div style={{ paddingTop: 120, textAlign: "center", color: "#9B9186", padding: "5rem 2rem" }}>
      Please <button onClick={() => setPage("login")} style={{ color: "#C44B2B", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>login</button> to view your dashboard.
    </div>
  );

  return (
    <div style={{ paddingTop: 60, padding: "4rem 2rem", maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#9B9186", marginBottom: 4 }}>Client Area</p>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.03em" }}>
            Hello, {user.name.split(" ")[0]}.
          </h1>
        </div>
        <Btn variant="rust" onClick={() => setPage("quote")}>
          <i className="ti ti-plus" />New Inquiry
        </Btn>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 1, background: "#C8B89A", borderRadius: 3, width: "fit-content", marginBottom: "2rem", overflow: "hidden" }}>
        {["overview", "inquiries", "profile"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "9px 20px", background: tab === t ? "#0A0A0A" : "transparent", color: tab === t ? "#F5F2EC" : "#9B9186", border: "none", cursor: "pointer", fontSize: 12, fontWeight: tab === t ? 500 : 400, textTransform: "capitalize", fontFamily: "inherit", transition: "all 0.2s" }}>
            {t}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Overview */}
        {tab === "overview" && (
          <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden", marginBottom: "2rem" }}>
              {[["Total", myLeads.length], ["Active", myLeads.filter((l) => l.status !== "Closed").length], ["Closed", myLeads.filter((l) => l.status === "Closed").length]].map(([label, val]) => (
                <div key={label} style={{ background: "#FDFAF5", padding: "1.5rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 32, fontWeight: 800, color: "#0A0A0A" }}>{val}</div>
                  <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#9B9186", marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>
            {myLeads.length === 0 ? (
              <div style={{ border: "1px dashed #C8B89A", borderRadius: 3, padding: "3rem", textAlign: "center", color: "#9B9186" }}>
                No inquiries yet.{" "}
                <button onClick={() => setPage("quote")} style={{ color: "#C44B2B", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
                  Submit your first one →
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden" }}>
                {myLeads.slice(0, 5).map((l) => (
                  <div key={l.id} style={{ background: "#FDFAF5", padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 14, color: "#0A0A0A" }}>{l.product}</div>
                      <div style={{ fontSize: 11, color: "#9B9186", marginTop: 2 }}>{l.type} · {new Date(l.date).toLocaleDateString()}</div>
                    </div>
                    <Tag color={l.status === "New" ? "rust" : l.status === "Closed" ? "ink" : "sand"}>{l.status}</Tag>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Inquiries */}
        {tab === "inquiries" && (
          <motion.div key="inquiries" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {myLeads.length === 0 ? (
              <div style={{ border: "1px dashed #C8B89A", borderRadius: 3, padding: "3rem", textAlign: "center", color: "#9B9186" }}>No inquiries yet.</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden" }}>
                {myLeads.map((l) => (
                  <div key={l.id} style={{ background: "#FDFAF5", padding: "1.25rem 1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 500, fontSize: 14, color: "#0A0A0A" }}>{l.product}</span>
                        <Tag color={TYPE_COLOR[l.type] || "ink"}>{l.type}</Tag>
                      </div>
                      <Tag color={l.status === "New" ? "rust" : l.status === "Closed" ? "ink" : "sand"}>{l.status}</Tag>
                    </div>
                    <div style={{ fontSize: 12, color: "#9B9186" }}>
                      {l.quantity && `${l.quantity} · `}{l.country} · {new Date(l.date).toLocaleDateString()}
                    </div>
                    {l.message && (
                      <p style={{ fontSize: 12, color: "#9B9186", marginTop: 8, lineHeight: 1.6, borderLeft: "2px solid #C8B89A", paddingLeft: 10 }}>{l.message}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Profile */}
        {tab === "profile" && (
          <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div style={{ background: "#FDFAF5", border: "1px solid #C8B89A", borderRadius: 4, padding: "2rem", maxWidth: 480 }}>
              {[["Name", user.name], ["Email", user.email], ["Phone", user.phone || "—"], ["Company", user.company || "—"], ["Member since", new Date(user.joined || Date.now()).toLocaleDateString()]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem 0", borderBottom: "1px solid #E8E3D8" }}>
                  <span style={{ fontSize: 12, color: "#9B9186", textTransform: "uppercase", letterSpacing: "0.06em" }}>{k}</span>
                  <span style={{ fontSize: 13, color: "#0A0A0A", fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
