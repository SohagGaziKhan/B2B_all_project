// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Icon from "./Icon";

// export default function Navbar({ page, setPage, user, setUser }) {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();
//   const links = [
//     { label: "Home", path: "/" },
//     { label: "Services", path: "/services" },
//     { label: "Products", path: "/products" },
//     { label: "Countries", path: "/countries" },
//     { label: "About", path: "/about" },
//     { label: "Contact", path: "/contact" },
//   ];

//   const handleNavigate = (path, pageName) => {
//     setPage(pageName);
//     navigate(path);
//     setOpen(false);
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 bg-[#000000]/95 backdrop-blur-md border-b border-[#262626]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <button
//             onClick={() => handleNavigate("/", "Home")}
//             className="flex items-center gap-3 group"
//           >
//             <div className="w-8 h-8 border border-[#C9A84C]/60 rounded-lg flex items-center justify-center group-hover:border-[#C9A84C] transition-colors">
//               <Icon name="globe" className="w-4 h-4 text-[#C9A84C]" />
//             </div>
//             <div>
//               <div className="font-bold text-white text-sm tracking-wide">
//                 BD GLOBAL
//               </div>
//               <div className="text-[10px] text-gray-400 tracking-widest uppercase">
//                 Trade & Logistics
//               </div>
//             </div>
//           </button>

//           {/* Desktop links */}
//           <div className="hidden md:flex items-center gap-1">
//             {links.map((l) => (
//               <Link
//                 key={l.label}
//                 to={l.path}
//                 onClick={() => setPage(l.label)}
//                 className={`px-3 py-2 text-sm font-medium transition-all tracking-wide ${
//                   page === l.label
//                     ? "text-[#C9A84C]"
//                     : "text-gray-300 hover:text-white"
//                 }`}
//               >
//                 {l.label}
//               </Link>
//             ))}
//           </div>

//           <div className="hidden md:flex items-center gap-2">
//             <button
//               onClick={() => handleNavigate("/tracking", "Tracking")}
//               className="px-3 py-2 text-sm text-gray-300 hover:text-white transition-all flex items-center gap-1.5"
//             >
//               <Icon name="package" className="w-3.5 h-3.5" /> Track
//             </button>

//             <button
//               onClick={() => handleNavigate("/quote", "Quote")}
//               className="px-3 py-2 bg-[#C9A84C] text-black text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
//             >
//               Get Quote
//             </button>

//             {user ? (
//               <button
//                 onClick={() =>
//                   handleNavigate(
//                     user.role === "admin"
//                       ? "/admin-dashboard"
//                       : "/user-dashboard",
//                     user.role === "admin" ? "AdminDashboard" : "UserDashboard",
//                   )
//                 }
//                 className="flex items-center gap-2 px-4 py-2 bg-[#161616] border border-[#262626] rounded-lg text-sm text-white hover:border-[#C9A84C]/50 transition-all"
//               >
//                 <div className="w-5 h-5 bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] rounded-full flex items-center justify-center text-black text-[10px] font-bold">
//                   {(user.name || "U")[0]}
//                 </div>
//                 Dashboard
//               </button>
//             ) : (
//               <button
//                 onClick={() => handleNavigate("/login", "Login")}
//                 className="px-4 py-2 text-sm text-gray-300 hover:text-white border border-[#262626] hover:border-[#444] rounded-lg transition-all"
//               >
//                 Login
//               </button>
//             )}
//           </div>

//           <button
//             onClick={() => setOpen(!open)}
//             className="md:hidden p-2 text-gray-300"
//           >
//             <Icon name={open ? "close" : "menu"} className="w-5 h-5" />
//           </button>
//         </div>
//       </div>

//       {open && (
//         <div className="md:hidden bg-[#0A0A0A] border-t border-[#262626] px-4 py-4 flex flex-col gap-1">
//           {/* Navigation Links */}
//           {links.map((l) => (
//             <Link
//               key={l.label}
//               to={l.path}
//               onClick={() => {
//                 setPage(l.label);
//                 setOpen(false);
//               }}
//               className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
//                 page === l.label
//                   ? "text-[#C9A84C] bg-[#161616]"
//                   : "text-gray-300 hover:text-white"
//               }`}
//             >
//               {l.label}
//             </Link>
//           ))}

//           <div className="h-px bg-[#2A2A2A] my-2" />

//           <button
//             onClick={() => {
//               handleNavigate("/tracking", "Tracking");
//               setOpen(false);
//             }}
//             className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white"
//           >
//             📦 Track Shipment
//           </button>
//           <button
//             onClick={() => {
//               handleNavigate("/calculator", "Calculator");
//               setOpen(false);
//             }}
//             className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white"
//           >
//             🧮 Shipping Calculator
//           </button>

//           <div className="h-px bg-[#2A2A2A] my-2" />

//           <button
//             onClick={() => {
//               handleNavigate("/quote", "Quote");
//               setOpen(false);
//             }}
//             className="px-4 py-2.5 bg-[#C9A84C] text-black font-bold rounded-lg text-sm"
//           >
//             Get Quote
//           </button>

//           {user ? (
//             <button
//               onClick={() => {
//                 handleNavigate(
//                   user.role === "admin"
//                     ? "/admin-dashboard"
//                     : "/user-dashboard",
//                   user.role === "admin" ? "AdminDashboard" : "UserDashboard",
//                 );
//                 setOpen(false);
//               }}
//               className="px-4 py-2.5 bg-[#161616] border border-[#262626] text-white rounded-lg text-sm"
//             >
//               Dashboard
//             </button>
//           ) : (
//             <button
//               onClick={() => {
//                 handleNavigate("/login", "Login");
//                 setOpen(false);
//               }}
//               className="px-4 py-2.5 border border-[#262626] text-gray-300 rounded-lg text-sm"
//             >
//               Login
//             </button>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// }

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "./Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function Navbar({ page, setPage, user, setUser }) {
  const [open, setOpen] = useState(false);
  const [settingsData, setSettingsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  const links = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "Products", path: "/products" },
    { label: "Countries", path: "/countries" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  // Fetch settings for logo
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/settings`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Settings Data:", json.data); // Debug log
        setSettingsData(json.data);
      } catch (error) {
        console.error("API Error:", error);
        setSettingsData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleNavigate = (path, pageName) => {
    setPage(pageName);
    navigate(path);
    setOpen(false);
  };

  // Get logo and title from API
  const logo = settingsData?.logo || null;
  const title = settingsData?.title || "BD GLOBAL";
  const tagline = settingsData?.tagline || "Trade & Logistics";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#000000]/95 backdrop-blur-md border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavigate("/", "Home")}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            {loading ? (
              // Loading skeleton
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-[#C9A84C]/30 rounded-lg flex items-center justify-center animate-pulse">
                  <div className="w-6 h-6 bg-[#C9A84C]/20 rounded"></div>
                </div>
                <div className="hidden sm:block">
                  <div className="h-4 w-24 bg-[#C9A84C]/20 rounded animate-pulse"></div>
                  <div className="h-3 w-20 bg-[#C9A84C]/10 rounded animate-pulse mt-1"></div>
                </div>
              </div>
            ) : logo && !imageError ? (
              // Show logo image from API
              <div className="flex items-center gap-3">
                <img
                  src={logo}
                  alt={title}
                  className="h-10 w-auto object-contain max-w-[120px]"
                  onError={(e) => {
                    console.error("Logo failed to load:", logo);
                    setImageError(true);
                    e.target.style.display = "none";
                  }}
                  onLoad={() => {
                    console.log("Logo loaded successfully:", logo);
                  }}
                />
                <div className="hidden sm:block">
                  <div className="font-bold text-white text-sm tracking-wide">
                    {title.split(" ").slice(0, 3).join(" ")}
                  </div>
                  <div className="text-[10px] text-gray-400 tracking-widest uppercase truncate max-w-[150px]">
                    {tagline.split(" ").slice(0, 4).join(" ")}
                  </div>
                </div>
              </div>
            ) : (
              // Fallback icon if no logo or image error
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-[#C9A84C]/60 rounded-lg flex items-center justify-center group-hover:border-[#C9A84C] transition-colors bg-[#0A0A0A]">
                  <Icon name="globe" className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <div className="hidden sm:block">
                  <div className="font-bold text-white text-sm tracking-wide">
                    {title}
                  </div>
                  <div className="text-[10px] text-gray-400 tracking-widest uppercase truncate max-w-[150px]">
                    {tagline}
                  </div>
                </div>
              </div>
            )}
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.path}
                onClick={() => setPage(l.label)}
                className={`px-3 py-2 text-sm font-medium transition-all tracking-wide ${
                  page === l.label
                    ? "text-[#C9A84C]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleNavigate("/tracking", "Tracking")}
              className="px-3 py-2 text-sm text-gray-300 hover:text-white transition-all flex items-center gap-1.5"
            >
              <Icon name="package" className="w-3.5 h-3.5" /> Track
            </button>

            <button
              onClick={() => handleNavigate("/quote", "Quote")}
              className="px-3 py-2 bg-[#C9A84C] text-black text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
            >
              Get Quote
            </button>

            {user ? (
              <button
                onClick={() =>
                  handleNavigate(
                    user.role === "admin"
                      ? "/admin-dashboard"
                      : "/user-dashboard",
                    user.role === "admin" ? "AdminDashboard" : "UserDashboard",
                  )
                }
                className="flex items-center gap-2 px-4 py-2 bg-[#161616] border border-[#262626] rounded-lg text-sm text-white hover:border-[#C9A84C]/50 transition-all"
              >
                <div className="w-5 h-5 bg-gradient-to-br from-[#C9A84C] to-[#E8C97A] rounded-full flex items-center justify-center text-black text-[10px] font-bold">
                  {(user.name || "U")[0]}
                </div>
                Dashboard
              </button>
            ) : (
              <button
                onClick={() => handleNavigate("/login", "Login")}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white border border-[#262626] hover:border-[#444] rounded-lg transition-all"
              >
                Login
              </button>
            )}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-300"
          >
            <Icon name={open ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-[#262626] px-4 py-4 flex flex-col gap-1">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 px-3 py-2 mb-2 border-b border-[#262626]">
            {logo && !imageError ? (
              <img
                src={logo}
                alt={title}
                className="h-8 w-auto object-contain max-w-[100px]"
                onError={(e) => {
                  setImageError(true);
                  e.target.style.display = "none";
                }}
              />
            ) : (
              <div className="w-8 h-8 border border-[#C9A84C]/60 rounded-lg flex items-center justify-center bg-[#0A0A0A]">
                <Icon name="globe" className="w-4 h-4 text-[#C9A84C]" />
              </div>
            )}
            <div>
              <div className="font-bold text-white text-sm tracking-wide">
                {title.split(" ").slice(0, 2).join(" ")}
              </div>
              <div className="text-[10px] text-gray-400 tracking-widest uppercase truncate max-w-[120px]">
                {tagline.split(" ").slice(0, 3).join(" ")}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.path}
              onClick={() => {
                setPage(l.label);
                setOpen(false);
              }}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                page === l.label
                  ? "text-[#C9A84C] bg-[#161616]"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div className="h-px bg-[#2A2A2A] my-2" />

          <button
            onClick={() => {
              handleNavigate("/tracking", "Tracking");
              setOpen(false);
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white"
          >
            📦 Track Shipment
          </button>
          <button
            onClick={() => {
              handleNavigate("/calculator", "Calculator");
              setOpen(false);
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-left text-gray-300 hover:text-white"
          >
            🧮 Shipping Calculator
          </button>

          <div className="h-px bg-[#2A2A2A] my-2" />

          <button
            onClick={() => {
              handleNavigate("/quote", "Quote");
              setOpen(false);
            }}
            className="px-4 py-2.5 bg-[#C9A84C] text-black font-bold rounded-lg text-sm"
          >
            Get Quote
          </button>

          {user ? (
            <button
              onClick={() => {
                handleNavigate(
                  user.role === "admin"
                    ? "/admin-dashboard"
                    : "/user-dashboard",
                  user.role === "admin" ? "AdminDashboard" : "UserDashboard",
                );
                setOpen(false);
              }}
              className="px-4 py-2.5 bg-[#161616] border border-[#262626] text-white rounded-lg text-sm"
            >
              Dashboard
            </button>
          ) : (
            <button
              onClick={() => {
                handleNavigate("/login", "Login");
                setOpen(false);
              }}
              className="px-4 py-2.5 border border-[#262626] text-gray-300 rounded-lg text-sm"
            >
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
