// // import { useLocation } from "react-router-dom";
// // import { products, productDetails } from "../data/data";
// // import Icon from "../components/Icon";
// // import FadeIn from "../components/FadeIn";

// // export default function ProductDetailsPage({ setPage }) {
// //   const location = useLocation();
// //   const productId = location.state?.id || 1;
// //   const product = products.find((p) => p.id === productId);
// //   const details = productDetails[productId];

// //   const handleRequestQuote = () => {
// //     setPage("Quote", { product: product });
// //   };

// //   if (!product) {
// //     return (
// //       <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000] flex items-center justify-center px-4">
// //         <div className="text-center">
// //           <div className="text-6xl mb-4">🔍</div>
// //           <h2 className="text-white text-xl sm:text-2xl font-bold mb-3">
// //             Product not found
// //           </h2>
// //           <p className="text-gray-400 text-sm mb-6">
// //             The product you're looking for doesn't exist.
// //           </p>
// //           <button
// //             onClick={() => setPage("Products")}
// //             className="px-6 py-2.5 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
// //           >
// //             ← Back to Products
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <button
// //           onClick={() => setPage("Products")}
// //           className="text-gray-400 hover:text-white text-xs sm:text-sm flex items-center gap-2 mb-4 sm:mb-6 md:mb-8 transition-all hover:gap-3"
// //         >
// //           <Icon name="arrow" className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
// //           Back to Products
// //         </button>

// //         <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">

// //           <FadeIn direction="left">
// //             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-8 sm:p-10 md:p-12 flex items-center justify-center hover:border-[#C9A84C]/20 transition-all min-h-[200px] sm:min-h-[250px] md:min-h-[300px]">
// //               <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
// //                 {product.emoji}
// //               </div>
// //             </div>
// //           </FadeIn>

// //           <FadeIn direction="right">
// //             <div>
// //               {/* Category */}
// //               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2">
// //                 {product.category}
// //               </p>

// //               {/* Title */}
// //               <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3 md:mb-4">
// //                 {product.name}
// //               </h1>

// //               {/* Price */}
// //               <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#C9A84C] mb-4 sm:mb-5 md:mb-6">
// //                 {product.price}
// //               </div>

// //               {/* Description */}
// //               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 mb-4 sm:mb-5 md:mb-6">
// //                 <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //                   Description
// //                 </h3>
// //                 <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
// //                   {details?.description ||
// //                     "Premium quality product from Bangladesh."}
// //                 </p>
// //               </div>

// //               <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-7 md:mb-8">
// //                 {[
// //                   { label: "Origin", value: details?.origin || "Bangladesh" },
// //                   { label: "Export To", value: details?.exportTo || "Global" },
// //                   {
// //                     label: "Yearly Export",
// //                     value: details?.yearlyExport || "N/A",
// //                   },
// //                   { label: "Quality", value: details?.quality || "Certified" },
// //                 ].map((spec, i) => (
// //                   <div
// //                     key={i}
// //                     className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-[#C9A84C]/20 transition-all"
// //                   >
// //                     <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
// //                       {spec.label}
// //                     </p>
// //                     <p className="text-white font-semibold text-xs sm:text-sm mt-0.5 sm:mt-1">
// //                       {spec.value}
// //                     </p>
// //                   </div>
// //                 ))}
// //               </div>

// //               <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
// //                 <button
// //                   onClick={handleRequestQuote}
// //                   className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base hover:scale-[1.01] active:scale-[0.99]"
// //                 >
// //                   Request Quote →
// //                 </button>
// //                 <button className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all text-sm sm:text-base">
// //                   Export Now
// //                 </button>
// //               </div>

// //               <div className="mt-4 sm:mt-5 flex flex-wrap gap-2">
// //                 <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
// //                   🏷️ {product.category}
// //                 </span>
// //                 <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
// //                   📦 Export Product
// //                 </span>
// //               </div>
// //             </div>
// //           </FadeIn>
// //         </div>

