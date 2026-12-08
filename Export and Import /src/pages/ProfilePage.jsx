

import { useState } from "react";

export default function ProfilePage({ user, setUser, setPage }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...user });
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const save = () => {
    setUser(form);
    setEditing(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#000000]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-2">
            Account
          </p>
          <h1 className="text-3xl font-black text-white">My Profile</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Avatar */}
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-7 text-center hover:border-[#C9A84C]/20 transition-all">
            <div className="w-20 h-20 bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] rounded-2xl flex items-center justify-center text-black text-3xl font-black mx-auto mb-4">
              {(user?.name || "U")[0]}
            </div>
            <h2 className="font-bold text-white text-lg">{user?.name}</h2>
            <p className="text-gray-400 text-sm mb-2">{user?.email}</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${user?.role === "admin" ? "bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20" : "bg-white/5 text-white/60 border border-white/10"}`}
            >
              {user?.role === "admin" ? "🛡️ Admin" : "👤 User"}
            </span>
            <div className="mt-5 pt-5 border-t border-[#262626] text-xs text-gray-400">
              <p className="mb-1">Member since</p>
              <p className="font-semibold text-gray-300">{user?.joined}</p>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="mt-5 w-full py-2.5 border border-[#C9A84C]/30 text-[#C9A84C] rounded-xl text-sm font-semibold hover:bg-[#C9A84C]/5 transition-all"
            >
              {editing ? "Cancel" : "✏️ Edit Profile"}
            </button>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2 bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8 hover:border-[#C9A84C]/20 transition-all">
            <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-6">
              Personal Information
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { label: "Full Name", name: "name" },
                { label: "Email", name: "email", type: "email" },
                { label: "Phone", name: "phone" },
                { label: "Company", name: "company" },
                { label: "Country", name: "country" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
                    {f.label}
                  </label>
                  {editing ? (
                    <input
                      type={f.type || "text"}
                      name={f.name}
                      value={form[f.name] || ""}
                      onChange={handle}
                      className="w-full px-4 py-2.5 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-[#C9A84C]/50 transition-all"
                    />
                  ) : (
                    <p className="px-4 py-2.5 bg-[#000000] border border-[#1A1A1A] rounded-xl text-sm text-gray-300">
                      {user?.[f.name] || "—"}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {editing && (
              <button
                onClick={save}
                className="mt-7 px-8 py-3 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all text-sm"
              >
                Save Changes ✓
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { label: "Total Inquiries", value: "12" },
            { label: "Active Quotes", value: "3" },
            { label: "Completed", value: "8" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-5 text-center hover:border-[#C9A84C]/20 transition-all"
            >
              <div className="text-2xl font-black text-[#C9A84C]">
                {s.value}
              </div>
              <div className="text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
