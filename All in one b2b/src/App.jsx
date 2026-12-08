import { useState, createContext, useContext, useEffect } from "react";

// ─── CONTEXTS ───────────────────────────────────────────────────────────────
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

const ThemeContext = createContext(null);
const useTheme = () => useContext(ThemeContext);

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const MOCK_ORDERS = [
  { id: "ORD-2841", product: "Industrial Valve Sets", qty: 500, status: "In Transit", date: "2026-06-08", value: "$14,200", buyer: "Dhaka Steel Ltd.", origin: "China", dest: "Bangladesh" },
  { id: "ORD-2840", product: "Cotton Yarn (Grade A)", qty: 2000, status: "Delivered", date: "2026-06-05", value: "$31,500", buyer: "Textile Corp BD", origin: "India", dest: "Bangladesh" },
  { id: "ORD-2839", product: "Electronic Components", qty: 1200, status: "Processing", date: "2026-06-03", value: "$8,750", buyer: "TechBridge Ltd.", origin: "South Korea", dest: "Bangladesh" },
  { id: "ORD-2838", product: "Palm Oil (Refined)", qty: 800, status: "Customs", date: "2026-05-29", value: "$22,400", buyer: "FoodPack Industries", origin: "Malaysia", dest: "Bangladesh" },
  { id: "ORD-2837", product: "Machinery Parts", qty: 150, status: "Delivered", date: "2026-05-24", value: "$45,600", buyer: "Heavy Works BD", origin: "Germany", dest: "Bangladesh" },
];

const MOCK_PRODUCTS = [
  { id: "PRD-001", name: "Industrial Valve Sets", category: "Machinery", stock: 320, price: "$28.40", origin: "China", status: "Active" },
  { id: "PRD-002", name: "Cotton Yarn Grade A", category: "Textiles", stock: 5600, price: "$15.75", origin: "India", status: "Active" },
  { id: "PRD-003", name: "Electronic Components Kit", category: "Electronics", stock: 890, price: "$7.29", origin: "South Korea", status: "Low Stock" },
  { id: "PRD-004", name: "Refined Palm Oil (Drum)", category: "Food & Agri", stock: 0, price: "$28.00", origin: "Malaysia", status: "Out of Stock" },
  { id: "PRD-005", name: "CNC Machinery Parts", category: "Machinery", stock: 45, price: "$304.00", origin: "Germany", status: "Active" },
  { id: "PRD-006", name: "Pharmaceutical Raw Materials", category: "Healthcare", stock: 200, price: "$112.50", origin: "Switzerland", status: "Active" },
];

const MOCK_SHIPMENTS = [
  { id: "SHP-1041", orderId: "ORD-2841", carrier: "Evergreen Line", vessel: "Ever Golden", from: "Shanghai, CN", to: "Chittagong, BD", eta: "Jun 18, 2026", progress: 65, status: "At Sea" },
  { id: "SHP-1040", orderId: "ORD-2839", carrier: "Maersk", vessel: "Maersk Busan", from: "Busan, KR", to: "Chittagong, BD", eta: "Jun 14, 2026", progress: 80, status: "Near Port" },
  { id: "SHP-1038", orderId: "ORD-2838", carrier: "CMA CGM", vessel: "CMA Jade", from: "Port Klang, MY", to: "Chittagong, BD", eta: "Jun 12, 2026", progress: 90, status: "Customs" },
];

const MOCK_TICKETS = [
  { id: "TKT-501", subject: "Customs clearance delay for ORD-2838", priority: "High", status: "Open", date: "Jun 09, 2026" },
  { id: "TKT-499", subject: "Wrong quantity shipped in ORD-2835", priority: "Medium", status: "In Progress", date: "Jun 06, 2026" },
  { id: "TKT-495", subject: "Request for bulk pricing on cotton yarn", priority: "Low", status: "Resolved", date: "May 30, 2026" },
];

const MOCK_SUPPLIERS = [
  { id: "SUP-001", name: "Guangzhou Industrial Co.", country: "China", flag: "🇨🇳", category: "Machinery", rating: 4.8, orders: 24, status: "Verified", contact: "Mr. Chen Wei", email: "chen@guangzhou-ind.cn" },
  { id: "SUP-002", name: "Rajasthan Textiles Pvt.", country: "India", flag: "🇮🇳", category: "Textiles", rating: 4.6, orders: 38, status: "Verified", contact: "Rahul Sharma", email: "rahul@rajtex.in" },
  { id: "SUP-003", name: "Busan Electronics Ltd.", country: "South Korea", flag: "🇰🇷", category: "Electronics", rating: 4.9, orders: 15, status: "Verified", contact: "Park Ji-won", email: "jwpark@busanelec.kr" },
  { id: "SUP-004", name: "Klang Commodities Sdn.", country: "Malaysia", flag: "🇲🇾", category: "Food & Agri", rating: 4.3, orders: 12, status: "Pending", contact: "Ahmad Fauzi", email: "fauzi@klangcomm.my" },
  { id: "SUP-005", name: "Bayern Maschinenbau GmbH", country: "Germany", flag: "🇩🇪", category: "Machinery", rating: 5.0, orders: 8, status: "Verified", contact: "Klaus Müller", email: "k.muller@bayernmb.de" },
  { id: "SUP-006", name: "Zurich Pharma AG", country: "Switzerland", flag: "🇨🇭", category: "Healthcare", rating: 4.7, orders: 6, status: "Verified", contact: "Eva Huber", email: "e.huber@zurichpharma.ch" },
];

const MOCK_INVOICES = [
  { id: "INV-3041", orderId: "ORD-2841", supplier: "Guangzhou Industrial Co.", amount: "$14,200", issued: "Jun 08, 2026", due: "Jul 08, 2026", status: "Unpaid" },
  { id: "INV-3040", orderId: "ORD-2840", supplier: "Rajasthan Textiles Pvt.", amount: "$31,500", issued: "Jun 05, 2026", due: "Jul 05, 2026", status: "Paid" },
  { id: "INV-3039", orderId: "ORD-2839", supplier: "Busan Electronics Ltd.", amount: "$8,750", issued: "Jun 03, 2026", due: "Jul 03, 2026", status: "Overdue" },
  { id: "INV-3038", orderId: "ORD-2838", supplier: "Klang Commodities Sdn.", amount: "$22,400", issued: "May 29, 2026", due: "Jun 29, 2026", status: "Paid" },
  { id: "INV-3037", orderId: "ORD-2837", supplier: "Bayern Maschinenbau GmbH", amount: "$45,600", issued: "May 24, 2026", due: "Jun 24, 2026", status: "Paid" },
];

const MONTHLY_REVENUE = [
  { month: "Jan", import: 82000, export: 41000 },
  { month: "Feb", import: 95000, export: 53000 },
  { month: "Mar", import: 110000, export: 48000 },
  { month: "Apr", import: 88000, export: 62000 },
  { month: "May", import: 134000, export: 71000 },
  { month: "Jun", import: 122000, export: 58000 },
];

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const colors = {
  navy: "#0D1F3C",
  navyLight: "#162d54",
  accent: "#0EA5E9",
  accentDark: "#0284C7",
  emerald: "#10B981",
  amber: "#F59E0B",
  rose: "#F43F5E",
  slate50: "#F8FAFC",
  slate100: "#F1F5F9",
  slate200: "#E2E8F0",
  slate400: "#94A3B8",
  slate600: "#475569",
  slate800: "#1E293B",
  white: "#FFFFFF",
};

// ─── UTILITY COMPONENTS ──────────────────────────────────────────────────────
const Badge = ({ status }) => {
  const map = {
    "Active": { bg: "#D1FAE5", color: "#065F46" },
    "Delivered": { bg: "#D1FAE5", color: "#065F46" },
    "Resolved": { bg: "#D1FAE5", color: "#065F46" },
    "In Transit": { bg: "#DBEAFE", color: "#1E40AF" },
    "Processing": { bg: "#EDE9FE", color: "#5B21B6" },
    "Near Port": { bg: "#EDE9FE", color: "#5B21B6" },
    "At Sea": { bg: "#DBEAFE", color: "#1E40AF" },
    "Customs": { bg: "#FEF3C7", color: "#92400E" },
    "Low Stock": { bg: "#FEF3C7", color: "#92400E" },
    "In Progress": { bg: "#FEF3C7", color: "#92400E" },
    "Open": { bg: "#FEE2E2", color: "#991B1B" },
    "High": { bg: "#FEE2E2", color: "#991B1B" },
    "Out of Stock": { bg: "#FEE2E2", color: "#991B1B" },
    "Medium": { bg: "#FEF3C7", color: "#92400E" },
    "Low": { bg: "#D1FAE5", color: "#065F46" },
    "Verified": { bg: "#D1FAE5", color: "#065F46" },
    "Paid": { bg: "#D1FAE5", color: "#065F46" },
    "Unpaid": { bg: "#FEF3C7", color: "#92400E" },
    "Overdue": { bg: "#FEE2E2", color: "#991B1B" },
    "Pending": { bg: "#FEF3C7", color: "#92400E" },
  };
  const s = map[status] || { bg: "#F1F5F9", color: "#475569" };
  return (
    <span style={{
      background: s.bg, color: s.color, padding: "2px 10px",
      borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap"
    }}>{status}</span>
  );
};

const Card = ({ children, style = {} }) => (
  <div style={{
    background: colors.white, borderRadius: 14, border: `1px solid ${colors.slate200}`,
    padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", ...style
  }}>{children}</div>
);

const StatCard = ({ label, value, change, icon, accent }) => (
  <Card style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <span style={{ fontSize: 13, color: colors.slate600, fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 22, background: accent + "18", padding: "6px 10px", borderRadius: 10 }}>{icon}</span>
    </div>
    <div style={{ fontSize: 26, fontWeight: 700, color: colors.navy }}>{value}</div>
    <div style={{ fontSize: 12, color: change > 0 ? colors.emerald : colors.rose, fontWeight: 600 }}>
      {change > 0 ? "▲" : "▼"} {Math.abs(change)}% vs last month
    </div>
  </Card>
);

const Input = ({ label, type = "text", value, onChange, placeholder, icon }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800 }}>{label}</label>}
    <div style={{ position: "relative" }}>
      {icon && <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16, opacity: 0.5 }}>{icon}</span>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{
          width: "100%", padding: icon ? "10px 14px 10px 38px" : "10px 14px",
          border: `1.5px solid ${colors.slate200}`, borderRadius: 8,
          fontSize: 14, outline: "none", background: colors.white,
          color: colors.slate800, boxSizing: "border-box",
          transition: "border-color 0.2s",
        }}
        onFocus={e => e.target.style.borderColor = colors.accent}
        onBlur={e => e.target.style.borderColor = colors.slate200}
      />
    </div>
  </div>
);