// //         <div className="mt-10 sm:mt-12 md:mt-16">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6">
// //             Related Products
// //           </h3>
// //           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
// //             {products
// //               .filter((p) => p.id !== product.id)
// //               .slice(0, 4)
// //               .map((p, i) => (
// //                 <FadeIn key={i} delay={i * 80}>
// //                   <div
// //                     onClick={() => setPage("ProductDetails", { id: p.id })}
// //                     className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-[#C9A84C]/25 transition-all cursor-pointer group text-center"
// //                   >
// //                     <div className="text-3xl sm:text-4xl mb-2">{p.emoji}</div>
// //                     <p className="text-white font-semibold text-xs sm:text-sm truncate">
// //                       {p.name}
// //                     </p>
// //                     <p className="text-[#C9A84C] text-[10px] font-bold mt-1">
// //                       {p.price}
// //                     </p>
// //                     <div className="mt-2 text-[#C9A84C] text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
// //                       View Details →
// //                     </div>
// //                   </div>
// //                 </FadeIn>
// //               ))}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // pages/ProductDetailsPage.jsx - সম্পূর্ণ API ইন্টিগ্রেটেড
// // import { useState, useEffect } from "react";
// // import Icon from "../components/Icon";
// // import FadeIn from "../components/FadeIn";

// // // API Base URL
// // const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // export default function ProductDetailsPage({ setPage, product: propProduct }) {
// //   const [loading, setLoading] = useState(true);
// //   const [product, setProduct] = useState(null);
// //   const [allProducts, setAllProducts] = useState([]);
// //   const [error, setError] = useState(null);

// //   // প্রোডাক্ট ডিটেইলস ফেচ করা
// //   useEffect(() => {
// //     const fetchProductDetails = async () => {
// //       try {
// //         // সব প্রোডাক্ট ফেচ করা
// //         const response = await fetch(`${API_BASE_URL}/products`);
// //         if (!response.ok) {
// //           throw new Error("API response not ok");
// //         }
// //         const json = await response.json();
// //         const products = json.data || [];
// //         setAllProducts(products);

// //         // যদি prop থেকে product আসে তাহলে সেটা ব্যবহার করব
// //         if (propProduct) {
// //           setProduct(propProduct);
// //         } else {
// //           // নাহলে প্রথম প্রোডাক্ট দেখাব
// //           setProduct(products[0] || null);
// //         }
// //         setError(null);
// //       } catch (error) {
// //         console.error("API Error:", error);
// //         setError("Failed to load product details");
// //         setProduct(null);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchProductDetails();
// //   }, [propProduct]);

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
// //   if (error || !product) {
// //     return (
// //       <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000] flex items-center justify-center px-4">
// //         <div className="text-center">
// //           <div className="text-6xl mb-4">🔍</div>
// //           <h2 className="text-white text-xl sm:text-2xl font-bold mb-3">
// //             Product not found
// //           </h2>
// //           <p className="text-gray-400 text-sm mb-6">
// //             The product you're looking for doesn't exist.
// //           </p>
// //           <button
// //             onClick={() => setPage("Products")}
// //             className="px-6 py-2.5 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
// //           >
// //             ← Back to Products
// //           </button>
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

// //   // ডিটেইলস তৈরি করা
// //   const details = {
// //     description:
// //       cleanDescription(product.description) ||
// //       cleanDescription(product.short_description) ||
// //       "Premium quality product from Bangladesh.",
// //     origin: product.origin || "Bangladesh",
// //     exportTo: product.export_to || "Global",
// //     yearlyExport: product.total_pc_weight || "N/A",
// //     quality: product.quality || "Certified",
// //   };

// //   const handleRequestQuote = () => {
// //     setPage("Quote", { product: product });
// //   };

// //   // Related Products (current product বাদে)
// //   const relatedProducts = allProducts
// //     .filter((p) => p.id !== product.id)
// //     .slice(0, 4);

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
// //         {/* Back Button */}
// //         <button
// //           onClick={() => setPage("Products")}
// //           className="text-gray-400 hover:text-white text-xs sm:text-sm flex items-center gap-2 mb-4 sm:mb-6 md:mb-8 transition-all hover:gap-3"
// //         >
// //           <Icon name="arrow" className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
// //           Back to Products
// //         </button>

