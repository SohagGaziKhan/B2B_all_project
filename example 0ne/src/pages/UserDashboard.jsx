import { useState } from "react";

const statuses = { pending:"🟡 Pending", processing:"🔵 Processing", completed:"🟢 Completed", cancelled:"🔴 Cancelled" };

const myQuotes = [
  { id:"Q-001", product:"Mobile Accessories", type:"Import", from:"China", qty:"500 pcs", date:"2025-06-01", status:"processing", amount:"৳ 1,20,000" },
  { id:"Q-002", product:"Garments", type:"Export", from:"Bangladesh → USA", qty:"2000 pcs", date:"2025-05-20", status:"completed", amount:"৳ 4,50,000" },
  { id:"Q-003", product:"Leather Bag", type:"Export", from:"Bangladesh → UK", qty:"300 pcs", date:"2025-06-10", status:"pending", amount:"৳ 95,000" },
];

export default function UserDashboard({ user, setPage, setUser }) {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview","quotes","inquiries","profile"];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">স্বাগতম, {user?.name?.split(" ")[0]}! 👋</h1>
            <p className="text-gray-500 text-sm">আপনার সব shipment ও inquiry এখানে দেখুন</p>
          </div>
          <button onClick={() => { setUser(null); setPage("Home"); }}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 font-medium">
            🚪 Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${tab===t?"bg-[#C8102E] text-white shadow-sm":"bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}>
              {t==="overview"?"📊 Overview":t==="quotes"?"📋 My Quotes":t==="inquiries"?"📩 Inquiries":"👤 Profile"}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                {label:"Total Quotes", value:"12", icon:"📋", color:"bg-red-50 border-red-100"},
                {label:"Active Orders", value:"3", icon:"🚢", color:"bg-blue-50 border-blue-100"},
                {label:"Completed", value:"8", icon:"✅", color:"bg-green-50 border-green-100"},
                {label:"Pending", value:"1", icon:"⏳", color:"bg-yellow-50 border-yellow-100"},
              ].map((s,i) => (
                <div key={i} className={`${s.color} border rounded-2xl p-5`}>
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="text-2xl font-extrabold text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            {/* Recent quotes */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Recent Quotes</h3>
                <button onClick={() => setTab("quotes")} className="text-[#C8102E] text-sm hover:underline">সব দেখুন →</button>
              </div>
              <div className="divide-y divide-gray-50">
                {myQuotes.map((q,i) => (
                  <div key={i} className="px-6 py-4 flex items-center gap-4">
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 text-sm">{q.product}</div>
                      <div className="text-xs text-gray-500">{q.id} · {q.from} · {q.date}</div>
                    </div>
                    <div className="text-sm font-semibold text-gray-700">{q.amount}</div>
                    <span className="text-xs font-medium">{statuses[q.status]}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Quick actions */}
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              {[
                {icon:"📦", label:"New Import Quote", action:() => setPage("Quote")},
                {icon:"✈️", label:"New Export Quote", action:() => setPage("Quote")},
                {icon:"📞", label:"Contact Support", action:() => setPage("Contact")},
              ].map((a,i) => (
                <button key={i} onClick={a.action} className="bg-white border border-gray-100 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <div className="text-3xl mb-2">{a.icon}</div>
                  <div className="text-sm font-semibold text-gray-900">{a.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "quotes" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">My Quotes</h3>
              <button onClick={() => setPage("Quote")} className="px-4 py-2 bg-[#C8102E] text-white text-xs font-bold rounded-lg">+ New Quote</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>{["Quote ID","Product","Type","Route","Qty","Amount","Status","Date"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {myQuotes.map((q,i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-gray-600">{q.id}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{q.product}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${q.type==="Import"?"bg-blue-100 text-blue-700":"bg-green-100 text-green-700"}`}>{q.type}</span></td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{q.from}</td>
                      <td className="px-4 py-3 text-gray-600">{q.qty}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{q.amount}</td>
                      <td className="px-4 py-3 text-xs">{statuses[q.status]}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{q.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "inquiries" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-5">My Inquiries</h3>
            {[
              {title:"China থেকে Mobile Accessories Import", date:"June 1, 2025", reply:"আপনার inquiry পেয়েছি। 24 ঘণ্টার মধ্যে quotation পাঠানো হবে।", status:"Replied"},
              {title:"USA-তে Garments Export", date:"May 20, 2025", reply:"Quotation পাঠানো হয়েছে। আপনার email চেক করুন।", status:"Completed"},
            ].map((inq,i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-5 mb-4 hover:border-gray-200 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 text-sm">{inq.title}</h4>
                  <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${inq.status==="Replied"?"bg-blue-100 text-blue-700":"bg-green-100 text-green-700"}`}>{inq.status}</span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{inq.date}</p>
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 italic">💬 {inq.reply}</div>
              </div>
            ))}
          </div>
        )}

        {tab === "profile" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <h3 className="font-bold text-gray-900 text-lg mb-6">My Profile</h3>
            <div className="flex items-center gap-5 mb-8 pb-6 border-b border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-full flex items-center justify-center text-white text-2xl font-bold">{(user?.name||"U")[0]}</div>
              <div>
                <div className="font-bold text-gray-900 text-lg">{user?.name}</div>
                <div className="text-gray-500 text-sm">{user?.email}</div>
                <span className="inline-block mt-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">👤 User</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {[{l:"Phone",v:user?.phone},{l:"Company",v:user?.company},{l:"Country",v:user?.country},{l:"Member Since",v:user?.joined}].map((f,i) => (
                <div key={i}><div className="text-xs text-gray-500 uppercase tracking-widest mb-1">{f.l}</div><div className="font-medium text-gray-900 bg-gray-50 px-4 py-2.5 rounded-xl text-sm">{f.v||"—"}</div></div>
              ))}
            </div>
            <button onClick={() => setPage("Profile")} className="mt-6 px-6 py-3 bg-gradient-to-r from-[#C8102E] to-[#A50D24] text-white font-bold rounded-xl hover:shadow-md transition-all">Edit Full Profile</button>
          </div>
        )}
      </div>
    </div>
  );
}