const Btn = ({ children, onClick, variant = "primary", style = {}, disabled }) => {
  const base = {
    padding: "10px 20px", borderRadius: 8, fontWeight: 600, fontSize: 14,
    cursor: disabled ? "not-allowed" : "pointer", border: "none", transition: "all 0.2s",
    display: "inline-flex", alignItems: "center", gap: 6, opacity: disabled ? 0.6 : 1, ...style
  };
  const variants = {
    primary: { background: colors.accent, color: colors.white },
    secondary: { background: colors.slate100, color: colors.slate800 },
    danger: { background: colors.rose, color: colors.white },
    ghost: { background: "transparent", color: colors.accent, border: `1.5px solid ${colors.accent}` },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>{children}</button>;
};

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage, user, onLogout, sidebarOpen, setSidebarOpen }) => (
  <nav style={{
    position: "fixed", top: 0, left: 0, right: 0, height: 60, zIndex: 100,
    background: colors.navy, display: "flex", alignItems: "center",
    padding: "0 20px", gap: 16, boxShadow: "0 2px 10px rgba(0,0,0,0.18)"
  }}>
    <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", color: "white", fontSize: 20, cursor: "pointer", padding: 4 }}>☰</button>
    <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
      <div style={{ width: 32, height: 32, background: colors.accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "white", fontSize: 14 }}>B2B</div>
      <span style={{ color: "white", fontWeight: 700, fontSize: 16, letterSpacing: "-0.3px" }}>TradeHub <span style={{ color: colors.accent, fontSize: 12, fontWeight: 500 }}>BD</span></span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ background: colors.navyLight, border: `1px solid rgba(255,255,255,0.1)`, borderRadius: 20, padding: "5px 14px", color: "white", fontSize: 13 }}>
        🔔 <span style={{ background: colors.rose, borderRadius: 10, padding: "1px 6px", fontSize: 11, marginLeft: 4 }}>3</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: colors.navyLight, borderRadius: 20, padding: "5px 14px", cursor: "pointer" }}>
        <div style={{ width: 26, height: 26, borderRadius: "50%", background: colors.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white", fontSize: 12 }}>
          {user?.name?.[0] || "U"}
        </div>
        <span style={{ color: "white", fontSize: 13, fontWeight: 500 }}>{user?.name}</span>
      </div>
      <button onClick={onLogout} style={{ background: "none", border: `1px solid rgba(255,255,255,0.2)`, borderRadius: 8, color: "rgba(255,255,255,0.7)", padding: "5px 12px", cursor: "pointer", fontSize: 13 }}>Logout</button>
    </div>
  </nav>
);

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
const NAV_GROUPS = [
  { label: "Main", items: [
    { key: "dashboard", label: "Dashboard", icon: "📊" },
    { key: "analytics", label: "Analytics", icon: "📈" },
    { key: "notifications", label: "Notifications", icon: "🔔" },
  ]},
  { label: "Trade", items: [
    { key: "products", label: "Products", icon: "📦" },
    { key: "orders", label: "Orders", icon: "🧾" },
    { key: "marketplace", label: "Marketplace", icon: "🏪" },
    { key: "rate-calculator", label: "Rate Calculator", icon: "🗺️" },
  ]},
  { label: "Logistics", items: [
    { key: "shipments", label: "Shipments", icon: "🚢" },
    { key: "scheduler", label: "Scheduler", icon: "🗓️" },
    { key: "map-tracker", label: "Live Map", icon: "📍" },
    { key: "customs", label: "Customs & Duty", icon: "⚖️" },
  ]},
  { label: "Finance", items: [
    { key: "invoices", label: "Invoices", icon: "💳" },
    { key: "documents", label: "Documents", icon: "📑" },
    { key: "reports", label: "Reports", icon: "📁" },
  ]},
  { label: "Network", items: [
    { key: "suppliers", label: "Suppliers", icon: "🏭" },
    { key: "partners", label: "Partner Network", icon: "🤝" },
  ]},
  { label: "Account", items: [
    { key: "users", label: "User Management", icon: "👥" },
    { key: "support", label: "Support", icon: "🎧" },
    { key: "settings", label: "Settings", icon: "⚙️" },
    { key: "profile", label: "Company Profile", icon: "🏢" },
  ]},
];
const NAV_ITEMS = NAV_GROUPS.flatMap(g => g.items);

const Sidebar = ({ page, setPage, open }) => (
  <aside style={{
    position: "fixed", top: 60, left: open ? 0 : -220, width: 220, bottom: 0, zIndex: 90,
    background: colors.white, borderRight: `1px solid ${colors.slate200}`,
    padding: "12px 0", transition: "left 0.25s ease",
    boxShadow: open ? "4px 0 20px rgba(0,0,0,0.08)" : "none",
    overflowY: "auto",
  }}>
    {NAV_GROUPS.map(group => (
      <div key={group.label}>
        <div style={{ fontSize: 10, fontWeight: 700, color: colors.slate400, textTransform: "uppercase", letterSpacing: "0.8px", padding: "10px 20px 4px" }}>{group.label}</div>
        {group.items.map(item => (
          <div key={item.key} onClick={() => setPage(item.key)} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "9px 14px",
            cursor: "pointer", margin: "1px 8px", borderRadius: 9,
            background: page === item.key ? colors.accent + "15" : "transparent",
            color: page === item.key ? colors.accent : colors.slate600,
            fontWeight: page === item.key ? 700 : 500, fontSize: 13,
            transition: "all 0.15s",
            borderLeft: page === item.key ? `3px solid ${colors.accent}` : "3px solid transparent",
          }}>
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>
    ))}
    <div style={{ margin: "12px 8px 0", padding: "14px", borderRadius: 12, background: colors.navy, color: "white" }}>
      <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 4, color: colors.accent }}>TRADE LICENCE</div>
      <div style={{ fontSize: 11, opacity: 0.8 }}>Valid until Dec 2026</div>
      <div style={{ fontSize: 10, marginTop: 6, background: colors.emerald, borderRadius: 6, padding: "2px 8px", display: "inline-block", fontWeight: 600 }}>✓ Verified</div>
    </div>
  </aside>
);

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────
const DashboardPage = ({ setPage }) => (
  <div>
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Dashboard Overview</h1>
      <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Welcome back. Here's what's happening today.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
      <StatCard label="Total Revenue" value="$1.24M" change={12.4} icon="💰" accent={colors.emerald} />
      <StatCard label="Active Orders" value="38" change={-3.2} icon="🧾" accent={colors.accent} />
      <StatCard label="Shipments En Route" value="11" change={8.1} icon="🚢" accent={colors.accent} />
      <StatCard label="Products Listed" value="124" change={5.6} icon="📦" accent={colors.amber} />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: colors.navy }}>Recent Orders</h2>
          <Btn variant="ghost" onClick={() => setPage("orders")} style={{ fontSize: 12, padding: "6px 14px" }}>View All</Btn>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Order ID", "Product", "Value", "Status"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_ORDERS.slice(0, 4).map(o => (
              <tr key={o.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "10px", fontSize: 13, fontWeight: 700, color: colors.accent }}>{o.id}</td>
                <td style={{ padding: "10px", fontSize: 13, color: colors.slate800 }}>{o.product}</td>
                <td style={{ padding: "10px", fontSize: 13, fontWeight: 600, color: colors.navy }}>{o.value}</td>
                <td style={{ padding: "10px" }}><Badge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Live Shipments</h2>
        {MOCK_SHIPMENTS.map(s => (
          <div key={s.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: `1px solid ${colors.slate100}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 13, color: colors.navy }}>{s.id}</span>
              <Badge status={s.status} />
            </div>
            <div style={{ fontSize: 12, color: colors.slate600, marginBottom: 8 }}>{s.from} → {s.to}</div>
            <div style={{ height: 6, background: colors.slate100, borderRadius: 6, overflow: "hidden" }}>
              <div style={{ width: `${s.progress}%`, height: "100%", background: `linear-gradient(90deg, ${colors.accent}, ${colors.emerald})`, borderRadius: 6 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11, color: colors.slate400 }}>
              <span>{s.progress}% complete</span>
              <span>ETA {s.eta}</span>
            </div>
          </div>
        ))}
      </Card>
    </div>
  </div>
);

// ─── PRODUCTS PAGE ───────────────────────────────────────────────────────────
const ProductsPage = () => {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newProd, setNewProd] = useState({ name: "", category: "", price: "", origin: "" });
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => {
    if (!newProd.name) return;
    setProducts([...products, { id: `PRD-00${products.length + 1}`, ...newProd, stock: 0, status: "Active" }]);
    setNewProd({ name: "", category: "", price: "", origin: "" });
    setShowAdd(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Product Management</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{products.length} products listed</p>
        </div>
        <Btn onClick={() => setShowAdd(!showAdd)}>+ Add Product</Btn>
      </div>
      {showAdd && (
        <Card style={{ marginBottom: 16, background: colors.slate50, border: `1.5px dashed ${colors.accent}` }}>
          <h3 style={{ margin: "0 0 16px", color: colors.navy }}>Add New Product</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
            <Input label="Product Name" value={newProd.name} onChange={e => setNewProd({ ...newProd, name: e.target.value })} placeholder="e.g. Cotton Yarn" />
            <Input label="Category" value={newProd.category} onChange={e => setNewProd({ ...newProd, category: e.target.value })} placeholder="e.g. Textiles" />
            <Input label="Unit Price" value={newProd.price} onChange={e => setNewProd({ ...newProd, price: e.target.value })} placeholder="e.g. $15.00" />
            <Input label="Origin Country" value={newProd.origin} onChange={e => setNewProd({ ...newProd, origin: e.target.value })} placeholder="e.g. India" />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={handleAdd}>Save Product</Btn>
            <Btn variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Btn>
          </div>
        </Card>
      )}
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Input icon="🔍" placeholder="Search products by name or category…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Product ID", "Name", "Category", "Stock", "Price", "Origin", "Status", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "12px", fontSize: 13, color: colors.accent, fontWeight: 700 }}>{p.id}</td>
                <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: colors.navy }}>{p.name}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{p.category}</td>
                <td style={{ padding: "12px", fontSize: 13, color: p.stock === 0 ? colors.rose : colors.slate800, fontWeight: p.stock < 100 ? 700 : 400 }}>{p.stock.toLocaleString()} units</td>
                <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: colors.navy }}>{p.price}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{p.origin}</td>
                <td style={{ padding: "12px" }}><Badge status={p.status} /></td>
                <td style={{ padding: "12px" }}>
                  <Btn variant="secondary" style={{ fontSize: 12, padding: "4px 12px" }}>Edit</Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── ORDERS PAGE ─────────────────────────────────────────────────────────────
const OrdersPage = () => {
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "Processing", "In Transit", "Customs", "Delivered"];
  const filtered = filter === "All" ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Order Management</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{MOCK_ORDERS.length} total orders</p>
        </div>
        <Btn>+ New Order</Btn>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: "7px 16px", borderRadius: 20, border: "none", cursor: "pointer",
            background: filter === s ? colors.navy : colors.slate100,
            color: filter === s ? "white" : colors.slate600,
            fontWeight: filter === s ? 700 : 500, fontSize: 13, transition: "all 0.15s"
          }}>{s}</button>
        ))}
      </div>
      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Order ID", "Product", "Qty", "Buyer", "Route", "Order Date", "Value", "Status"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} style={{ borderBottom: `1px solid ${colors.slate100}`, cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = colors.slate50}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "12px", fontSize: 13, color: colors.accent, fontWeight: 700 }}>{o.id}</td>
                <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: colors.navy }}>{o.product}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{o.qty.toLocaleString()}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{o.buyer}</td>
                <td style={{ padding: "12px", fontSize: 12, color: colors.slate600 }}>{o.origin} → {o.dest}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{o.date}</td>
                <td style={{ padding: "12px", fontSize: 13, fontWeight: 700, color: colors.navy }}>{o.value}</td>
                <td style={{ padding: "12px" }}><Badge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── SHIPMENT TRACKING PAGE ───────────────────────────────────────────────────
const ShipmentsPage = () => {
  const steps = ["Order Placed", "Picked Up", "In Transit", "Near Port", "Customs", "Delivered"];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Shipment Tracking</h1>
        <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{MOCK_SHIPMENTS.length} active shipments</p>
      </div>
      {MOCK_SHIPMENTS.map(s => (
        <Card key={s.id} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: colors.navy }}>{s.id}</span>
                <Badge status={s.status} />
              </div>
              <div style={{ fontSize: 13, color: colors.slate600 }}>Order: <strong>{s.orderId}</strong> · Carrier: <strong>{s.carrier}</strong> · Vessel: <strong>{s.vessel}</strong></div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, color: colors.slate600 }}>Estimated Arrival</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: colors.navy }}>{s.eta}</div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>🏭</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: colors.navy }}>{s.from}</div>
              <div style={{ fontSize: 11, color: colors.slate400 }}>Origin</div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 16px", marginBottom: 20 }}>
              <div style={{ position: "relative", height: 6, background: colors.slate100, borderRadius: 6 }}>
                <div style={{ width: `${s.progress}%`, height: "100%", background: `linear-gradient(90deg, ${colors.accent}, ${colors.emerald})`, borderRadius: 6, transition: "width 1s ease" }} />
                <div style={{ position: "absolute", left: `${s.progress}%`, top: "50%", transform: "translate(-50%, -50%)", fontSize: 18 }}>🚢</div>
              </div>
              <div style={{ textAlign: "center", marginTop: 8, fontSize: 12, color: colors.slate400 }}>{s.progress}% of journey completed</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>⚓</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: colors.navy }}>{s.to}</div>
              <div style={{ fontSize: 11, color: colors.slate400 }}>Destination</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 0 }}>
            {steps.map((step, i) => {
              const stepProgress = (i / (steps.length - 1)) * 100;
              const done = s.progress >= stepProgress;
              return (
                <div key={step} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", margin: "0 auto 6px",
                    background: done ? colors.accent : colors.slate200,
                    color: done ? "white" : colors.slate400,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700
                  }}>{done ? "✓" : i + 1}</div>
                  <div style={{ fontSize: 10, color: done ? colors.accent : colors.slate400, fontWeight: done ? 700 : 400 }}>{step}</div>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
};

// ─── SUPPORT PAGE ────────────────────────────────────────────────────────────
const SupportPage = () => {
  const [tickets, setTickets] = useState(MOCK_TICKETS);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ subject: "", priority: "Medium", message: "" });

  const submit = () => {
    if (!form.subject) return;
    const newT = {
      id: `TKT-${500 + tickets.length + 1}`,
      subject: form.subject,
      priority: form.priority,
      status: "Open",
      date: "Jun 11, 2026",
    };
    setTickets([newT, ...tickets]);
    setForm({ subject: "", priority: "Medium", message: "" });
    setShowNew(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Customer Support</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Manage your support requests</p>
        </div>
        <Btn onClick={() => setShowNew(!showNew)}>+ New Ticket</Btn>
      </div>
      {showNew && (
        <Card style={{ marginBottom: 16, border: `1.5px dashed ${colors.accent}`, background: colors.slate50 }}>
          <h3 style={{ margin: "0 0 16px", color: colors.navy }}>Submit New Ticket</h3>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
            <Input label="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Describe your issue briefly" />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800 }}>Priority</label>
              <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} style={{ padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, outline: "none" }}>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, display: "block", marginBottom: 6 }}>Message</label>
            <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Provide details about your issue..." rows={4} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, resize: "vertical", outline: "none", boxSizing: "border-box" }} />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={submit}>Submit Ticket</Btn>
            <Btn variant="secondary" onClick={() => setShowNew(false)}>Cancel</Btn>
          </div>
        </Card>
      )}
      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Ticket ID", "Subject", "Priority", "Status", "Date", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "12px", fontSize: 13, color: colors.accent, fontWeight: 700 }}>{t.id}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.navy }}>{t.subject}</td>
                <td style={{ padding: "12px" }}><Badge status={t.priority} /></td>
                <td style={{ padding: "12px" }}><Badge status={t.status} /></td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{t.date}</td>
                <td style={{ padding: "12px" }}><Btn variant="secondary" style={{ fontSize: 12, padding: "4px 12px" }}>View</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── ANALYTICS PAGE ──────────────────────────────────────────────────────────
const AnalyticsPage = () => {
  const [period, setPeriod] = useState("6M");
  const maxVal = Math.max(...MONTHLY_REVENUE.map(m => m.import + m.export));

  const topProducts = [
    { name: "Machinery Parts", value: "$45,600", pct: 92 },
    { name: "Cotton Yarn", value: "$31,500", pct: 64 },
    { name: "Palm Oil", value: "$22,400", pct: 45 },
    { name: "Valve Sets", value: "$14,200", pct: 29 },
    { name: "Electronics", value: "$8,750", pct: 18 },
  ];

  const countries = [
    { name: "China", flag: "🇨🇳", value: "$284,500", pct: 34 },
    { name: "India", flag: "🇮🇳", value: "$198,000", pct: 24 },
    { name: "Germany", flag: "🇩🇪", value: "$156,200", pct: 19 },
    { name: "Malaysia", flag: "🇲🇾", value: "$112,000", pct: 13 },
    { name: "South Korea", flag: "🇰🇷", value: "$83,000", pct: 10 },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Analytics & Reports</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Trade performance overview</p>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["1M", "3M", "6M", "1Y"].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: period === p ? colors.navy : colors.slate100,
              color: period === p ? "white" : colors.slate600,
            }}>{p}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
        <StatCard label="Total Import" value="$847K" change={14.2} icon="📥" accent={colors.accent} />
        <StatCard label="Total Export" value="$391K" change={8.7} icon="📤" accent={colors.emerald} />
        <StatCard label="Gross Profit" value="$124K" change={22.1} icon="💹" accent={colors.amber} />
        <StatCard label="Avg. Order Value" value="$24.5K" change={-2.3} icon="📋" accent={colors.rose} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16, marginBottom: 16 }}>
        <Card>
          <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Import vs Export — Monthly</h2>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 180 }}>
            {MONTHLY_REVENUE.map(m => (
              <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 3, height: 150 }}>
                  <div style={{ width: "100%", height: `${(m.export / maxVal) * 150}px`, background: colors.emerald, borderRadius: "4px 4px 0 0", opacity: 0.85, minHeight: 4 }} title={`Export: $${m.export.toLocaleString()}`} />
                  <div style={{ width: "100%", height: `${(m.import / maxVal) * 150}px`, background: colors.accent, borderRadius: "4px 4px 0 0", minHeight: 4 }} title={`Import: $${m.import.toLocaleString()}`} />
                </div>
                <span style={{ fontSize: 11, color: colors.slate400, fontWeight: 600 }}>{m.month}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: colors.slate600 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: colors.accent }} /> Import
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: colors.slate600 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: colors.emerald }} /> Export
            </div>
          </div>
        </Card>
        <Card>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Trade by Country</h2>
          {countries.map(c => (
            <div key={c.name} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: colors.navy }}>{c.flag} {c.name}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: colors.slate600 }}>{c.value}</span>
              </div>
              <div style={{ height: 6, background: colors.slate100, borderRadius: 6 }}>
                <div style={{ width: `${c.pct}%`, height: "100%", background: `linear-gradient(90deg, ${colors.accent}, ${colors.accentDark})`, borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 11, color: colors.slate400, marginTop: 2 }}>{c.pct}% of total trade</div>
            </div>
          ))}
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Top Products by Revenue</h2>
          {topProducts.map((p, i) => (
            <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 26, height: 26, borderRadius: 8, background: colors.navy, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: colors.navy }}>{p.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: colors.slate600 }}>{p.value}</span>
                </div>
                <div style={{ height: 5, background: colors.slate100, borderRadius: 6 }}>
                  <div style={{ width: `${p.pct}%`, height: "100%", background: colors.amber, borderRadius: 6 }} />
                </div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Order Status Breakdown</h2>
          {[
            { label: "Delivered", count: 28, color: colors.emerald },
            { label: "In Transit", count: 6, color: colors.accent },
            { label: "Processing", count: 3, color: "#8B5CF6" },
            { label: "Customs Hold", count: 1, color: colors.amber },
          ].map(s => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${colors.slate100}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: 14, color: colors.slate700 }}>{s.label}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 80, height: 6, background: colors.slate100, borderRadius: 6 }}>
                  <div style={{ width: `${(s.count / 38) * 100}%`, height: "100%", background: s.color, borderRadius: 6 }} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: colors.navy, minWidth: 20 }}>{s.count}</span>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16, padding: 14, background: colors.slate50, borderRadius: 10, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, color: colors.slate600 }}>Total Orders</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: colors.navy }}>38 orders</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── SUPPLIER DIRECTORY PAGE ──────────────────────────────────────────────────
const SuppliersPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "Machinery", "Textiles", "Electronics", "Food & Agri", "Healthcare"];

  const filtered = MOCK_SUPPLIERS.filter(s =>
    (category === "All" || s.category === category) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.country.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Supplier Directory</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{MOCK_SUPPLIERS.length} verified global suppliers</p>
        </div>
        <Btn>+ Add Supplier</Btn>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <Input icon="🔍" placeholder="Search suppliers by name or country…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} style={{
              padding: "8px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
              background: category === c ? colors.navy : colors.slate100,
              color: category === c ? "white" : colors.slate600,
              whiteSpace: "nowrap",
            }}>{c}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {filtered.map(s => (
          <Card key={s.id} style={{ cursor: "pointer", transition: "box-shadow 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(14,165,233,0.15)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)"}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 32 }}>{s.flag}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: colors.navy }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: colors.slate400 }}>{s.id} · {s.country}</div>
                </div>
              </div>
              <Badge status={s.status} />
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ background: colors.accent + "18", color: colors.accent, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{s.category}</span>
              <span style={{ background: colors.slate100, color: colors.slate600, padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>{s.orders} orders</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${colors.slate100}` }}>
              <div>
                <div style={{ fontSize: 12, color: colors.slate400 }}>Contact</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: colors.navy }}>{s.contact}</div>
                <div style={{ fontSize: 12, color: colors.slate600 }}>{s.email}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, color: colors.slate400 }}>Rating</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: colors.amber }}>{"★".repeat(Math.floor(s.rating))} <span style={{ fontSize: 14, color: colors.slate600 }}>{s.rating}</span></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <Btn variant="primary" style={{ flex: 1, justifyContent: "center", fontSize: 13, padding: "8px" }}>Contact</Btn>
              <Btn variant="secondary" style={{ flex: 1, justifyContent: "center", fontSize: 13, padding: "8px" }}>View Profile</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── INVOICE MANAGEMENT PAGE ──────────────────────────────────────────────────
