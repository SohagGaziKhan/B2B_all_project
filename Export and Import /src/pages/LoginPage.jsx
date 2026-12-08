// import { useState } from "react";

// export default function LoginPage({ setPage, setUser }) {
//   const [form, setForm] = useState({ email: "", password: "", role: "user" });
//   const [showPass, setShowPass] = useState(false);
//   const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = () => {
//     if (!form.email || !form.password) return;
//     setUser({
//       name: form.role === "admin" ? "Admin User" : "Rafiq Ahmed",
//       email: form.email,
//       role: form.role,
//       company: "BD Global Trade",
//       phone: "+880 1700-000000",
//       country: "Bangladesh",
//       joined: "January 2024",
//     });
//     setPage(form.role === "admin" ? "AdminDashboard" : "UserDashboard");
//   };

//   return (
//     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4 py-12">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-10">
//           <div className="inline-flex items-center gap-2 mb-5">
//             <div className="w-10 h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
//               <svg
//                 className="w-5 h-5 text-[#C9A84C]"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
//               </svg>
//             </div>
//             <div className="text-left">
//               <div className="font-bold text-white text-sm tracking-wide">
//                 BD GLOBAL
//               </div>
//               <div className="text-[10px] text-gray-500 tracking-widest uppercase">
//                 Trade & Logistics
//               </div>
//             </div>
//           </div>
//           <h1 className="text-3xl font-black text-white mb-2">Welcome Back</h1>
//           <p className="text-gray-400 text-sm">Sign in to your account</p>
//         </div>

//         <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8">
//           <div className="flex bg-[#000000] border border-[#262626] rounded-xl p-1 mb-6">
//             {["user", "admin"].map((r) => (
//               <button
//                 key={r}
//                 onClick={() => setForm({ ...form, role: r })}
//                 className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${form.role === r ? "bg-[#C9A84C] text-black" : "text-gray-400 hover:text-white"}`}
//               >
//                 {r === "user" ? "👤 User" : "🛡️ Admin"}
//               </button>
//             ))}
//           </div>

//           <div className="space-y-4">
//             <div>
//               <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handle}
//                 placeholder="you@example.com"
//                 className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all"
//               />
//             </div>
//             <div>
//               <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPass ? "text" : "password"}
//                   name="password"
//                   value={form.password}
//                   onChange={handle}
//                   placeholder="••••••••"
//                   className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-10"
//                 />
//                 <button
//                   onClick={() => setShowPass(!showPass)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
//                 >
//                   <svg
//                     className="w-4 h-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                     <circle cx="12" cy="12" r="3" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//             <div className="flex items-center justify-between text-xs">
//               <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
//                 <input type="checkbox" className="rounded" /> Remember me
//               </label>
//               <button className="text-[#C9A84C] hover:underline">
//                 Forgot password?
//               </button>
//             </div>
//             <button
//               onClick={submit}
//               className="w-full py-3.5 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all tracking-wide text-sm"
//             >
//               SIGN IN →
//             </button>
//           </div>

//           <div className="mt-6 text-center text-sm text-gray-400">
//             No account?{" "}
//             <button
//               onClick={() => setPage("Register")}
//               className="text-[#C9A84C] font-semibold hover:underline"
//             >
//               Register here
//             </button>
//           </div>
//         </div>
//         <p className="text-center text-xs text-gray-600 mt-5">
//           Demo: any email/password works
//         </p>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import axios from "axios";

// // API Base URL - তোমার Laravel API URL দিয়ে replace করো
// const API_URL = "http://localhost:8000/api";

// export default function LoginPage({ setPage, setUser }) {
//   const [form, setForm] = useState({ email: "", password: "", role: "user" });
//   const [showPass, setShowPass] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = async () => {
//     if (!form.email || !form.password) {
//       setError("Please fill in all fields");
//       return;
//     }

//     setIsLoading(true);
//     setError("");

//     try {
//       // Role অনুযায়ী API endpoint select
//       let endpoint = "";
//       if (form.role === "admin") {
//         endpoint = `${API_URL}/admin/login/email`;
//       } else {
//         // User login - যদি user login API থাকে, নাহলে admin login দিয়ে কাজ করবে
//         endpoint = `${API_URL}/admin/login/email`;
//       }

