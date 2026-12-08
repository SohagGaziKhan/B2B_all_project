// // import { importCountries, exportCountries } from "../data/data";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";

// // export default function CountriesPage({ setPage }) {
// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             🌍 Worldwide Coverage
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
// //             Countries We Serve
// //           </h1>
// //           <p className="text-gray-400 text-xs sm:text-sm">
// //             50+ countries for import sourcing and global export delivery.
// //           </p>
// //         </div>

// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
// //           {[
// //             {
// //               label: "Import From",
// //               emoji: "📦",
// //               data: importCountries,
// //               color: "border-blue-900/30 hover:border-blue-700/30",
// //               bg: "bg-blue-900/5",
// //             },
// //             {
// //               label: "Export To",
// //               emoji: "✈️",
// //               data: exportCountries,
// //               color: "border-[#262626] hover:border-[#C9A84C]/20",
// //               bg: "bg-[#0A0A0A]",
// //             },
// //           ].map((col, ci) => (
// //             <FadeIn key={ci} delay={ci * 150}>
// //               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
// //                 {/* Header */}
// //                 <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
// //                   <span className="text-xl sm:text-2xl">{col.emoji}</span>
// //                   <span>{col.label}</span>
// //                   <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
// //                     {col.data.length} Countries
// //                   </span>
// //                 </h2>

// //                 {/* Country List */}
// //                 <div className="space-y-2 sm:space-y-2.5">
// //                   {col.data.map((c, i) => (
// //                     <FadeIn key={i} delay={i * 50}>
// //                       <div
// //                         className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#000000] border ${col.color} rounded-lg sm:rounded-xl transition-all hover:translate-x-1 group`}
// //                       >
// //                         {/* Flag */}
// //                         <span className="text-2xl sm:text-3xl flex-shrink-0">
// //                           {c.flag}
// //                         </span>

// //                         {/* Country Info */}
// //                         <div className="flex-1 min-w-0">
// //                           <div className="text-white font-semibold text-xs sm:text-sm truncate">
// //                             {c.name}
// //                           </div>
// //                           <div className="text-gray-400 text-[10px] sm:text-xs truncate">
// //                             {c.products}
// //                           </div>
// //                         </div>

// //                         {/* Quote Button */}
// //                         <button
// //                           onClick={() => setPage("Quote")}
// //                           className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all flex-shrink-0 hover:scale-[1.05] active:scale-[0.95]"
// //                         >
// //                           Quote →
// //                         </button>
// //                       </div>
// //                     </FadeIn>
// //                   ))}
// //                 </div>
// //               </div>
// //             </FadeIn>
// //           ))}
// //         </div>

// //         <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
// //           <div className="flex flex-col items-center">
// //             <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🌏</div>
// //             <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
// //               Want to Trade with a Different Country?
// //             </h2>
// //             <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-xl mx-auto">
// //               We have partnerships worldwide. Let us know where you want to
// //               trade.
// //             </p>
// //             <button
// //               onClick={() => setPage("Quote")}
// //               className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //             >
// //               Contact Our Team →
// //             </button>
// //           </div>
// //         </div>

// //         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10">
// //           {[
// //             { icon: "🌍", label: "Countries", value: "50+" },
// //             { icon: "📦", label: "Imports", value: "30+" },
// //             { icon: "✈️", label: "Exports", value: "40+" },
// //             { icon: "🤝", label: "Partners", value: "100+" },
// //           ].map((stat, i) => (
// //             <FadeIn key={i} delay={i * 80}>
// //               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl p-3 sm:p-4 text-center hover:border-[#C9A84C]/20 transition-all">
// //                 <div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">
// //                   {stat.icon}
// //                 </div>
// //                 <div className="text-white font-black text-base sm:text-lg md:text-xl">
// //                   {stat.value}
// //                 </div>
// //                 <div className="text-gray-400 text-[10px] sm:text-xs">
// //                   {stat.label}
// //                 </div>
// //               </div>
// //             </FadeIn>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // pages/CountriesPage.jsx - সম্পূর্ণ API ইন্টিগ্রেটেড
// // import { useState, useEffect } from "react";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";

// // // API Base URL
// // const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // export default function CountriesPage({ setPage }) {
// //   const [loading, setLoading] = useState(true);
// //   const [countriesData, setCountriesData] = useState(null);
// //   const [error, setError] = useState(null);