const InvoicesPage = () => {
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "Unpaid", "Paid", "Overdue"];
  const filtered = filter === "All" ? MOCK_INVOICES : MOCK_INVOICES.filter(i => i.status === filter);

  const totals = {
    paid: MOCK_INVOICES.filter(i => i.status === "Paid").length,
    unpaid: MOCK_INVOICES.filter(i => i.status === "Unpaid").length,
    overdue: MOCK_INVOICES.filter(i => i.status === "Overdue").length,
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Invoice Management</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{MOCK_INVOICES.length} total invoices</p>
        </div>
        <Btn>+ Create Invoice</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
        <Card style={{ borderLeft: `4px solid ${colors.emerald}` }}>
          <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 6 }}>Paid Invoices</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: colors.navy }}>{totals.paid}</div>
          <div style={{ fontSize: 12, color: colors.emerald, fontWeight: 600, marginTop: 4 }}>$99,500 received</div>
        </Card>
        <Card style={{ borderLeft: `4px solid ${colors.amber}` }}>
          <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 6 }}>Unpaid Invoices</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: colors.navy }}>{totals.unpaid}</div>
          <div style={{ fontSize: 12, color: colors.amber, fontWeight: 600, marginTop: 4 }}>$14,200 pending</div>
        </Card>
        <Card style={{ borderLeft: `4px solid ${colors.rose}` }}>
          <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 6 }}>Overdue Invoices</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: colors.navy }}>{totals.overdue}</div>
          <div style={{ fontSize: 12, color: colors.rose, fontWeight: 600, marginTop: 4 }}>$8,750 overdue</div>
        </Card>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: "7px 16px", borderRadius: 20, border: "none", cursor: "pointer",
            background: filter === s ? colors.navy : colors.slate100,
            color: filter === s ? "white" : colors.slate600,
            fontWeight: filter === s ? 700 : 500, fontSize: 13,
          }}>{s}</button>
        ))}
      </div>

      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Invoice ID", "Order", "Supplier", "Amount", "Issued", "Due Date", "Status", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(inv => (
              <tr key={inv.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}
                onMouseEnter={e => e.currentTarget.style.background = colors.slate50}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "12px", fontSize: 13, color: colors.accent, fontWeight: 700 }}>{inv.id}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{inv.orderId}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.navy, fontWeight: 600 }}>{inv.supplier}</td>
                <td style={{ padding: "12px", fontSize: 14, fontWeight: 800, color: colors.navy }}>{inv.amount}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{inv.issued}</td>
                <td style={{ padding: "12px", fontSize: 13, color: inv.status === "Overdue" ? colors.rose : colors.slate600, fontWeight: inv.status === "Overdue" ? 700 : 400 }}>{inv.due}</td>
                <td style={{ padding: "12px" }}><Badge status={inv.status} /></td>
                <td style={{ padding: "12px", display: "flex", gap: 6 }}>
                  <Btn variant="secondary" style={{ fontSize: 12, padding: "4px 10px" }}>📄 View</Btn>
                  {inv.status !== "Paid" && <Btn style={{ fontSize: 12, padding: "4px 10px" }}>Pay</Btn>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── SETTINGS PAGE ────────────────────────────────────────────────────────────
const SettingsPage = ({ user }) => {
  const [activeTab, setActiveTab] = useState("account");
  const [notifs, setNotifs] = useState({
    orderUpdates: true, shipmentAlerts: true, invoiceDue: true,
    weeklyReport: false, marketingEmails: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { key: "account", label: "Account", icon: "👤" },
    { key: "notifications", label: "Notifications", icon: "🔔" },
    { key: "security", label: "Security", icon: "🔒" },
    { key: "billing", label: "Billing", icon: "💳" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Settings</h1>
        <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Manage your account and preferences</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
              borderRadius: 10, border: "none", cursor: "pointer", textAlign: "left",
              background: activeTab === t.key ? colors.accent + "15" : "transparent",
              color: activeTab === t.key ? colors.accent : colors.slate600,
              fontWeight: activeTab === t.key ? 700 : 500, fontSize: 14,
              borderLeft: activeTab === t.key ? `3px solid ${colors.accent}` : "3px solid transparent",
            }}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>

        <Card>
          {activeTab === "account" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: colors.navy }}>Account Information</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, padding: 16, background: colors.slate50, borderRadius: 12 }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: `linear-gradient(135deg, ${colors.navy}, ${colors.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, color: "white" }}>
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: colors.navy }}>{user?.name}</div>
                  <div style={{ fontSize: 13, color: colors.slate600 }}>{user?.email}</div>
                  <div style={{ fontSize: 12, color: colors.accent, fontWeight: 600, marginTop: 2 }}>Admin · TradeHub Pro</div>
                </div>
                <Btn variant="secondary" style={{ marginLeft: "auto", fontSize: 13 }}>Change Photo</Btn>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <Input label="Full Name" defaultValue={user?.name} placeholder="Your full name" icon="👤" />
                <Input label="Email Address" defaultValue={user?.email} placeholder="you@company.com" icon="✉️" />
                <Input label="Phone Number" defaultValue="+880 17XXXXXXXX" placeholder="+880..." icon="📞" />
                <Input label="Job Title" defaultValue="Operations Manager" placeholder="Your role" icon="💼" />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn onClick={handleSave}>{saved ? "✓ Saved!" : "Save Changes"}</Btn>
                <Btn variant="secondary">Discard</Btn>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: colors.navy }}>Notification Preferences</h2>
              {[
                { key: "orderUpdates", label: "Order Updates", desc: "Get notified when order status changes" },
                { key: "shipmentAlerts", label: "Shipment Alerts", desc: "Receive alerts for shipment milestones" },
                { key: "invoiceDue", label: "Invoice Due Reminders", desc: "Reminders before invoice due dates" },
                { key: "weeklyReport", label: "Weekly Trade Report", desc: "Summary of your weekly trade activity" },
                { key: "marketingEmails", label: "Platform Updates", desc: "News and feature updates from TradeHub" },
              ].map(n => (
                <div key={n.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: `1px solid ${colors.slate100}` }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: colors.navy }}>{n.label}</div>
                    <div style={{ fontSize: 13, color: colors.slate400, marginTop: 2 }}>{n.desc}</div>
                  </div>
                  <div onClick={() => setNotifs({ ...notifs, [n.key]: !notifs[n.key] })} style={{
                    width: 46, height: 26, borderRadius: 13, cursor: "pointer", transition: "background 0.2s", position: "relative",
                    background: notifs[n.key] ? colors.accent : colors.slate200,
                  }}>
                    <div style={{
                      position: "absolute", top: 3, left: notifs[n.key] ? 23 : 3, width: 20, height: 20,
                      borderRadius: "50%", background: "white", transition: "left 0.2s",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                    }} />
                  </div>
                </div>
              ))}
              <Btn style={{ marginTop: 20 }} onClick={handleSave}>{saved ? "✓ Saved!" : "Save Preferences"}</Btn>
            </div>
          )}

          {activeTab === "security" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: colors.navy }}>Security Settings</h2>
              <div style={{ marginBottom: 24, padding: 16, background: "#F0FDF4", border: `1px solid #BBF7D0`, borderRadius: 12 }}>
                <div style={{ fontWeight: 700, color: "#15803D", marginBottom: 4 }}>✓ Account Secure</div>
                <div style={{ fontSize: 13, color: "#166534" }}>Your account has 2FA enabled and your password was last updated 30 days ago.</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 20 }}>
                <Input label="Current Password" type="password" placeholder="••••••••" icon="🔒" />
                <Input label="New Password" type="password" placeholder="••••••••" icon="🔑" />
                <Input label="Confirm New Password" type="password" placeholder="••••••••" icon="🔑" />
              </div>
              <Btn onClick={handleSave}>{saved ? "✓ Updated!" : "Update Password"}</Btn>
              <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${colors.slate100}` }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, color: colors.navy }}>Two-Factor Authentication</h3>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 14, background: colors.slate50, borderRadius: 10 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: colors.navy }}>Authenticator App</div>
                    <div style={{ fontSize: 13, color: colors.slate400 }}>Currently enabled via Google Authenticator</div>
                  </div>
                  <Badge status="Active" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: colors.navy }}>Billing & Plan</h2>
              <div style={{ padding: 20, background: `linear-gradient(135deg, ${colors.navy}, #1a3a6e)`, borderRadius: 14, color: "white", marginBottom: 20 }}>
                <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Current Plan</div>
                <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>TradeHub Pro</div>
                <div style={{ fontSize: 14, opacity: 0.8 }}>$99/month · Renews Jul 12, 2026</div>
                <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                  {["Unlimited Orders", "50 Products", "Priority Support", "Analytics"].map(f => (
                    <span key={f} style={{ background: "rgba(255,255,255,0.15)", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>✓ {f}</span>
                  ))}
                </div>
              </div>
              <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 700, color: colors.navy }}>Payment Method</h3>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 16, border: `1.5px solid ${colors.slate200}`, borderRadius: 12, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 30, background: "#1A1F71", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 10, fontWeight: 800 }}>VISA</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: colors.navy }}>Visa ending in 4242</div>
                    <div style={{ fontSize: 12, color: colors.slate400 }}>Expires 09/2028</div>
                  </div>
                </div>
                <Badge status="Active" />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn variant="ghost">+ Add Payment Method</Btn>
                <Btn variant="secondary">Billing History</Btn>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

