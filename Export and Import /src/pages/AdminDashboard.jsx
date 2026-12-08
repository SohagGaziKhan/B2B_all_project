import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import DashboardNavbar from "../components/DashboardNavbar";
import { videoData } from "../data/data";

const revenueData = [
  { month: "Jan", revenue: 320000, quotes: 8 },
  { month: "Feb", revenue: 410000, quotes: 11 },
  { month: "Mar", revenue: 380000, quotes: 9 },
  { month: "Apr", revenue: 520000, quotes: 14 },
  { month: "May", revenue: 610000, quotes: 16 },
  { month: "Jun", revenue: 745000, quotes: 19 },
];

const typeBreakdown = [
  { name: "Import", value: 62, color: "#3B82F6" },
  { name: "Export", value: 38, color: "#22C55E" },
];

const allQuotes = [
  {
    id: "Q-001",
    user: "Rafiq Ahmed",
    product: "Mobile Accessories",
    type: "Import",
    country: "China",
    qty: "500 pcs",
    date: "2025-06-01",
    status: "processing",
    amount: "৳ 1,20,000",
    email: "rafiq@gmail.com",
  },
  {
    id: "Q-002",
    user: "Kamal Hossain",
    product: "Garments",
    type: "Export",
    country: "USA",
    qty: "2000 pcs",
    date: "2025-05-20",
    status: "completed",
    amount: "৳ 4,50,000",
    email: "kamal@mail.com",
  },
  {
    id: "Q-003",
    user: "Sarah Johnson",
    product: "Leather Bag",
    type: "Export",
    country: "UK",
    qty: "300 pcs",
    date: "2025-06-10",
    status: "pending",
    amount: "৳ 95,000",
    email: "sarah@gmail.com",
  },
  {
    id: "Q-004",
    user: "Ali Hassan",
    product: "Rice",
    type: "Export",
    country: "UAE",
    qty: "5 ton",
    date: "2025-06-08",
    status: "pending",
    amount: "৳ 2,10,000",
    email: "ali@mail.com",
  },
  {
    id: "Q-005",
    user: "Nadia Islam",
    product: "Electronics",
    type: "Import",
    country: "Japan",
    qty: "200 pcs",
    date: "2025-06-05",
    status: "processing",
    amount: "৳ 3,80,000",
    email: "nadia@bd.com",
  },
];

const allUsers = [
  {
    id: "U-001",
    name: "Rafiq Ahmed",
    email: "rafiq@gmail.com",
    country: "Bangladesh",
    joined: "Jan 2024",
    quotes: 4,
    status: "active",
  },
  {
    id: "U-002",
    name: "Kamal Hossain",
    email: "kamal@mail.com",
    country: "Bangladesh",
    joined: "Mar 2024",
    quotes: 2,
    status: "active",
  },
  {
    id: "U-003",
    name: "Sarah Johnson",
    email: "sarah@gmail.com",
    country: "USA",
    joined: "May 2024",
    quotes: 1,
    status: "active",
  },
  {
    id: "U-004",
    name: "Ali Hassan",
    email: "ali@mail.com",
    country: "UAE",
    joined: "Feb 2025",
    quotes: 3,
    status: "inactive",
  },
];

const allInquiries = [
  {
    id: "INQ-001",
    name: "Tanvir Ahmed",
    email: "tanvir@mail.com",
    subject: "China Import - Mobile Parts",
    message: "500 unit mobile accessories import korte chai China theke.",
    date: "June 10, 2025",
    status: "new",
  },
  {
    id: "INQ-002",
    name: "Fatema Begum",
    email: "fatema@mail.com",
    subject: "Garments Export to UK",
    message: "UK-te 1000 pcs garments export korte help lagbe.",
    date: "June 8, 2025",
    status: "replied",
  },
  {
    id: "INQ-003",
    name: "James Wilson",
    email: "james@uk.com",
    subject: "Jute Bag Export",
    message: "Jute bags exporting to Germany - need price list.",
    date: "June 5, 2025",
    status: "new",
  },
];