// //   // Countries API থেকে ডাটা ফেচ করা
// //   useEffect(() => {
// //     const fetchCountries = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE_URL}/countries`);
// //         if (!response.ok) {
// //           throw new Error("API response not ok");
// //         }
// //         const json = await response.json();
// //         setCountriesData(json.data);
// //         setError(null);
// //       } catch (error) {
// //         console.error("API Error:", error);
// //         setError("Failed to load countries");
// //         setCountriesData(null);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchCountries();
// //   }, []);

// //   // লোডিং স্টেট - About Page এর মতো
// //   if (loading) {
// //     return (
// //       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
// //           <p className="text-gray-400">Loading...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // Error স্টেট
// //   if (error || !countriesData) {
// //     return (
// //       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="text-red-500 text-4xl mb-4">⚠️</div>
// //           <p className="text-gray-400">
// //             Failed to load data. Please try again later.
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // Countries ডাটা
// //   const page = countriesData.page || {};
// //   const exportCountries = countriesData.countries?.export || [];
// //   const importCountries = countriesData.countries?.import || [];

// //   // ইমেজ URL বানানোর ফাংশন
// //   const getImageUrl = (path) => {
// //     if (!path) return null;
// //     if (path.startsWith("http")) return path;
// //     return `https://admin.softzs.org/storage/${path.replace(/^\/+/, "")}`;
// //   };

// //   // কান্ট্রি ফ্ল্যাগ বা আইকন
// //   const getCountryIcon = (country) => {
// //     if (country.icon) {
// //       return (
// //         <img
// //           src={getImageUrl(country.icon)}
// //           alt={country.country_name}
// //           className="w-8 h-8 sm:w-10 sm:h-10 object-contain rounded"
// //         />
// //       );
// //     }
// //     // যদি icon না থাকে তাহলে দেশের নামের প্রথম অক্ষর
// //     return (
// //       <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#161616] border border-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C] font-bold text-sm sm:text-base">
// //         {country.country_name?.[0] || "🌍"}
// //       </div>
// //     );
// //   };

// //   // Services কে array তে রূপান্তর
// //   const getServices = (services) => {
// //     if (!services) return [];
// //     return services.split(",").filter((s) => s && s.trim());
// //   };

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             🌍 Worldwide Coverage
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
// //             {page.title || "Countries We Serve"}
// //           </h1>
// //           <p className="text-gray-400 text-xs sm:text-sm">
// //             {page.sub_title ||
// //               "50+ countries for import sourcing and global export delivery."}
// //           </p>
// //         </div>

// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
// //           {/* Import Countries */}
// //           <FadeIn delay={0}>
// //             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
// //               <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
// //                 <span className="text-xl sm:text-2xl">📦</span>
// //                 <span>Import From</span>
// //                 <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
// //                   {importCountries.length} Countries
// //                 </span>
// //               </h2>

// //               <div className="space-y-2 sm:space-y-2.5">
// //                 {importCountries.map((country, i) => (
// //                   <FadeIn key={country.id || i} delay={i * 50}>
// //                     <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#000000] border border-blue-900/30 rounded-lg sm:rounded-xl transition-all hover:translate-x-1 hover:border-blue-700/30 group">
// //                       {/* Flag/Icon */}
// //                       <div className="flex-shrink-0">
// //                         {getCountryIcon(country)}
// //                       </div>

// //                       {/* Country Info */}
// //                       <div className="flex-1 min-w-0">
// //                         <div className="text-white font-semibold text-xs sm:text-sm truncate">
// //                           {country.country_name}
// //                         </div>
// //                         <div className="text-gray-400 text-[10px] sm:text-xs truncate">
// //                           {country.description || "Import services available"}
// //                         </div>
// //                         {getServices(country.services).length > 0 && (
// //                           <div className="flex flex-wrap gap-1 mt-1">
// //                             {getServices(country.services)
// //                               .slice(0, 3)
// //                               .map((service, idx) => (
// //                                 <span
// //                                   key={idx}
// //                                   className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-1.5 py-0.5 rounded"
// //                                 >
// //                                   {service}
// //                                 </span>
// //                               ))}
// //                           </div>
// //                         )}
// //                       </div>

