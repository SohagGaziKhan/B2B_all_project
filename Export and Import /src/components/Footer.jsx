// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Icon from "./Icon";

// const GoldLine = () => (
//   <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
// );

// export default function Footer({ setPage }) {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();

//   const handleNavigate = (path, pageName) => {
//     setPage(pageName);
//     navigate(path);

//   };

//   const handleSubscribe = () => {
//     if (!email) return;
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setSubscribed(true);
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSubscribe();
//     }
//   };

//   return (
//     <footer className="bg-[#080808] border-t border-[#1A1A1A]">
//       {/* Newsletter Section */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-8 sm:pt-10 lg:pt-14">
//         <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-6 mb-8 sm:mb-10 lg:mb-14">
//           <div className="text-center lg:text-left w-full">
//             <h3 className="text-white font-black text-base sm:text-xl mb-1">
//               Stay Updated
//             </h3>
//             <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
//               Trade tips, customs updates, এবং shipping rates আপনার ইনবক্সে।
//             </p>
//           </div>

//           {subscribed ? (
//             <div className="flex items-center gap-2 text-[#C9A84C] text-xs sm:text-sm font-semibold bg-[#161616] px-4 sm:px-6 py-2 sm:py-3 rounded-xl border border-[#C9A84C]/20 w-full lg:w-auto justify-center">
//               <Icon name="check" className="w-4 h-4 sm:w-5 sm:h-5" />
//               <span>Subscribed! Thank you.</span>
//             </div>
//           ) : (
//             <div className="flex flex-col xs:flex-row w-full lg:w-auto gap-2 sm:gap-3">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="your@email.com"
//                 className="w-full xs:flex-1 lg:w-64 px-3 sm:px-4 py-2.5 sm:py-3 bg-black border border-[#262626] rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
//                 aria-label="Email address for newsletter"
//               />
//               <button
//                 onClick={handleSubscribe}
//                 disabled={isSubmitting || !email}
//                 className={`px-4 sm:px-6 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all whitespace-nowrap min-h-[44px] sm:min-h-[48px] flex items-center justify-center ${
//                   isSubmitting || !email
//                     ? "opacity-50 cursor-not-allowed"
//                     : "hover:scale-[1.02] active:scale-[0.98]"
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <span className="flex items-center gap-2">
//                     <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                         fill="none"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       />
//                     </svg>
//                     Subscribing...
//                   </span>
//                 ) : (
//                   "Subscribe"
//                 )}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Footer Main Content */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pb-8 sm:pb-10 lg:pb-14">
//         <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
//           <div className="text-center xs:text-left">
//             <div className="flex items-center justify-center xs:justify-start gap-2 mb-3 sm:mb-5">
//               <div className="w-7 h-7 sm:w-8 sm:h-8 border border-[#C9A84C]/40 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <Icon
//                   name="globe"
//                   className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                 />
//               </div>
//               <div>
//                 <div className="font-bold text-white text-xs sm:text-sm tracking-wide leading-tight">
//                   BD GLOBAL
//                 </div>
//                 <div className="text-[8px] sm:text-[10px] text-gray-500 tracking-widest uppercase leading-tight">
//                   Trade & Logistics
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto xs:mx-0">
//               Bangladesh's trusted international trade and logistics partner
//               since 2017.
//             </p>
//           </div>

//           {[
//             {
//               title: "Services",
//               links: [
//                 {
//                   label: "Import Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Export Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Logistics Support",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Customs Clearance",
//                   page: "Services",
//                   path: "/services",
//                 },
//               ],
//             },
//             {
//               title: "Company",
//               links: [
//                 { label: "About Us", page: "About", path: "/about" },
//                 { label: "Countries", page: "Countries", path: "/countries" },
//                 { label: "Products", page: "Products", path: "/products" },
//                 { label: "Contact", page: "Contact", path: "/contact" },
//               ],
//             },
//             {
//               title: "Tools",
//               links: [
//                 {
//                   label: "Shipping Calculator",
//                   page: "Calculator",
//                   path: "/calculator",
//                 },
//                 {
//                   label: "Track Shipment",
//                   page: "Tracking",
//                   path: "/tracking",
//                 },
//                 { label: "Get a Quote", page: "Quote", path: "/quote" },
//                 { label: "Login", page: "Login", path: "/login" },
//               ],
//             },
//           ].map((col, i) => (
//             <div key={i} className="text-center xs:text-left">
//               <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//                 {col.title}
//               </h4>
//               <ul className="space-y-1.5 sm:space-y-2">
//                 {col.links.map((item) => (
//                   <li key={item.label}>
//                     <button
//                       onClick={() => handleNavigate(item.path, item.page)}
//                       className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                     >
//                       {item.label}
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         <GoldLine />

