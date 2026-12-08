import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

const myQuotes = [
  {
    id: "Q-001",
    product: "Mobile Accessories",
    type: "Import",
    from: "China",
    qty: "500 pcs",
    date: "2025-06-01",
    status: "processing",
    amount: "৳ 1,20,000",
  },
  {
    id: "Q-002",
    product: "Garments",
    type: "Export",
    from: "Bangladesh → USA",
    qty: "2000 pcs",
    date: "2025-05-20",
    status: "completed",
    amount: "৳ 4,50,000",
  },
  {
    id: "Q-003",
    product: "Leather Bag",
    type: "Export",
    from: "Bangladesh → UK",
    qty: "300 pcs",
    date: "2025-06-10",
    status: "pending",
    amount: "৳ 95,000",
  },
];

const statusStyle = {
  pending: "bg-yellow-900/30 text-yellow-400 border border-yellow-800/30",
  processing: "bg-blue-900/30 text-blue-400 border border-blue-800/30",
  completed: "bg-green-900/30 text-green-400 border border-green-800/30",
};

export default function UserDashboard({ user, setPage, setUser }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "quotes", label: "My Quotes" },
    { id: "inquiries", label: "Inquiries" },
    { id: "profile", label: "Profile" },
  ];

  const handleNavigate = (path, pageName) => {
    setPage(pageName);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#000000] pt-[72px] sm:pt-[80px]">
      <DashboardNavbar user={user} setUser={setUser} setPage={setPage} />

      <div className="bg-[#000000] border-b border-[#1A1A1A] px-3 sm:px-4 md:px-6 py-3 sm:py-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
            User Dashboard
          </p>
          <h1 className="text-white font-black text-lg sm:text-xl md:text-2xl">
            Welcome, {user?.name?.split(" ")[0] || "User"} 👋
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-1 scrollbar-hide">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                tab === t.id
                  ? "bg-[#C9A84C] text-black"
                  : "bg-[#0A0A0A] border border-[#262626] text-gray-300 hover:text-white hover:border-[#C9A84C]/20"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {[
                { label: "Total Quotes", value: "12", icon: "📋" },
                { label: "Active", value: "3", icon: "🚢" },
                { label: "Completed", value: "8", icon: "✅" },
                { label: "Pending", value: "1", icon: "⏳" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 hover:border-[#C9A84C]/20 transition-all text-center"
                >
                  <div className="text-xl sm:text-2xl mb-1 sm:mb-2">
                    {s.icon}
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#C9A84C]">
                    {s.value}
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs mt-0.5 sm:mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Quotes */}
            <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden mb-6 sm:mb-8">
              <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-[#1A1A1A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
                <h3 className="font-bold text-white text-sm sm:text-base">
                  Recent Quotes
                </h3>
                <button
                  onClick={() => setTab("quotes")}
                  className="text-[#C9A84C] text-[10px] sm:text-xs hover:underline"
                >
                  View all →
                </button>
              </div>

              {/* Mobile Card View */}
              <div className="block sm:hidden divide-y divide-[#1A1A1A]">
                {myQuotes.map((q, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 hover:bg-[#000000] transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-semibold text-sm">
                        {q.product}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {q.amount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-xs">
                        {q.id} · {q.from}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${statusStyle[q.status]}`}
                      >
                        {q.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#000000]">
                    <tr>
                      {["Product", "ID", "Route", "Amount", "Status"].map(
                        (h) => (
                          <th
                            key={h}
                            className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase"
                          >
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A1A1A]">
                    {myQuotes.map((q, i) => (
                      <tr key={i} className="hover:bg-[#000000] transition-all">
                        <td className="px-4 py-3 font-medium text-white text-sm">
                          {q.product}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">
                          {q.id}
                        </td>
                        <td className="px-4 py-3 text-gray-400 text-xs">
                          {q.from}
                        </td>
                        <td className="px-4 py-3 font-semibold text-white">
                          {q.amount}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-lg text-xs font-semibold ${statusStyle[q.status]}`}
                          >
                            {q.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                {
                  icon: "📦",
                  label: "New Import Quote",
                  action: () => handleNavigate("/quote", "Quote"),
                },
                {
                  icon: "✈️",
                  label: "New Export Quote",
                  action: () => handleNavigate("/quote", "Quote"),
                },
                {
                  icon: "📞",
                  label: "Contact Support",
                  action: () => handleNavigate("/contact", "Contact"),
                },
              ].map((a, i) => (
                <button
                  key={i}
                  onClick={a.action}
                  className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-center hover:border-[#C9A84C]/25 hover:-translate-y-0.5 transition-all"
                >
                  <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">
                    {a.icon}
                  </div>
                  <div className="text-white font-semibold text-xs sm:text-sm">
                    {a.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "quotes" && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-[#1A1A1A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
              <h3 className="font-bold text-white text-sm sm:text-base">
                My Quotes
              </h3>
              <button
                onClick={() => handleNavigate("/quote", "Quote")}
                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-black rounded-lg hover:bg-[#E8C97A] transition-all"
              >
                + New Quote
              </button>
            </div>

            {/* Mobile Card View */}
            <div className="block sm:hidden divide-y divide-[#1A1A1A]">
              {myQuotes.map((q, i) => (
                <div
                  key={i}
                  className="px-4 py-3 hover:bg-[#000000] transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-semibold text-sm">
                      {q.product}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${q.type === "Import" ? "bg-blue-900/30 text-blue-400" : "bg-green-900/30 text-green-400"}`}
                    >
                      {q.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>
                      {q.id} · {q.from}
                    </span>
                    <span>{q.qty}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-semibold text-white text-sm">
                      {q.amount}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${statusStyle[q.status]}`}
                    >
                      {q.status}
                    </span>
                  </div>
                  <div className="text-gray-500 text-[10px] mt-1">{q.date}</div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#000000]">
                  <tr>
                    {[
                      "ID",
                      "Product",
                      "Type",
                      "Route",
                      "Qty",
                      "Amount",
                      "Status",
                      "Date",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]">
                  {myQuotes.map((q, i) => (
                    <tr key={i} className="hover:bg-[#000000] transition-all">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">
                        {q.id}
                      </td>
                      <td className="px-4 py-3 font-medium text-white">
                        {q.product}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-semibold ${q.type === "Import" ? "bg-blue-900/30 text-blue-400" : "bg-green-900/30 text-green-400"}`}
                        >
                          {q.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {q.from}
                      </td>
                      <td className="px-4 py-3 text-gray-300">{q.qty}</td>
                      <td className="px-4 py-3 font-semibold text-white">
                        {q.amount}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-semibold ${statusStyle[q.status]}`}
                        >
                          {q.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        {q.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "inquiries" && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6">
            <h3 className="font-bold text-white text-sm sm:text-base mb-4 sm:mb-5">
              My Inquiries
            </h3>

            <div className="space-y-3 sm:space-y-4">
              {[
                {
                  title: "China থেকে Mobile Accessories Import",
                  date: "June 1, 2025",
                  reply:
                    "আপনার inquiry পেয়েছি। 24 ঘণ্টার মধ্যে quotation পাঠানো হবে।",
                  status: "Replied",
                },
                {
                  title: "USA-তে Garments Export",
                  date: "May 20, 2025",
                  reply: "Quotation পাঠানো হয়েছে। আপনার email চেক করুন।",
                  status: "Completed",
                },
              ].map((inq, i) => (
                <div
                  key={i}
                  className="border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-[#C9A84C]/20 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-2">
                    <h4 className="font-semibold text-white text-xs sm:text-sm">
                      {inq.title}
                    </h4>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] sm:text-xs font-semibold self-start sm:self-auto ${
                        inq.status === "Replied"
                          ? "bg-blue-900/30 text-blue-400"
                          : "bg-green-900/30 text-green-400"
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-500 mb-2 sm:mb-3">
                    {inq.date}
                  </p>
                  <div className="bg-[#000000] border border-[#1A1A1A] rounded-lg sm:rounded-xl p-3 sm:p-4 text-xs sm:text-sm text-gray-300 italic">
                    💬 {inq.reply}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "profile" && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 mb-6 sm:mb-8 pb-6 border-b border-[#262626]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] rounded-2xl flex items-center justify-center text-black text-2xl sm:text-3xl font-black flex-shrink-0">
                {(user?.name || "U")[0]}
              </div>
              <div className="text-center sm:text-left">
                <div className="font-black text-white text-lg sm:text-xl md:text-2xl">
                  {user?.name}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm">
                  {user?.email}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {[
                { label: "Phone", value: user?.phone || "—" },
                { label: "Company", value: user?.company || "—" },
                { label: "Country", value: user?.country || "—" },
                { label: "Joined", value: user?.joined || "—" },
              ].map((f, i) => (
                <div key={i}>
                  <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mb-1 sm:mb-2">
                    {f.label}
                  </div>
                  <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-[#000000] border border-[#1A1A1A] rounded-lg sm:rounded-xl text-xs sm:text-sm text-gray-300">
                    {f.value}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => handleNavigate("/profile", "Profile")}
              className="mt-5 sm:mt-6 md:mt-7 px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm w-full sm:w-auto text-center"
            >
              Edit Full Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
