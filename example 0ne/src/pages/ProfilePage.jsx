import { useState } from "react";

export default function ProfilePage({ user, setUser, setPage }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...user });
  const handle = (e) => setForm({...form, [e.target.name]: e.target.value});
  const save = () => { setUser(form); setEditing(false); };
  const u = editing ? form : user;
  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900">My Profile</h1>
          <p className="text-gray-500 text-sm">আপনার অ্যাকাউন্টের তথ্য পরিচালনা করুন</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Avatar card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm">
            <div className="w-24 h-24 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
              {(user?.name||"U")[0]}
            </div>
            <h2 className="font-bold text-gray-900 text-lg">{user?.name}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${user?.role==="admin"?"bg-red-100 text-red-700":"bg-green-100 text-green-700"}`}>
              {user?.role==="admin"?"🛡️ Admin":"👤 User"}
            </span>
            <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
              <p>Member since</p>
              <p className="font-semibold text-gray-700">{user?.joined}</p>
            </div>
            <button onClick={() => setEditing(!editing)} className="mt-4 w-full py-2 border-2 border-[#C8102E] text-[#C8102E] rounded-xl text-sm font-semibold hover:bg-red-50 transition-all">
              {editing ? "Cancel" : "✏️ Edit Profile"}
            </button>
          </div>
          {/* Info card */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <h3 className="font-bold text-gray-900 text-lg mb-6">Personal Information</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {label:"Full Name", name:"name"},
                {label:"Email Address", name:"email", type:"email"},
                {label:"Phone Number", name:"phone"},
                {label:"Company", name:"company"},
                {label:"Country", name:"country"},
              ].map(f => (
                <div key={f.name}>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-1.5">{f.label}</label>
                  {editing ? (
                    <input type={f.type||"text"} name={f.name} value={form[f.name]||""} onChange={handle}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E]" />
                  ) : (
                    <p className="text-gray-900 font-medium text-sm py-2.5 px-4 bg-gray-50 rounded-xl">{u[f.name] || "—"}</p>
                  )}
                </div>
              ))}
            </div>
            {editing && (
              <button onClick={save} className="mt-6 px-8 py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl hover:shadow-md transition-all">
                Save Changes ✓
              </button>
            )}
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            {label:"Total Inquiries", value:"12", color:"bg-red-50 text-red-700 border-red-100"},
            {label:"Active Quotes", value:"3", color:"bg-green-50 text-green-700 border-green-100"},
            {label:"Completed Orders", value:"8", color:"bg-blue-50 text-blue-700 border-blue-100"},
          ].map((s,i) => (
            <div key={i} className={`${s.color} border rounded-2xl p-5 text-center`}>
              <div className="text-2xl font-extrabold">{s.value}</div>
              <div className="text-xs font-medium mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