//         <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-gray-600">
//           <span className="text-center sm:text-left">
//             © 2024 BD Global Trade & Logistics. All rights reserved.
//           </span>
//           <span className="text-center sm:text-right flex items-center gap-1">
//             <span className="hidden xs:inline">Dhaka, Bangladesh</span>
//             <span className="xs:hidden">Dhaka, BD</span>
//             <span className="hidden xs:inline">·</span>
//             <span>Licensed Trade Operator</span>
//           </span>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Icon from "./Icon";

// const GoldLine = () => (
//   <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
// );

// export default function Footer({ setPage }) {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();

//   const handleNavigate = (path, pageName) => {
//     setPage(pageName);
//     navigate(path);
//   };

//   const handleSubscribe = () => {
//     if (!email) return;
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setSubscribed(true);
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSubscribe();
//     }
//   };

//   return (
//     <footer className="bg-[#080808] border-t border-[#1A1A1A]">
//       {/* Newsletter Section */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-8 sm:pt-10 lg:pt-14">
//         <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-6 mb-8 sm:mb-10 lg:mb-14">
//           <div className="text-center lg:text-left w-full">
//             <h3 className="text-white font-black text-base sm:text-xl mb-1">
//               Stay Updated
//             </h3>
//             <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
//               Trade tips, customs updates, এবং shipping rates আপনার ইনবক্সে।
//             </p>
//           </div>

//           {subscribed ? (
//             <div className="flex items-center gap-2 text-[#C9A84C] text-xs sm:text-sm font-semibold bg-[#161616] px-4 sm:px-6 py-2 sm:py-3 rounded-xl border border-[#C9A84C]/20 w-full lg:w-auto justify-center">
//               <Icon name="check" className="w-4 h-4 sm:w-5 sm:h-5" />
//               <span>Subscribed! Thank you.</span>
//             </div>
//           ) : (
//             <div className="flex flex-col xs:flex-row w-full lg:w-auto gap-2 sm:gap-3">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="your@email.com"
//                 className="w-full xs:flex-1 lg:w-64 px-3 sm:px-4 py-2.5 sm:py-3 bg-black border border-[#262626] rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
//                 aria-label="Email address for newsletter"
//               />
//               <button
//                 onClick={handleSubscribe}
//                 disabled={isSubmitting || !email}
//                 className={`px-4 sm:px-6 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all whitespace-nowrap min-h-[44px] sm:min-h-[48px] flex items-center justify-center ${
//                   isSubmitting || !email
//                     ? "opacity-50 cursor-not-allowed"
//                     : "hover:scale-[1.02] active:scale-[0.98]"
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <span className="flex items-center gap-2">
//                     <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                         fill="none"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       />
//                     </svg>
//                     Subscribing...
//                   </span>
//                 ) : (
//                   "Subscribe"
//                 )}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Footer Main Content */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pb-8 sm:pb-10 lg:pb-14">
//         <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
//           {/* Brand Column */}
//           <div className="text-center xs:text-left">
//             <div className="flex items-center justify-center xs:justify-start gap-2 mb-3 sm:mb-5">
//               <div className="w-7 h-7 sm:w-8 sm:h-8 border border-[#C9A84C]/40 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <Icon
//                   name="globe"
//                   className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                 />
//               </div>
//               <div>
//                 <div className="font-bold text-white text-xs sm:text-sm tracking-wide leading-tight">
//                   BD GLOBAL
//                 </div>
//                 <div className="text-[8px] sm:text-[10px] text-gray-500 tracking-widest uppercase leading-tight">
//                   Trade & Logistics
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto xs:mx-0">
//               Bangladesh's trusted international trade and logistics partner
//               since 2017.
//             </p>
//           </div>

