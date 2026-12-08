import { useState } from "react";

export default function RegisterPage({ setPage, setUser }) {
  const [form, setForm] = useState({ name:"", email:"", phone:"", company:"", country:"", password:"", confirm:"" });
  const [done, setDone] = useState(false);
  const handle = (e) => setForm({...form, [e.target.name]: e.target.value});
  const submit = () => {
    if (!form.name||!form.email||!form.password) return;
    setUser({ name: form.name, email: form.email, role: "user", company: form.company, phone: form.phone, country: form.country, joined: "June 2025" });
    setDone(true);
  };
  if (done) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
        <p className="text-gray-500 mb-6">স্বাগতম, <strong>{form.name}</strong>! আপনার অ্যাকাউন্ট তৈরি হয়েছে।</p>
        <button onClick={() => setPage("UserDashboard")} className="w-full py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl">Dashboard-এ যান →</button>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900">নতুন অ্যাকাউন্ট তৈরি করুন</h1>
          <p className="text-gray-500 text-sm mt-1">BD Global Trade-এ আপনাকে স্বাগতম</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {[
              {label:"Full Name *", name:"name", type:"text", placeholder:"আপনার পুরো নাম"},
              {label:"Email Address *", name:"email", type:"email", placeholder:"email@example.com"},
              {label:"Phone Number", name:"phone", type:"tel", placeholder:"+880 1700-000000"},
              {label:"Company Name", name:"company", type:"text", placeholder:"আপনার কোম্পানি (optional)"},
              {label:"Country", name:"country", type:"text", placeholder:"e.g. Bangladesh"},
            ].map(f => (
              <div key={f.name} className={f.name==="name"?"sm:col-span-2":""}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={handle} placeholder={f.placeholder}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E] transition-all" />
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              {label:"Password *", name:"password", placeholder:"কমপক্ষে ৮ অক্ষর"},
              {label:"Confirm Password *", name:"confirm", placeholder:"পাসওয়ার্ড পুনরায় দিন"},
            ].map(f => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input type="password" name={f.name} value={form[f.name]} onChange={handle} placeholder={f.placeholder}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E] transition-all" />
              </div>
            ))}
          </div>
          <label className="flex items-start gap-2 text-sm text-gray-600 mb-6 cursor-pointer">
            <input type="checkbox" className="mt-0.5 rounded" />
            <span>আমি <button className="text-[#C8102E] hover:underline">Terms & Conditions</button> এবং <button className="text-[#C8102E] hover:underline">Privacy Policy</button> মেনে নিচ্ছি</span>
          </label>
          <button onClick={submit} className="w-full py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl hover:shadow-md transition-all hover:-translate-y-0.5">Create Account →</button>
          <div className="mt-5 text-center text-sm text-gray-500">
            আগে থেকে অ্যাকাউন্ট আছে?{" "}
            <button onClick={() => setPage("Login")} className="text-[#C8102E] font-semibold hover:underline">Login করুন</button>
          </div>
        </div>
      </div>
    </div>
  );
}
