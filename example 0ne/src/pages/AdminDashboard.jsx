import { useState } from "react";

const allQuotes = [
  { id:"Q-001", user:"Rafiq Ahmed", product:"Mobile Accessories", type:"Import", country:"China", qty:"500 pcs", date:"2025-06-01", status:"processing", amount:"৳ 1,20,000", email:"rafiq@gmail.com" },
  { id:"Q-002", user:"Kamal Hossain", product:"Garments", type:"Export", country:"USA", qty:"2000 pcs", date:"2025-05-20", status:"completed", amount:"৳ 4,50,000", email:"kamal@mail.com" },
  { id:"Q-003", user:"Sarah Johnson", product:"Leather Bag", type:"Export", country:"UK", qty:"300 pcs", date:"2025-06-10", status:"pending", amount:"৳ 95,000", email:"sarah@gmail.com" },
  { id:"Q-004", user:"Ali Hassan", product:"Rice", type:"Export", country:"UAE", qty:"5 ton", date:"2025-06-08", status:"pending", amount:"৳ 2,10,000", email:"ali@mail.com" },
  { id:"Q-005", user:"Nadia Islam", product:"Electronics", type:"Import", country:"Japan", qty:"200 pcs", date:"2025-06-05", status:"processing", amount:"৳ 3,80,000", email:"nadia@bd.com" },
];

const allUsers = [
  { id:"U-001", name:"Rafiq Ahmed", email:"rafiq@gmail.com", role:"user", country:"Bangladesh", joined:"Jan 2024", quotes:4, status:"active" },
  { id:"U-002", name:"Kamal Hossain", email:"kamal@mail.com", role:"user", country:"Bangladesh", joined:"Mar 2024", quotes:2, status:"active" },
  { id:"U-003", name:"Sarah Johnson", email:"sarah@gmail.com", role:"user", country:"USA", joined:"May 2024", quotes:1, status:"active" },
  { id:"U-004", name:"Ali Hassan", email:"ali@mail.com", role:"user", country:"UAE", joined:"Feb 2025", quotes:3, status:"inactive" },
];

const allInquiries = [
  { id:"INQ-001", name:"Tanvir Ahmed", email:"tanvir@mail.com", subject:"China Import - Mobile Parts", message:"500 unit mobile accessories import korte chai China theke.", date:"June 10, 2025", status:"new" },
  { id:"INQ-002", name:"Fatema Begum", email:"fatema@mail.com", subject:"Garments Export to UK", message:"UK-te 1000 pcs garments export korte help lagbe.", date:"June 8, 2025", status:"replied" },
  { id:"INQ-003", name:"James Wilson", email:"james@uk.com", subject:"Jute Bag Export", message:"Jute bags exporting to Germany - need price list.", date:"June 5, 2025", status:"new" },
];

const showcaseProducts = [
  { name:"Garments & RMG", emoji:"👔", category:"Textile", price:"$3–8/pc", stock:"Available", orders:124 },
  { name:"Jute Products", emoji:"🌿", category:"Eco Goods", price:"$2–5/pc", stock:"Available", orders:89 },
  { name:"Leather Goods", emoji:"👜", category:"Fashion", price:"$15–40/pc", stock:"Limited", orders:56 },
  { name:"Seafood", emoji:"🦐", category:"Food", price:"$5–12/kg", stock:"Seasonal", orders:43 },
  { name:"Tea", emoji:"🍵", category:"Beverage", price:"$3–7/kg", stock:"Available", orders:71 },
  { name:"Handicrafts", emoji:"🏺", category:"Art", price:"$10–50/pc", stock:"Available", orders:38 },
];

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  new: "bg-red-100 text-red-700",
  replied: "bg-green-100 text-green-700",
  active: "bg-green-100 text-green-700",
  inactive: "bg-gray-100 text-gray-600",
};