// //                       {/* Quote Button */}
// //                       <button
// //                         onClick={() => setPage("Quote")}
// //                         className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all flex-shrink-0 hover:scale-[1.05] active:scale-[0.95]"
// //                       >
// //                         Quote →
// //                       </button>
// //                     </div>
// //                   </FadeIn>
// //                 ))}

// //                 {importCountries.length === 0 && (
// //                   <div className="text-center py-8 text-gray-400 text-sm">
// //                     No import countries available
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </FadeIn>

// //           {/* Export Countries */}
// //           <FadeIn delay={150}>
// //             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
// //               <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
// //                 <span className="text-xl sm:text-2xl">✈️</span>
// //                 <span>Export To</span>
// //                 <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
// //                   {exportCountries.length} Countries
// //                 </span>
// //               </h2>

// //               <div className="space-y-2 sm:space-y-2.5">
// //                 {exportCountries.map((country, i) => (
// //                   <FadeIn key={country.id || i} delay={i * 50}>
// //                     <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl transition-all hover:translate-x-1 hover:border-[#C9A84C]/20 group">
// //                       {/* Flag/Icon */}
// //                       <div className="flex-shrink-0">
// //                         {getCountryIcon(country)}
// //                       </div>

// //                       {/* Country Info */}
// //                       <div className="flex-1 min-w-0">
// //                         <div className="text-white font-semibold text-xs sm:text-sm truncate">
// //                           {country.country_name}
// //                         </div>
// //                         <div className="text-gray-400 text-[10px] sm:text-xs truncate">
// //                           {country.description || "Export services available"}
// //                         </div>
// //                         {getServices(country.services).length > 0 && (
// //                           <div className="flex flex-wrap gap-1 mt-1">
// //                             {getServices(country.services)
// //                               .slice(0, 3)
// //                               .map((service, idx) => (
// //                                 <span
// //                                   key={idx}
// //                                   className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-1.5 py-0.5 rounded"
// //                                 >
// //                                   {service}
// //                                 </span>
// //                               ))}
// //                           </div>
// //                         )}
// //                       </div>

// //                       {/* Quote Button */}
// //                       <button
// //                         onClick={() => setPage("Quote")}
// //                         className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all flex-shrink-0 hover:scale-[1.05] active:scale-[0.95]"
// //                       >
// //                         Quote →
// //                       </button>
// //                     </div>
// //                   </FadeIn>
// //                 ))}

// //                 {exportCountries.length === 0 && (
// //                   <div className="text-center py-8 text-gray-400 text-sm">
// //                     No export countries available
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </FadeIn>
// //         </div>

// //         {/* CTA Section */}
// //         <FadeIn delay={300}>
// //           <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
// //             <div className="flex flex-col items-center">
// //               <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🌏</div>
// //               <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
// //                 Want to Trade with a Different Country?
// //               </h2>
// //               <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-xl mx-auto">
// //                 We have partnerships worldwide. Let us know where you want to
// //                 trade.
// //               </p>
// //               <button
// //                 onClick={() => setPage("Quote")}
// //                 className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //               >
// //                 Contact Our Team →
// //               </button>
// //             </div>
// //           </div>
// //         </FadeIn>

// //         {/* Stats */}
// //         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10">
// //           {[
// //             {
// //               icon: "🌍",
// //               label: "Total Countries",
// //               value: importCountries.length + exportCountries.length,
// //             },
// //             { icon: "📦", label: "Imports", value: importCountries.length },
// //             { icon: "✈️", label: "Exports", value: exportCountries.length },
// //             { icon: "🤝", label: "Partners", value: "100+" },
// //           ].map((stat, i) => (
// //             <FadeIn key={i} delay={i * 80}>
// //               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl p-3 sm:p-4 text-center hover:border-[#C9A84C]/20 transition-all">
// //                 <div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">
// //                   {stat.icon}
// //                 </div>
// //                 <div className="text-white font-black text-base sm:text-lg md:text-xl">
// //                   {stat.value}
// //                 </div>
// //                 <div className="text-gray-400 text-[10px] sm:text-xs">
// //                   {stat.label}
// //                 </div>
// //               </div>
// //             </FadeIn>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useEffect } from "react";
// import FadeIn from "../components/FadeIn";
// import Icon from "../components/Icon";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const IMAGE_BASE_URL = "https://admin.softzs.org/storage/";

// export default function CountriesPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [countriesData, setCountriesData] = useState(null);
//   const [error, setError] = useState(null);

