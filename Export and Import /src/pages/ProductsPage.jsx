// // import { useState } from "react";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";
// // import { products } from "../data/data";

// // export default function ProductsPage({ setPage }) {
// //   const [search, setSearch] = useState("");
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const itemsPerPage = 6;

// //   const filtered = products.filter(
// //     (p) =>
// //       p.name.toLowerCase().includes(search.toLowerCase()) ||
// //       p.category.toLowerCase().includes(search.toLowerCase()) ||
// //       p.desc.toLowerCase().includes(search.toLowerCase()),
// //   );

// //   const totalPages = Math.ceil(filtered.length / itemsPerPage);
// //   const start = (currentPage - 1) * itemsPerPage;
// //   const currentItems = filtered.slice(start, start + itemsPerPage);

// //   const handleRequestQuote = (product) => {
// //     setPage("Quote", { product: product });
// //   };

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             Bangladesh Exports
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
// //             Products We Export
// //           </h1>
// //           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
// //             World-class goods sourced from Bangladesh's finest manufacturers and
// //             producers.
// //           </p>
// //         </div>

// //         <div className="max-w-md mx-auto mb-8 sm:mb-10">
// //           <div className="relative">
// //             <input
// //               type="text"
// //               value={search}
// //               onChange={(e) => {
// //                 setSearch(e.target.value);
// //                 setCurrentPage(1);
// //               }}
// //               placeholder="Search products by name or category..."
// //               className="w-full px-4 sm:px-5 py-2.5 sm:py-3 pl-10 sm:pl-12 bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
// //             />
// //             <Icon
// //               name="globe"
// //               className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2"
// //             />
// //           </div>
// //           {search && (
// //             <p className="text-gray-500 text-[10px] sm:text-xs mt-2 text-center">
// //               Found {filtered.length} product{filtered.length !== 1 ? "s" : ""}
// //             </p>
// //           )}
// //         </div>

// //         {currentItems.length === 0 ? (
// //           <div className="text-center py-12 sm:py-16">
// //             <div className="text-5xl sm:text-6xl mb-4">🔍</div>
// //             <p className="text-gray-400 text-sm sm:text-base">
// //               No products found matching your search.
// //             </p>
// //             <button
// //               onClick={() => {
// //                 setSearch("");
// //                 setCurrentPage(1);
// //               }}
// //               className="mt-4 px-6 py-2 bg-[#C9A84C] text-black text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
// //             >
// //               Clear Search
// //             </button>
// //           </div>
// //         ) : (
// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
// //             {currentItems.map((p, i) => (
// //               <FadeIn key={i} delay={(i % 3) * 80}>
// //                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group h-full flex flex-col">
// //                   {/* Emoji */}
// //                   <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">
// //                     {p.emoji}
// //                   </div>

// //                   {/* Title */}
// //                   <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1">
// //                     {p.name}
// //                   </h3>

// //                   {/* Category Badge */}
// //                   <p className="text-gray-400 text-[10px] sm:text-xs mb-2 sm:mb-3">
// //                     {p.category}
// //                   </p>

// //                   {/* Description */}
// //                   <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1">
// //                     {p.desc}
// //                   </p>

// //                   {/* Price */}
// //                   <div className="text-[#C9A84C] font-bold text-sm sm:text-base mb-4 sm:mb-5">
// //                     {p.price}
// //                   </div>

// //                   {/* Buttons */}
// //                   <div className="flex gap-2">
// //                     <button
// //                       onClick={() => handleRequestQuote(p)}
// //                       className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
// //                     >
// //                       Request Quote
// //                     </button>
// //                     <button
// //                       onClick={() => setPage("ProductDetails", { id: p.id })}
// //                       className="flex-1 py-2 sm:py-2.5 bg-[#161616] border border-[#262626] text-gray-300 text-[10px] sm:text-xs font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all"
// //                     >
// //                       View Details
// //                     </button>
// //                   </div>
// //                 </div>
// //               </FadeIn>
// //             ))}
// //           </div>
// //         )}

// //         {totalPages > 1 && (
// //           <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-8 sm:mt-10 md:mt-12">
// //             <button
// //               onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
// //               disabled={currentPage === 1}
// //               className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
// //             >
// //               ← Previous
// //             </button>