// //         <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
// //           {/* Left: Product Image */}
// //           <FadeIn direction="left">
// //             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-8 sm:p-10 md:p-12 flex items-center justify-center hover:border-[#C9A84C]/20 transition-all min-h-[200px] sm:min-h-[250px] md:min-h-[300px]">
// //               {product.image ? (
// //                 <img
// //                   src={getImageUrl(product.image)}
// //                   alt={product.product_name || "Product"}
// //                   className="w-full h-full object-contain max-h-[300px]"
// //                 />
// //               ) : (
// //                 <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
// //                   📦
// //                 </div>
// //               )}
// //             </div>
// //           </FadeIn>

// //           {/* Right: Product Details */}
// //           <FadeIn direction="right">
// //             <div>
// //               {/* Category */}
// //               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2">
// //                 {product.category_name || "Product"}
// //               </p>

// //               {/* Title */}
// //               <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3 md:mb-4">
// //                 {product.product_name || "Product"}
// //               </h1>

// //               {/* Type Badge */}
// //               {product.type && (
// //                 <div
// //                   className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold mb-4 sm:mb-5 md:mb-6 ${
// //                     product.type === "export"
// //                       ? "bg-blue-900/30 text-blue-400 border border-blue-700/30"
// //                       : "bg-green-900/30 text-green-400 border border-green-700/30"
// //                   }`}
// //                 >
// //                   {product.type === "export"
// //                     ? "📤 Export Product"
// //                     : "📥 Import Product"}
// //                 </div>
// //               )}

// //               {/* Description */}
// //               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 mb-4 sm:mb-5 md:mb-6">
// //                 <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //                   Description
// //                 </h3>
// //                 <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
// //                   {details.description}
// //                 </p>
// //               </div>

// //               {/* Specifications */}
// //               <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-7 md:mb-8">
// //                 {[
// //                   { label: "Origin", value: details.origin },
// //                   { label: "Export To", value: details.exportTo },
// //                   { label: "Weight", value: details.yearlyExport },
// //                   { label: "Quality", value: details.quality },
// //                 ].map((spec, i) => (
// //                   <div
// //                     key={i}
// //                     className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-[#C9A84C]/20 transition-all"
// //                   >
// //                     <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
// //                       {spec.label}
// //                     </p>
// //                     <p className="text-white font-semibold text-xs sm:text-sm mt-0.5 sm:mt-1">
// //                       {spec.value}
// //                     </p>
// //                   </div>
// //                 ))}
// //               </div>

// //               {/* Buttons */}
// //               <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
// //                 <button
// //                   onClick={handleRequestQuote}
// //                   className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base hover:scale-[1.01] active:scale-[0.99]"
// //                 >
// //                   Request Quote →
// //                 </button>
// //                 <button
// //                   onClick={() => setPage("Contact")}
// //                   className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all text-sm sm:text-base"
// //                 >
// //                   Contact Us
// //                 </button>
// //               </div>

// //               {/* Tags */}
// //               <div className="mt-4 sm:mt-5 flex flex-wrap gap-2">
// //                 {product.category_name && (
// //                   <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
// //                     🏷️ {product.category_name}
// //                   </span>
// //                 )}
// //                 {product.type && (
// //                   <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
// //                     {product.type === "export" ? "📤 Export" : "📥 Import"}
// //                   </span>
// //                 )}
// //                 {product.origin && (
// //                   <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
// //                     🌍 {product.origin}
// //                   </span>
// //                 )}
// //               </div>
// //             </div>
// //           </FadeIn>
// //         </div>