// ─── COMPANY PROFILE PAGE ─────────────────────────────────────────────────────
const ProfilePage = () => {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    company: "Dhaka Trade International Ltd.",
    reg: "RJSC-2019-BD-41882",
    address: "House 12, Road 4, Gulshan-1, Dhaka-1212, Bangladesh",
    phone: "+880 2 9856743",
    email: "ops@dhakaglobal.com.bd",
    website: "www.dhakaglobal.com.bd",
    tin: "TIN-BD-788-220-441",
    trade: "IMPORT-EXPORT/BD/2019/7841",
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Company Profile</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Manage your company information and documents</p>
        </div>
        <Btn variant={editing ? "secondary" : "primary"} onClick={() => setEditing(!editing)}>
          {editing ? "Cancel" : "✏️ Edit Profile"}
        </Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${colors.slate100}` }}>
            <div style={{ width: 60, height: 60, borderRadius: 14, background: `linear-gradient(135deg, ${colors.navy}, ${colors.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🏢</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, color: colors.navy }}>{profile.company}</div>
              <div style={{ fontSize: 13, color: colors.slate600, marginTop: 2 }}>Reg: {profile.reg}</div>
              <Badge status="Active" />
            </div>
          </div>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: colors.slate600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Contact Information</h3>
          {[
            ["📍 Address", "address"], ["📞 Phone", "phone"], ["✉️ Email", "email"], ["🌐 Website", "website"]
          ].map(([label, key]) => (
            <div key={key} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: colors.slate400, marginBottom: 4 }}>{label}</div>
              {editing
                ? <input value={profile[key]} onChange={e => setProfile({ ...profile, [key]: e.target.value })} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${colors.accent}`, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                : <div style={{ fontSize: 14, fontWeight: 600, color: colors.navy }}>{profile[key]}</div>
              }
            </div>
          ))}
          {editing && <Btn onClick={() => setEditing(false)} style={{ marginTop: 8 }}>Save Changes</Btn>}
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card>
            <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: colors.slate600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Legal & Compliance</h3>
            {[["TIN Number", profile.tin, "✅"], ["Trade Licence", profile.trade, "✅"], ["VAT Registration", "VAT-BD-19-00441", "✅"], ["Import Permit", "IMP/BD/2026/001", "⏳"]].map(([label, val, icon]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${colors.slate100}` }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: colors.navy }}>{label}</div>
                  <div style={{ fontSize: 12, color: colors.slate400 }}>{val}</div>
                </div>
                <span style={{ fontSize: 20 }}>{icon}</span>
              </div>
            ))}
          </Card>
          <Card>
            <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: colors.slate600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Trade Statistics</h3>
            {[["Total Import Value (2026)", "$847,200"], ["Total Export Value (2026)", "$391,500"], ["Active Trade Partners", "12 Countries"], ["Avg. Clearance Time", "3.2 days"]].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${colors.slate100}` }}>
                <span style={{ fontSize: 13, color: colors.slate600 }}>{label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: colors.navy }}>{val}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

// ─── AUTH PAGES ───────────────────────────────────────────────────────────────
const AuthPage = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "", company: "" });
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    onLogin({ name: form.email.split("@")[0], email: form.email });
  };

  const handleRegister = () => {
    if (!form.name || !form.email || !form.password || !form.company) { setError("Please fill in all fields."); return; }
    onLogin({ name: form.name, email: form.email, company: form.company });
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: `linear-gradient(135deg, ${colors.navy} 0%, #1a3a6e 100%)` }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ color: "white", maxWidth: 400 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, background: colors.accent, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "white", fontSize: 18 }}>B2B</div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>TradeHub BD</div>
              <div style={{ fontSize: 14, opacity: 0.7 }}>Import & Export Platform</div>
            </div>
          </div>
          <h2 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 12px", lineHeight: 1.2 }}>
            Bangladesh's #1<br />B2B Trade Platform
          </h2>
          <p style={{ opacity: 0.75, lineHeight: 1.7, fontSize: 15 }}>
            Connect with global suppliers, track shipments in real-time, and manage your import-export business all in one place.
          </p>
          <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            {["🌏 Trade with 50+ countries", "🚢 Real-time shipment tracking", "📊 Business analytics dashboard", "🔐 Secure & compliant trade"].map(f => (
              <div key={f} style={{ fontSize: 14, opacity: 0.85 }}>{f}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ width: 440, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ background: "white", borderRadius: 20, padding: 36, width: "100%", maxWidth: 380, boxShadow: "0 24px 60px rgba(0,0,0,0.25)" }}>
          {mode === "forgot" ? (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: "0 0 6px" }}>Reset Password</h2>
              <p style={{ color: colors.slate600, margin: "0 0 24px", fontSize: 14 }}>Enter your email to receive a reset link.</p>
              <Input label="Email Address" type="email" icon="✉️" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
              <Btn style={{ width: "100%", marginTop: 16, justifyContent: "center" }}>Send Reset Link</Btn>
              <div style={{ textAlign: "center", marginTop: 16 }}>
                <span style={{ color: colors.accent, cursor: "pointer", fontSize: 13, fontWeight: 600 }} onClick={() => setMode("login")}>← Back to Login</span>
              </div>
            </>
          ) : mode === "register" ? (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: "0 0 24px" }}>Create Account</h2>
              {error && <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <Input label="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" icon="👤" />
                <Input label="Company Name" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Your company" icon="🏢" />
                <Input label="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" icon="✉️" />
                <Input label="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Create a password" icon="🔒" />
              </div>
              <Btn style={{ width: "100%", marginTop: 20, justifyContent: "center" }} onClick={handleRegister}>Create Account</Btn>
              <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: colors.slate600 }}>
                Already have an account? <span style={{ color: colors.accent, cursor: "pointer", fontWeight: 600 }} onClick={() => { setMode("login"); setError(""); }}>Sign In</span>
              </div>
            </>
          ) : (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: "0 0 6px" }}>Welcome back</h2>
              <p style={{ color: colors.slate600, margin: "0 0 24px", fontSize: 14 }}>Sign in to your trade account</p>
              {error && <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <Input label="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" icon="✉️" />
                <Input label="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" icon="🔒" />
              </div>
              <div style={{ textAlign: "right", marginTop: 8 }}>
                <span style={{ color: colors.accent, cursor: "pointer", fontSize: 13, fontWeight: 600 }} onClick={() => setMode("forgot")}>Forgot password?</span>
              </div>
              <Btn style={{ width: "100%", marginTop: 16, justifyContent: "center" }} onClick={handleLogin}>Sign In</Btn>
              <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: colors.slate600 }}>
                New to TradeHub? <span style={{ color: colors.accent, cursor: "pointer", fontWeight: 600 }} onClick={() => { setMode("register"); setError(""); }}>Create account</span>
              </div>
              <div style={{ marginTop: 20, padding: 12, background: colors.slate50, borderRadius: 10, fontSize: 12, color: colors.slate600, textAlign: "center" }}>
                Demo: enter any email & password to continue
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── HOME / LANDING PAGE ──────────────────────────────────────────────────────
const HomePage = ({ onGetStarted }) => (
  <div style={{ minHeight: "100vh", background: colors.white }}>
    <nav style={{ padding: "16px 60px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${colors.slate100}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, background: colors.navy, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "white", fontSize: 14 }}>B2B</div>
        <span style={{ fontSize: 18, fontWeight: 800, color: colors.navy }}>TradeHub <span style={{ color: colors.accent }}>BD</span></span>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <Btn variant="secondary" onClick={onGetStarted}>Sign In</Btn>
        <Btn onClick={onGetStarted}>Get Started Free</Btn>
      </div>
    </nav>
    <div style={{ textAlign: "center", padding: "80px 40px 60px", background: `linear-gradient(180deg, ${colors.slate50} 0%, white 100%)` }}>
      <div style={{ display: "inline-block", background: colors.accent + "18", color: colors.accent, padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 700, marginBottom: 20 }}>🇧🇩 Built for Bangladesh Trade</div>
      <h1 style={{ fontSize: 48, fontWeight: 900, color: colors.navy, margin: "0 auto 20px", maxWidth: 700, lineHeight: 1.15 }}>
        Import & Export,<br /><span style={{ color: colors.accent }}>Simplified.</span>
      </h1>
      <p style={{ fontSize: 18, color: colors.slate600, maxWidth: 540, margin: "0 auto 36px", lineHeight: 1.7 }}>
        One platform to manage your global trade operations — from product sourcing and order management to shipment tracking and compliance.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <Btn onClick={onGetStarted} style={{ fontSize: 16, padding: "14px 32px" }}>Start Trading Now →</Btn>
        <Btn variant="ghost" style={{ fontSize: 16, padding: "14px 32px" }}>View Demo</Btn>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: colors.slate200, margin: "0 60px", borderRadius: 16, overflow: "hidden" }}>
      {[["$2.4B+", "Trade Volume"], ["1,200+", "Companies"], ["50+", "Countries"], ["99.2%", "On-time Delivery"]].map(([val, label]) => (
        <div key={label} style={{ background: colors.white, padding: "28px 20px", textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: colors.navy }}>{val}</div>
          <div style={{ fontSize: 13, color: colors.slate600, marginTop: 4 }}>{label}</div>
        </div>
      ))}
    </div>
    <div style={{ padding: "60px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
      {[
        { icon: "🌏", title: "Global Sourcing", desc: "Connect with verified suppliers from China, India, Malaysia, Europe and 47 other countries." },
        { icon: "🚢", title: "Live Shipment Tracking", desc: "Track your cargo in real-time with vessel positions, port status, and ETA updates." },
        { icon: "📊", title: "Trade Analytics", desc: "Understand your import-export patterns with detailed financial and logistics reports." },
        { icon: "🔐", title: "Compliance Ready", desc: "Manage TIN, VAT, trade licences, and customs documentation all in one place." },
        { icon: "🧾", title: "Order Management", desc: "Create, track, and manage purchase orders with built-in approval workflows." },
        { icon: "🎧", title: "Dedicated Support", desc: "24/7 support from trade experts who understand Bangladesh import-export regulations." },
      ].map(f => (
        <div key={f.title} style={{ padding: 24, borderRadius: 14, border: `1px solid ${colors.slate200}`, background: colors.white }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
          <div style={{ fontWeight: 700, fontSize: 16, color: colors.navy, marginBottom: 8 }}>{f.title}</div>
          <div style={{ fontSize: 14, color: colors.slate600, lineHeight: 1.6 }}>{f.desc}</div>
        </div>
      ))}
    </div>
    <div style={{ background: colors.navy, margin: "0 60px 60px", borderRadius: 20, padding: "48px", textAlign: "center", color: "white" }}>
      <h2 style={{ fontSize: 30, fontWeight: 800, margin: "0 0 12px" }}>Ready to grow your trade business?</h2>
      <p style={{ opacity: 0.75, margin: "0 0 28px", fontSize: 16 }}>Join 1,200+ companies already using TradeHub BD</p>
      <Btn onClick={onGetStarted} style={{ background: colors.accent, fontSize: 16, padding: "14px 36px" }}>Create Free Account →</Btn>
    </div>
  </div>
);

// ─── NOTIFICATIONS PAGE ───────────────────────────────────────────────────────
const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: "shipment", icon: "🚢", title: "SHP-1041 has left Shanghai port", desc: "Vessel 'Ever Golden' is now at sea. ETA Chittagong: Jun 18", time: "2 hours ago", read: false },
    { id: 2, type: "order", icon: "🧾", title: "New order ORD-2842 received", desc: "Textile Corp BD placed an order for 3,000 units of Cotton Yarn", time: "5 hours ago", read: false },
    { id: 3, type: "invoice", icon: "💳", title: "Invoice INV-3039 is overdue", desc: "Payment of $8,750 to Busan Electronics Ltd. is overdue by 9 days", time: "1 day ago", read: false },
    { id: 4, type: "customs", icon: "⚖️", title: "Customs clearance approved — ORD-2838", desc: "Your shipment has been cleared by Chittagong customs authority", time: "1 day ago", read: true },
    { id: 5, type: "supplier", icon: "🏭", title: "New supplier request from Turkey", desc: "Istanbul Metals Co. has requested to connect as a verified supplier", time: "2 days ago", read: true },
    { id: 6, type: "system", icon: "📊", title: "Weekly trade report is ready", desc: "Your June Week 2 analytics report has been generated", time: "3 days ago", read: true },
    { id: 7, type: "shipment", icon: "🚢", title: "SHP-1040 approaching Chittagong port", desc: "Vessel 'Maersk Busan' is 80% through its journey, ETA Jun 14", time: "3 days ago", read: true },
    { id: 8, type: "order", icon: "✅", title: "ORD-2840 delivered successfully", desc: "Cotton Yarn delivery confirmed by Textile Corp BD", time: "7 days ago", read: true },
  ]);

  const [filter, setFilter] = useState("All");
  const types = ["All", "shipment", "order", "invoice", "customs", "supplier", "system"];

  const markAllRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })));
  const markRead = (id) => setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));

  const filtered = filter === "All" ? notifications : notifications.filter(n => n.type === filter);
  const unread = notifications.filter(n => !n.read).length;

  const typeColors = { shipment: colors.accent, order: colors.emerald, invoice: colors.rose, customs: colors.amber, supplier: "#8B5CF6", system: colors.slate400 };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Notifications</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{unread} unread notifications</p>
        </div>
        {unread > 0 && <Btn variant="secondary" onClick={markAllRead}>✓ Mark All Read</Btn>}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
            background: filter === t ? colors.navy : colors.slate100,
            color: filter === t ? "white" : colors.slate600, textTransform: "capitalize",
          }}>{t}</button>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        {filtered.map((n, i) => (
          <div key={n.id} onClick={() => markRead(n.id)} style={{
            display: "flex", gap: 16, padding: "16px 20px", cursor: "pointer",
            background: n.read ? colors.white : colors.accent + "08",
            borderBottom: i < filtered.length - 1 ? `1px solid ${colors.slate100}` : "none",
            borderLeft: n.read ? "4px solid transparent" : `4px solid ${typeColors[n.type] || colors.accent}`,
            transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = colors.slate50}
            onMouseLeave={e => e.currentTarget.style.background = n.read ? colors.white : colors.accent + "08"}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: (typeColors[n.type] || colors.accent) + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{n.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontWeight: n.read ? 600 : 800, fontSize: 14, color: colors.navy }}>{n.title}</div>
                <div style={{ fontSize: 12, color: colors.slate400, whiteSpace: "nowrap", marginLeft: 12 }}>{n.time}</div>
              </div>
              <div style={{ fontSize: 13, color: colors.slate600, marginTop: 3, lineHeight: 1.5 }}>{n.desc}</div>
            </div>
            {!n.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.accent, marginTop: 6, flexShrink: 0 }} />}
          </div>
        ))}
      </Card>
    </div>
  );
};