//   // Countries API থেকে ডাটা ফেচ করা
//   useEffect(() => {
//     const fetchCountries = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/countries`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Countries Data:", json.data);
//         setCountriesData(json.data);
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load countries");
//         setCountriesData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCountries();
//   }, []);

//   // লোডিং স্টেট
//   if (loading) {
//     return (
//       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
//           <p className="text-gray-400">Loading countries...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error স্টেট
//   if (error || !countriesData) {
//     return (
//       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-500 text-4xl mb-4">⚠️</div>
//           <p className="text-gray-400">
//             Failed to load data. Please try again later.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // Countries ডাটা
//   const page = countriesData.page || {};

//   // Both countries from API (Door-to-Door countries)
//   const doorToDoorCountries = countriesData.countries?.both || [];

//   // Get first 6 countries for the cards
//   const featuredCountries = doorToDoorCountries.slice(0, 6);

//   // Separate Import and Export countries (you may need to adjust this based on your API)
//   // For now, we'll use the "both" countries for both import and export
//   // If you have separate import/export lists, you can modify this
//   const importCountries = doorToDoorCountries;
//   const exportCountries = doorToDoorCountries;

//   // ইমেজ URL বানানোর ফাংশন
//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith("http")) return path;
//     return `${IMAGE_BASE_URL}${path.replace(/^\/+/, "")}`;
//   };

//   // কান্ট্রি ফ্ল্যাগ বা আইকন
//   const getCountryIcon = (country) => {
//     if (country.icon) {
//       return (
//         <img
//           src={getImageUrl(country.icon)}
//           alt={country.country_name}
//           className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain rounded-xl bg-[#161616] p-1"
//           onError={(e) => {
//             e.target.style.display = "none";
//             e.target.parentElement.innerHTML = `<div class="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#161616] border border-[#C9A84C]/20 rounded-xl flex items-center justify-center text-[#C9A84C] font-bold text-xl sm:text-2xl">${country.country_name?.[0] || "🌍"}</div>`;
//           }}
//         />
//       );
//     }
//     // যদি icon না থাকে তাহলে দেশের নামের প্রথম অক্ষর
//     return (
//       <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#161616] border border-[#C9A84C]/20 rounded-xl flex items-center justify-center text-[#C9A84C] font-bold text-xl sm:text-2xl">
//         {country.country_name?.[0] || "🌍"}
//       </div>
//     );
//   };

//   // Services কে array তে রূপান্তর
//   const getServices = (services) => {
//     if (!services) return [];
//     return services.split(",").filter((s) => s && s.trim());
//   };

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header - Dynamic from API */}
//         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//             🌍 Worldwide Coverage
//           </p>
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
//             {page.title || "Countries We Serve"}
//           </h1>
//           <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-4">
//             {page.sub_title ||
//               "Door-to-door import services from 6 countries and worldwide export delivery."}
//           </p>
//         </div>

//         {/* Door-to-Door Countries - 6 Featured Cards */}
//         {featuredCountries.length > 0 && (
//           <div className="mb-12 sm:mb-16">
//             <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center flex items-center justify-center gap-2">
//               <span className="text-2xl sm:text-3xl">🚪</span>
//               Door-to-Door Import Services
//               <span className="text-sm sm:text-base text-gray-500 font-normal ml-2">
//                 ({featuredCountries.length} Countries)
//               </span>
//             </h2>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//               {featuredCountries.map((country, index) => (
//                 <FadeIn key={country.id || index} delay={index * 100}>
//                   <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all group hover:-translate-y-1 hover:shadow-lg hover:shadow-[#C9A84C]/5 relative overflow-hidden">
//                     {/* Decorative element */}
//                     <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#C9A84C]/5 to-transparent rounded-full -mr-10 -mt-10"></div>

//                     {/* Country Code Badge */}
//                     <div className="absolute top-3 sm:top-4 right-3 sm:right-4 text-[10px] sm:text-xs text-gray-500 bg-[#161616] px-2 py-1 rounded">
//                       {country.country_code || "N/A"}
//                     </div>

//                     {/* Flag/Icon */}
//                     <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
//                       {getCountryIcon(country)}
//                       <div>
//                         <h3 className="text-white font-bold text-base sm:text-lg md:text-xl">
//                           {country.country_name}
//                         </h3>
//                         <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-wide">
//                           Door-to-Door Service
//                         </p>
//                       </div>
//                     </div>