// //             {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
// //               let pageNum;
// //               if (totalPages <= 5) {
// //                 pageNum = i + 1;
// //               } else if (currentPage <= 3) {
// //                 pageNum = i + 1;
// //               } else if (currentPage >= totalPages - 2) {
// //                 pageNum = totalPages - 4 + i;
// //               } else {
// //                 pageNum = currentPage - 2 + i;
// //               }
// //               return (
// //                 <button
// //                   key={pageNum}
// //                   onClick={() => setCurrentPage(pageNum)}
// //                   className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition-all min-w-[36px] sm:min-w-[40px] ${
// //                     currentPage === pageNum
// //                       ? "bg-[#C9A84C] text-black font-bold"
// //                       : "bg-[#0A0A0A] border border-[#262626] text-gray-400 hover:text-white"
// //                   }`}
// //                 >
// //                   {pageNum}
// //                 </button>
// //               );
// //             })}

// //             {totalPages > 5 && currentPage < totalPages - 2 && (
// //               <span className="px-2 py-1.5 text-gray-500 text-sm">…</span>
// //             )}

// //             <button
// //               onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
// //               disabled={currentPage === totalPages}
// //               className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
// //             >
// //               Next →
// //             </button>
// //           </div>
// //         )}

// //         <div className="mt-10 sm:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
// //           <div className="text-3xl sm:text-4xl mb-3">🌟</div>
// //           <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
// //             Don't see your product?
// //           </h2>
// //           <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-md mx-auto">
// //             We handle a wide range of Bangladeshi export goods. Contact us and
// //             we'll find what you need.
// //           </p>
// //           <button
// //             onClick={() => setPage("Quote")}
// //             className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //           >
// //             Contact Our Team →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // pages
// //
// //
// // /ProductsPage.jsx - সম্পূর্ণ API ইন্টিগ্রেটেড
// // import { useState, useEffect } from "react";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";

// // // API Base URL
// // const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // export default function ProductsPage({ setPage }) {
// //   const [loading, setLoading] = useState(true);
// //   const [productsData, setProductsData] = useState(null);
// //   const [pageData, setPageData] = useState(null);
// //   const [error, setError] = useState(null);

// //   const [search, setSearch] = useState("");
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const itemsPerPage = 6;

// //   // Products API থেকে ডাটা ফেচ করা
// //   useEffect(() => {
// //     const fetchProducts = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE_URL}/products`);
// //         if (!response.ok) {
// //           throw new Error("API response not ok");
// //         }
// //         const json = await response.json();
// //         setProductsData(json.data || []);
// //         setPageData(json.page || {});
// //         setError(null);
// //       } catch (error) {
// //         console.error("API Error:", error);
// //         setError("Failed to load products");
// //         setProductsData([]);
// //         setPageData({});
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchProducts();
// //   }, []);

// //   // লোডিং স্টেট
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
// //   if (error) {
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

// //   // ইমেজ URL বানানোর ফাংশন
// //   const getImageUrl = (path) => {
// //     if (!path) return null;
// //     if (path.startsWith("http")) return path;
// //     return `https://admin.softzs.org/storage/${path.replace(/^\/+/, "")}`;
// //   };

// //   // HTML ডেসক্রিপশন ক্লিন করা
// //   const cleanDescription = (html) => {
// //     if (!html) return "";
// //     return html.replace(/<[^>]*>/g, "").trim();
// //   };

// //   // ফিল্টার করা প্রোডাক্ট
// //   const filtered = (productsData || []).filter(
// //     (p) =>
// //       p.product_name?.toLowerCase().includes(search.toLowerCase()) ||
// //       p.category_name?.toLowerCase().includes(search.toLowerCase()) ||
// //       p.short_description?.toLowerCase().includes(search.toLowerCase()),
// //   );

// //   const totalPages = Math.ceil(filtered.length / itemsPerPage);
// //   const start = (currentPage - 1) * itemsPerPage;
// //   const currentItems = filtered.slice(start, start + itemsPerPage);

// //   const handleRequestQuote = (product) => {
// //     setPage("Quote", { product: product });
// //   };

// //   const handleViewDetails = (product) => {
// //     setPage("ProductDetails", { product: product });
// //   };

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             {pageData?.sub_title || "Bangladesh Exports"}
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
// //             {pageData?.title || "Products We Export"}
// //           </h1>
// //           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
// //             World-class goods sourced from Bangladesh's finest manufacturers and
// //             producers.
// //           </p>
// //         </div>