//           {/* Services Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Services
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 {
//                   label: "Import Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Export Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Logistics Support",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Customs Clearance",
//                   page: "Services",
//                   path: "/services",
//                 },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Company
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 { label: "About Us", page: "About", path: "/about" },
//                 { label: "Countries", page: "Countries", path: "/countries" },
//                 { label: "Products", page: "Products", path: "/products" },
//                 { label: "Contact", page: "Contact", path: "/contact" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Tools Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Tools
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 {
//                   label: "Shipping Calculator",
//                   page: "Calculator",
//                   path: "/calculator",
//                 },
//                 {
//                   label: "Track Shipment",
//                   page: "Tracking",
//                   path: "/tracking",
//                 },
//                 { label: "Get a Quote", page: "Quote", path: "/quote" },
//                 { label: "Login", page: "Login", path: "/login" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Legal Column - NEW */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Legal
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 { label: "Help Center", page: "Help", path: "/help" },
//                 { label: "Terms & Conditions", page: "Terms", path: "/terms" },
//                 { label: "Privacy Policy", page: "Privacy", path: "/privacy" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <GoldLine />

//         <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-gray-600">
//           <span className="text-center sm:text-left">
//             © 2024 BD Global Trade & Logistics. All rights reserved.
//           </span>
//           <span className="text-center sm:text-right flex items-center gap-1">
//             <span className="hidden xs:inline">Dhaka, Bangladesh</span>
//             <span className="xs:hidden">Dhaka, BD</span>
//             <span className="hidden xs:inline">·</span>
//             <span>Licensed Trade Operator</span>
//           </span>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Icon from "./Icon";

// const GoldLine = () => (
//   <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
// );

// export default function Footer({ setPage }) {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();

//   const handleNavigate = (path, pageName) => {
//     // First scroll to top
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "smooth",
//     });

//     // Then navigate
//     setPage(pageName);
//     navigate(path);
//   };

//   const handleSubscribe = () => {
//     if (!email) return;
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setSubscribed(true);
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSubscribe();
//     }
//   };

//   return (
//     <footer className="bg-[#080808] border-t border-[#1A1A1A]">
//       {/* Newsletter Section */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-8 sm:pt-10 lg:pt-14">
//         <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-6 mb-8 sm:mb-10 lg:mb-14">
//           <div className="text-center lg:text-left w-full">
//             <h3 className="text-white font-black text-base sm:text-xl mb-1">
//               Stay Updated
//             </h3>
//             <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
//               Trade tips, customs updates, এবং shipping rates আপনার ইনবক্সে।
//             </p>
//           </div>

//           {subscribed ? (
//             <div className="flex items-center gap-2 text-[#C9A84C] text-xs sm:text-sm font-semibold bg-[#161616] px-4 sm:px-6 py-2 sm:py-3 rounded-xl border border-[#C9A84C]/20 w-full lg:w-auto justify-center">
//               <Icon name="check" className="w-4 h-4 sm:w-5 sm:h-5" />
//               <span>Subscribed! Thank you.</span>
//             </div>
//           ) : (
//             <div className="flex flex-col xs:flex-row w-full lg:w-auto gap-2 sm:gap-3">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="your@email.com"
//                 className="w-full xs:flex-1 lg:w-64 px-3 sm:px-4 py-2.5 sm:py-3 bg-black border border-[#262626] rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
//                 aria-label="Email address for newsletter"
//               />
//               <button
//                 onClick={handleSubscribe}
//                 disabled={isSubmitting || !email}
//                 className={`px-4 sm:px-6 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all whitespace-nowrap min-h-[44px] sm:min-h-[48px] flex items-center justify-center ${
//                   isSubmitting || !email
//                     ? "opacity-50 cursor-not-allowed"
//                     : "hover:scale-[1.02] active:scale-[0.98]"
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <span className="flex items-center gap-2">
//                     <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                         fill="none"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       />
//                     </svg>
//                     Subscribing...
//                   </span>
//                 ) : (
//                   "Subscribe"
//                 )}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Footer Main Content */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pb-8 sm:pb-10 lg:pb-14">
//         <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
//           {/* Brand Column */}
//           <div className="text-center xs:text-left">
//             <div className="flex items-center justify-center xs:justify-start gap-2 mb-3 sm:mb-5">
//               <div className="w-7 h-7 sm:w-8 sm:h-8 border border-[#C9A84C]/40 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <Icon
//                   name="globe"
//                   className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                 />
//               </div>
//               <div>
//                 <div className="font-bold text-white text-xs sm:text-sm tracking-wide leading-tight">
//                   BD GLOBAL
//                 </div>
//                 <div className="text-[8px] sm:text-[10px] text-gray-500 tracking-widest uppercase leading-tight">
//                   Trade & Logistics
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto xs:mx-0">
//               Bangladesh's trusted international trade and logistics partner
//               since 2017.
//             </p>
//           </div>

//           {/* Services Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Services
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 {
//                   label: "Import Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Export Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Logistics Support",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Customs Clearance",
//                   page: "Services",
//                   path: "/services",
//                 },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Company
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 { label: "About Us", page: "About", path: "/about" },
//                 { label: "Countries", page: "Countries", path: "/countries" },
//                 { label: "Products", page: "Products", path: "/products" },
//                 { label: "Contact", page: "Contact", path: "/contact" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Tools Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Tools
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 {
//                   label: "Shipping Calculator",
//                   page: "Calculator",
//                   path: "/calculator",
//                 },
//                 {
//                   label: "Track Shipment",
//                   page: "Tracking",
//                   path: "/tracking",
//                 },
//                 { label: "Get a Quote", page: "Quote", path: "/quote" },
//                 { label: "Login", page: "Login", path: "/login" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Legal Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Legal
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 { label: "Help Center", page: "Help", path: "/help" },
//                 { label: "Terms & Conditions", page: "Terms", path: "/terms" },
//                 { label: "Privacy Policy", page: "Privacy", path: "/privacy" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <GoldLine />

//         <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-gray-600">
//           <span className="text-center sm:text-left">
//             © 2024 BD Global Trade & Logistics. All rights reserved.
//           </span>
//           <span className="text-center sm:text-right flex items-center gap-1">
//             <span className="hidden xs:inline">Dhaka, Bangladesh</span>
//             <span className="xs:hidden">Dhaka, BD</span>
//             <span className="hidden xs:inline">·</span>
//             <span>Licensed Trade Operator</span>
//           </span>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Icon from "./Icon";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // Social Media Icons Mapping
// const SOCIAL_ICONS = {
//   Facebook: "facebook",
//   YouTube: "youtube",
//   Youtube: "youtube",
//   LinkedIn: "linkedin",
//   Twitter: "twitter",
//   Instagram: "instagram",
//   WhatsApp: "whatsapp",
//   Tiktok: "tiktok",
//   Pinterest: "pinterest",
// };

// // Social Media Colors
// const SOCIAL_COLORS = {
//   Facebook: "#1877F2",
//   YouTube: "#FF0000",
//   Youtube: "#FF0000",
//   LinkedIn: "#0A66C2",
//   Twitter: "#1DA1F2",
//   Instagram: "#E4405F",
//   WhatsApp: "#25D366",
//   Tiktok: "#000000",
//   Pinterest: "#E60023",
// };

// const DEFAULT_COLOR = "#C9A84C";

// const GoldLine = () => (
//   <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
// );

// export default function Footer({ setPage }) {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [settingsData, setSettingsData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [imageError, setImageError] = useState(false);
//   const navigate = useNavigate();

//   // Fetch settings for footer data
//   useEffect(() => {
//     const fetchSettings = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/settings`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Footer Settings:", json.data);
//         setSettingsData(json.data);
//       } catch (error) {
//         console.error("API Error:", error);
//         setSettingsData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSettings();
//   }, []);

//   const handleNavigate = (path, pageName) => {
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "smooth",
//     });
//     setPage(pageName);
//     navigate(path);
//   };

//   const handleSubscribe = () => {
//     if (!email) return;
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setSubscribed(true);
//       setIsSubmitting(false);
//       setEmail("");
//     }, 1000);
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSubscribe();
//     }
//   };

//   // Get data from API
//   const title = settingsData?.title || "BD GLOBAL";
//   const tagline = settingsData?.tagline || "Trade & Logistics";
//   const phone = settingsData?.phone || "";
//   const emailAddress = settingsData?.email || "";
//   const logo = settingsData?.logo || "";
//   const social_media = settingsData?.social_media || [];
//   const description = settingsData?.description || "";

//   // Parse multiple offices from address (split by newline or semicolon)
//   const parseOffices = () => {
//     if (!settingsData?.address) {
//       return [
//         {
//           name: "Head Office",
//           address: "House #05, Road #14, Sector #01, Uttara, Dhaka-1230.",
//           phone: phone,
//           email: emailAddress,
//         },
//       ];
//     }

//     // Split by newline or semicolon
//     const addressParts = settingsData.address
//       .split(/\n|;/)
//       .filter((addr) => addr.trim());

//     if (addressParts.length <= 1) {
//       return [
//         {
//           name: "Head Office",
//           address: settingsData.address,
//           phone: phone,
//           email: emailAddress,
//         },
//       ];
//     }

//     return addressParts.map((addr, index) => {
//       // Try to extract office name if format is "Office Name: Address"
//       const match = addr.match(/^([^:]+):\s*(.+)$/);
//       if (match) {
//         return {
//           name: match[1].trim(),
//           address: match[2].trim(),
//           phone: phone,
//           email: emailAddress,
//         };
//       }
//       return {
//         name: index === 0 ? "Head Office" : `Office ${index + 1}`,
//         address: addr.trim(),
//         phone: phone,
//         email: emailAddress,
//       };
//     });
//   };

//   const offices = parseOffices();

//   // Format phone number
//   const formatPhone = (num) => {
//     if (!num) return "";
//     return num.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <footer className="bg-[#080808] border-t border-[#1A1A1A]">
//         <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-8 sm:py-10 lg:py-14">
//           <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
//             {[1, 2, 3, 4].map((i) => (
//               <div key={i} className="animate-pulse">
//                 <div className="h-4 bg-[#1A1A1A] rounded w-24 mb-4"></div>
//                 <div className="space-y-2">
//                   <div className="h-3 bg-[#1A1A1A] rounded w-full"></div>
//                   <div className="h-3 bg-[#1A1A1A] rounded w-3/4"></div>
//                   <div className="h-3 bg-[#1A1A1A] rounded w-1/2"></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </footer>
//     );
//   }

//   return (
//     <footer className="bg-[#080808] border-t border-[#1A1A1A]">
//       {/* Newsletter Section */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-8 sm:pt-10 lg:pt-14">
//         <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-6 mb-8 sm:mb-10 lg:mb-14">
//           <div className="text-center lg:text-left w-full">
//             <h3 className="text-white font-black text-base sm:text-xl mb-1">
//               Stay Updated
//             </h3>
//             <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
//               Trade tips, customs updates, এবং shipping rates আপনার ইনবক্সে।
//             </p>
//           </div>

//           {subscribed ? (
//             <div className="flex items-center gap-2 text-[#C9A84C] text-xs sm:text-sm font-semibold bg-[#161616] px-4 sm:px-6 py-2 sm:py-3 rounded-xl border border-[#C9A84C]/20 w-full lg:w-auto justify-center">
//               <Icon name="check" className="w-4 h-4 sm:w-5 sm:h-5" />
//               <span>Subscribed! Thank you.</span>
//             </div>
//           ) : (
//             <div className="flex flex-col xs:flex-row w-full lg:w-auto gap-2 sm:gap-3">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="your@email.com"
//                 className="w-full xs:flex-1 lg:w-64 px-3 sm:px-4 py-2.5 sm:py-3 bg-black border border-[#262626] rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
//                 aria-label="Email address for newsletter"
//               />
//               <button
//                 onClick={handleSubscribe}
//                 disabled={isSubmitting || !email}
//                 className={`px-4 sm:px-6 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all whitespace-nowrap min-h-[44px] sm:min-h-[48px] flex items-center justify-center ${
//                   isSubmitting || !email
//                     ? "opacity-50 cursor-not-allowed"
//                     : "hover:scale-[1.02] active:scale-[0.98]"
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <span className="flex items-center gap-2">
//                     <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                         fill="none"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       />
//                     </svg>
//                     Subscribing...
//                   </span>
//                 ) : (
//                   "Subscribe"
//                 )}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Footer Main Content */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pb-8 sm:pb-10 lg:pb-14">
//         <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
//           {/* Brand Column */}
//           <div className="text-center xs:text-left">
//             <div className="flex items-center justify-center xs:justify-start gap-2 mb-3 sm:mb-5">
//               {logo && !imageError ? (
//                 <img
//                   src={logo}
//                   alt={title}
//                   className="h-10 w-auto object-contain max-w-[120px]"
//                   onError={(e) => {
//                     console.error("Logo failed to load:", logo);
//                     setImageError(true);
//                     e.target.style.display = "none";
//                   }}
//                   onLoad={() => {
//                     console.log("Logo loaded successfully");
//                   }}
//                 />
//               ) : (
//                 <div className="w-8 h-8 sm:w-10 sm:h-10 border border-[#C9A84C]/40 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#0A0A0A]">
//                   <Icon
//                     name="globe"
//                     className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
//                   />
//                 </div>
//               )}
//               <div className="hidden xs:block">
//                 <div className="font-bold text-white text-xs sm:text-sm tracking-wide leading-tight">
//                   {title.split(" ").slice(0, 3).join(" ")}
//                 </div>
//                 <div className="text-[8px] sm:text-[10px] text-gray-500 tracking-widest uppercase leading-tight">
//                   {tagline.split(" ").slice(0, 4).join(" ")}
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto xs:mx-0">
//               {description ||
//                 "Bangladesh's trusted international trade and logistics partner."}
//             </p>

//             {/* Social Media Icons */}
//             {social_media.length > 0 && (
//               <div className="flex items-center justify-center xs:justify-start gap-2 mt-4 flex-wrap">
//                 {social_media.map((social, index) => {
//                   const iconName = SOCIAL_ICONS[social.platform] || "globe";
//                   const color = SOCIAL_COLORS[social.platform] || DEFAULT_COLOR;
//                   return (
//                     <a
//                       key={index}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] border border-[#262626] rounded-lg flex items-center justify-center hover:border-[#C9A84C]/40 transition-all hover:scale-110 hover:bg-[#1A1A1A]"
//                       aria-label={social.platform}
//                     >
//                       <Icon
//                         name={iconName}
//                         className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                         style={{ color: color }}
//                       />
//                     </a>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

//           {/* Contact & Office Info Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Contact Us
//             </h4>

//             {/* Phone */}
//             {phone && (
//               <div className="mb-3 sm:mb-4">
//                 <div className="flex items-center justify-center xs:justify-start gap-2 text-gray-400 text-xs sm:text-sm">
//                   <Icon
//                     name="phone"
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0"
//                   />
//                   <a
//                     href={`tel:${phone}`}
//                     className="hover:text-white transition-colors"
//                   >
//                     {formatPhone(phone)}
//                   </a>
//                 </div>
//               </div>
//             )}

//             {/* Email */}
//             {emailAddress && (
//               <div className="mb-3 sm:mb-4">
//                 <div className="flex items-center justify-center xs:justify-start gap-2 text-gray-400 text-xs sm:text-sm">
//                   <Icon
//                     name="mail"
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0"
//                   />
//                   <a
//                     href={`mailto:${emailAddress}`}
//                     className="hover:text-white transition-colors break-all"
//                   >
//                     {emailAddress}
//                   </a>
//                 </div>
//               </div>
//             )}

//             {/* Office Addresses */}
//             {offices.map((office, index) => (
//               <div key={index} className="mb-2 sm:mb-3">
//                 <div className="flex items-start justify-center xs:justify-start gap-2 text-gray-400 text-xs sm:text-sm">
//                   <Icon
//                     name="location"
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0 mt-0.5"
//                   />
//                   <div className="text-left">
//                     <div className="text-[#C9A84C] text-[9px] sm:text-[10px] font-semibold">
//                       {office.name}
//                     </div>
//                     <div className="text-gray-500 text-[10px] sm:text-xs leading-relaxed">
//                       {office.address}
//                     </div>
//                     {office.phone && office.phone !== phone && (
//                       <div className="text-gray-500 text-[10px] sm:text-xs">
//                         <a
//                           href={`tel:${office.phone}`}
//                           className="hover:text-white transition-colors"
//                         >
//                           {formatPhone(office.phone)}
//                         </a>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Services Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Our Services
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 {
//                   label: "Import Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Export Services",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Logistics Support",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Customs Clearance",
//                   page: "Services",
//                   path: "/services",
//                 },
//                 {
//                   label: "Freight Forwarding",
//                   page: "Services",
//                   path: "/services",
//                 },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Quick Links Column */}
//           <div className="text-center xs:text-left">
//             <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
//               Quick Links
//             </h4>
//             <ul className="space-y-1.5 sm:space-y-2">
//               {[
//                 { label: "About Us", page: "About", path: "/about" },
//                 { label: "Countries", page: "Countries", path: "/countries" },
//                 { label: "Products", page: "Products", path: "/products" },
//                 { label: "Contact", page: "Contact", path: "/contact" },
//                 { label: "Get a Quote", page: "Quote", path: "/quote" },
//                 {
//                   label: "Track Shipment",
//                   page: "Tracking",
//                   path: "/tracking",
//                 },
//                 { label: "Privacy Policy", page: "Privacy", path: "/privacy" },
//               ].map((item) => (
//                 <li key={item.label}>
//                   <button
//                     onClick={() => handleNavigate(item.path, item.page)}
//                     className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <GoldLine />

//         {/* Bottom Bar */}
//         <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-gray-600">
//           <span className="text-center sm:text-left">
//             © {new Date().getFullYear()} {title}. All rights reserved.
//           </span>
//           <div className="text-center sm:text-right flex flex-wrap items-center justify-center gap-1">
//             {phone && (
//               <>
//                 <a
//                   href={`tel:${phone}`}
//                   className="hover:text-gray-400 transition-colors"
//                 >
//                   {formatPhone(phone)}
//                 </a>
//                 <span className="hidden xs:inline">·</span>
//               </>
//             )}
//             {emailAddress && (
//               <>
//                 <a
//                   href={`mailto:${emailAddress}`}
//                   className="hover:text-gray-400 transition-colors"
//                 >
//                   {emailAddress}
//                 </a>
//                 <span className="hidden xs:inline">·</span>
//               </>
//             )}
//             <span className="text-gray-700">|</span>
//             <span className="text-gray-700">Licensed Trade Operator</span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "./Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";
const STORAGE_URL = "https://admin.softzs.org/storage"; // This should be the base storage URL, not the full image path

// Social Media Icons Mapping
const SOCIAL_ICONS = {
  Facebook: "facebook",
  YouTube: "youtube",
  Youtube: "youtube",
  LinkedIn: "linkedin",
  Twitter: "twitter",
  Instagram: "instagram",
  WhatsApp: "whatsapp",
  Tiktok: "tiktok",
  Pinterest: "pinterest",
};

// Social Media Colors
const SOCIAL_COLORS = {
  Facebook: "#1877F2",
  YouTube: "#FF0000",
  Youtube: "#FF0000",
  LinkedIn: "#0A66C2",
  Twitter: "#1DA1F2",
  Instagram: "#E4405F",
  WhatsApp: "#25D366",
  Tiktok: "#000000",
  Pinterest: "#E60023",
};

const DEFAULT_COLOR = "#C9A84C";

const GoldLine = () => (
  <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />
);

export default function Footer({ setPage }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [settingsData, setSettingsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoError, setLogoError] = useState(false);
  const navigate = useNavigate();

  // Fetch settings for footer data
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/settings`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Footer Settings:", json.data);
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
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
    setPage(pageName);
    navigate(path);
  };

  const handleSubscribe = () => {
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setSubscribed(true);
      setIsSubmitting(false);
      setEmail("");
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubscribe();
    }
  };

  // Get data from API
  const title = settingsData?.title || "BD GLOBAL";
  const tagline = settingsData?.tagline || "Trade & Logistics";
  const phone = settingsData?.phone || "";
  const emailAddress = settingsData?.email || "";
  const logo = settingsData?.logo || "";
  const social_media = settingsData?.social_media || [];
  const description = settingsData?.description || "";

  // Get image URL - FIXED
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    // For logo path like "uploads/settings/logo_1784131513.png"
    if (path.startsWith("uploads/")) {
      return `${STORAGE_URL}/${path}`;
    }
    if (path.startsWith("storage/")) {
      return `${STORAGE_URL}/${path}`;
    }
    return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
  };

  // Get logo URL
  const logoUrl = logo ? getImageUrl(logo) : null;
  console.log("Logo URL:", logoUrl);
  console.log("Logo path from API:", logo);

  // Parse multiple offices from address
  const parseOffices = () => {
    if (!settingsData?.address) {
      return [
        {
          name: "Head Office",
          address: "House #05, Road #14, Sector #01, Uttara, Dhaka-1230.",
          phone: phone,
          email: emailAddress,
        },
      ];
    }

    const addressParts = settingsData.address
      .split(/\n|;/)
      .filter((addr) => addr.trim());

    if (addressParts.length <= 1) {
      return [
        {
          name: "Head Office",
          address: settingsData.address,
          phone: phone,
          email: emailAddress,
        },
      ];
    }

    return addressParts.map((addr, index) => {
      const match = addr.match(/^([^:]+):\s*(.+)$/);
      if (match) {
        return {
          name: match[1].trim(),
          address: match[2].trim(),
          phone: phone,
          email: emailAddress,
        };
      }
      return {
        name: index === 0 ? "Head Office" : `Office ${index + 1}`,
        address: addr.trim(),
        phone: phone,
        email: emailAddress,
      };
    });
  };

  const offices = parseOffices();

  // Format phone number
  const formatPhone = (num) => {
    if (!num) return "";
    return num.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
  };

  // Default social media icons with proper URLs
  const defaultSocialMedia = [
    { platform: "Facebook", url: "https://facebook.com/" },
    { platform: "YouTube", url: "https://youtube.com/" },
    { platform: "LinkedIn", url: "https://linkedin.com/" },
    { platform: "Twitter", url: "https://twitter.com/" },
    { platform: "Instagram", url: "https://instagram.com/" },
  ];

  // Use API social media or default
  const displaySocialMedia =
    social_media.length > 0 ? social_media : defaultSocialMedia;

  // Loading state
  if (loading) {
    return (
      <footer className="bg-[#080808] border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-8 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-[#1A1A1A] rounded w-24 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-[#1A1A1A] rounded w-full"></div>
                  <div className="h-3 bg-[#1A1A1A] rounded w-3/4"></div>
                  <div className="h-3 bg-[#1A1A1A] rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#080808] border-t border-[#1A1A1A]">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-8 sm:pt-10 lg:pt-14">
        <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-6 mb-8 sm:mb-10 lg:mb-14">
          <div className="text-center lg:text-left w-full">
            <h3 className="text-white font-black text-base sm:text-xl mb-1">
              Stay Updated
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Trade tips, customs updates, এবং shipping rates আপনার ইনবক্সে।
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 text-[#C9A84C] text-xs sm:text-sm font-semibold bg-[#161616] px-4 sm:px-6 py-2 sm:py-3 rounded-xl border border-[#C9A84C]/20 w-full lg:w-auto justify-center">
              <Icon name="check" className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Subscribed! Thank you.</span>
            </div>
          ) : (
            <div className="flex flex-col xs:flex-row w-full lg:w-auto gap-2 sm:gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="your@email.com"
                className="w-full xs:flex-1 lg:w-64 px-3 sm:px-4 py-2.5 sm:py-3 bg-black border border-[#262626] rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
                aria-label="Email address for newsletter"
              />
              <button
                onClick={handleSubscribe}
                disabled={isSubmitting || !email}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all whitespace-nowrap min-h-[44px] sm:min-h-[48px] flex items-center justify-center ${
                  isSubmitting || !email
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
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
                    Subscribing...
                  </span>
                ) : (
                  "Subscribe"
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pb-8 sm:pb-10 lg:pb-14">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
          {/* Column 1: Brand + Social Media */}
          <div className="text-center xs:text-left">
            <div className="flex flex-col items-center xs:items-start gap-2 mb-3 sm:mb-5">
              {/* Logo */}
              {logoUrl && !logoError ? (
                <img
                  src={logoUrl}
                  alt={title}
                  className="h-12 w-auto object-contain max-w-[160px]"
                  onError={() => {
                    console.error("Logo failed to load:", logoUrl);
                    setLogoError(true);
                  }}
                  onLoad={() => {
                    console.log("Logo loaded successfully");
                  }}
                />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 border border-[#C9A84C]/40 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#0A0A0A]">
                    <Icon name="globe" className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-xs sm:text-sm tracking-wide leading-tight">
                      {title.split(" ").slice(0, 3).join(" ")}
                    </div>
                    <div className="text-[8px] sm:text-[10px] text-gray-500 tracking-widest uppercase leading-tight">
                      {tagline.split(" ").slice(0, 4).join(" ")}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto xs:mx-0">
              {description ||
                "Bangladesh's trusted international trade and logistics partner."}
            </p>

            {/* Social Media Icons - All 5 platforms */}
            <div className="flex items-center justify-center xs:justify-start gap-2 mt-4 flex-wrap">
              {displaySocialMedia.slice(0, 5).map((social, index) => {
                const iconName = SOCIAL_ICONS[social.platform] || "globe";
                const color = SOCIAL_COLORS[social.platform] || DEFAULT_COLOR;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] border border-[#262626] rounded-lg flex items-center justify-center hover:border-[#C9A84C]/40 transition-all hover:scale-110 hover:bg-[#1A1A1A] group"
                    aria-label={social.platform}
                  >
                    <Icon
                      name={iconName}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors group-hover:text-[#C9A84C]"
                      style={{ color: color }}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="text-center xs:text-left">
            <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
              Our Services
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {[
                {
                  label: "Import Services",
                  page: "Services",
                  path: "/services",
                },
                {
                  label: "Export Services",
                  page: "Services",
                  path: "/services",
                },
                {
                  label: "Logistics Support",
                  page: "Services",
                  path: "/services",
                },
                {
                  label: "Customs Clearance",
                  page: "Services",
                  path: "/services",
                },
                {
                  label: "Freight Forwarding",
                  page: "Services",
                  path: "/services",
                },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavigate(item.path, item.page)}
                    className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="text-center xs:text-left">
            <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {[
                { label: "About Us", page: "About", path: "/about" },

                { label: "Products", page: "Products", path: "/products" },

                { label: "Privacy", page: "Privacy", path: "/help" },
                { label: "Terms Conditions ", page: "Terms", path: "/terms" },
                { label: "Help Center", page: "Help Center", path: "/privacy" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavigate(item.path, item.page)}
                    className="text-gray-500 text-xs sm:text-sm hover:text-white cursor-pointer transition-colors text-left w-full xs:w-auto px-2 py-1.5 sm:py-1 rounded-lg hover:bg-[#161616]/50 active:bg-[#161616] min-h-[36px] sm:min-h-[40px]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="text-center xs:text-left">
            <h4 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-5 font-semibold">
              Contact Us
            </h4>

            {/* Phone */}
            {phone && (
              <div className="mb-3 sm:mb-4">
                <div className="flex items-center justify-center xs:justify-start gap-2 text-gray-400 text-xs sm:text-sm">
                  <Icon
                    name="phone"
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0"
                  />
                  <a
                    href={`tel:${phone}`}
                    className="hover:text-white transition-colors"
                  >
                    {formatPhone(phone)}
                  </a>
                </div>
              </div>
            )}

            {/* Email */}
            {emailAddress && (
              <div className="mb-3 sm:mb-4">
                <div className="flex items-center justify-center xs:justify-start gap-2 text-gray-400 text-xs sm:text-sm">
                  <Icon
                    name="mail"
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0"
                  />
                  <a
                    href={`mailto:${emailAddress}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {emailAddress}
                  </a>
                </div>
              </div>
            )}

            {/* Office Addresses */}
            {offices.map((office, index) => (
              <div key={index} className="mb-2 sm:mb-3">
                <div className="flex items-start justify-center xs:justify-start gap-2 text-gray-400 text-xs sm:text-sm">
                  <Icon
                    name="location"
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0 mt-0.5"
                  />
                  <div className="text-left">
                    <div className="text-[#C9A84C] text-[9px] sm:text-[10px] font-semibold">
                      {office.name}
                    </div>
                    <div className="text-gray-500 text-[10px] sm:text-xs leading-relaxed">
                      {office.address}
                    </div>
                    {office.phone && office.phone !== phone && (
                      <div className="text-gray-500 text-[10px] sm:text-xs">
                        <a
                          href={`tel:${office.phone}`}
                          className="hover:text-white transition-colors"
                        >
                          {formatPhone(office.phone)}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <GoldLine />

        {/* Bottom Bar */}
        <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-xs text-gray-600">
          <span className="text-center sm:text-left">
            © {new Date().getFullYear()} {title}. All rights reserved.
          </span>
          <div className="text-center sm:text-right flex flex-wrap items-center justify-center gap-1">
            {phone && (
              <>
                <a
                  href={`tel:${phone}`}
                  className="hover:text-gray-400 transition-colors"
                >
                  {formatPhone(phone)}
                </a>
                <span className="hidden xs:inline">·</span>
              </>
            )}
            {emailAddress && (
              <>
                <a
                  href={`mailto:${emailAddress}`}
                  className="hover:text-gray-400 transition-colors"
                >
                  {emailAddress}
                </a>
                <span className="hidden xs:inline">·</span>
              </>
            )}
            <span className="text-gray-700">|</span>
            <span className="text-gray-700">Licensed Trade Operator</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