// ─── RATE CALCULATOR PAGE ─────────────────────────────────────────────────────
const RateCalculatorPage = () => {
  const [form, setForm] = useState({ from: "", to: "", weight: "", volume: "", type: "Sea Freight", incoterm: "FOB" });
  const [result, setResult] = useState(null);
  const [calculating, setCalculating] = useState(false);

  const routes = [
    { from: "Shanghai, China", to: "Chittagong, Bangladesh", sea: 1200, air: 4800, transit: "18-22 days" },
    { from: "Mumbai, India", to: "Chittagong, Bangladesh", sea: 650, air: 2200, transit: "8-12 days" },
    { from: "Hamburg, Germany", to: "Chittagong, Bangladesh", sea: 2400, air: 8500, transit: "28-35 days" },
    { from: "Port Klang, Malaysia", to: "Chittagong, Bangladesh", sea: 900, air: 3200, transit: "14-18 days" },
    { from: "Busan, South Korea", to: "Chittagong, Bangladesh", sea: 1100, air: 4100, transit: "16-20 days" },
  ];

  const calculate = () => {
    setCalculating(true);
    setTimeout(() => {
      const w = parseFloat(form.weight) || 1000;
      const base = form.type === "Sea Freight" ? 1.2 : 4.5;
      const freight = Math.round(w * base);
      const insurance = Math.round(freight * 0.005);
      const customs = Math.round(freight * 0.08);
      const handling = 350;
      setResult({ freight, insurance, customs, handling, total: freight + insurance + customs + handling, transit: form.type === "Sea Freight" ? "18-22 days" : "3-5 days" });
      setCalculating(false);
    }, 800);
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Rate Calculator</h1>
        <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Estimate your shipment cost instantly</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <Card style={{ marginBottom: 16 }}>
            <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Shipment Details</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, display: "block", marginBottom: 6 }}>Origin Port</label>
                <select value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, outline: "none", boxSizing: "border-box" }}>
                  <option value="">Select origin port…</option>
                  {["Shanghai, China", "Mumbai, India", "Hamburg, Germany", "Port Klang, Malaysia", "Busan, South Korea", "Dubai, UAE"].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, display: "block", marginBottom: 6 }}>Destination Port</label>
                <select value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, outline: "none", boxSizing: "border-box" }}>
                  <option value="">Select destination…</option>
                  {["Chittagong, Bangladesh", "Dhaka (Air), Bangladesh", "Mongla, Bangladesh"].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Input label="Total Weight (kg)" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} placeholder="e.g. 5000" icon="⚖️" />
                <Input label="Volume (CBM)" value={form.volume} onChange={e => setForm({ ...form, volume: e.target.value })} placeholder="e.g. 12.5" icon="📦" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, display: "block", marginBottom: 6 }}>Shipping Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, outline: "none" }}>
                    {["Sea Freight", "Air Freight", "Express Air"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, display: "block", marginBottom: 6 }}>Incoterm</label>
                  <select value={form.incoterm} onChange={e => setForm({ ...form, incoterm: e.target.value })} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, outline: "none" }}>
                    {["FOB", "CIF", "EXW", "DDP", "CFR"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <Btn onClick={calculate} disabled={calculating} style={{ justifyContent: "center" }}>
                {calculating ? "Calculating…" : "🔍 Calculate Rate"}
              </Btn>
            </div>
          </Card>

          <Card>
            <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 700, color: colors.navy }}>Popular Routes</h3>
            {routes.map(r => (
              <div key={r.from} onClick={() => setForm({ ...form, from: r.from, to: r.to })} style={{ padding: "10px 12px", borderRadius: 10, marginBottom: 6, cursor: "pointer", border: `1px solid ${colors.slate200}`, transition: "all 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = colors.accent}
                onMouseLeave={e => e.currentTarget.style.borderColor = colors.slate200}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: colors.navy }}>{r.from.split(",")[0]} → {r.to.split(",")[0]}</div>
                  <div style={{ fontSize: 12, color: colors.slate400 }}>{r.transit}</div>
                </div>
                <div style={{ fontSize: 12, color: colors.slate600, marginTop: 2 }}>Sea: from ${r.sea} · Air: from ${r.air}</div>
              </div>
            ))}
          </Card>
        </div>

        <div>
          {result ? (
            <Card style={{ border: `2px solid ${colors.accent}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: colors.navy }}>Cost Estimate</h2>
                <Badge status="Active" />
              </div>
              <div style={{ background: `linear-gradient(135deg, ${colors.navy}, #1a3a6e)`, borderRadius: 14, padding: 20, color: "white", marginBottom: 20, textAlign: "center" }}>
                <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 4 }}>Total Estimated Cost</div>
                <div style={{ fontSize: 38, fontWeight: 900 }}>${result.total.toLocaleString()}</div>
                <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>Transit time: {result.transit}</div>
              </div>
              {[
                ["Ocean/Air Freight", result.freight, colors.accent],
                ["Insurance (0.5%)", result.insurance, colors.emerald],
                ["Customs & Duties (8%)", result.customs, colors.amber],
                ["Port Handling", result.handling, "#8B5CF6"],
              ].map(([label, val, color]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${colors.slate100}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: color }} />
                    <span style={{ fontSize: 14, color: colors.slate700 }}>{label}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: colors.navy }}>${val.toLocaleString()}</span>
                </div>
              ))}
              <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1, justifyContent: "center" }}>📋 Get Formal Quote</Btn>
                <Btn variant="secondary" style={{ flex: 1, justifyContent: "center" }}>📄 Export PDF</Btn>
              </div>
            </Card>
          ) : (
            <Card style={{ textAlign: "center", padding: "60px 24px", border: `2px dashed ${colors.slate200}` }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🗺️</div>
              <div style={{ fontWeight: 700, fontSize: 18, color: colors.navy, marginBottom: 8 }}>Enter shipment details</div>
              <div style={{ fontSize: 14, color: colors.slate400 }}>Fill in the form and click Calculate Rate to get an instant cost estimate for your shipment.</div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── SHIPMENT SCHEDULER PAGE ──────────────────────────────────────────────────
const SchedulerPage = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dates = [9, 10, 11, 12, 13, 14, 15];
  const scheduled = [
    { day: 1, title: "SHP-1042 Pickup", time: "9:00 AM", color: colors.accent },
    { day: 2, title: "ORD-2843 Dispatch", time: "2:00 PM", color: colors.emerald },
    { day: 3, title: "Customs Inspection", time: "11:00 AM", color: colors.amber },
    { day: 4, title: "SHP-1040 Arrival ETA", time: "All day", color: colors.rose },
    { day: 5, title: "SUP-003 Meeting", time: "3:30 PM", color: "#8B5CF6" },
  ];

  const upcoming = [
    { id: "SCH-001", type: "Pickup", shipment: "SHP-1042", date: "Jun 10, 2026", time: "9:00 AM", location: "Kamalapur ICD, Dhaka", status: "Confirmed" },
    { id: "SCH-002", type: "Delivery", shipment: "SHP-1038", date: "Jun 12, 2026", time: "2:00 PM", location: "Chittagong Port", status: "Pending" },
    { id: "SCH-003", type: "Inspection", shipment: "SHP-1040", date: "Jun 14, 2026", time: "11:00 AM", location: "Customs House, Ctg", status: "Confirmed" },
    { id: "SCH-004", type: "Arrival", shipment: "SHP-1041", date: "Jun 18, 2026", time: "All day", location: "Chittagong Port", status: "Scheduled" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Shipment Scheduler</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>June 2026 · Week 2</p>
        </div>
        <Btn>+ Schedule Event</Btn>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
          {days.map((day, i) => (
            <div key={day} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: colors.slate400, fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>{day}</div>
              <div style={{ width: 36, height: 36, borderRadius: "50%", margin: "0 auto 8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15,
                background: i === 3 ? colors.navy : "transparent", color: i === 3 ? "white" : colors.navy }}>{dates[i]}</div>
              <div style={{ minHeight: 80, borderRadius: 10, background: colors.slate50, padding: 6, border: `1px dashed ${colors.slate200}` }}>
                {scheduled.filter(s => s.day === i).map(s => (
                  <div key={s.title} style={{ background: s.color + "20", border: `1px solid ${s.color}40`, borderRadius: 6, padding: "4px 6px", marginBottom: 4 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: s.color }}>{s.time}</div>
                    <div style={{ fontSize: 10, color: colors.navy, fontWeight: 600, lineHeight: 1.3 }}>{s.title}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Upcoming Events</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["ID", "Type", "Shipment", "Date & Time", "Location", "Status"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {upcoming.map(u => (
              <tr key={u.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "12px", fontSize: 13, color: colors.accent, fontWeight: 700 }}>{u.id}</td>
                <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: colors.navy }}>{u.type}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{u.shipment}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate800 }}>{u.date} · {u.time}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{u.location}</td>
                <td style={{ padding: "12px" }}><Badge status={u.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── LIVE MAP TRACKER PAGE ────────────────────────────────────────────────────
const MapTrackerPage = () => {
  const [selected, setSelected] = useState(null);

  const vessels = [
    { id: "SHP-1041", name: "Ever Golden", carrier: "Evergreen", from: "Shanghai", to: "Chittagong", lat: 12, lng: 88, progress: 65, status: "At Sea", color: colors.accent },
    { id: "SHP-1040", name: "Maersk Busan", carrier: "Maersk", from: "Busan", to: "Chittagong", lat: 16, lng: 91, progress: 80, status: "Near Port", color: colors.emerald },
    { id: "SHP-1038", name: "CMA Jade", carrier: "CMA CGM", from: "Port Klang", to: "Chittagong", lat: 22, lng: 91.8, progress: 90, status: "Customs", color: colors.amber },
  ];

  const ports = [
    { name: "Shanghai", lat: 31, lng: 121, icon: "🏭" },
    { name: "Busan", lat: 35, lng: 129, icon: "🏭" },
    { name: "Port Klang", lat: 3, lng: 101, icon: "🏭" },
    { name: "Chittagong", lat: 22.3, lng: 91.8, icon: "⚓" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Live Map Tracker</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{vessels.length} vessels currently tracked</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="secondary">🔄 Refresh</Btn>
          <Btn>+ Track New</Btn>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>
        <Card style={{ padding: 0, overflow: "hidden", minHeight: 480 }}>
          <div style={{ position: "relative", height: 480, background: "linear-gradient(180deg, #0a2342 0%, #0d3060 40%, #0a4a7a 70%, #0d6e8a 100%)", overflow: "hidden" }}>
            {/* Ocean grid lines */}
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${i * 14}%`, height: 1, background: "rgba(255,255,255,0.04)" }} />
            ))}
            {[...Array(12)].map((_, i) => (
              <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: `${i * 9}%`, width: 1, background: "rgba(255,255,255,0.04)" }} />
            ))}

            {/* Map label */}
            <div style={{ position: "absolute", top: 12, left: 16, color: "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 700, letterSpacing: "1px" }}>INDIAN OCEAN / BAY OF BENGAL</div>

            {/* Route lines */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <line x1="75%" y1="8%" x2="68%" y2="72%" stroke={colors.accent} strokeWidth="1.5" strokeDasharray="6,4" opacity="0.4" />
              <line x1="82%" y1="20%" x2="68%" y2="72%" stroke={colors.emerald} strokeWidth="1.5" strokeDasharray="6,4" opacity="0.4" />
              <line x1="50%" y1="85%" x2="68%" y2="72%" stroke={colors.amber} strokeWidth="1.5" strokeDasharray="6,4" opacity="0.4" />
            </svg>

            {/* Vessels */}
            {vessels.map(v => {
              const x = v.id === "SHP-1041" ? 55 : v.id === "SHP-1040" ? 62 : 66;
              const y = v.id === "SHP-1041" ? 45 : v.id === "SHP-1040" ? 58 : 68;
              return (
                <div key={v.id} onClick={() => setSelected(selected?.id === v.id ? null : v)} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)", cursor: "pointer" }}>
                  <div style={{ position: "relative" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: v.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: `0 0 16px ${v.color}80`, border: "2px solid white" }}>🚢</div>
                    {selected?.id === v.id && (
                      <div style={{ position: "absolute", bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)", background: colors.navy, color: "white", padding: "8px 12px", borderRadius: 10, fontSize: 12, whiteSpace: "nowrap", boxShadow: "0 4px 16px rgba(0,0,0,0.4)" }}>
                        <div style={{ fontWeight: 700 }}>{v.name}</div>
                        <div style={{ opacity: 0.8 }}>{v.from} → {v.to}</div>
                        <div style={{ color: v.color, fontWeight: 700 }}>{v.progress}% complete</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Port markers */}
            <div style={{ position: "absolute", left: "68%", top: "72%", transform: "translate(-50%,-50%)" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: colors.emerald, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, border: "2px solid white" }}>⚓</div>
              <div style={{ fontSize: 10, color: "white", fontWeight: 700, marginTop: 2, textAlign: "center", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}>Chittagong</div>
            </div>

            <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.5)", borderRadius: 10, padding: "8px 12px", display: "flex", gap: 12 }}>
              {vessels.map(v => (
                <div key={v.id} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: v.color }} />
                  <span style={{ fontSize: 11, color: "white" }}>{v.id}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {vessels.map(v => (
            <Card key={v.id} onClick={() => setSelected(selected?.id === v.id ? null : v)} style={{ cursor: "pointer", border: selected?.id === v.id ? `2px solid ${v.color}` : `1px solid ${colors.slate200}`, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontWeight: 800, fontSize: 14, color: colors.navy }}>{v.id}</span>
                <Badge status={v.status} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: colors.slate700, marginBottom: 4 }}>{v.name}</div>
              <div style={{ fontSize: 12, color: colors.slate400, marginBottom: 10 }}>{v.carrier} · {v.from} → {v.to}</div>
              <div style={{ height: 5, background: colors.slate100, borderRadius: 6 }}>
                <div style={{ width: `${v.progress}%`, height: "100%", background: v.color, borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 11, color: colors.slate400, marginTop: 4, textAlign: "right" }}>{v.progress}%</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── CUSTOMS & DUTY PAGE ──────────────────────────────────────────────────────
const CustomsPage = () => {
  const [hsCode, setHsCode] = useState("");
  const [dutyResult, setDutyResult] = useState(null);

  const hsCodes = [
    { code: "8481.20", desc: "Valves for oil/gas lines", duty: "15%", vat: "15%", rd: "5%", total: "37%" },
    { code: "5205.11", desc: "Cotton yarn, single, uncombed", duty: "25%", vat: "15%", rd: "3%", total: "47%" },
    { code: "8542.31", desc: "Electronic integrated circuits", duty: "5%", vat: "15%", rd: "0%", total: "21%" },
    { code: "1511.10", desc: "Crude palm oil", duty: "20%", vat: "15%", rd: "3%", total: "40%" },
    { code: "8462.10", desc: "CNC forging machines", duty: "5%", vat: "15%", rd: "0%", total: "21%" },
  ];

  const clearanceSteps = [
    { label: "Bill of Entry Filed", status: "Done", date: "Jun 09" },
    { label: "Document Verification", status: "Done", date: "Jun 10" },
    { label: "Physical Inspection", status: "In Progress", date: "Jun 11" },
    { label: "Duty Assessment", status: "Pending", date: "Jun 12" },
    { label: "Duty Payment", status: "Pending", date: "—" },
    { label: "Goods Released", status: "Pending", date: "—" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Customs & Duty</h1>
        <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>HS code lookup, duty calculator & clearance tracker</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>HS Code & Duty Lookup</h2>
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <Input icon="🔍" placeholder="Enter HS Code or product name…" value={hsCode} onChange={e => setHsCode(e.target.value)} />
            </div>
            <Btn onClick={() => {
              const found = hsCodes.find(h => h.code.includes(hsCode) || h.desc.toLowerCase().includes(hsCode.toLowerCase()));
              setDutyResult(found || null);
            }}>Search</Btn>
          </div>

          {dutyResult ? (
            <div style={{ background: colors.slate50, borderRadius: 12, padding: 16, border: `1.5px solid ${colors.accent}` }}>
              <div style={{ fontSize: 11, color: colors.slate400, fontWeight: 700, marginBottom: 4 }}>HS CODE</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: colors.navy, marginBottom: 4 }}>{dutyResult.code}</div>
              <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 16 }}>{dutyResult.desc}</div>
              {[["Import Duty", dutyResult.duty, colors.accent], ["VAT", dutyResult.vat, colors.emerald], ["Regulatory Duty", dutyResult.rd, colors.amber]].map(([l, v, c]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${colors.slate200}` }}>
                  <span style={{ fontSize: 13, color: colors.slate600 }}>{l}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: c }}>{v}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0", marginTop: 4 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: colors.navy }}>Total Tax Incidence</span>
                <span style={{ fontSize: 18, fontWeight: 900, color: colors.rose }}>{dutyResult.total}</span>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 10, fontWeight: 600 }}>Common HS Codes:</div>
              {hsCodes.map(h => (
                <div key={h.code} onClick={() => { setHsCode(h.code); setDutyResult(h); }} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 8, cursor: "pointer", border: `1px solid ${colors.slate200}`, marginBottom: 6, transition: "all 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = colors.accent}
                  onMouseLeave={e => e.currentTarget.style.borderColor = colors.slate200}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: colors.navy }}>{h.code}</div>
                    <div style={{ fontSize: 12, color: colors.slate400 }}>{h.desc}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: colors.rose }}>{h.total}</div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Clearance Tracker — ORD-2838</h2>
          <div style={{ padding: 12, background: colors.amber + "18", borderRadius: 10, marginBottom: 16, border: `1px solid ${colors.amber}40` }}>
            <div style={{ fontWeight: 700, color: colors.amber, fontSize: 13 }}>⏳ Physical Inspection in Progress</div>
            <div style={{ fontSize: 12, color: colors.slate600, marginTop: 2 }}>Estimated clearance: Jun 13, 2026</div>
          </div>
          {clearanceSteps.map((s, i) => (
            <div key={s.label} style={{ display: "flex", gap: 14, marginBottom: 16, alignItems: "flex-start" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0,
                  background: s.status === "Done" ? colors.emerald : s.status === "In Progress" ? colors.amber : colors.slate200,
                  color: s.status === "Pending" ? colors.slate400 : "white",
                }}>{s.status === "Done" ? "✓" : i + 1}</div>
                {i < clearanceSteps.length - 1 && <div style={{ width: 2, height: 20, background: s.status === "Done" ? colors.emerald : colors.slate200, marginTop: 4 }} />}
              </div>
              <div style={{ paddingTop: 4 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: s.status === "Pending" ? colors.slate400 : colors.navy }}>{s.label}</div>
                <div style={{ fontSize: 12, color: colors.slate400 }}>{s.date}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

// ─── DOCUMENTS PAGE ───────────────────────────────────────────────────────────
const DocumentsPage = () => {
  const [docs, setDocs] = useState([
    { id: "DOC-001", name: "Bill of Lading — SHP-1041", type: "B/L", orderId: "ORD-2841", date: "Jun 08, 2026", size: "1.2 MB", status: "Verified" },
    { id: "DOC-002", name: "Letter of Credit — ORD-2840", type: "LC", orderId: "ORD-2840", date: "Jun 04, 2026", size: "980 KB", status: "Verified" },
    { id: "DOC-003", name: "Commercial Invoice — INV-3039", type: "Invoice", orderId: "ORD-2839", date: "Jun 03, 2026", size: "650 KB", status: "Pending" },
    { id: "DOC-004", name: "Packing List — ORD-2838", type: "Packing", orderId: "ORD-2838", date: "May 28, 2026", size: "420 KB", status: "Verified" },
    { id: "DOC-005", name: "Certificate of Origin — ORD-2837", type: "CoO", orderId: "ORD-2837", date: "May 23, 2026", size: "550 KB", status: "Verified" },
    { id: "DOC-006", name: "Phytosanitary Certificate", type: "Health", orderId: "ORD-2838", date: "May 27, 2026", size: "300 KB", status: "Expired" },
  ]);

  const typeIcon = { "B/L": "📋", "LC": "🏦", "Invoice": "🧾", "Packing": "📦", "CoO": "🌍", "Health": "🏥" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Document Center</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Manage all your trade documents in one place</p>
        </div>
        <Btn>+ Upload Document</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
        {[["B/L", "Bill of Lading", "📋"], ["LC", "Letter of Credit", "🏦"], ["CoO", "Certificate of Origin", "🌍"], ["Invoice", "Commercial Invoice", "🧾"], ["Packing", "Packing List", "📦"], ["Health", "Health/Phyto Cert", "🏥"]].map(([type, label, icon]) => (
          <div key={type} style={{ padding: "14px 16px", borderRadius: 12, border: `1px solid ${colors.slate200}`, background: colors.white, display: "flex", alignItems: "center", gap: 12, cursor: "pointer", transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.background = colors.accent + "08"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = colors.slate200; e.currentTarget.style.background = colors.white; }}>
            <span style={{ fontSize: 22 }}>{icon}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: colors.navy }}>{label}</div>
              <div style={{ fontSize: 12, color: colors.slate400 }}>{docs.filter(d => d.type === type).length} docs</div>
            </div>
          </div>
        ))}
      </div>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: colors.navy }}>All Documents</h2>
          <Input icon="🔍" placeholder="Search documents…" style={{ width: 250 }} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Document", "Type", "Order", "Date", "Size", "Status", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {docs.map(d => (
              <tr key={d.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{typeIcon[d.type]}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: colors.navy }}>{d.name}</div>
                      <div style={{ fontSize: 11, color: colors.slate400 }}>{d.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{d.type}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.accent, fontWeight: 600 }}>{d.orderId}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{d.date}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate400 }}>{d.size}</td>
                <td style={{ padding: "12px" }}><Badge status={d.status} /></td>
                <td style={{ padding: "12px", display: "flex", gap: 6 }}>
                  <Btn variant="secondary" style={{ fontSize: 12, padding: "4px 10px" }}>👁 View</Btn>
                  <Btn variant="secondary" style={{ fontSize: 12, padding: "4px 10px" }}>⬇️</Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── REPORTS PAGE ────────────────────────────────────────────────────────────
const ReportsPage = () => {
  const reports = [
    { title: "Monthly Trade Summary — May 2026", type: "Trade", size: "2.4 MB", date: "Jun 01, 2026", format: "PDF" },
    { title: "Shipment Performance Report Q2", type: "Logistics", size: "1.8 MB", date: "Jun 01, 2026", format: "Excel" },
    { title: "Customs Duty & Tax Report — May", type: "Finance", size: "980 KB", date: "Jun 01, 2026", format: "PDF" },
    { title: "Supplier Evaluation Report", type: "Procurement", size: "1.1 MB", date: "May 15, 2026", format: "PDF" },
    { title: "Import Expenditure Breakdown", type: "Finance", size: "750 KB", date: "May 01, 2026", format: "Excel" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Reports & Export</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Download and schedule trade reports</p>
        </div>
        <Btn>+ Generate Report</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 20 }}>
        {[
          { title: "Trade Summary", desc: "Import/export volumes, values, and trends", icon: "📊", color: colors.accent },
          { title: "Shipment Report", desc: "Delivery performance and carrier analytics", icon: "🚢", color: colors.emerald },
          { title: "Financial Report", desc: "Invoices, payments, duties, and taxes", icon: "💰", color: colors.amber },
          { title: "Supplier Report", desc: "Supplier ratings, reliability, and spend", icon: "🏭", color: "#8B5CF6" },
        ].map(r => (
          <div key={r.title} style={{ padding: 20, borderRadius: 14, border: `1.5px solid ${colors.slate200}`, background: colors.white, display: "flex", gap: 16, cursor: "pointer", transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = r.color; e.currentTarget.style.boxShadow = `0 4px 16px ${r.color}20`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = colors.slate200; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: r.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{r.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: colors.navy, marginBottom: 4 }}>{r.title}</div>
              <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 12 }}>{r.desc}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn style={{ fontSize: 12, padding: "5px 12px", background: r.color }}>📄 PDF</Btn>
                <Btn variant="secondary" style={{ fontSize: 12, padding: "5px 12px" }}>📊 Excel</Btn>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Card>
        <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: colors.navy }}>Recent Reports</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Report Name", "Type", "Format", "Size", "Generated", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reports.map(r => (
              <tr key={r.title} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: colors.navy }}>{r.title}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{r.type}</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ background: r.format === "PDF" ? "#FEE2E2" : "#D1FAE5", color: r.format === "PDF" ? "#991B1B" : "#065F46", padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{r.format}</span>
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate400 }}>{r.size}</td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{r.date}</td>
                <td style={{ padding: "12px" }}><Btn variant="secondary" style={{ fontSize: 12, padding: "4px 12px" }}>⬇️ Download</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── MARKETPLACE PAGE ─────────────────────────────────────────────────────────