//                     {/* Description */}
//                     <p className="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-3">
//                       {country.description ||
//                         `${country.country_name} - Import and Export services available.`}
//                     </p>

//                     {/* Services Tags */}
//                     {getServices(country.services).length > 0 && (
//                       <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
//                         {getServices(country.services).map((service, idx) => (
//                           <span
//                             key={idx}
//                             className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-2 py-0.5 sm:py-1 rounded-full border border-[#262626]"
//                           >
//                             {service.trim()}
//                           </span>
//                         ))}
//                       </div>
//                     )}

//                     {/* Action Buttons */}
//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <button
//                         onClick={() => setPage("Quote")}
//                         className="flex-1 px-3 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
//                       >
//                         Get Quote →
//                       </button>
//                       <button
//                         onClick={() => {
//                           // Navigate to services or open modal
//                           window.location.href = "/services";
//                         }}
//                         className="flex-1 px-3 py-1.5 sm:py-2 bg-[#161616] text-white text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#262626] transition-all border border-[#262626]"
//                       >
//                         View Services
//                       </button>
//                     </div>
//                   </div>
//                 </FadeIn>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Import and Export Countries - Two Column Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
//           {/* Import Countries */}
//           <FadeIn delay={0}>
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
//               <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
//                 <span className="text-xl sm:text-2xl">📦</span>
//                 <span>Import From</span>
//                 <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
//                   {importCountries.length} Countries
//                 </span>
//               </h2>

//               <div className="space-y-2 sm:space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
//                 {importCountries.map((country, i) => (
//                   <FadeIn key={country.id || i} delay={i * 50}>
//                     <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#000000] border border-blue-900/30 rounded-lg sm:rounded-xl transition-all hover:translate-x-1 hover:border-blue-700/30 group">
//                       {/* Flag/Icon */}
//                       <div className="flex-shrink-0">
//                         {getCountryIcon(country)}
//                       </div>

//                       {/* Country Info */}
//                       <div className="flex-1 min-w-0">
//                         <div className="text-white font-semibold text-xs sm:text-sm truncate">
//                           {country.country_name}
//                         </div>
//                         <div className="text-gray-400 text-[10px] sm:text-xs truncate">
//                           {country.description
//                             ? country.description.substring(0, 60) + "..."
//                             : "Import services available"}
//                         </div>
//                         {getServices(country.services).length > 0 && (
//                           <div className="flex flex-wrap gap-1 mt-1">
//                             {getServices(country.services)
//                               .slice(0, 3)
//                               .map((service, idx) => (
//                                 <span
//                                   key={idx}
//                                   className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-1.5 py-0.5 rounded"
//                                 >
//                                   {service.trim()}
//                                 </span>
//                               ))}
//                           </div>
//                         )}
//                       </div>

//                       {/* Quote Button */}
//                       <button
//                         onClick={() => setPage("Quote")}
//                         className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all flex-shrink-0 hover:scale-[1.05] active:scale-[0.95]"
//                       >
//                         Quote →
//                       </button>
//                     </div>
//                   </FadeIn>
//                 ))}

//                 {importCountries.length === 0 && (
//                   <div className="text-center py-8 text-gray-400 text-sm">
//                     No import countries available
//                   </div>
//                 )}
//               </div>
//             </div>
//           </FadeIn>

//           {/* Export Countries */}
//           <FadeIn delay={150}>
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
//               <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
//                 <span className="text-xl sm:text-2xl">✈️</span>
//                 <span>Export To</span>
//                 <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
//                   {exportCountries.length} Countries
//                 </span>
//               </h2>

//               <div className="space-y-2 sm:space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
//                 {exportCountries.map((country, i) => (
//                   <FadeIn key={country.id || i} delay={i * 50}>
//                     <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl transition-all hover:translate-x-1 hover:border-[#C9A84C]/20 group">
//                       {/* Flag/Icon */}
//                       <div className="flex-shrink-0">
//                         {getCountryIcon(country)}
//                       </div>