//       const response = await axios.post(endpoint, {
//         email: form.email,
//         password: form.password,
//         device_name: "Web Browser",
//       });

//       if (response.data.status === true) {
//         const { token, user } = response.data.data;

//         // Token এবং User Data localStorage এ save করো
//         localStorage.setItem("token", token);
//         localStorage.setItem("user", JSON.stringify(user));

//         // User সেট করো
//         setUser({
//           name: user.name,
//           email: user.email,
//           number: user.number,
//           role: form.role, // অথবা user.role
//           company: "BD Global Trade",
//           phone: user.number || "+880 1700-000000",
//           country: "Bangladesh",
//           joined: "January 2024",
//         });

//         // Dashboard এ navigate করো
//         if (form.role === "admin") {
//           setPage("AdminDashboard");
//         } else {
//           setPage("UserDashboard");
//         }
//       }
//     } catch (err) {
//       if (err.response) {
//         setError(err.response.data.message || "Invalid email or password");
//       } else if (err.request) {
//         setError("Network error. Please check your connection.");
//       } else {
//         setError("Something went wrong. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4 py-12">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-10">
//           <div className="inline-flex items-center gap-2 mb-5">
//             <div className="w-10 h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
//               <svg
//                 className="w-5 h-5 text-[#C9A84C]"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
//               </svg>
//             </div>
//             <div className="text-left">
//               <div className="font-bold text-white text-sm tracking-wide">
//                 BD GLOBAL
//               </div>
//               <div className="text-[10px] text-gray-500 tracking-widest uppercase">
//                 Trade & Logistics
//               </div>
//             </div>
//           </div>
//           <h1 className="text-3xl font-black text-white mb-2">Welcome Back</h1>
//           <p className="text-gray-400 text-sm">Sign in to your account</p>
//         </div>

//         <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8">
//           {/* Role Toggle */}
//           <div className="flex bg-[#000000] border border-[#262626] rounded-xl p-1 mb-6">
//             {["user", "admin"].map((r) => (
//               <button
//                 key={r}
//                 onClick={() => setForm({ ...form, role: r })}
//                 className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
//                   form.role === r
//                     ? "bg-[#C9A84C] text-black"
//                     : "text-gray-400 hover:text-white"
//                 }`}
//               >
//                 {r === "user" ? "👤 User" : "🛡️ Admin"}
//               </button>
//             ))}
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-900/20 border border-red-800/30 rounded-xl p-3 mb-4">
//               <p className="text-red-400 text-sm text-center">{error}</p>
//             </div>
//           )}