const MarketplacePage = () => {
  const [tab, setTab] = useState("listings");
  const listings = [
    { id: "MKT-001", title: "5,000 MT Cotton Yarn Grade A — Bulk Offer", seller: "Rajasthan Textiles", country: "🇮🇳 India", price: "$14.50/kg", minOrder: "500 MT", category: "Textiles", posted: "Jun 10", type: "sell" },
    { id: "MKT-002", title: "Industrial CNC Parts — Immediate Stock", seller: "Bayern Maschinenbau", country: "🇩🇪 Germany", price: "$285/unit", minOrder: "10 units", category: "Machinery", posted: "Jun 09", type: "sell" },
    { id: "MKT-003", title: "WANTED: Refined Palm Oil 200 MT monthly", seller: "FoodPack Industries BD", country: "🇧🇩 Bangladesh", price: "Negotiable", minOrder: "200 MT", category: "Food & Agri", posted: "Jun 08", type: "rfq" },
    { id: "MKT-004", title: "Electronic Components Kit — 50k units", seller: "Busan Electronics", country: "🇰🇷 South Korea", price: "$6.80/unit", minOrder: "1,000 units", category: "Electronics", posted: "Jun 07", type: "sell" },
    { id: "MKT-005", title: "WANTED: Pharmaceutical Raw Materials", seller: "MedCorp BD", country: "🇧🇩 Bangladesh", price: "Negotiable", minOrder: "100 kg", category: "Healthcare", posted: "Jun 06", type: "rfq" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Trade Marketplace</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Connect with buyers & sellers globally</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="ghost">+ Post RFQ</Btn>
          <Btn>+ List Product</Btn>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[["listings", "All Listings"], ["sell", "Sell Offers"], ["rfq", "RFQ / Buy Requests"]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            padding: "8px 18px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
            background: tab === key ? colors.navy : colors.slate100,
            color: tab === key ? "white" : colors.slate600,
          }}>{label}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {listings.filter(l => tab === "listings" || l.type === tab).map(l => (
          <Card key={l.id} style={{ display: "flex", gap: 20, padding: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: l.type === "rfq" ? colors.amber + "20" : colors.accent + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
              {l.type === "rfq" ? "🛒" : "📦"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: colors.navy }}>{l.title}</div>
                  <div style={{ fontSize: 13, color: colors.slate600, marginTop: 2 }}>{l.seller} · {l.country}</div>
                </div>
                <span style={{ background: l.type === "rfq" ? colors.amber + "20" : colors.accent + "20", color: l.type === "rfq" ? "#92400E" : colors.accentDark, padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                  {l.type === "rfq" ? "🛒 RFQ" : "📦 Sell"}
                </span>
              </div>
              <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: colors.navy }}>{l.price}</div>
                <div style={{ fontSize: 13, color: colors.slate400 }}>Min. Order: {l.minOrder}</div>
                <span style={{ background: colors.slate100, color: colors.slate600, padding: "2px 10px", borderRadius: 20, fontSize: 12 }}>{l.category}</span>
                <div style={{ fontSize: 12, color: colors.slate400, marginLeft: "auto" }}>Posted {l.posted}</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
              <Btn style={{ fontSize: 13 }}>{l.type === "rfq" ? "Submit Quote" : "Contact Seller"}</Btn>
              <Btn variant="secondary" style={{ fontSize: 13 }}>View Details</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── PARTNER NETWORK PAGE ─────────────────────────────────────────────────────
const PartnersPage = () => {
  const partners = [
    { id: "PTN-001", name: "Bangladesh Freight Forwarders Ltd.", type: "Freight Forwarder", city: "Chittagong", rating: 4.8, jobs: 142, verified: true, services: ["FCL", "LCL", "Air Cargo"] },
    { id: "PTN-002", name: "Meghna C&F Agency", type: "C&F Agent", city: "Chittagong", rating: 4.6, jobs: 230, verified: true, services: ["Customs Clearance", "Documentation"] },
    { id: "PTN-003", name: "Dhaka Central Warehouse", type: "Warehouse", city: "Dhaka", rating: 4.4, jobs: 88, verified: true, services: ["Storage", "Cold Chain", "Distribution"] },
    { id: "PTN-004", name: "Bengal Air Cargo Services", type: "Air Freight", city: "Dhaka", rating: 4.7, jobs: 65, verified: false, services: ["Air Freight", "Express Delivery"] },
    { id: "PTN-005", name: "GreenLink Transport BD", type: "Last Mile", city: "Dhaka", rating: 4.3, jobs: 310, verified: true, services: ["Last Mile", "Door Delivery"] },
  ];

  const typeColor = { "Freight Forwarder": colors.accent, "C&F Agent": colors.emerald, "Warehouse": colors.amber, "Air Freight": "#8B5CF6", "Last Mile": colors.rose };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>Partner Network</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>Freight forwarders, C&F agents, warehouses & more</p>
        </div>
        <Btn>+ Become a Partner</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 20 }}>
        {[["🚢", "Freight Forwarder", "12"], ["🏛️", "C&F Agent", "8"], ["🏗️", "Warehouse", "15"], ["✈️", "Air Freight", "6"], ["🚛", "Last Mile", "22"]].map(([icon, type, count]) => (
          <div key={type} style={{ padding: 14, borderRadius: 12, border: `1px solid ${colors.slate200}`, textAlign: "center", cursor: "pointer", background: colors.white }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.background = colors.accent + "08"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = colors.slate200; e.currentTarget.style.background = colors.white; }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: colors.navy }}>{type}</div>
            <div style={{ fontSize: 11, color: colors.slate400 }}>{count} partners</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {partners.map(p => (
          <Card key={p.id} style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: (typeColor[p.type] || colors.accent) + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
              {p.type === "Freight Forwarder" ? "🚢" : p.type === "C&F Agent" ? "🏛️" : p.type === "Warehouse" ? "🏗️" : p.type === "Air Freight" ? "✈️" : "🚛"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: colors.navy }}>{p.name}</span>
                {p.verified && <span style={{ background: "#D1FAE5", color: "#065F46", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>✓ Verified</span>}
              </div>
              <div style={{ fontSize: 13, color: colors.slate600, marginBottom: 8 }}>
                <span style={{ background: (typeColor[p.type] || colors.accent) + "20", color: typeColor[p.type] || colors.accent, padding: "2px 8px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginRight: 8 }}>{p.type}</span>
                📍 {p.city} · {p.jobs} jobs completed
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {p.services.map(s => <span key={s} style={{ background: colors.slate100, color: colors.slate600, padding: "2px 10px", borderRadius: 20, fontSize: 11 }}>{s}</span>)}
              </div>
            </div>
            <div style={{ textAlign: "center", marginRight: 8 }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: colors.amber }}>★ {p.rating}</div>
              <div style={{ fontSize: 11, color: colors.slate400 }}>Rating</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn style={{ fontSize: 13 }}>Contact</Btn>
              <Btn variant="secondary" style={{ fontSize: 13 }}>Profile</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── USER MANAGEMENT PAGE ─────────────────────────────────────────────────────
const UsersPage = () => {
  const [users, setUsers] = useState([
    { id: "USR-001", name: "Rahim Uddin", email: "rahim@dhakaglobal.com.bd", role: "Admin", dept: "Operations", status: "Active", last: "Today" },
    { id: "USR-002", name: "Fatema Begum", email: "fatema@dhakaglobal.com.bd", role: "Manager", dept: "Procurement", status: "Active", last: "Today" },
    { id: "USR-003", name: "Kamal Hossain", email: "kamal@dhakaglobal.com.bd", role: "Viewer", dept: "Finance", status: "Active", last: "Jun 10" },
    { id: "USR-004", name: "Nasrin Akter", email: "nasrin@dhakaglobal.com.bd", role: "Manager", dept: "Logistics", status: "Inactive", last: "May 30" },
  ]);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: "", email: "", role: "Viewer", dept: "" });

  const roles = ["Admin", "Manager", "Viewer"];
  const roleColor = { Admin: colors.rose, Manager: colors.accent, Viewer: colors.emerald };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.navy, margin: 0 }}>User Management</h1>
          <p style={{ color: colors.slate600, margin: "4px 0 0", fontSize: 14 }}>{users.length} team members</p>
        </div>
        <Btn onClick={() => setShowInvite(!showInvite)}>+ Invite Member</Btn>
      </div>

      {showInvite && (
        <Card style={{ marginBottom: 16, border: `1.5px dashed ${colors.accent}`, background: colors.slate50 }}>
          <h3 style={{ margin: "0 0 16px", color: colors.navy }}>Invite Team Member</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12, marginBottom: 14 }}>
            <Input label="Full Name" value={inviteForm.name} onChange={e => setInviteForm({ ...inviteForm, name: e.target.value })} placeholder="Name" icon="👤" />
            <Input label="Email" value={inviteForm.email} onChange={e => setInviteForm({ ...inviteForm, email: e.target.value })} placeholder="email@company.com" icon="✉️" />
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, display: "block", marginBottom: 6 }}>Role</label>
              <select value={inviteForm.role} onChange={e => setInviteForm({ ...inviteForm, role: e.target.value })} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${colors.slate200}`, fontSize: 14, outline: "none" }}>
                {roles.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <Input label="Department" value={inviteForm.dept} onChange={e => setInviteForm({ ...inviteForm, dept: e.target.value })} placeholder="e.g. Operations" icon="🏢" />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={() => {
              if (!inviteForm.name || !inviteForm.email) return;
              setUsers([...users, { id: `USR-00${users.length + 1}`, ...inviteForm, status: "Active", last: "Never" }]);
              setShowInvite(false);
              setInviteForm({ name: "", email: "", role: "Viewer", dept: "" });
            }}>Send Invite</Btn>
            <Btn variant="secondary" onClick={() => setShowInvite(false)}>Cancel</Btn>
          </div>
        </Card>
      )}

      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              {["Member", "Role", "Department", "Status", "Last Active", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${colors.navy}, ${colors.accent})`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 14 }}>
                      {u.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: colors.navy }}>{u.name}</div>
                      <div style={{ fontSize: 12, color: colors.slate400 }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px" }}>
                  <span style={{ background: (roleColor[u.role] || colors.slate400) + "20", color: roleColor[u.role] || colors.slate600, padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{u.role}</span>
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate600 }}>{u.dept}</td>
                <td style={{ padding: "12px" }}><Badge status={u.status} /></td>
                <td style={{ padding: "12px", fontSize: 13, color: colors.slate400 }}>{u.last}</td>
                <td style={{ padding: "12px", display: "flex", gap: 6 }}>
                  <Btn variant="secondary" style={{ fontSize: 12, padding: "4px 10px" }}>Edit</Btn>
                  <Btn variant="danger" style={{ fontSize: 12, padding: "4px 10px" }} onClick={() => setUsers(users.filter(x => x.id !== u.id))}>Remove</Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 700, color: colors.navy }}>Role Permissions</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.slate100}` }}>
              <th style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: colors.slate400, fontWeight: 600 }}>Permission</th>
              {roles.map(r => <th key={r} style={{ textAlign: "center", padding: "8px", fontSize: 12, color: roleColor[r], fontWeight: 700 }}>{r}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ["View Dashboard", true, true, true],
              ["Manage Orders", true, true, false],
              ["Manage Products", true, true, false],
              ["View Invoices", true, true, true],
              ["Pay Invoices", true, false, false],
              ["Invite Members", true, false, false],
              ["System Settings", true, false, false],
            ].map(([perm, ...vals]) => (
              <tr key={perm} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                <td style={{ padding: "10px 12px", fontSize: 13, color: colors.slate700 }}>{perm}</td>
                {vals.map((v, i) => (
                  <td key={i} style={{ textAlign: "center", padding: "10px", fontSize: 16 }}>{v ? "✅" : "❌"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── LAYOUT ──────────────────────────────────────────────────────────────────
const AppLayout = ({ children, page, setPage, user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div style={{ minHeight: "100vh", background: colors.slate50, fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
      <Navbar page={page} setPage={setPage} user={user} onLogout={onLogout} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Sidebar page={page} setPage={setPage} open={sidebarOpen} />
      <main style={{ marginLeft: sidebarOpen ? 220 : 0, marginTop: 60, padding: 28, transition: "margin-left 0.25s ease", minHeight: "calc(100vh - 60px)" }}>
        {children}
      </main>
    </div>
  );
};

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState(false);
  const [page, setPage] = useState("dashboard");

  const handleLogin = (userData) => {
    setUser(userData);
    setAuthMode(false);
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setAuthMode(false);
  };

  if (!user && !authMode) return <HomePage onGetStarted={() => setAuthMode(true)} />;
  if (!user && authMode) return <AuthPage onLogin={handleLogin} />;

  return (
    <AppLayout page={page} setPage={setPage} user={user} onLogout={handleLogout}>
      {page === "dashboard" && <DashboardPage setPage={setPage} />}
      {page === "analytics" && <AnalyticsPage />}
      {page === "notifications" && <NotificationsPage />}
      {page === "products" && <ProductsPage />}
      {page === "orders" && <OrdersPage />}
      {page === "marketplace" && <MarketplacePage />}
      {page === "rate-calculator" && <RateCalculatorPage />}
      {page === "shipments" && <ShipmentsPage />}
      {page === "scheduler" && <SchedulerPage />}
      {page === "map-tracker" && <MapTrackerPage />}
      {page === "customs" && <CustomsPage />}
      {page === "invoices" && <InvoicesPage />}
      {page === "documents" && <DocumentsPage />}
      {page === "reports" && <ReportsPage />}
      {page === "suppliers" && <SuppliersPage />}
      {page === "partners" && <PartnersPage />}
      {page === "users" && <UsersPage />}
      {page === "support" && <SupportPage />}
      {page === "settings" && <SettingsPage user={user} />}
      {page === "profile" && <ProfilePage />}
    </AppLayout>
  );
}