// //         <div className="max-w-md mx-auto mb-8 sm:mb-10">
// //           <div className="relative">
// //             <input
// //               type="text"
// //               value={search}
// //               onChange={(e) => {
// //                 setSearch(e.target.value);
// //                 setCurrentPage(1);
// //               }}
// //               placeholder="Search products by name or category..."
// //               className="w-full px-4 sm:px-5 py-2.5 sm:py-3 pl-10 sm:pl-12 bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
// //             />
// //             <Icon
// //               name="globe"
// //               className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2"
// //             />
// //           </div>
// //           {search && (
// //             <p className="text-gray-500 text-[10px] sm:text-xs mt-2 text-center">
// //               Found {filtered.length} product{filtered.length !== 1 ? "s" : ""}
// //             </p>
// //           )}
// //         </div>

// //         {currentItems.length === 0 ? (
// //           <div className="text-center py-12 sm:py-16">
// //             <div className="text-5xl sm:text-6xl mb-4">🔍</div>
// //             <p className="text-gray-400 text-sm sm:text-base">
// //               No products found matching your search.
// //             </p>
// //             <button
// //               onClick={() => {
// //                 setSearch("");
// //                 setCurrentPage(1);
// //               }}
// //               className="mt-4 px-6 py-2 bg-[#C9A84C] text-black text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
// //             >
// //               Clear Search
// //             </button>
// //           </div>
// //         ) : (
// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
// //             {currentItems.map((p, i) => (
// //               <FadeIn key={p.id || i} delay={(i % 3) * 80}>
// //                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group h-full flex flex-col">
// //                   {/* Product Image */}
// //                   <div className="w-full h-40 sm:h-48 md:h-52 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden">
// //                     {p.image ? (
// //                       <img
// //                         src={getImageUrl(p.image)}
// //                         alt={p.product_name}
// //                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
// //                       />
// //                     ) : (
// //                       <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
// //                         📦
// //                       </div>
// //                     )}
// //                   </div>

// //                   {/* Title */}
// //                   <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1">
// //                     {p.product_name || "Product"}
// //                   </h3>

// //                   {/* Category Badge */}
// //                   <p className="text-[#C9A84C] text-[10px] sm:text-xs mb-2 sm:mb-3 font-semibold">
// //                     {p.category_name || "Category"}
// //                   </p>

// //                   {/* Description */}
// //                   <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1">
// //                     {cleanDescription(p.short_description) || p.description
// //                       ? cleanDescription(p.description).slice(0, 100)
// //                       : "No description available"}
// //                   </p>

// //                   {/* Product Details */}
// //                   <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
// //                     {p.origin && (
// //                       <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
// //                         🌍 {p.origin}
// //                       </span>
// //                     )}
// //                     {p.quality && (
// //                       <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
// //                         ⭐ {p.quality}
// //                       </span>
// //                     )}
// //                     {p.total_pc_weight && (
// //                       <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
// //                         📦 {p.total_pc_weight}
// //                       </span>
// //                     )}
// //                   </div>

// //                   {/* Buttons */}
// //                   <div className="flex gap-2">
// //                     <button
// //                       onClick={() => handleRequestQuote(p)}
// //                       className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
// //                     >
// //                       Request Quote
// //                     </button>
// //                     <button
// //                       onClick={() => handleViewDetails(p)}
// //                       className="flex-1 py-2 sm:py-2.5 bg-[#161616] border border-[#262626] text-gray-300 text-[10px] sm:text-xs font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all"
// //                     >
// //                       View Details
// //                     </button>
// //                   </div>
// //                 </div>
// //               </FadeIn>
// //             ))}
// //           </div>
// //         )}

// //         {totalPages > 1 && (
// //           <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-8 sm:mt-10 md:mt-12">
// //             <button
// //               onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
// //               disabled={currentPage === 1}
// //               className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
// //             >
// //               ← Previous
// //             </button>

// //             {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
// //               let pageNum;
// //               if (totalPages <= 5) {
// //                 pageNum = i + 1;
// //               } else if (currentPage <= 3) {
// //                 pageNum = i + 1;
// //               } else if (currentPage >= totalPages - 2) {
// //                 pageNum = totalPages - 4 + i;
// //               } else {
// //                 pageNum = currentPage - 2 + i;
// //               }
// //               return (
// //                 <button
// //                   key={pageNum}
// //                   onClick={() => setCurrentPage(pageNum)}
// //                   className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition-all min-w-[36px] sm:min-w-[40px] ${
// //                     currentPage === pageNum
// //                       ? "bg-[#C9A84C] text-black font-bold"
// //                       : "bg-[#0A0A0A] border border-[#262626] text-gray-400 hover:text-white"
// //                   }`}
// //                 >
// //                   {pageNum}
// //                 </button>
// //               );
// //             })}

