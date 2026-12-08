import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "./Icon";

export default function DashboardNavbar({ user, setUser, setPage }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    setUser(null);
    setPage("Home");
    navigate("/");
  };

  const handleNavigate = (path, pageName) => {
    setPage(pageName);
    navigate(path);
    setOpen(false);
  };

  const siteLinks = [
    { label: "Home", path: "/", icon: "🏠" },
    { label: "Services", path: "/services", icon: "⚡" },
    { label: "Products", path: "/products", icon: "📦" },
    { label: "Countries", path: "/countries", icon: "🌍" },
    { label: "About", path: "/about", icon: "ℹ️" },
    { label: "Contact", path: "/contact", icon: "📞" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#000000] border-b border-[#1A1A1A] px-3 sm:px-4 md:px-6 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavigate("/", "Home")}
          className="flex items-center gap-2 sm:gap-3 group"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 border border-[#C9A84C]/60 rounded-lg flex items-center justify-center group-hover:border-[#C9A84C] transition-colors">
            <Icon
              name="globe"
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
            />
          </div>
          <div>
            <div className="font-bold text-white text-xs sm:text-sm tracking-wide">
              BD GLOBAL
            </div>
            <div className="text-[8px] sm:text-[10px] text-gray-400 tracking-widest uppercase">
              Trade & Logistics
            </div>
          </div>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {siteLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavigate(link.path, link.label)}
              className="px-3 py-1.5 text-xs font-medium text-gray-300 hover:text-white hover:bg-[#161616] rounded-lg transition-all"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          {/* Admin Badge */}
          {user?.role === "admin" && (
            <span className="hidden sm:inline-block px-2 py-0.5 bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] font-bold rounded-lg border border-[#C9A84C]/20">
              ADMIN
            </span>
          )}

          {/* User Info */}
          <div className="hidden sm:block text-right">
            <div className="text-white font-semibold text-xs sm:text-sm">
              {user?.name || "User"}
            </div>
            <div className="text-gray-400 text-[10px] sm:text-xs">
              {user?.role === "admin" ? "🛡️ Admin" : "👤 User"}
            </div>
          </div>

          {/* Avatar - Mobile */}
          <div className="sm:hidden">
            <div className="w-8 h-8 bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] rounded-full flex items-center justify-center text-black font-bold text-xs">
              {(user?.name || "U")[0]}
            </div>
          </div>

          {/* Avatar - Desktop */}
          <div className="hidden sm:block">
            <div className="w-9 h-9 bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] rounded-full flex items-center justify-center text-black font-bold text-sm">
              {(user?.name || "U")[0]}
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] text-gray-300 rounded-lg text-[10px] sm:text-xs hover:border-[#C9A84C]/30 hover:text-white transition-all"
          >
            Logout
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-1.5 text-gray-300 hover:text-white transition-all"
          >
            <Icon name={open ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0A0A0A] border-t border-[#1A1A1A] px-4 py-4 flex flex-col gap-1">
          {siteLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavigate(link.path, link.label)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white hover:bg-[#161616] transition-all flex items-center gap-2"
            >
              <span>{link.icon}</span> {link.label}
            </button>
          ))}

          <div className="h-px bg-[#2A2A2A] my-2" />

          <button
            onClick={() => handleNavigate("/calculator", "Calculator")}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white hover:bg-[#161616] transition-all flex items-center gap-2"
          >
            🧮 Calculator
          </button>
          <button
            onClick={() => handleNavigate("/tracking", "Tracking")}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white hover:bg-[#161616] transition-all flex items-center gap-2"
          >
            📦 Track Shipment
          </button>

          <div className="h-px bg-[#2A2A2A] my-2" />

          <button
            onClick={handleLogout}
            className="px-4 py-2.5 bg-red-900/20 text-red-400 font-bold rounded-lg text-sm text-center hover:bg-red-900/30 transition-all"
          >
            🚪 Logout
          </button>
        </div>
      )}
    </nav>
  );
}
