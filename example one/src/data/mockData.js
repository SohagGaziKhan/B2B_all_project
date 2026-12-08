export const products = [
  { id: 1, name: 'Industrial Steel Pipes', category: 'Raw Materials', price: 1240, unit: 'per ton', origin: 'China', stock: 5000, rating: 4.5, moq: 50 },
  { id: 2, name: 'Electronic Components Kit', category: 'Electronics', price: 380, unit: 'per unit', origin: 'Taiwan', stock: 1200, rating: 4.8, moq: 100 },
  { id: 3, name: 'Organic Cotton Fabric', category: 'Textiles', price: 890, unit: 'per roll', origin: 'India', stock: 800, rating: 4.6, moq: 20 },
  { id: 4, name: 'Solar Panels 400W', category: 'Energy', price: 2100, unit: 'per unit', origin: 'Germany', stock: 350, rating: 4.9, moq: 10 },
  { id: 5, name: 'Chemical Compounds Grade A', category: 'Chemicals', price: 560, unit: 'per kg', origin: 'USA', stock: 10000, rating: 4.3, moq: 500 },
  { id: 6, name: 'Automotive Parts Set', category: 'Auto', price: 3200, unit: 'per set', origin: 'Japan', stock: 200, rating: 4.7, moq: 5 },
]

export const orders = [
  { id: 'TF-2024-001', product: 'Industrial Steel Pipes', qty: 200, total: 248000, status: 'Delivered', date: '2024-05-10', destination: 'Dhaka, BD' },
  { id: 'TF-2024-002', product: 'Solar Panels 400W', qty: 50, total: 105000, status: 'In Transit', date: '2024-05-18', destination: 'Chittagong, BD' },
  { id: 'TF-2024-003', product: 'Electronic Components', qty: 500, total: 190000, status: 'Processing', date: '2024-05-22', destination: 'Dhaka, BD' },
  { id: 'TF-2024-004', product: 'Organic Cotton Fabric', qty: 80, total: 71200, status: 'Pending', date: '2024-05-25', destination: 'Sylhet, BD' },
  { id: 'TF-2024-005', product: 'Automotive Parts Set', qty: 10, total: 32000, status: 'Delivered', date: '2024-04-30', destination: 'Dhaka, BD' },
]

export const stats = [
  { label: 'Total Orders', value: '1,248', change: '+12%', up: true },
  { label: 'Revenue (USD)', value: '$4.2M', change: '+8.3%', up: true },
  { label: 'Active Shipments', value: '38', change: '-2', up: false },
  { label: 'Suppliers', value: '142', change: '+5', up: true },
]

export const recentActivity = [
  { action: 'Order TF-2024-003 moved to Processing', time: '2 hours ago', type: 'order' },
  { action: 'New product added: Chemical Compounds Grade A', time: '5 hours ago', type: 'product' },
  { action: 'Shipment TF-2024-002 cleared customs', time: '1 day ago', type: 'shipping' },
  { action: 'Invoice #INV-889 paid', time: '2 days ago', type: 'payment' },
]

export const services = [
  { title: 'Global Sourcing', desc: 'Access 10,000+ verified suppliers across 60+ countries with full compliance checks.', icon: '🌐' },
  { title: 'Freight & Logistics', desc: 'End-to-end shipping management — sea, air, and rail — with real-time tracking.', icon: '🚢' },
  { title: 'Customs Clearance', desc: 'Automated documentation and regulatory compliance across all major trade routes.', icon: '📋' },
  { title: 'Trade Finance', desc: 'Letter of credit, invoice financing, and escrow services for secure transactions.', icon: '💼' },
  { title: 'Quality Inspection', desc: 'Third-party inspection and lab testing before any shipment leaves origin.', icon: '🔍' },
  { title: 'Risk Management', desc: 'Cargo insurance, dispute resolution, and fraud protection for every order.', icon: '🛡️' },
]
