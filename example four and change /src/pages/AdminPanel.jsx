import { useState } from "react";
import { motion } from "framer-motion";
import { Tag, Btn } from "../components/UI";
import { useAuth } from "../context/AuthContext";
import { storage } from "../data/storage";

export default function AdminPanel({ setPage }) {
  const { user } = useAuth();
  const [leads, setLeads] = useState(() => storage.getLeads());
  const [tab, setTab] = useState("leads");
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const users = storage.getUsers();

  if (!user || user.role !== "admin") return (
    <div style={{ paddingTop: 120, textAlign: "center", color: "#9B9186", padding: "5rem 2rem" }}>
      Access denied.{" "}
      <button onClick={() => setPage("login")} style={{ color: "#C44B2B", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Login as admin</button>
    </div>
  );

  const filtered = filter === "All" ? leads : leads.filter((l) => l.status === filter);

  function updateStatus(id, status) {
    const updated = storage.updateLead(id, { status });
    setLeads(updated);
    if (selected?.id === id) setSelected({ ...selected, status });
  }

  function deleteLead(id) {
    const updated = storage.deleteLead(id);
    setLeads(updated);
    setSelected(null);
  }

  return (
    <div style={{ paddingTop: 60, padding: "3rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
        <div style={{ width: 40, height: 40, background: "#C44B2B", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <i className="ti ti-shield" style={{ color: "#fff", fontSize: 18 }} />
        </div>
        <div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.02em" }}>Admin Panel</h1>
          <p style={{ fontSize: 11, color: "#9B9186", textTransform: "uppercase", letterSpacing: "0.06em" }}>GlobalBD Trade — Internal</p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden", marginBottom: "2rem" }}>
        {[["Total Leads", leads.length, "ti-file-text"], ["New", leads.filter((l) => l.status === "New").length, "ti-bell"], ["In Progress", leads.filter((l) => l.status === "In Progress").length, "ti-clock"], ["Users", users.length, "ti-users"]].map(([label, val, ic]) => (
          <div key={label} style={{ background: "#FDFAF5", padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <i className={`ti ${ic}`} style={{ fontSize: 22, color: "#C44B2B" }} />
            <div>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 26, fontWeight: 800, color: "#0A0A0A" }}>{val}</div>
              <div style={{ fontSize: 11, color: "#9B9186", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 1, background: "#C8B89A", borderRadius: 3, width: "fit-content", marginBottom: "2rem", overflow: "hidden" }}>
        {["leads", "users"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "9px 20px", background: tab === t ? "#0A0A0A" : "transparent", color: tab === t ? "#F5F2EC" : "#9B9186", border: "none", cursor: "pointer", fontSize: 12, fontFamily: "inherit", textTransform: "capitalize", transition: "all 0.2s" }}>
            {t === "leads" ? `Leads (${leads.length})` : `Users (${users.length})`}
          </button>
        ))}
      </div>

      {/* Leads tab */}
      {tab === "leads" && (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: "1.5rem" }}>
          {/* List */}
          <div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "1rem" }}>
              {["All", "New", "In Progress", "Closed"].map((s) => (
                <button key={s} onClick={() => setFilter(s)}
                  style={{ padding: "5px 12px", borderRadius: 2, border: `1px solid ${filter === s ? "#0A0A0A" : "#C8B89A"}`, background: filter === s ? "#0A0A0A" : "transparent", color: filter === s ? "#F5F2EC" : "#9B9186", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                  {s}
                </button>
              ))}
            </div>
            {filtered.length === 0 ? (
              <div style={{ border: "1px dashed #C8B89A", borderRadius: 3, padding: "2rem", textAlign: "center", color: "#9B9186", fontSize: 13 }}>No leads</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden", maxHeight: 520, overflowY: "auto" }}>
                {filtered.map((l) => (
                  <motion.div key={l.id} whileHover={{ background: "#E8E3D8" }} onClick={() => setSelected(l)}
                    style={{ background: selected?.id === l.id ? "#E8E3D8" : "#FDFAF5", padding: "0.875rem 1rem", cursor: "pointer", transition: "background 0.15s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
                      <span style={{ fontWeight: 500, fontSize: 13, color: "#0A0A0A" }}>{l.name}</span>
                      <Tag color={l.status === "New" ? "rust" : l.status === "Closed" ? "ink" : "sand"}>{l.status}</Tag>
                    </div>
                    <div style={{ fontSize: 11, color: "#9B9186" }}>{l.product} · {l.type}</div>
                    <div style={{ fontSize: 10, color: "#C8B89A", marginTop: 2 }}>{new Date(l.date).toLocaleDateString()}</div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Detail */}
          <div>
            {selected ? (
              <div style={{ background: "#FDFAF5", border: "1px solid #C8B89A", borderRadius: 4, padding: "1.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                  <div>
                    <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, color: "#0A0A0A", letterSpacing: "-0.02em" }}>{selected.name}</h3>
                    <p style={{ fontSize: 12, color: "#9B9186" }}>{selected.company || "No company"} · {selected.country}</p>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9B9186" }}>
                    <i className="ti ti-x" />
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  {[["Product", selected.product], ["Quantity", selected.quantity || "—"], ["Type", selected.type], ["Phone", selected.phone], ["Email", selected.email], ["Date", new Date(selected.date).toLocaleDateString()]].map(([k, v]) => (
                    <div key={k} style={{ borderBottom: "1px solid #E8E3D8", paddingBottom: 8 }}>
                      <div style={{ fontSize: 10, color: "#9B9186", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>{k}</div>
                      <div style={{ fontSize: 13, color: "#0A0A0A", fontWeight: 500 }}>{v}</div>
                    </div>
                  ))}
                </div>
                {selected.message && (
                  <div style={{ background: "#E8E3D8", borderRadius: 3, padding: "0.875rem", marginBottom: "1rem", borderLeft: "3px solid #C44B2B" }}>
                    <div style={{ fontSize: 10, color: "#9B9186", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 5 }}>Message</div>
                    <p style={{ fontSize: 12, color: "#0A0A0A", lineHeight: 1.7 }}>{selected.message}</p>
                  </div>
                )}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["New", "In Progress", "Closed"].map((s) => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)}
                      style={{ padding: "7px 14px", borderRadius: 2, border: `1px solid ${selected.status === s ? "#0A0A0A" : "#C8B89A"}`, background: selected.status === s ? "#0A0A0A" : "transparent", color: selected.status === s ? "#F5F2EC" : "#9B9186", fontSize: 11, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
                      Mark {s}
                    </button>
                  ))}
                  <button onClick={() => deleteLead(selected.id)}
                    style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: 2, border: "1px solid #C44B2B", background: "transparent", color: "#C44B2B", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                    <i className="ti ti-trash" style={{ marginRight: 4 }} />Delete
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ border: "1px dashed #C8B89A", borderRadius: 3, padding: "4rem", textAlign: "center", color: "#9B9186" }}>
                Select a lead to view details
              </div>
            )}
          </div>
        </div>
      )}

      {/* Users tab */}
      {tab === "users" && (
        users.length === 0 ? (
          <div style={{ border: "1px dashed #C8B89A", borderRadius: 3, padding: "2rem", textAlign: "center", color: "#9B9186" }}>No registered users yet.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#C8B89A", borderRadius: 3, overflow: "hidden" }}>
            {users.map((u) => (
              <div key={u.id} style={{ background: "#FDFAF5", padding: "1rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 3, background: "#C44B2B", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "Syne, sans-serif" }}>
                    {u.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13, color: "#0A0A0A" }}>{u.name}</div>
                    <div style={{ fontSize: 11, color: "#9B9186" }}>{u.email}{u.company && ` · ${u.company}`}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <Tag color="sand">{storage.getLeads().filter((l) => l.userId === u.id).length} leads</Tag>
                  <span style={{ fontSize: 10, color: "#9B9186" }}>{new Date(u.joined).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