//                       {/* Country Info */}
//                       <div className="flex-1 min-w-0">
//                         <div className="text-white font-semibold text-xs sm:text-sm truncate">
//                           {country.country_name}
//                         </div>
//                         <div className="text-gray-400 text-[10px] sm:text-xs truncate">
//                           {country.description
//                             ? country.description.substring(0, 60) + "..."
//                             : "Export services available"}
//                         </div>
//                         {getServices(country.services).length > 0 && (
//                           <div className="flex flex-wrap gap-1 mt-1">
//                             {getServices(country.services)
//                               .slice(0, 3)
//                               .map((service, idx) => (
//                                 <span
//                                   key={idx}
//                                   className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-1.5 py-0.5 rounded"
//                                 >
//                                   {service.trim()}
//                                 </span>
//                               ))}
//                           </div>
//                         )}
//                       </div>

//                       {/* Quote Button */}
//                       <button
//                         onClick={() => setPage("Quote")}
//                         className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all flex-shrink-0 hover:scale-[1.05] active:scale-[0.95]"
//                       >
//                         Quote →
//                       </button>
//                     </div>
//                   </FadeIn>
//                 ))}

//                 {exportCountries.length === 0 && (
//                   <div className="text-center py-8 text-gray-400 text-sm">
//                     No export countries available
//                   </div>
//                 )}
//               </div>
//             </div>
//           </FadeIn>
//         </div>

//         {/* CTA Section */}
//         <FadeIn delay={300}>
//           <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
//             <div className="flex flex-col items-center">
//               <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🌏</div>
//               <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
//                 Want to Trade with a Different Country?
//               </h2>
//               <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-xl mx-auto">
//                 We have partnerships worldwide. Let us know where you want to
//                 trade.
//               </p>
//               <button
//                 onClick={() => setPage("Quote")}
//                 className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
//               >
//                 Contact Our Team →
//               </button>
//             </div>
//           </div>
//         </FadeIn>

//         {/* Stats */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10">
//           {[
//             {
//               icon: "🌍",
//               label: "Total Countries",
//               value: doorToDoorCountries.length,
//             },
//             {
//               icon: "🚪",
//               label: "Door-to-Door",
//               value: featuredCountries.length,
//             },
//             { icon: "📦", label: "Imports", value: importCountries.length },
//             { icon: "✈️", label: "Exports", value: exportCountries.length },
//           ].map((stat, i) => (
//             <FadeIn key={i} delay={i * 80}>
//               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl p-3 sm:p-4 text-center hover:border-[#C9A84C]/20 transition-all">
//                 <div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">
//                   {stat.icon}
//                 </div>
//                 <div className="text-white font-black text-base sm:text-lg md:text-xl">
//                   {stat.value}
//                 </div>
//                 <div className="text-gray-400 text-[10px] sm:text-xs">
//                   {stat.label}
//                 </div>
//               </div>
//             </FadeIn>
//           ))}
//         </div>
//       </div>

//       {/* Custom Scrollbar Styles */}
//       <style jsx>{`
//         .custom-scrollbar::-webkit-scrollbar {
//           width: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: #0a0a0a;
//           border-radius: 10px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: #c9a84c;
//           border-radius: 10px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background: #e8c97a;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";
const IMAGE_BASE_URL = "https://admin.softzs.org/storage/";