const showcaseProducts = [
  {
    name: "Garments & RMG",
    emoji: "👔",
    category: "Textile",
    price: "$3–8/pc",
    stock: "Available",
    orders: 124,
  },
  {
    name: "Jute Products",
    emoji: "🌿",
    category: "Eco Goods",
    price: "$2–5/pc",
    stock: "Available",
    orders: 89,
  },
  {
    name: "Leather Goods",
    emoji: "👜",
    category: "Fashion",
    price: "$15–40/pc",
    stock: "Limited",
    orders: 56,
  },
  {
    name: "Seafood",
    emoji: "🦐",
    category: "Food",
    price: "$5–12/kg",
    stock: "Seasonal",
    orders: 43,
  },
  {
    name: "Tea",
    emoji: "🍵",
    category: "Beverage",
    price: "$3–7/kg",
    stock: "Available",
    orders: 71,
  },
  {
    name: "Handicrafts",
    emoji: "🏺",
    category: "Art",
    price: "$10–50/pc",
    stock: "Available",
    orders: 38,
  },
];

const statusStyle = {
  pending: "bg-yellow-900/20 text-yellow-400 border border-yellow-800/20",
  processing: "bg-blue-900/20 text-blue-400 border border-blue-800/20",
  completed: "bg-green-900/20 text-green-400 border border-green-800/20",
  cancelled: "bg-red-900/20 text-red-400 border border-red-800/20",
  new: "bg-red-900/20 text-red-400 border border-red-800/20",
  replied: "bg-green-900/20 text-green-400 border border-green-800/20",
  active: "bg-green-900/20 text-green-400 border border-green-800/20",
  inactive: "bg-[#161616] text-gray-400 border border-[#262626]",
};

