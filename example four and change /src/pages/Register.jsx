import { useState } from "react";
import { motion } from "framer-motion";
import { Field, Btn } from "../components/UI";
import { useAuth } from "../context/AuthContext";
import { storage } from "../data/storage";

export default function Register({ setPage }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const ch = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  function submit() {
    if (!form.name || !form.email || !form.password) { setError("Fill required fields."); return; }
    if (form.password !== form.confirm) { setError("Passwords don't match."); return; }
    if (storage.getUsers().find((u) => u.email === form.email)) { setError("Email already registered."); return; }
    const user = { id: Date.now(), name: form.name, email: form.email, phone: form.phone, company: form.company, password: form.password, role: "client", joined: new Date().toISOString() };
    storage.addUser(user);
    login(user);
    setPage("client");
  }

  return (
    <div style={{ paddingTop: 60, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", minHeight: "100vh" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: 460 }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 44, height: 44, background: "#C44B2B", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
            <i className="ti ti-user-plus" style={{ color: "#fff", fontSize: 20 }} />
          </div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.02em" }}>Create account.</h1>
          <p style={{ fontSize: 13, color: "#9B9186", marginTop: 4 }}>Join GlobalBD Trade today</p>
        </div>

        <div style={{ background: "#FDFAF5", border: "1px solid #C8B89A", borderRadius: 4, padding: "2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
            <Field label="Full Name *" name="name" value={form.name} onChange={ch} placeholder="Your full name" required />
            <Field label="Email *" type="email" name="email" value={form.email} onChange={ch} placeholder="you@example.com" required />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Phone" type="tel" name="phone" value={form.phone} onChange={ch} placeholder="+880..." />
              <Field label="Company" name="company" value={form.company} onChange={ch} placeholder="Optional" />
            </div>
            <Field label="Password *" type="password" name="password" value={form.password} onChange={ch} placeholder="Min. 6 characters" required />
            <Field label="Confirm Password *" type="password" name="confirm" value={form.confirm} onChange={ch} placeholder="Repeat password" required />
          </div>
          {error && <p style={{ color: "#C44B2B", fontSize: 12, marginBottom: 12 }}>{error}</p>}
          <Btn variant="rust" onClick={submit} fullWidth>
            <i className="ti ti-user-check" />Create Account
          </Btn>
          <p style={{ textAlign: "center", fontSize: 12, color: "#9B9186", marginTop: "1rem" }}>
            Have an account?{" "}
            <button onClick={() => setPage("login")} style={{ color: "#C44B2B", background: "none", border: "none", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
              Sign in
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
