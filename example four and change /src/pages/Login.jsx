import { useState } from "react";
import { motion } from "framer-motion";
import { Field, Btn } from "../components/UI";
import { useAuth } from "../context/AuthContext";
import { storage } from "../data/storage";

export default function Login({ setPage }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const ch = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  function submit() {
    if (!form.email || !form.password) { setError("Fill all fields."); return; }
    // Admin shortcut
    if (form.email === "admin@globalbd.trade" && form.password === "admin123") {
      const u = { id: "admin", name: "Admin", email: form.email, role: "admin" };
      login(u); setPage("admin"); return;
    }
    const user = storage.getUsers().find((u) => u.email === form.email && u.password === form.password);
    if (!user) { setError("Invalid email or password."); return; }
    login(user); setPage("client");
  }

  return (
    <div style={{ paddingTop: 60, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 44, height: 44, background: "#0A0A0A", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
            <i className="ti ti-user" style={{ color: "#F5F2EC", fontSize: 20 }} />
          </div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.02em" }}>Welcome back.</h1>
          <p style={{ fontSize: 13, color: "#9B9186", marginTop: 4 }}>Sign in to your account</p>
        </div>

        <div style={{ background: "#FDFAF5", border: "1px solid #C8B89A", borderRadius: 4, padding: "2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
            <Field label="Email" type="email" name="email" value={form.email} onChange={ch} placeholder="you@example.com" />
            <Field label="Password" type="password" name="password" value={form.password} onChange={ch} placeholder="••••••••" />
          </div>
          {error && <p style={{ color: "#C44B2B", fontSize: 12, marginBottom: 12 }}>{error}</p>}
          <Btn variant="filled" onClick={submit} fullWidth>
            <i className="ti ti-login" />Sign In
          </Btn>
          <p style={{ textAlign: "center", fontSize: 12, color: "#9B9186", marginTop: "1rem" }}>
            No account?{" "}
            <button onClick={() => setPage("register")} style={{ color: "#C44B2B", background: "none", border: "none", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
              Register here
            </button>
          </p>
          <div style={{ marginTop: "1rem", padding: "0.75rem", background: "#E8E3D8", borderRadius: 3, fontSize: 11, color: "#9B9186" }}>
            <strong style={{ color: "#0A0A0A" }}>Admin:</strong> admin@globalbd.trade / admin123
          </div>
        </div>
      </motion.div>
    </div>
  );
}