// //             {totalPages > 5 && currentPage < totalPages - 2 && (
// //               <span className="px-2 py-1.5 text-gray-500 text-sm">…</span>
// //             )}

// //             <button
// //               onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
// //               disabled={currentPage === totalPages}
// //               className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
// //             >
// //               Next →
// //             </button>
// //           </div>
// //         )}

// //         <div className="mt-10 sm:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
// //           <div className="text-3xl sm:text-4xl mb-3">🌟</div>
// //           <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
// //             Don't see your product?
// //           </h2>
// //           <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-md mx-auto">
// //             We handle a wide range of Bangladeshi export goods. Contact us and
// //             we'll find what you need.
// //           </p>
// //           <button
// //             onClick={() => setPage("Quote")}
// //             className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //           >
// //             Contact Our Team →
// //           </button>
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
// const STORAGE_URL = "https://admin.softzs.org/storage";

// export default function ProductsPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [productsData, setProductsData] = useState(null);
//   const [pageData, setPageData] = useState(null);
//   const [error, setError] = useState(null);

//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   // Products API থেকে ডাটা ফেচ করা
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/products`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         setProductsData(json.data || []);
//         setPageData(json.page || {});
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load products");
//         setProductsData([]);
//         setPageData({});
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // লোডিং স্টেট
//   if (loading) {
//     return (
//       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
//           <p className="text-gray-400">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error স্টেট
//   if (error) {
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

//   // ইমেজ URL বানানোর ফাংশন
//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith("http://") || path.startsWith("https://")) {
//       return path;
//     }
//     // Remove any leading slashes
//     const cleanPath = path.replace(/^\/+/, "");
//     return `${STORAGE_URL}/${cleanPath}`;
//   };

//   // HTML ডেসক্রিপশন ক্লিন করা
//   const cleanDescription = (html) => {
//     if (!html) return "";
//     return html.replace(/<[^>]*>/g, "").trim();
//   };

//   // ফিল্টার করা প্রোডাক্ট
//   const filtered = (productsData || []).filter(
//     (p) =>
//       p.product_name?.toLowerCase().includes(search.toLowerCase()) ||
//       p.category_name?.toLowerCase().includes(search.toLowerCase()) ||
//       p.short_description?.toLowerCase().includes(search.toLowerCase()),
//   );

//   const totalPages = Math.ceil(filtered.length / itemsPerPage);
//   const start = (currentPage - 1) * itemsPerPage;
//   const currentItems = filtered.slice(start, start + itemsPerPage);

//   const handleRequestQuote = (product) => {
//     setPage("Quote", { product: product });
//   };

//   const handleViewDetails = (product) => {
//     setPage("ProductDetails", { product: product });
//   };

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-8 sm:mb-10 md:mb-12">
//           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//             {pageData?.sub_title || "Bangladesh Exports"}
//           </p>
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
//             {pageData?.title || "Products We Export"}
//           </h1>
//           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
//             World-class goods sourced from Bangladesh's finest manufacturers and
//             producers.
//           </p>
//         </div>

//         <div className="max-w-md mx-auto mb-8 sm:mb-10">
//           <div className="relative">
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setCurrentPage(1);
//               }}
//               placeholder="Search products by name or category..."
//               className="w-full px-4 sm:px-5 py-2.5 sm:py-3 pl-10 sm:pl-12 bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
//             />
//             <Icon
//               name="globe"
//               className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2"
//             />
//           </div>
//           {search && (
//             <p className="text-gray-500 text-[10px] sm:text-xs mt-2 text-center">
//               Found {filtered.length} product{filtered.length !== 1 ? "s" : ""}
//             </p>
//           )}
//         </div>

//         {currentItems.length === 0 ? (
//           <div className="text-center py-12 sm:py-16">
//             <div className="text-5xl sm:text-6xl mb-4">🔍</div>
//             <p className="text-gray-400 text-sm sm:text-base">
//               No products found matching your search.
//             </p>
//             <button
//               onClick={() => {
//                 setSearch("");
//                 setCurrentPage(1);
//               }}
//               className="mt-4 px-6 py-2 bg-[#C9A84C] text-black text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
//             >
//               Clear Search
//             </button>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//             {currentItems.map((p, i) => (
//               <FadeIn key={p.id || i} delay={(i % 3) * 80}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group h-full flex flex-col">
//                   {/* Product Image */}
//                   <div className="w-full h-40 sm:h-48 md:h-52 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden">
//                     {p.image ? (
//                       <img
//                         src={getImageUrl(p.image)}
//                         alt={p.product_name}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
//                         📦
//                       </div>
//                     )}
//                   </div>

//                   {/* Title */}
//                   <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1">
//                     {p.product_name || "Product"}
//                   </h3>

//                   {/* Category Badge */}
//                   <p className="text-[#C9A84C] text-[10px] sm:text-xs mb-2 sm:mb-3 font-semibold">
//                     {p.category_name || "Category"}
//                   </p>

//                   {/* Description */}
//                   <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1">
//                     {cleanDescription(p.short_description) || p.description
//                       ? cleanDescription(p.description).slice(0, 100)
//                       : "No description available"}
//                   </p>

//                   {/* Product Details */}
//                   <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
//                     {p.origin && (
//                       <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
//                         🌍 {p.origin}
//                       </span>
//                     )}
//                     {p.quality && (
//                       <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
//                         ⭐ {p.quality}
//                       </span>
//                     )}
//                     {p.total_pc_weight && (
//                       <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
//                         📦 {p.total_pc_weight}
//                       </span>
//                     )}
//                   </div>

//                   {/* Buttons */}
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => handleRequestQuote(p)}
//                       className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
//                     >
//                       Request Quote
//                     </button>
//                     <button
//                       onClick={() => handleViewDetails(p)}
//                       className="flex-1 py-2 sm:py-2.5 bg-[#161616] border border-[#262626] text-gray-300 text-[10px] sm:text-xs font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all"
//                     >
//                       View Details
//                     </button>
//                   </div>
//                 </div>
//               </FadeIn>
//             ))}
//           </div>
//         )}

//         {totalPages > 1 && (
//           <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-8 sm:mt-10 md:mt-12">
//             <button
//               onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//               disabled={currentPage === 1}
//               className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//             >
//               ← Previous
//             </button>

//             {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
//               let pageNum;
//               if (totalPages <= 5) {
//                 pageNum = i + 1;
//               } else if (currentPage <= 3) {
//                 pageNum = i + 1;
//               } else if (currentPage >= totalPages - 2) {
//                 pageNum = totalPages - 4 + i;
//               } else {
//                 pageNum = currentPage - 2 + i;
//               }
//               return (
//                 <button
//                   key={pageNum}
//                   onClick={() => setCurrentPage(pageNum)}
//                   className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition-all min-w-[36px] sm:min-w-[40px] ${
//                     currentPage === pageNum
//                       ? "bg-[#C9A84C] text-black font-bold"
//                       : "bg-[#0A0A0A] border border-[#262626] text-gray-400 hover:text-white"
//                   }`}
//                 >
//                   {pageNum}
//                 </button>
//               );
//             })}