export default function CountriesPage({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [countriesData, setCountriesData] = useState(null);
  const [error, setError] = useState(null);

  // Countries API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/countries`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Countries Data:", json.data);
        setCountriesData(json.data);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load countries");
        setCountriesData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // লোডিং স্টেট
  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
          <p className="text-gray-400">Loading countries...</p>
        </div>
      </div>
    );
  }

  // Error স্টেট
  if (error || !countriesData) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <p className="text-gray-400">
            Failed to load data. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  // Countries ডাটা
  const page = countriesData.page || {};

  // Both countries from API (Door-to-Door countries)
  const doorToDoorCountries = countriesData.countries?.both || [];

  // Get first 6 countries for the cards
  const featuredCountries = doorToDoorCountries.slice(0, 6);

  // Separate Import and Export countries
  // Option 1: If you have separate import/export lists in API
  const importCountries = countriesData.countries?.import || [];
  const exportCountries = countriesData.countries?.export || [];

  // Option 2: If you want to split the "both" countries for demo purposes
  // Uncomment this if you don't have separate import/export lists
  /*
  const importCountries = doorToDoorCountries.slice(0, Math.floor(doorToDoorCountries.length / 2));
  const exportCountries = doorToDoorCountries.slice(Math.floor(doorToDoorCountries.length / 2));
  */

  // Option 3: For demo - create separate lists if empty
  // This is just for demonstration - replace with actual data from API
  const finalImportCountries =
    importCountries.length > 0 ? importCountries : doorToDoorCountries;
  const finalExportCountries =
    exportCountries.length > 0 ? exportCountries : doorToDoorCountries;

  // ইমেজ URL বানানোর ফাংশন
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    return `${IMAGE_BASE_URL}${path.replace(/^\/+/, "")}`;
  };

  // কান্ট্রি ফ্ল্যাগ বা আইকন
  const getCountryIcon = (country) => {
    if (country.icon) {
      return (
        <img
          src={getImageUrl(country.icon)}
          alt={country.country_name}
          className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain rounded-xl bg-[#161616] p-1"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.innerHTML = `<div class="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#161616] border border-[#C9A84C]/20 rounded-xl flex items-center justify-center text-[#C9A84C] font-bold text-xl sm:text-2xl">${country.country_name?.[0] || "🌍"}</div>`;
          }}
        />
      );
    }
    // যদি icon না থাকে তাহলে দেশের নামের প্রথম অক্ষর
    return (
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#161616] border border-[#C9A84C]/20 rounded-xl flex items-center justify-center text-[#C9A84C] font-bold text-xl sm:text-2xl">
        {country.country_name?.[0] || "🌍"}
      </div>
    );
  };

  // Services কে array তে রূপান্তর
  const getServices = (services) => {
    if (!services) return [];
    return services.split(",").filter((s) => s && s.trim());
  };

  // Country Card Component for Featured Cards
  const FeaturedCountryCard = ({ country, index }) => (
    <FadeIn key={country.id || index} delay={index * 100}>
      <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all group hover:-translate-y-1 hover:shadow-lg hover:shadow-[#C9A84C]/5 relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#C9A84C]/5 to-transparent rounded-full -mr-10 -mt-10"></div>

        {/* Country Code Badge */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 text-[10px] sm:text-xs text-gray-500 bg-[#161616] px-2 py-1 rounded">
          {country.country_code || "N/A"}
        </div>

        {/* Flag/Icon */}
        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          {getCountryIcon(country)}
          <div>
            <h3 className="text-white font-bold text-base sm:text-lg md:text-xl">
              {country.country_name}
            </h3>
            <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-wide">
              Door-to-Door Service
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-3">
          {country.description ||
            `${country.country_name} - Import and Export services available.`}
        </p>

        {/* Services Tags */}
        {getServices(country.services).length > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            {getServices(country.services).map((service, idx) => (
              <span
                key={idx}
                className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-2 py-0.5 sm:py-1 rounded-full border border-[#262626]"
              >
                {service.trim()}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => setPage("Quote")}
            className="flex-1 px-3 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Get Quote →
          </button>
          <button
            onClick={() => {
              window.location.href = "/services";
            }}
            className="flex-1 px-3 py-1.5 sm:py-2 bg-[#161616] text-white text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#262626] transition-all border border-[#262626]"
          >
            View Services
          </button>
        </div>
      </div>
    </FadeIn>
  );

  // Country List Item Component
  const CountryListItem = ({ country, type, index }) => {
    const isImport = type === "import";
    const borderColor = isImport
      ? "border-blue-900/30 hover:border-blue-700/30"
      : "border-[#262626] hover:border-[#C9A84C]/20";

    return (
      <FadeIn key={country.id || index} delay={index * 50}>
        <div
          className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#000000] border rounded-lg sm:rounded-xl transition-all hover:translate-x-1 ${borderColor} group`}
        >
          {/* Flag/Icon - Smaller version */}
          <div className="flex-shrink-0">
            {country.icon ? (
              <img
                src={getImageUrl(country.icon)}
                alt={country.country_name}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain rounded-lg bg-[#161616] p-1"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML = `<div class="w-8 h-8 sm:w-10 sm:h-10 bg-[#161616] border border-[#C9A84C]/20 rounded-lg flex items-center justify-center text-[#C9A84C] font-bold text-sm">${country.country_name?.[0] || "🌍"}</div>`;
                }}
              />
            ) : (
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#161616] border border-[#C9A84C]/20 rounded-lg flex items-center justify-center text-[#C9A84C] font-bold text-sm">
                {country.country_name?.[0] || "🌍"}
              </div>
            )}
          </div>

          {/* Country Info */}
          <div className="flex-1 min-w-0">
            <div className="text-white font-semibold text-xs sm:text-sm truncate">
              {country.country_name}
            </div>
            <div className="text-gray-400 text-[10px] sm:text-xs truncate">
              {country.description
                ? country.description.substring(0, 60) + "..."
                : `${isImport ? "Import" : "Export"} services available`}
            </div>
            {getServices(country.services).length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {getServices(country.services)
                  .slice(0, 3)
                  .map((service, idx) => (
                    <span
                      key={idx}
                      className="text-[8px] sm:text-[10px] text-[#C9A84C] bg-[#161616] px-1.5 py-0.5 rounded"
                    >
                      {service.trim()}
                    </span>
                  ))}
              </div>
            )}
          </div>

          {/* Quote Button */}
          <button
            onClick={() => setPage("Quote")}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg hover:bg-[#E8C97A] transition-all flex-shrink-0 hover:scale-[1.05] active:scale-[0.95]"
          >
            Quote →
          </button>
        </div>
      </FadeIn>
    );
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Dynamic from API */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
          <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
            🌍 Worldwide Coverage
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
            {page.title || "Countries We Serve"}
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-4">
            {page.sub_title ||
              "Door-to-door import services from 6 countries and worldwide export delivery."}
          </p>
        </div>

        {/* Door-to-Door Countries - 6 Featured Cards */}
        {featuredCountries.length > 0 && (
          <div className="mb-12 sm:mb-16">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center flex items-center justify-center gap-2">
              <span className="text-2xl sm:text-3xl">🚪</span>
              Door-to-Door Import Services
              <span className="text-sm sm:text-base text-gray-500 font-normal ml-2">
                ({featuredCountries.length} Countries)
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {featuredCountries.map((country, index) => (
                <FeaturedCountryCard
                  key={country.id || index}
                  country={country}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {/* Import and Export Countries - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {/* Import Countries */}
          <FadeIn delay={0}>
            <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
              <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
                <span className="text-xl sm:text-2xl">📦</span>
                <span>Import From</span>
                <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
                  {finalImportCountries.length} Countries
                </span>
              </h2>

              <div className="space-y-2 sm:space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
                {finalImportCountries.length > 0 ? (
                  finalImportCountries.map((country, i) => (
                    <CountryListItem
                      key={country.id || i}
                      country={country}
                      type="import"
                      index={i}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400 text-sm">
                    No import countries available
                  </div>
                )}
              </div>
            </div>
          </FadeIn>

          {/* Export Countries */}
          <FadeIn delay={150}>
            <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
              <h2 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6 flex items-center gap-2">
                <span className="text-xl sm:text-2xl">✈️</span>
                <span>Export To</span>
                <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
                  {finalExportCountries.length} Countries
                </span>
              </h2>

              <div className="space-y-2 sm:space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
                {finalExportCountries.length > 0 ? (
                  finalExportCountries.map((country, i) => (
                    <CountryListItem
                      key={country.id || i}
                      country={country}
                      type="export"
                      index={i}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400 text-sm">
                    No export countries available
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* CTA Section */}
        <FadeIn delay={300}>
          <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
            <div className="flex flex-col items-center">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🌏</div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
                Want to Trade with a Different Country?
              </h2>
              <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-xl mx-auto">
                We have partnerships worldwide. Let us know where you want to
                trade.
              </p>
              <button
                onClick={() => setPage("Quote")}
                className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
              >
                Contact Our Team →
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10">
          {[
            {
              icon: "🌍",
              label: "Total Countries",
              value: doorToDoorCountries.length,
            },
            {
              icon: "🚪",
              label: "Door-to-Door",
              value: featuredCountries.length,
            },
            {
              icon: "📦",
              label: "Imports",
              value: finalImportCountries.length,
            },
            {
              icon: "✈️",
              label: "Exports",
              value: finalExportCountries.length,
            },
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl p-3 sm:p-4 text-center hover:border-[#C9A84C]/20 transition-all">
                <div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">
                  {stat.icon}
                </div>
                <div className="text-white font-black text-base sm:text-lg md:text-xl">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-[10px] sm:text-xs">
                  {stat.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0a0a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c9a84c;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #e8c97a;
        }
      `}</style>
    </div>
  );
}
