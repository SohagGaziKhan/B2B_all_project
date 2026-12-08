import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import WhatsApp from "./components/WhatsApp";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Import from "./pages/Import";
import Export from "./pages/Export";
import Products from "./pages/Products";
import Quote from "./pages/Quote";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ClientDashboard from "./pages/ClientDashboard";
import AdminPanel from "./pages/AdminPanel";
import Tracking from "./pages/Tracking";
import FAQ from "./pages/FAQ";
import Pricing from "./pages/Pricing";

import "./styles/index.css";

function AppContent() {
  const [page, setPage] = useState("home");

  function navigate(p) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const pages = {
    home: <Home setPage={navigate} />,
    about: <About setPage={navigate} />,
    services: <Services setPage={navigate} />,
    import: <Import setPage={navigate} />,
    export: <Export setPage={navigate} />,
    products: <Products setPage={navigate} />,
    quote: <Quote setPage={navigate} />,
    contact: <Contact setPage={navigate} />,
    login: <Login setPage={navigate} />,
    register: <Register setPage={navigate} />,
    client: <ClientDashboard setPage={navigate} />,
    admin: <AdminPanel setPage={navigate} />,
    tracking: <Tracking setPage={navigate} />,
    faq: <FAQ setPage={navigate} />,
    pricing: <Pricing setPage={navigate} />,
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg, #F5F2EC)" }}>
      <Navbar page={page} setPage={navigate} />
      <AnimatePresence mode="wait">
        <motion.div key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          {pages[page] || <Home setPage={navigate} />}
        </motion.div>
      </AnimatePresence>
      <WhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