export default function AdminDashboard({ user, setPage, setUser }) {
  const [tab, setTab] = useState("overview");
  const [quotes, setQuotes] = useState(allQuotes);
  const [quoteFilter, setQuoteFilter] = useState("all");

  const tabs = [
    { id:"overview", label:"📊 Overview" },
    { id:"quotes", label:"📋 Quote Management" },
    { id:"users", label:"👥 User Management" },
    { id:"products", label:"🛍️ Product Showcase" },
    { id:"inquiries", label:"📩 Inquiry Management" },
  ];

  const filteredQuotes = quoteFilter === "all" ? quotes : quotes.filter(q => q.status === quoteFilter);

  const updateQuoteStatus = (id, status) => {
    setQuotes(quotes.map(q => q.id === id ? {...q, status} : q));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#006A4E] to-[#C8102E] rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <span className="font-bold text-gray-900 text-sm">BD Global Trade</span>
            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-lg">ADMIN</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-gray-900">{user?.name}</div>
              <div className="text-xs text-gray-500">{user?.email}</div>
            </div>
            <button onClick={() => { setUser(null); setPage("Home"); }}
              className="px-3 py-1.5 bg-gray-100 rounded-lg text-xs text-gray-600 font-medium hover:bg-gray-200">
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      <div className="pt-14 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${tab===t.id?"bg-[#C8102E] text-white shadow-sm":"bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                {label:"Total Users", value:allUsers.length, icon:"👥", color:"bg-blue-50 border-blue-100"},
                {label:"Total Quotes", value:allQuotes.length, icon:"📋", color:"bg-red-50 border-red-100"},
                {label:"New Inquiries", value:allInquiries.filter(i=>i.status==="new").length, icon:"📩", color:"bg-yellow-50 border-yellow-100"},
                {label:"Completed Orders", value:allQuotes.filter(q=>q.status==="completed").length, icon:"✅", color:"bg-green-50 border-green-100"},
              ].map((s,i) => (
                <div key={i} className={`${s.color} border rounded-2xl p-5`}>
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="text-2xl font-extrabold text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            {/* Recent quotes table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Recent Quotes</h3>
                <button onClick={() => setTab("quotes")} className="text-[#C8102E] text-sm hover:underline">সব দেখুন →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50"><tr>{["ID","User","Product","Type","Amount","Status"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-50">
                    {allQuotes.slice(0,4).map((q,i)=>(
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{q.id}</td>
                        <td className="px-4 py-3 font-medium text-gray-900">{q.user}</td>
                        <td className="px-4 py-3 text-gray-600">{q.product}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${q.type==="Import"?"bg-blue-100 text-blue-700":"bg-green-100 text-green-700"}`}>{q.type}</span></td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{q.amount}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${statusColors[q.status]}`}>{q.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Inquiries preview */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">New Inquiries</h3>
                <button onClick={() => setTab("inquiries")} className="text-[#C8102E] text-sm hover:underline">সব দেখুন →</button>
              </div>
              {allInquiries.filter(i=>i.status==="new").map((inq,i)=>(
                <div key={i} className="flex items-center gap-4 p-4 bg-red-50 border border-red-100 rounded-xl mb-3">
                  <div className="w-10 h-10 bg-[#C8102E] rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{inq.name[0]}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-sm">{inq.name}</div>
                    <div className="text-xs text-gray-500">{inq.subject} · {inq.date}</div>
                  </div>
                  <button onClick={() => setTab("inquiries")} className="px-3 py-1.5 bg-[#C8102E] text-white text-xs font-semibold rounded-lg">Reply</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── QUOTE MANAGEMENT ── */}
        {tab === "quotes" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-gray-900">Quote Management</h3>
              <div className="flex gap-2 flex-wrap">
                {["all","pending","processing","completed"].map(f => (
                  <button key={f} onClick={() => setQuoteFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${quoteFilter===f?"bg-[#C8102E] text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr>{["ID","User","Product","Type","Country","Qty","Amount","Status","Action"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredQuotes.map((q,i)=>(
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{q.id}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{q.user}</div>
                        <div className="text-xs text-gray-500">{q.email}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{q.product}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${q.type==="Import"?"bg-blue-100 text-blue-700":"bg-green-100 text-green-700"}`}>{q.type}</span></td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{q.country}</td>
                      <td className="px-4 py-3 text-gray-600">{q.qty}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{q.amount}</td>
                      <td className="px-4 py-3">
                        <select value={q.status} onChange={e => updateQuoteStatus(q.id, e.target.value)}
                          className={`px-2 py-1 rounded-lg text-xs font-semibold border-0 cursor-pointer ${statusColors[q.status]}`}>
                          {["pending","processing","completed","cancelled"].map(s=><option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs hover:bg-gray-200 font-medium">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── USER MANAGEMENT ── */}
        {tab === "users" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">User Management</h3>
              <div className="flex gap-2">
                <input placeholder="Search users..." className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm focus:outline-none" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr>{["User","Email","Country","Joined","Quotes","Status","Action"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {allUsers.map((u,i)=>(
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name[0]}</div>
                          <div>
                            <div className="font-medium text-gray-900">{u.name}</div>
                            <div className="text-xs text-gray-500">{u.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{u.email}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{u.country}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{u.joined}</td>
                      <td className="px-4 py-3 text-center font-semibold text-gray-900">{u.quotes}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${statusColors[u.status]}`}>{u.status}</span></td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200">View</button>
                          <button className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200">Block</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── PRODUCT SHOWCASE ── */}
        {tab === "products" && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900 text-lg">Product Showcase Management</h3>
              <button className="px-4 py-2 bg-[#C8102E] text-white text-sm font-bold rounded-xl hover:bg-[#A50D24] transition-all">+ Add Product</button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {showcaseProducts.map((p,i)=>(
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{p.emoji}</div>
                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${p.stock==="Available"?"bg-green-100 text-green-700":p.stock==="Limited"?"bg-yellow-100 text-yellow-700":"bg-gray-100 text-gray-600"}`}>{p.stock}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{p.name}</h4>
                  <p className="text-xs text-gray-500 mb-3">{p.category}</p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="font-semibold text-gray-900">{p.price}</span>
                    <span className="text-gray-500 text-xs">{p.orders} orders</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-semibold hover:bg-gray-200 transition-all">✏️ Edit</button>
                    <button className="flex-1 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-semibold hover:bg-red-100 transition-all">🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── INQUIRY MANAGEMENT ── */}
        {tab === "inquiries" && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900 text-lg">Inquiry Management</h3>
              <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg">{allInquiries.filter(i=>i.status==="new").length} New</span>
            </div>
            <div className="space-y-4">
              {allInquiries.map((inq,i)=>{
                const [replying, setReplying] = useState(false);
                const [reply, setReply] = useState("");
                return (
                  <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#C8102E] to-[#006A4E] rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{inq.name[0]}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-gray-900">{inq.name}</span>
                            <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${statusColors[inq.status]}`}>{inq.status}</span>
                          </div>
                          <div className="text-xs text-gray-500">{inq.email} · {inq.date}</div>
                          <div className="font-semibold text-gray-800 text-sm mt-1">{inq.subject}</div>
                        </div>
                        <span className="text-xs text-gray-500 font-mono">{inq.id}</span>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 mb-4">{inq.message}</div>
                      <div className="flex gap-2">
                        <button onClick={() => setReplying(!replying)} className="px-4 py-2 bg-[#C8102E] text-white text-xs font-bold rounded-lg hover:bg-[#A50D24] transition-all">
                          {replying ? "Cancel" : "💬 Reply"}
                        </button>
                        <button className="px-4 py-2 bg-green-100 text-green-700 text-xs font-bold rounded-lg hover:bg-green-200 transition-all">✓ Mark Resolved</button>
                        <button className="px-4 py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded-lg hover:bg-gray-200 transition-all">🗑️ Delete</button>
                      </div>
                      {replying && (
                        <div className="mt-4 border-t border-gray-100 pt-4">
                          <textarea value={reply} onChange={e => setReply(e.target.value)} rows={3}
                            placeholder="আপনার reply লিখুন..."
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 resize-none mb-3" />
                          <button className="px-6 py-2 bg-[#006A4E] text-white text-xs font-bold rounded-lg hover:bg-[#005038] transition-all">Send Reply →</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