//             {totalPages > 5 && currentPage < totalPages - 2 && (
//               <span className="px-2 py-1.5 text-gray-500 text-sm">…</span>
//             )}

//             <button
//               onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
//               disabled={currentPage === totalPages}
//               className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//             >
//               Next →
//             </button>
//           </div>
//         )}

//         <div className="mt-10 sm:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
//           <div className="text-3xl sm:text-4xl mb-3">🌟</div>
//           <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
//             Don't see your product?
//           </h2>
//           <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-md mx-auto">
//             We handle a wide range of Bangladeshi export goods. Contact us and
//             we'll find what you need.
//           </p>
//           <button
//             onClick={() => setPage("Quote")}
//             className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
//           >
//             Contact Our Team →
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function ProductsPage({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [productsData, setProductsData] = useState(null);
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Products API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        setProductsData(json.data || []);
        setPageData(json.page || {});
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load products");
        setProductsData([]);
        setPageData({});
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // লোডিং স্টেট
  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Error স্টেট
  if (error) {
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

  // ইমেজ URL বানানোর ফাংশন - now handles both full URLs and relative paths
  const getImageUrl = (path) => {
    if (!path) return null;
    // If it's already a full URL, return as is
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    // If it's a relative path, construct the full URL
    const cleanPath = path.replace(/^\/+/, "");
    return `https://admin.softzs.org/storage/${cleanPath}`;
  };

  // HTML ডেসক্রিপশন ক্লিন করা
  const cleanDescription = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").trim();
  };

  // ফিল্টার করা প্রোডাক্ট
  const filtered = (productsData || []).filter(
    (p) =>
      p.product_name?.toLowerCase().includes(search.toLowerCase()) ||
      p.category_name?.toLowerCase().includes(search.toLowerCase()) ||
      p.short_description?.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const currentItems = filtered.slice(start, start + itemsPerPage);

  const handleRequestQuote = (product) => {
    setPage("Quote", { product: product });
  };

  const handleViewDetails = (product) => {
    setPage("ProductDetails", { product: product });
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
            {pageData?.sub_title || "Bangladesh Exports"}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
            {pageData?.title || "Products We Export"}
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
            World-class goods sourced from Bangladesh's finest manufacturers and
            producers.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-8 sm:mb-10">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search products by name or category..."
              className="w-full px-4 sm:px-5 py-2.5 sm:py-3 pl-10 sm:pl-12 bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
            />
            <Icon
              name="globe"
              className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2"
            />
          </div>
          {search && (
            <p className="text-gray-500 text-[10px] sm:text-xs mt-2 text-center">
              Found {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {currentItems.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="text-5xl sm:text-6xl mb-4">🔍</div>
            <p className="text-gray-400 text-sm sm:text-base">
              No products found matching your search.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCurrentPage(1);
              }}
              className="mt-4 px-6 py-2 bg-[#C9A84C] text-black text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {currentItems.map((p, i) => (
              <FadeIn key={p.id || i} delay={(i % 3) * 80}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group h-full flex flex-col">
                  {/* Product Image */}
                  <div className="w-full h-40 sm:h-48 md:h-52 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden">
                    {p.image ? (
                      <img
                        src={getImageUrl(p.image)}
                        alt={p.product_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentElement.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
                              📦
                            </div>
                          `;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
                        📦
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1">
                    {p.product_name || "Product"}
                  </h3>

                  {/* Category Badge */}
                  <p className="text-[#C9A84C] text-[10px] sm:text-xs mb-2 sm:mb-3 font-semibold">
                    {p.category_name || "Category"}
                  </p>

                  {/* Description */}
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1">
                    {cleanDescription(p.short_description) ||
                      (p.description
                        ? cleanDescription(p.description).slice(0, 100)
                        : "No description available")}
                  </p>

                  {/* Product Details */}
                  <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                    {p.origin && (
                      <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
                        🌍 {p.origin}
                      </span>
                    )}
                    {p.quality && (
                      <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
                        ⭐ {p.quality}
                      </span>
                    )}
                    {p.total_pc_weight && (
                      <span className="text-[8px] sm:text-[10px] bg-[#161616] text-gray-400 px-2 py-1 rounded">
                        📦 {p.total_pc_weight}
                      </span>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRequestQuote(p)}
                      className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Request Quote
                    </button>
                    <button
                      onClick={() => handleViewDetails(p)}
                      className="flex-1 py-2 sm:py-2.5 bg-[#161616] border border-[#262626] text-gray-300 text-[10px] sm:text-xs font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-8 sm:mt-10 md:mt-12">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              ← Previous
            </button>

            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition-all min-w-[36px] sm:min-w-[40px] ${
                    currentPage === pageNum
                      ? "bg-[#C9A84C] text-black font-bold"
                      : "bg-[#0A0A0A] border border-[#262626] text-gray-400 hover:text-white"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {totalPages > 5 && currentPage < totalPages - 2 && (
              <span className="px-2 py-1.5 text-gray-500 text-sm">…</span>
            )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>
        )}

        <div className="mt-10 sm:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all">
          <div className="text-3xl sm:text-4xl mb-3">🌟</div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">
            Don't see your product?
          </h2>
          <p className="text-gray-400 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm max-w-md mx-auto">
            We handle a wide range of Bangladeshi export goods. Contact us and
            we'll find what you need.
          </p>
          <button
            onClick={() => setPage("Quote")}
            className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
          >
            Contact Our Team →
          </button>
        </div>
      </div>
    </div>
  );
}