//           <div className="space-y-4">
//             <div>
//               <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handle}
//                 placeholder="you@example.com"
//                 className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all"
//               />
//             </div>
//             <div>
//               <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPass ? "text" : "password"}
//                   name="password"
//                   value={form.password}
//                   onChange={handle}
//                   placeholder="••••••••"
//                   className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-10"
//                 />
//                 <button
//                   onClick={() => setShowPass(!showPass)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
//                 >
//                   <svg
//                     className="w-4 h-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                     <circle cx="12" cy="12" r="3" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//             <div className="flex items-center justify-between text-xs">
//               <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
//                 <input type="checkbox" className="rounded" /> Remember me
//               </label>
//               <button className="text-[#C9A84C] hover:underline">
//                 Forgot password?
//               </button>
//             </div>
//             <button
//               onClick={submit}
//               disabled={isLoading}
//               className={`w-full py-3.5 bg-[#C9A84C] text-black font-black rounded-xl transition-all tracking-wide text-sm ${
//                 isLoading
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-[#E8C97A]"
//               }`}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                       fill="none"
//                     />
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     />
//                   </svg>
//                   Signing in...
//                 </span>
//               ) : (
//                 "SIGN IN →"
//               )}
//             </button>
//           </div>

//           <div className="mt-6 text-center text-sm text-gray-400">
//             No account?{" "}
//             <button
//               onClick={() => setPage("Register")}
//               className="text-[#C9A84C] font-semibold hover:underline"
//             >
//               Register here
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import axios from "axios";

// // API Base URL - তোমার Laravel API URL
// // const API_URL = "https://admin.softzs.org/api/v1";
// const API_URL = "http://127.0.0.1:8000/api/v1";

// export default function LoginPage({ setPage, setUser }) {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [showPass, setShowPass] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = async () => {
//     if (!form.email || !form.password) {
//       setError("Please fill in all fields");
//       return;
//     }

//     setIsLoading(true);
//     setError("");

//     try {
//       const response = await axios.post(`${API_URL}/admin/login/email`, {
//         email: form.email,
//         password: form.password,
//         device_name: "Web Browser",
//       });

//       if (response.data.status === true) {
//         const { token, user } = response.data.data;

//         // Token এবং User Data localStorage এ save করো
//         localStorage.setItem("token", token);
//         localStorage.setItem("user", JSON.stringify(user));

//         // User সেট করো
//         setUser({
//           id: user.id,
//           name: user.name || user.username,
//           email: user.email,
//           number: user.number,
//           username: user.username,
//           role: "user",
//           company: "BD Global Trade",
//           phone: user.number || "+880 1700-000000",
//           country: "Bangladesh",
//           joined: "January 2024",
//         });

//         // User Dashboard এ navigate করো
//         setPage("UserDashboard");
//       }
//     } catch (err) {
//       if (err.response) {
//         setError(err.response.data.message || "Invalid email or password");
//       } else if (err.request) {
//         setError("Network error. Please check your connection.");
//       } else {
//         setError("Something went wrong. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Enter key press handler
//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       submit();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
//       <div className="w-full max-w-md">
//         {/* Logo & Header - Mobile Responsive */}
//         <div className="text-center mb-6 xs:mb-8 sm:mb-10">
//           <div className="inline-flex items-center gap-2 mb-3 xs:mb-4 sm:mb-5">
//             <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
//               <svg
//                 className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
//               </svg>
//             </div>
//             <div className="text-left">
//               <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
//                 BD GLOBAL
//               </div>
//               <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
//                 Trade & Logistics
//               </div>
//             </div>
//           </div>
//           <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
//             Welcome Back
//           </h1>
//           <p className="text-gray-400 text-xs xs:text-sm">
//             Sign in to your account
//           </p>
//         </div>

//         {/* Login Form Card - Mobile Responsive */}
//         <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
//               <p className="text-red-400 text-xs xs:text-sm text-center">
//                 {error}
//               </p>
//             </div>
//           )}

//           <div className="space-y-3 xs:space-y-4">
//             {/* Email Field */}
//             <div>
//               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handle}
//                 onKeyPress={handleKeyPress}
//                 placeholder="you@example.com"
//                 className="w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border border-[#262626] rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]"
//                 autoComplete="email"
//               />
//             </div>

//             {/* Password Field */}
//             <div>
//               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPass ? "text" : "password"}
//                   name="password"
//                   value={form.password}
//                   onChange={handle}
//                   onKeyPress={handleKeyPress}
//                   placeholder="••••••••"
//                   className="w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border border-[#262626] rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]"
//                   autoComplete="current-password"
//                 />
//                 <button
//                   onClick={() => setShowPass(!showPass)}
//                   className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
//                   type="button"
//                 >
//                   <svg
//                     className="w-3.5 h-3.5 xs:w-4 xs:h-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                     <circle cx="12" cy="12" r="3" />
//                   </svg>
//                 </button>
//               </div>
//             </div>

//             {/* Forgot Password & Remember Me - Mobile Responsive */}
//             <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 xs:gap-0 text-[10px] xs:text-xs">
//               <label className="flex items-center gap-1.5 xs:gap-2 text-gray-400 cursor-pointer">
//                 <input type="checkbox" className="rounded accent-[#C9A84C]" />
//                 <span>Remember me</span>
//               </label>
//               <button
//                 onClick={() => setPage("ForgotPassword")}
//                 className="text-[#C9A84C] hover:underline text-[10px] xs:text-xs"
//               >
//                 Forgot password?
//               </button>
//             </div>

//             {/* Submit Button */}
//             <button
//               onClick={submit}
//               disabled={isLoading}
//               className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
//                 isLoading
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
//               }`}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                       fill="none"
//                     />
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     />
//                   </svg>
//                   Signing in...
//                 </span>
//               ) : (
//                 "SIGN IN →"
//               )}
//             </button>
//           </div>

//           {/* Register Link */}
//           <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
//             No account?{" "}
//             <button
//               onClick={() => setPage("Register")}
//               className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
//             >
//               Register here
//             </button>
//           </div>
//         </div>

//         {/* Footer Text - Mobile */}
//         <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
//           Secure login powered by BD Global Trade
//         </p>
//       </div>

//       {/* CSS for touch manipulation */}
//       <style jsx>{`
//         .touch-manipulation {
//           touch-action: manipulation;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState } from "react";
import axios from "axios";

// API Base URL
const API_URL = "https://admin.softzs.org/api/v1";

export default function LoginPage({ setPage, setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post(`${API_URL}/login/email`, {
        email: form.email,
        password: form.password,
        device_name: "Web Browser",
      });

      console.log("Login Response:", response.data);

      if (response.data.status === true) {
        const { token, user } = response.data.data;

        // Token এবং User Data localStorage এ save করো
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        // User সেট করো
        setUser({
          id: user.id,
          name: user.name || user.username,
          email: user.email,
          number: user.number,
          username: user.username,
          role: "user",
          company: "BD Global Trade",
          phone: user.number || "+880 1700-000000",
          country: "Bangladesh",
          joined: "January 2024",
        });

        // User Dashboard এ navigate করো
        setPage("UserDashboard");
      } else {
        setError(response.data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login Error:", err);
      if (err.response) {
        setError(err.response.data.message || "Invalid email or password");
      } else if (err.request) {
        setError("Network error. Please check your connection.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Enter key press handler
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      submit();
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
      <div className="w-full max-w-md">
        {/* Logo & Header - Mobile Responsive */}
        <div className="text-center mb-6 xs:mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-3 xs:mb-4 sm:mb-5">
            <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
              <svg
                className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
                BD GLOBAL
              </div>
              <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
                Trade & Logistics
              </div>
            </div>
          </div>
          <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-400 text-xs xs:text-sm">
            Sign in to your account
          </p>
        </div>

        {/* Login Form Card - Mobile Responsive */}
        <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
              <p className="text-red-400 text-xs xs:text-sm text-center">
                {error}
              </p>
            </div>
          )}

          <div className="space-y-3 xs:space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handle}
                onKeyPress={handleKeyPress}
                placeholder="you@example.com"
                className="w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border border-[#262626] rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]"
                autoComplete="email"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handle}
                  onKeyPress={handleKeyPress}
                  placeholder="••••••••"
                  className="w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border border-[#262626] rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]"
                  autoComplete="current-password"
                />
                <button
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
                  type="button"
                >
                  <svg
                    className="w-3.5 h-3.5 xs:w-4 xs:h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Forgot Password & Remember Me - Mobile Responsive */}
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 xs:gap-0 text-[10px] xs:text-xs">
              <label className="flex items-center gap-1.5 xs:gap-2 text-gray-400 cursor-pointer">
                <input type="checkbox" className="rounded accent-[#C9A84C]" />
                <span>Remember me</span>
              </label>
              <button
                onClick={() => setPage("ForgotPassword")}
                className="text-[#C9A84C] hover:underline text-[10px] xs:text-xs"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              onClick={submit}
              disabled={isLoading}
              className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
                isLoading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Signing in...
                </span>
              ) : (
                "SIGN IN →"
              )}
            </button>
          </div>

          {/* Register Link */}
          <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
            No account?{" "}
            <button
              onClick={() => setPage("Register")}
              className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
            >
              Register here
            </button>
          </div>
        </div>

        {/* Footer Text - Mobile */}
        <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
          Secure login powered by BD Global Trade
        </p>
      </div>

      {/* CSS for touch manipulation */}
      <style jsx>{`
        .touch-manipulation {
          touch-action: manipulation;
        }
      `}</style>
    </div>
  );
}
// https://export.softzs.org/
