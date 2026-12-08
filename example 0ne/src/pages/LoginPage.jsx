import { useState } from "react";

const Icon = ({ name, className = "w-5 h-5" }) => {
  const icons = {
    globe: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    eye: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    eyeoff: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
    mail: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    lock: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  };
  return icons[name] || null;
};

export default function LoginPage({ setPage, setUser }) {
  const [form, setForm] = useState({ email: "", password: "", role: "user" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = () => {
    if (!form.email || !form.password) { setError("সব field পূরণ করুন"); return; }
    const userData = { name: form.role === "admin" ? "Admin User" : "Rafiq Ahmed", email: form.email, role: form.role, company: "BD Global Trade", phone: "+880 1700-000000", country: "Bangladesh", joined: "January 2024" };
    setUser(userData);
    setPage(form.role === "admin" ? "AdminDashboard" : "UserDashboard");
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#006A4E] to-[#C8102E] rounded-xl flex items-center justify-center">
              <Icon name="globe" className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900 text-lg leading-tight">BD Global Trade</div>
              <div className="text-xs text-gray-500">Import · Export · Logistics</div>
            </div>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900">লগইন করুন</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Please enter your details.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            {["user","admin"].map(r => (
              <button key={r} onClick={() => setForm({...form, role:r})}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${form.role===r?"bg-white text-gray-900 shadow-sm":"text-gray-500"}`}>
                {r==="user"?"👤 User":"🛡️ Admin"}
              </button>
            ))}
          </div>
          {error && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Icon name="mail" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" name="email" value={form.email} onChange={handle} placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E] transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Icon name="lock" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type={showPass?"text":"password"} name="password" value={form.password} onChange={handle} placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E] transition-all" />
                <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon name={showPass?"eyeoff":"eye"} className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer"><input type="checkbox" className="rounded" /> Remember me</label>
              <button className="text-[#C8102E] hover:underline font-medium">Forgot password?</button>
            </div>
            <button onClick={submit} className="w-full py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">Sign In →</button>
          </div>
          <div className="mt-6 text-center text-sm text-gray-500">
            অ্যাকাউন্ট নেই?{" "}
            <button onClick={() => setPage("Register")} className="text-[#C8102E] font-semibold hover:underline">Register করুন</button>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">Demo: যেকোনো email/password দিয়ে login করুন</p>
      </div>
    </div>
  );
}
