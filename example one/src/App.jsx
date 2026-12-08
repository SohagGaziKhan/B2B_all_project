import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const dashboardPages = [
  "Dashboard",
  "Orders",
  "Products",
  "Reports",
  "Settings",
];

export default function App() {
  const [page, setPage] = useState("Home");

  const inDashboard = dashboardPages.includes(page);
  const isLogin = page === "Login";

  if (isLogin) return <Login setPage={setPage} />;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!inDashboard && <Navbar page={page} setPage={setPage} />}

      {inDashboard ? (
        <div className="flex flex-1">
          <Sidebar page={page} setPage={setPage} />
          <main className="flex-1 overflow-auto bg-slate-50 min-h-screen">
            {page === "Dashboard" && <Dashboard setPage={setPage} />}
            {page === "Orders" && <Orders />}
            {page === "Products" && <Products setPage={setPage} />}
            {page === "Reports" && <Reports />}
            {page === "Settings" && <Settings />}
          </main>
        </div>
      ) : (
        <main className="flex-1">
          {page === "Home" && <Home setPage={setPage} />}
        </main>
      )}
    </div>
  );
}
