# GlobalBD Trade — v2 Full Website

React + Tailwind CSS + Framer Motion

---

## 🆕 What's New in v2

| Feature | Status |
|---------|--------|
| 🌙 Dark Mode | ✅ Toggle in navbar |
| 🌐 Bilingual (EN/বাংলা) | ✅ Toggle in navbar |
| 💬 WhatsApp Float Button | ✅ Bottom-right corner |
| 📦 Shipment Tracking | ✅ /tracking page |
| ❓ FAQ Page | ✅ /faq page |
| 💰 Pricing Page | ✅ /pricing page |
| 🔐 Login / Register | ✅ With admin panel |
| 📊 Admin Dashboard | ✅ Leads + Users |
| 👤 Client Dashboard | ✅ My inquiries + profile |

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx      ← Dark mode + Lang toggle + Auth
│   ├── Footer.jsx      ← Full footer with all links
│   ├── WhatsApp.jsx    ← Floating WhatsApp chat button
│   └── UI.jsx          ← Btn, Field, Tag, FadeIn, SectionHeader
├── context/
│   ├── AuthContext.jsx ← Login/logout state
│   └── ThemeContext.jsx← Dark mode + Language state
├── data/
│   ├── constants.js    ← Countries, products, services
│   ├── storage.js      ← localStorage helpers
│   └── translations.js ← EN + BN translations
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Import.jsx
│   ├── Export.jsx
│   ├── Products.jsx
│   ├── Quote.jsx       ← Lead form ⭐
│   ├── Contact.jsx
│   ├── Tracking.jsx    ← 🆕 Shipment tracker
│   ├── FAQ.jsx         ← 🆕 10 Q&A accordion
│   ├── Pricing.jsx     ← 🆕 3-tier pricing
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ClientDashboard.jsx
│   └── AdminPanel.jsx
├── styles/index.css
├── App.jsx
└── index.js
```

---

## 🚀 Setup

```bash
npm install
npm start
```

## 🔐 Admin Login
```
Email:    admin@globalbd.trade
Password: admin123
```

## 🎨 Design
- **Fonts:** Syne (display) + Inter (body)
- **Palette:** Cream #F5F2EC · Ink #0A0A0A · Rust #C44B2B · Sage #4A6741 · Sand #C8B89A
- **Dark mode:** CSS variables via data-theme attribute
- **Motion:** Framer Motion — page transitions, scroll fade-ins, accordion, marquee

## 🔧 Customization
- Company name: `Navbar.jsx` + `Footer.jsx`
- Phone number: `WhatsApp.jsx` (line 5)
- Colors: `tailwind.config.js`
- Translations: `data/translations.js`
- Products/Countries: `data/constants.js`