// //         {/* Related Products */}
// //         {relatedProducts.length > 0 && (
// //           <div className="mt-10 sm:mt-12 md:mt-16">
// //             <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6">
// //               Related Products
// //             </h3>
// //             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
// //               {relatedProducts.map((p, i) => (
// //                 <FadeIn key={p.id || i} delay={i * 80}>
// //                   <div
// //                     onClick={() => {
// //                       setPage("ProductDetails", { product: p });
// //                     }}
// //                     className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-[#C9A84C]/25 transition-all cursor-pointer group text-center"
// //                   >
// //                     <div className="w-full h-16 sm:h-20 bg-[#161616] rounded-lg mb-2 overflow-hidden flex items-center justify-center">
// //                       {p.image ? (
// //                         <img
// //                           src={getImageUrl(p.image)}
// //                           alt={p.product_name}
// //                           className="w-full h-full object-cover"
// //                         />
// //                       ) : (
// //                         <div className="text-3xl sm:text-4xl">📦</div>
// //                       )}
// //                     </div>
// //                     <p className="text-white font-semibold text-xs sm:text-sm truncate">
// //                       {p.product_name || "Product"}
// //                     </p>
// //                     <p className="text-[#C9A84C] text-[10px] font-bold mt-1">
// //                       {p.category_name || "Category"}
// //                     </p>
// //                     <div className="mt-2 text-[#C9A84C] text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
// //                       View Details →
// //                     </div>
// //                   </div>
// //                 </FadeIn>
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useEffect } from "react";
// import Icon from "../components/Icon";
// import FadeIn from "../components/FadeIn";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const STORAGE_URL = "https://admin.softzs.org/storage";

// export default function ProductDetailsPage({ setPage, product: propProduct }) {
//   const [loading, setLoading] = useState(true);
//   const [product, setProduct] = useState(null);
//   const [allProducts, setAllProducts] = useState([]);
//   const [error, setError] = useState(null);

//   // প্রোডাক্ট ডিটেইলস ফেচ করা
//   useEffect(() => {
//     const fetchProductDetails = async () => {
//       try {
//         // সব প্রোডাক্ট ফেচ করা
//         const response = await fetch(`${API_BASE_URL}/products`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         const products = json.data || [];
//         setAllProducts(products);

//         // যদি prop থেকে product আসে তাহলে সেটা ব্যবহার করব
//         if (propProduct) {
//           setProduct(propProduct);
//         } else {
//           // নাহলে প্রথম প্রোডাক্ট দেখাব
//           setProduct(products[0] || null);
//         }
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load product details");
//         setProduct(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProductDetails();
//   }, [propProduct]);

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
//   if (error || !product) {
//     return (
//       <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000] flex items-center justify-center px-4">
//         <div className="text-center">
//           <div className="text-6xl mb-4">🔍</div>
//           <h2 className="text-white text-xl sm:text-2xl font-bold mb-3">
//             Product not found
//           </h2>
//           <p className="text-gray-400 text-sm mb-6">
//             The product you're looking for doesn't exist.
//           </p>
//           <button
//             onClick={() => setPage("Products")}
//             className="px-6 py-2.5 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
//           >
//             ← Back to Products
//           </button>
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

//   // ডিটেইলস তৈরি করা
//   const details = {
//     description:
//       cleanDescription(product.description) ||
//       cleanDescription(product.short_description) ||
//       "Premium quality product from Bangladesh.",
//     origin: product.origin || "Bangladesh",
//     exportTo: product.export_to || "Global",
//     yearlyExport: product.total_pc_weight || "N/A",
//     quality: product.quality || "Certified",
//   };

//   const handleRequestQuote = () => {
//     setPage("Quote", { product: product });
//   };

//   // Related Products (current product বাদে)
//   const relatedProducts = allProducts
//     .filter((p) => p.id !== product.id)
//     .slice(0, 4);

//   // Get image - try multiple possible field names
//   const productImage =
//     product.image || product.product_image || product.banner_image || null;

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Dynamic Page Title */}
//         <div className="mb-6 sm:mb-8 md:mb-10">
//           <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
//             {product.product_name || product.name || "Product Details"}
//           </h1>
//           <p className="text-[#C9A84C] text-sm sm:text-base mt-1">
//             {product.category_name || product.category || "Product Category"}
//           </p>
//         </div>