export default function AdminDashboard({ user, setPage, setUser }) {
  const [tab, setTab] = useState("overview");
  const [quotes, setQuotes] = useState(allQuotes);
  const [filter, setFilter] = useState("all");

  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(videoData.heroVideo);
  const [uploadStatus, setUploadStatus] = useState("");

  const tabs = [
    { id: "overview", label: "📊 Overview" },
    { id: "analytics", label: "📈 Analytics" },
    { id: "quotes", label: "📋 Quote Management" },
    { id: "users", label: "👥 User Management" },
    { id: "products", label: "🛍️ Product Showcase" },
    { id: "inquiries", label: "📩 Inquiry Management" },
    { id: "video", label: "🎬 Video Upload" },
  ];

  const filtered =
    filter === "all" ? quotes : quotes.filter((q) => q.status === filter);
  const updateStatus = (id, status) =>
    setQuotes(quotes.map((q) => (q.id === id ? { ...q, status } : q)));

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        setUploadStatus("❌ Video size must be less than 50MB");
        return;
      }
      if (!file.type.startsWith("video/")) {
        setUploadStatus("❌ Please upload a valid video file");
        return;
      }
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
      setUploadStatus("✅ Video ready to upload");
    }
  };

  const uploadVideo = () => {
    if (videoFile) {
      videoData.heroVideo = videoPreview;
      videoData.lastUpdated = new Date().toISOString();
      setUploadStatus(
        "✅ Video uploaded successfully! Users can now see it on Home Page.",
      );
      setVideoFile(null);
    } else {
      setUploadStatus("❌ Please select a video first");
    }
  };

  const removeVideo = () => {
    videoData.heroVideo = null;
    videoData.lastUpdated = null;
    setVideoPreview(null);
    setVideoFile(null);
    setUploadStatus("🗑️ Video removed from homepage");
  };

  return (
    <div className="min-h-screen bg-[#000000] pt-[72px] sm:pt-[80px]">
      <DashboardNavbar user={user} setUser={setUser} setPage={setPage} />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {[
                { label: "Total Users", value: allUsers.length, icon: "👥" },
                { label: "Total Quotes", value: allQuotes.length, icon: "📋" },
                {
                  label: "New Inquiries",
                  value: allInquiries.filter((i) => i.status === "new").length,
                  icon: "📩",
                },
                {
                  label: "Completed",
                  value: allQuotes.filter((q) => q.status === "completed")
                    .length,
                  icon: "✅",
                },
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
                  See all →
                </button>
              </div>

              {/* Mobile Card View */}
              <div className="block sm:hidden divide-y divide-[#1A1A1A]">
                {allQuotes.slice(0, 4).map((q, i) => (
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
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">{q.user}</span>
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${q.type === "Import" ? "bg-blue-900/20 text-blue-400" : "bg-green-900/20 text-green-400"}`}
                      >
                        {q.type}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-gray-500 text-[10px]">{q.id}</span>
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
                      {[
                        "ID",
                        "User",
                        "Product",
                        "Type",
                        "Amount",
                        "Status",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A1A1A]">
                    {allQuotes.slice(0, 4).map((q, i) => (
                      <tr key={i} className="hover:bg-[#000000] transition-all">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">
                          {q.id}
                        </td>
                        <td className="px-4 py-3 font-medium text-white">
                          {q.user}
                        </td>
                        <td className="px-4 py-3 text-gray-300">{q.product}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-lg text-xs font-semibold ${q.type === "Import" ? "bg-blue-900/20 text-blue-400" : "bg-green-900/20 text-green-400"}`}
                          >
                            {q.type}
                          </span>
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
          </div>
        )}

        {tab === "analytics" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: "Total Revenue (6mo)", value: "৳ 29.85L", icon: "💰" },
                { label: "Avg Monthly Growth", value: "+18.4%", icon: "📈" },
                { label: "Import : Export", value: "62 : 38", icon: "⚖️" },
                { label: "Avg Quote Value", value: "৳ 1.96L", icon: "💵" },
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

            <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6">
              <h3 className="font-bold text-white text-sm sm:text-base mb-1">
                Revenue Trend
              </h3>
              <p className="text-gray-500 text-[10px] sm:text-xs mb-4 sm:mb-5">
                Monthly revenue over the last 6 months (BDT)
              </p>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={revenueData}>
                  <CartesianGrid stroke="#1A1A1A" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#555"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#262626" }}
                  />
                  <YAxis
                    stroke="#555"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0A0A0A",
                      border: "1px solid #262626",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "#fff" }}
                    itemStyle={{ color: "#C9A84C" }}
                    formatter={(v) => [`৳ ${v.toLocaleString()}`, "Revenue"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#C9A84C"
                    strokeWidth={2.5}
                    dot={{ fill: "#C9A84C", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
              <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6">
                <h3 className="font-bold text-white text-sm sm:text-base mb-1">
                  Quote Volume
                </h3>
                <p className="text-gray-500 text-[10px] sm:text-xs mb-4">
                  Number of quotes per month
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={revenueData}>
                    <CartesianGrid stroke="#1A1A1A" vertical={false} />
                    <XAxis
                      dataKey="month"
                      stroke="#555"
                      fontSize={10}
                      tickLine={false}
                      axisLine={{ stroke: "#262626" }}
                    />
                    <YAxis
                      stroke="#555"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#0A0A0A",
                        border: "1px solid #262626",
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: "#fff" }}
                      itemStyle={{ color: "#C9A84C" }}
                    />
                    <Bar
                      dataKey="quotes"
                      fill="#C9A84C"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6">
                <h3 className="font-bold text-white text-sm sm:text-base mb-1">
                  Import vs Export Split
                </h3>
                <p className="text-gray-500 text-[10px] sm:text-xs mb-4">
                  Distribution of all quotes
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={typeBreakdown}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                    >
                      {typeBreakdown.map((entry, i) => (
                        <Cell
                          key={i}
                          fill={entry.color}
                          stroke="#0A0A0A"
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#0A0A0A",
                        border: "1px solid #262626",
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                      formatter={(v) => `${v}%`}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-2">
                  {typeBreakdown.map((t, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-400"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: t.color }}
                      />
                      {t.name} ({t.value}%)
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "quotes" && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-[#1A1A1A] flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-white text-sm sm:text-base">
                Quote Management
              </h3>
              <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                {["all", "pending", "processing", "completed"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-bold capitalize transition-all ${filter === f ? "bg-[#C9A84C] text-black" : "bg-[#161616] text-gray-400 hover:text-white border border-[#262626]"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Card View */}
            <div className="block sm:hidden divide-y divide-[#1A1A1A]">
              {filtered.map((q, i) => (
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
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{q.user}</span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${q.type === "Import" ? "bg-blue-900/20 text-blue-400" : "bg-green-900/20 text-green-400"}`}
                    >
                      {q.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-gray-500 text-[10px]">
                      {q.id} · {q.country}
                    </span>
                    <select
                      value={q.status}
                      onChange={(e) => updateStatus(q.id, e.target.value)}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold border-0 bg-transparent cursor-pointer ${statusStyle[q.status]}`}
                    >
                      {["pending", "processing", "completed", "cancelled"].map(
                        (s) => (
                          <option
                            key={s}
                            value={s}
                            className="bg-[#0A0A0A] text-white"
                          >
                            {s}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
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
                      "User",
                      "Product",
                      "Type",
                      "Country",
                      "Qty",
                      "Amount",
                      "Status",
                      "Action",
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
                  {filtered.map((q, i) => (
                    <tr key={i} className="hover:bg-[#000000] transition-all">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">
                        {q.id}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-white font-medium text-sm">
                          {q.user}
                        </div>
                        <div className="text-gray-500 text-xs">{q.email}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-300">{q.product}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-semibold ${q.type === "Import" ? "bg-blue-900/20 text-blue-400" : "bg-green-900/20 text-green-400"}`}
                        >
                          {q.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {q.country}
                      </td>
                      <td className="px-4 py-3 text-gray-300">{q.qty}</td>
                      <td className="px-4 py-3 font-semibold text-white">
                        {q.amount}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={q.status}
                          onChange={(e) => updateStatus(q.id, e.target.value)}
                          className={`px-2 py-1 rounded-lg text-xs font-semibold border-0 bg-transparent cursor-pointer ${statusStyle[q.status]}`}
                        >
                          {[
                            "pending",
                            "processing",
                            "completed",
                            "cancelled",
                          ].map((s) => (
                            <option
                              key={s}
                              value={s}
                              className="bg-[#0A0A0A] text-white"
                            >
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button className="px-3 py-1 bg-[#161616] border border-[#262626] text-gray-300 rounded-lg text-xs hover:border-[#C9A84C]/30 hover:text-white transition-all">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "users" && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-[#1A1A1A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
              <h3 className="font-bold text-white text-sm sm:text-base">
                User Management
              </h3>
              <input
                placeholder="Search users..."
                className="w-full sm:w-auto px-3 py-1.5 bg-[#000000] border border-[#262626] rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/30"
              />
            </div>

            {/* Mobile Card View */}
            <div className="block sm:hidden divide-y divide-[#1A1A1A]">
              {allUsers.map((u, i) => (
                <div
                  key={i}
                  className="px-4 py-3 hover:bg-[#000000] transition-all"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C] font-bold text-xs">
                      {u.name[0]}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">
                        {u.name}
                      </div>
                      <div className="text-gray-500 text-[10px]">{u.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">
                      {u.country} · {u.joined}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${statusStyle[u.status]}`}
                    >
                      {u.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[#C9A84C] font-bold text-xs">
                      {u.quotes} quotes
                    </span>
                    <div className="flex gap-1">
                      <button className="px-2 py-0.5 bg-[#161616] text-gray-300 rounded-lg text-[10px] hover:text-white transition-all">
                        View
                      </button>
                      <button className="px-2 py-0.5 bg-red-900/20 text-red-400 rounded-lg text-[10px] hover:bg-red-900/30 transition-all">
                        Block
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#000000]">
                  <tr>
                    {[
                      "User",
                      "Email",
                      "Country",
                      "Joined",
                      "Quotes",
                      "Status",
                      "Action",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]">
                  {allUsers.map((u, i) => (
                    <tr key={i} className="hover:bg-[#000000] transition-all">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-xl flex items-center justify-center text-[#C9A84C] font-bold text-xs">
                            {u.name[0]}
                          </div>
                          <div>
                            <div className="text-white font-medium text-sm">
                              {u.name}
                            </div>
                            <div className="text-gray-500 text-xs">{u.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {u.email}
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {u.country}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {u.joined}
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-[#C9A84C]">
                        {u.quotes}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-semibold ${statusStyle[u.status]}`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button className="px-2 py-1 bg-[#161616] text-gray-300 rounded-lg text-xs hover:border hover:border-[#C9A84C]/20 hover:text-white transition-all">
                            View
                          </button>
                          <button className="px-2 py-1 bg-red-900/20 text-red-400 rounded-lg text-xs hover:bg-red-900/30 transition-all">
                            Block
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "products" && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
              <h3 className="font-bold text-white text-base sm:text-lg">
                Product Showcase
              </h3>
              <button className="px-4 py-2 bg-[#C9A84C] text-black text-xs sm:text-sm font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all w-full sm:w-auto text-center">
                + Add Product
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {showcaseProducts.map((p, i) => (
                <div
                  key={i}
                  className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:border-[#C9A84C]/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className="text-3xl sm:text-4xl">{p.emoji}</div>
                    <span
                      className={`px-2 py-1 rounded-lg text-[10px] sm:text-xs font-semibold ${p.stock === "Available" ? "bg-green-900/20 text-green-400" : p.stock === "Limited" ? "bg-yellow-900/20 text-yellow-400" : "bg-[#161616] text-gray-400"}`}
                    >
                      {p.stock}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm sm:text-base mb-0.5">
                    {p.name}
                  </h4>
                  <p className="text-gray-500 text-[10px] sm:text-xs mb-3 sm:mb-4">
                    {p.category}
                  </p>
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <span className="font-bold text-[#C9A84C] text-xs sm:text-sm">
                      {p.price}
                    </span>
                    <span className="text-gray-500 text-[10px] sm:text-xs">
                      {p.orders} orders
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] text-gray-300 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold hover:border-[#C9A84C]/20 hover:text-white transition-all">
                      ✏️ Edit
                    </button>
                    <button className="flex-1 py-1.5 sm:py-2 bg-red-900/20 text-red-400 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold hover:bg-red-900/30 transition-all">
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "inquiries" && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
              <h3 className="font-bold text-white text-base sm:text-lg">
                Inquiry Management
              </h3>
              <span className="px-3 py-1 bg-red-900/20 text-red-400 border border-red-800/20 text-[10px] sm:text-xs font-bold rounded-lg self-start sm:self-auto">
                {allInquiries.filter((i) => i.status === "new").length} New
              </span>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {allInquiries.map((inq, i) => {
                const [open, setOpen] = useState(false);
                const [reply, setReply] = useState("");
                return (
                  <div
                    key={i}
                    className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/15 transition-all"
                  >
                    <div className="p-4 sm:p-5 md:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-xl flex items-center justify-center text-[#C9A84C] font-bold text-xs sm:text-sm flex-shrink-0">
                          {inq.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-bold text-white text-sm sm:text-base">
                              {inq.name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-lg text-[10px] sm:text-xs font-semibold ${statusStyle[inq.status]}`}
                            >
                              {inq.status}
                            </span>
                          </div>
                          <div className="text-gray-500 text-[10px] sm:text-xs">
                            {inq.email} · {inq.date}
                          </div>
                          <div className="font-semibold text-gray-300 text-xs sm:text-sm mt-1">
                            {inq.subject}
                          </div>
                        </div>
                        <span className="font-mono text-[10px] sm:text-xs text-gray-600 self-start">
                          {inq.id}
                        </span>
                      </div>
                      <div className="bg-[#000000] border border-[#1A1A1A] rounded-lg sm:rounded-xl p-3 sm:p-4 text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4">
                        {inq.message}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setOpen(!open)}
                          className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-black rounded-lg hover:bg-[#E8C97A] transition-all"
                        >
                          {open ? "Cancel" : "💬 Reply"}
                        </button>
                        <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-green-900/20 text-green-400 text-[10px] sm:text-xs font-bold rounded-lg hover:bg-green-900/30 transition-all">
                          ✓ Resolved
                        </button>
                        <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-900/20 text-red-400 text-[10px] sm:text-xs font-bold rounded-lg hover:bg-red-900/30 transition-all">
                          🗑️ Delete
                        </button>
                      </div>
                      {open && (
                        <div className="mt-4 pt-4 border-t border-[#1A1A1A]">
                          <textarea
                            value={reply}
                            onChange={(e) => setReply(e.target.value)}
                            rows={3}
                            placeholder="Type your reply..."
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/40 resize-none mb-2 sm:mb-3"
                          />
                          <button className="px-4 sm:px-6 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-black rounded-lg hover:bg-[#E8C97A] transition-all">
                            Send Reply →
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "video" && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
              <div className="text-3xl sm:text-4xl">🎬</div>
              <div>
                <h3 className="text-white font-bold text-lg sm:text-xl">
                  Hero Section Video
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm">
                  এই ভিডিও Home Page এর Hero Section এ দেখাবে
                </p>
              </div>
            </div>

            <div className="mb-5 sm:mb-6">
              <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-2 sm:mb-3">
                Current Video
              </p>
              {videoPreview ? (
                <div className="relative aspect-video max-w-2xl rounded-lg sm:rounded-xl overflow-hidden border border-[#C9A84C]/20">
                  <video className="w-full h-full object-cover" controls>
                    <source src={videoPreview} type="video/mp4" />
                  </video>
                  <button
                    onClick={removeVideo}
                    className="absolute top-2 sm:top-3 right-2 sm:right-3 px-2 sm:px-3 py-1 sm:py-1.5 bg-red-600/80 text-white text-[10px] sm:text-xs font-bold rounded-lg hover:bg-red-600 transition-all"
                  >
                    ✕ Remove
                  </button>
                </div>
              ) : (
                <div className="max-w-2xl bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl p-6 sm:p-8 text-center">
                  <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">🎬</div>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    No video uploaded yet
                  </p>
                  <p className="text-gray-500 text-[10px] sm:text-xs mt-1">
                    Upload a video to show on homepage hero section
                  </p>
                </div>
              )}
              {videoData.lastUpdated && (
                <p className="text-gray-500 text-[10px] sm:text-xs mt-2">
                  Last updated:{" "}
                  {new Date(videoData.lastUpdated).toLocaleString()}
                </p>
              )}
            </div>

            {/* Upload Section */}
            <div className="border-t border-[#1A1A1A] pt-5 sm:pt-6">
              <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">
                Upload New Video
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-start sm:items-center">
                <label className="px-4 sm:px-6 py-2.5 sm:py-3 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer hover:border-[#C9A84C]/30 transition-all text-center">
                  Choose Video File
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </label>
                {videoFile && (
                  <span className="text-gray-400 text-[10px] sm:text-sm">
                    {videoFile.name} (
                    {(videoFile.size / 1024 / 1024).toFixed(1)} MB)
                  </span>
                )}
                <button
                  onClick={uploadVideo}
                  className="px-5 sm:px-8 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm w-full sm:w-auto text-center"
                >
                  Upload Video
                </button>
              </div>
              {uploadStatus && (
                <p
                  className={`mt-2 sm:mt-3 text-[10px] sm:text-sm ${uploadStatus.includes("✅") ? "text-green-400" : uploadStatus.includes("❌") ? "text-red-400" : "text-[#C9A84C]"}`}
                >
                  {uploadStatus}
                </p>
              )}
              <div className="mt-3 sm:mt-4 bg-[#000000] border border-[#1A1A1A] rounded-lg sm:rounded-xl p-3 sm:p-4">
                <p className="text-gray-500 text-[10px] sm:text-xs">
                  ⚠️ Supported formats: MP4, WebM, OGG • Max size: 50MB •
                  Recommended resolution: 16:9 (1280x720)
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