//         {/* Back Button */}
//         <button
//           onClick={() => setPage("Products")}
//           className="text-gray-400 hover:text-white text-xs sm:text-sm flex items-center gap-2 mb-4 sm:mb-6 md:mb-8 transition-all hover:gap-3"
//         >
//           <Icon name="arrow" className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
//           Back to Products
//         </button>

//         <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
//           {/* Left: Product Image */}
//           <FadeIn direction="left">
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-8 sm:p-10 md:p-12 flex items-center justify-center hover:border-[#C9A84C]/20 transition-all min-h-[200px] sm:min-h-[250px] md:min-h-[300px]">
//               {productImage ? (
//                 <img
//                   src={getImageUrl(productImage)}
//                   alt={product.product_name || product.name || "Product"}
//                   className="w-full h-full object-contain max-h-[300px]"
//                   onError={(e) => {
//                     // If image fails to load, show fallback
//                     e.target.style.display = "none";
//                     e.target.parentElement.innerHTML = `
//                       <div class="text-6xl sm:text-7xl md:text-8xl lg:text-9xl">📦</div>
//                     `;
//                   }}
//                 />
//               ) : (
//                 <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
//                   📦
//                 </div>
//               )}
//             </div>
//           </FadeIn>

//           {/* Right: Product Details */}
//           <FadeIn direction="right">
//             <div>
//               {/* Category */}
//               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2">
//                 {product.category_name || product.category || "Product"}
//               </p>

//               {/* Title */}
//               <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3 md:mb-4">
//                 {product.product_name || product.name || "Product"}
//               </h1>

//               {/* Type Badge */}
//               {product.type && (
//                 <div
//                   className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold mb-4 sm:mb-5 md:mb-6 ${
//                     product.type === "export"
//                       ? "bg-blue-900/30 text-blue-400 border border-blue-700/30"
//                       : "bg-green-900/30 text-green-400 border border-green-700/30"
//                   }`}
//                 >
//                   {product.type === "export"
//                     ? "📤 Export Product"
//                     : "📥 Import Product"}
//                 </div>
//               )}

//               {/* Description */}
//               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 mb-4 sm:mb-5 md:mb-6">
//                 <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//                   Description
//                 </h3>
//                 <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
//                   {details.description}
//                 </p>
//               </div>

//               {/* Specifications */}
//               <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-7 md:mb-8">
//                 {[
//                   { label: "Origin", value: details.origin },
//                   { label: "Export To", value: details.exportTo },
//                   { label: "Weight", value: details.yearlyExport },
//                   { label: "Quality", value: details.quality },
//                 ].map((spec, i) => (
//                   <div
//                     key={i}
//                     className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-[#C9A84C]/20 transition-all"
//                   >
//                     <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
//                       {spec.label}
//                     </p>
//                     <p className="text-white font-semibold text-xs sm:text-sm mt-0.5 sm:mt-1">
//                       {spec.value}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               {/* Buttons */}
//               <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//                 <button
//                   onClick={handleRequestQuote}
//                   className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base hover:scale-[1.01] active:scale-[0.99]"
//                 >
//                   Request Quote →
//                 </button>
//                 <button
//                   onClick={() => setPage("Contact")}
//                   className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all text-sm sm:text-base"
//                 >
//                   Contact Us
//                 </button>
//               </div>

//               {/* Tags */}
//               <div className="mt-4 sm:mt-5 flex flex-wrap gap-2">
//                 {product.category_name && (
//                   <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
//                     🏷️ {product.category_name}
//                   </span>
//                 )}
//                 {product.type && (
//                   <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
//                     {product.type === "export" ? "📤 Export" : "📥 Import"}
//                   </span>
//                 )}
//                 {product.origin && (
//                   <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
//                     🌍 {product.origin}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </FadeIn>
//         </div>

//         {/* Related Products */}
//         {relatedProducts.length > 0 && (
//           <div className="mt-10 sm:mt-12 md:mt-16">
//             <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6">
//               Related Products
//             </h3>
//             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
//               {relatedProducts.map((p, i) => (
//                 <FadeIn key={p.id || i} delay={i * 80}>
//                   <div
//                     onClick={() => {
//                       setPage("ProductDetails", { product: p });
//                     }}
//                     className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-[#C9A84C]/25 transition-all cursor-pointer group text-center"
//                   >
//                     <div className="w-full h-16 sm:h-20 bg-[#161616] rounded-lg mb-2 overflow-hidden flex items-center justify-center">
//                       {p.image || p.product_image ? (
//                         <img
//                           src={getImageUrl(p.image || p.product_image)}
//                           alt={p.product_name || p.name}
//                           className="w-full h-full object-cover"
//                           onError={(e) => {
//                             e.target.style.display = "none";
//                             e.target.parentElement.innerHTML = `
//                               <div class="text-3xl sm:text-4xl">📦</div>
//                             `;
//                           }}
//                         />
//                       ) : (
//                         <div className="text-3xl sm:text-4xl">📦</div>
//                       )}
//                     </div>
//                     <p className="text-white font-semibold text-xs sm:text-sm truncate">
//                       {p.product_name || p.name || "Product"}
//                     </p>
//                     <p className="text-[#C9A84C] text-[10px] font-bold mt-1">
//                       {p.category_name || p.category || "Category"}
//                     </p>
//                     <div className="mt-2 text-[#C9A84C] text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
//                       View Details →
//                     </div>
//                   </div>
//                 </FadeIn>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import Icon from "../components/Icon";
import FadeIn from "../components/FadeIn";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function ProductDetailsPage({ setPage, product: propProduct }) {
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [error, setError] = useState(null);

  // প্রোডাক্ট ডিটেইলস ফেচ করা
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        // সব প্রোডাক্ট ফেচ করা
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        const products = json.data || [];
        setAllProducts(products);

        // যদি prop থেকে product আসে তাহলে সেটা ব্যবহার করব
        if (propProduct) {
          setProduct(propProduct);
        } else {
          // নাহলে প্রথম প্রোডাক্ট দেখাব
          setProduct(products[0] || null);
        }
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load product details");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [propProduct]);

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
  if (error || !product) {
    return (
      <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-white text-xl sm:text-2xl font-bold mb-3">
            Product not found
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            The product you're looking for doesn't exist.
          </p>
          <button
            onClick={() => setPage("Products")}
            className="px-6 py-2.5 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
          >
            ← Back to Products
          </button>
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

  // ডিটেইলস তৈরি করা
  const details = {
    description:
      cleanDescription(product.description) ||
      cleanDescription(product.short_description) ||
      "Premium quality product from Bangladesh.",
    origin: product.origin || "Bangladesh",
    exportTo: product.export_to || "Global",
    yearlyExport: product.total_pc_weight || "N/A",
    quality: product.quality || "Certified",
  };

  const handleRequestQuote = () => {
    setPage("Quote", { product: product });
  };

  // Related Products (current product বাদে)
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  // Get image - use the main image
  const productImage = product.image || null;

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dynamic Page Title */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            {product.product_name || "Product Details"}
          </h1>
          <p className="text-[#C9A84C] text-sm sm:text-base mt-1">
            {product.category_name || "Product Category"}
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => setPage("Products")}
          className="text-gray-400 hover:text-white text-xs sm:text-sm flex items-center gap-2 mb-4 sm:mb-6 md:mb-8 transition-all hover:gap-3"
        >
          <Icon name="arrow" className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
          Back to Products
        </button>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {/* Left: Product Image */}
          <FadeIn direction="left">
            <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-8 sm:p-10 md:p-12 flex items-center justify-center hover:border-[#C9A84C]/20 transition-all min-h-[200px] sm:min-h-[250px] md:min-h-[300px]">
              {productImage ? (
                <img
                  src={getImageUrl(productImage)}
                  alt={product.product_name || "Product"}
                  className="w-full h-full object-contain max-h-[300px]"
                  onError={(e) => {
                    // If image fails to load, show fallback
                    e.target.style.display = "none";
                    const parent = e.target.parentElement;
                    const fallback = document.createElement("div");
                    fallback.className =
                      "text-6xl sm:text-7xl md:text-8xl lg:text-9xl";
                    fallback.textContent = "📦";
                    parent.appendChild(fallback);
                  }}
                />
              ) : (
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
                  📦
                </div>
              )}
            </div>
          </FadeIn>

          {/* Right: Product Details */}
          <FadeIn direction="right">
            <div>
              {/* Category */}
              <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2">
                {product.category_name || "Product"}
              </p>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3 md:mb-4">
                {product.product_name || "Product"}
              </h1>

              {/* Type Badge */}
              {product.type && (
                <div
                  className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold mb-4 sm:mb-5 md:mb-6 ${
                    product.type === "export"
                      ? "bg-blue-900/30 text-blue-400 border border-blue-700/30"
                      : "bg-green-900/30 text-green-400 border border-green-700/30"
                  }`}
                >
                  {product.type === "export"
                    ? "📤 Export Product"
                    : "📥 Import Product"}
                </div>
              )}

              {/* Description */}
              <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 mb-4 sm:mb-5 md:mb-6">
                <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
                  Description
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  {details.description}
                </p>
              </div>

              {/* Specifications */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-7 md:mb-8">
                {[
                  { label: "Origin", value: details.origin },
                  { label: "Export To", value: details.exportTo },
                  { label: "Weight", value: details.yearlyExport },
                  { label: "Quality", value: details.quality },
                ].map((spec, i) => (
                  <div
                    key={i}
                    className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-[#C9A84C]/20 transition-all"
                  >
                    <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
                      {spec.label}
                    </p>
                    <p className="text-white font-semibold text-xs sm:text-sm mt-0.5 sm:mt-1">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={handleRequestQuote}
                  className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base hover:scale-[1.01] active:scale-[0.99]"
                >
                  Request Quote →
                </button>
                <button
                  onClick={() => setPage("Contact")}
                  className="w-full sm:flex-1 py-3 sm:py-3.5 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all text-sm sm:text-base"
                >
                  Contact Us
                </button>
              </div>

              {/* Tags */}
              <div className="mt-4 sm:mt-5 flex flex-wrap gap-2">
                {product.category_name && (
                  <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
                    🏷️ {product.category_name}
                  </span>
                )}
                {product.type && (
                  <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
                    {product.type === "export" ? "📤 Export" : "📥 Import"}
                  </span>
                )}
                {product.origin && (
                  <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1">
                    🌍 {product.origin}
                  </span>
                )}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-10 sm:mt-12 md:mt-16">
            <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-4 sm:mb-5 md:mb-6">
              Related Products
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {relatedProducts.map((p, i) => (
                <FadeIn key={p.id || i} delay={i * 80}>
                  <div
                    onClick={() => {
                      setPage("ProductDetails", { product: p });
                    }}
                    className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-[#C9A84C]/25 transition-all cursor-pointer group text-center"
                  >
                    <div className="w-full h-16 sm:h-20 bg-[#161616] rounded-lg mb-2 overflow-hidden flex items-center justify-center">
                      {p.image ? (
                        <img
                          src={getImageUrl(p.image)}
                          alt={p.product_name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                            e.target.parentElement.innerHTML = `
                              <div class="text-3xl sm:text-4xl">📦</div>
                            `;
                          }}
                        />
                      ) : (
                        <div className="text-3xl sm:text-4xl">📦</div>
                      )}
                    </div>
                    <p className="text-white font-semibold text-xs sm:text-sm truncate">
                      {p.product_name || "Product"}
                    </p>
                    <p className="text-[#C9A84C] text-[10px] font-bold mt-1">
                      {p.category_name || "Category"}
                    </p>
                    <div className="mt-2 text-[#C9A84C] text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details →
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
