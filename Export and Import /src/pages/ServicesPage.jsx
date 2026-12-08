// // import { useState, useEffect } from "react";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";

// // // API Base URL
// // const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // // Icon mapping based on service title or slug
// // const getIconForService = (title, slug) => {
// //   const titleLower = title.toLowerCase();
// //   const slugLower = slug.toLowerCase();

// //   if (
// //     titleLower.includes("door") ||
// //     titleLower.includes("import") ||
// //     slugLower.includes("import")
// //   ) {
// //     return "package";
// //   }
// //   if (titleLower.includes("export") || slugLower.includes("export")) {
// //     return "ship";
// //   }
// //   if (
// //     titleLower.includes("customs") ||
// //     slugLower.includes("customs") ||
// //     slugLower.includes("cnf")
// //   ) {
// //     return "shield";
// //   }
// //   if (titleLower.includes("clearance") || slugLower.includes("release")) {
// //     return "check";
// //   }
// //   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
// //     return "truck";
// //   }
// //   return "globe";
// // };

// // // Get tag based on service
// // const getTagForService = (title, slug) => {
// //   const titleLower = title.toLowerCase();
// //   const slugLower = slug.toLowerCase();

// //   if (
// //     titleLower.includes("door") ||
// //     titleLower.includes("import") ||
// //     slugLower.includes("import")
// //   ) {
// //     return "Import";
// //   }
// //   if (titleLower.includes("export") || slugLower.includes("export")) {
// //     return "Export";
// //   }
// //   if (titleLower.includes("customs") || slugLower.includes("cnf")) {
// //     return "Customs";
// //   }
// //   if (titleLower.includes("clearance") || slugLower.includes("release")) {
// //     return "Clearance";
// //   }
// //   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
// //     return "Logistics";
// //   }
// //   return "Service";
// // };

// // // Get subtitle based on service
// // const getSubForService = (title, slug) => {
// //   const titleLower = title.toLowerCase();
// //   const slugLower = slug.toLowerCase();

// //   if (
// //     titleLower.includes("door") ||
// //     titleLower.includes("import") ||
// //     slugLower.includes("import")
// //   ) {
// //     return "Global Sourcing";
// //   }
// //   if (titleLower.includes("export") || slugLower.includes("export")) {
// //     return "Worldwide Shipping";
// //   }
// //   if (titleLower.includes("customs") || slugLower.includes("cnf")) {
// //     return "Hassle-Free";
// //   }
// //   if (titleLower.includes("clearance") || slugLower.includes("release")) {
// //     return "Fast Processing";
// //   }
// //   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
// //     return "Reliable Delivery";
// //   }
// //   return "Service";
// // };

// // // Extract key points from content
// // const extractKeyPoints = (html) => {
// //   if (!html) return [];

// //   const points = [];

// //   // Check for list items
// //   const ulMatch = html.match(/<ul[^>]*>([\s\S]*?)<\/ul>/);
// //   if (ulMatch) {
// //     const liMatches = ulMatch[1].match(/<li[^>]*>([\s\S]*?)<\/li>/g);
// //     if (liMatches) {
// //       liMatches.forEach((li) => {
// //         const text = li.replace(/<[^>]*>/g, "").trim();
// //         if (text) points.push(text);
// //       });
// //     }
// //   }

// //   // If no list items, extract key sentences
// //   if (points.length === 0) {
// //     const text = html.replace(/<[^>]*>/g, " ").trim();
// //     const sentences = text
// //       .split(/\.\s+/)
// //       .filter((s) => s.length > 20 && s.length < 150);
// //     if (sentences.length > 0) {
// //       points.push(...sentences.slice(0, 4).map((s) => s.trim() + "."));
// //     }
// //   }

// //   return points;
// // };

// // // Extract clean description
// // const extractDescription = (html) => {
// //   if (!html) return "";
// //   const clean = html.replace(/<[^>]*>/g, " ").trim();
// //   return clean.replace(/\s+/g, " ").trim();
// // };

// // export default function ServicesPage({ setPage }) {
// //   const [loading, setLoading] = useState(true);
// //   const [servicesData, setServicesData] = useState(null);
// //   const [pageData, setPageData] = useState(null);
// //   const [error, setError] = useState(null);
// //   const [activeService, setActiveService] = useState(0);
// //   const [imageErrors, setImageErrors] = useState({});

// //   // Services API থেকে ডাটা ফেচ করা
// //   useEffect(() => {
// //     const fetchServices = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE_URL}/page/services-section`);
// //         if (!response.ok) {
// //           throw new Error("API response not ok");
// //         }
// //         const json = await response.json();
// //         console.log("Services Data:", json.data);
// //         setServicesData(json.data?.items || []);
// //         setPageData(json.data || {});
// //         setError(null);
// //       } catch (error) {
// //         console.error("API Error:", error);
// //         setError("Failed to load services");
// //         setServicesData([]);
// //         setPageData({});
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchServices();
// //   }, []);

// //   // Handle image error
// //   const handleImageError = (serviceId) => {
// //     setImageErrors((prev) => ({ ...prev, [serviceId]: true }));
// //   };

// //   // Get image URL
// //   const getImageUrl = (imagePath) => {
// //     if (!imagePath) return null;
// //     if (imagePath.startsWith("http")) {
// //       return imagePath;
// //     }
// //     if (imagePath.startsWith("uploads/")) {
// //       return `${API_BASE_URL}/${imagePath}`;
// //     }
// //     return `${API_BASE_URL}/uploads/${imagePath}`;
// //   };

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
// //   if (error || !servicesData || servicesData.length === 0) {
// //     return (
// //       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="text-red-500 text-4xl mb-4">⚠️</div>
// //           <p className="text-gray-400">
// //             {error || "No services available at the moment."}
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // Services ডাটা প্রস্তুত করা - সব ডেটা API থেকে
// //   const services = servicesData.map((item) => {
// //     const icon = getIconForService(item.item_title, item.slug);
// //     const tag = getTagForService(item.item_title, item.slug);
// //     const sub = getSubForService(item.item_title, item.slug);
// //     const description = extractDescription(item.item_content);
// //     const keyPoints = extractKeyPoints(item.item_content);

// //     return {
// //       id: item.id,
// //       icon: icon,
// //       tag: tag,
// //       title: item.item_title || "Service",
// //       sub: item.item_subtitle || sub,
// //       desc: description || "Service description",
// //       keyPoints: keyPoints,
// //       content: item.item_content,
// //       image: item.item_image,
// //       slug: item.slug,
// //     };
// //   });

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
// //         {/* Header - API থেকে */}
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             {pageData?.sub_title || "What We Offer"}
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
// //             {pageData?.title || "Our Services"}
// //           </h1>
// //           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed px-4">
// //             Comprehensive trade solutions tailored to your business needs — from
// //             supplier sourcing to final delivery.
// //           </p>
// //         </div>

// //         {/* Service Tabs - API থেকে */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-8 sm:mb-10 md:mb-12 lg:mb-16">
// //           {services.map((s, i) => (
// //             <button
// //               key={s.id}
// //               onClick={() => setActiveService(i)}
// //               className={`p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border transition-all text-left ${
// //                 activeService === i
// //                   ? "bg-[#C9A84C]/5 border-[#C9A84C] shadow-lg shadow-[#C9A84C]/10"
// //                   : "bg-[#0A0A0A] border-[#262626] hover:border-[#C9A84C]/30"
// //               }`}
// //             >
// //               <div
// //                 className={`w-9 h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 transition-all ${
// //                   activeService === i ? "border-[#C9A84C]" : ""
// //                 }`}
// //               >
// //                 <Icon
// //                   name={s.icon}
// //                   className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                 />
// //               </div>
// //               <div className="text-[#C9A84C] text-[8px] sm:text-[10px] tracking-widest uppercase mb-0.5 sm:mb-1">
// //                 {s.sub}
// //               </div>
// //               <h3 className="text-white font-bold text-xs sm:text-sm md:text-base line-clamp-2">
// //                 {s.title}
// //               </h3>
// //             </button>
// //           ))}
// //         </div>

// //         {/* Active Service Details - API থেকে */}
// //         <FadeIn key={activeService}>
// //           <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all">
// //             {/* Details Header - API থেকে */}
// //             <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 border-b border-[#262626] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
// //               <div className="flex items-center gap-3 sm:gap-4">
// //                 <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
// //                   <Icon
// //                     name={services[activeService].icon}
// //                     className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                   />
// //                 </div>
// //                 <div>
// //                   <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
// //                     {services[activeService].sub}
// //                   </p>
// //                   <h2 className="text-white text-base sm:text-xl md:text-2xl font-bold">
// //                     {services[activeService].title}
// //                   </h2>
// //                 </div>
// //               </div>
// //               <span className="sm:ml-auto text-[#1F1F1F] text-3xl sm:text-4xl md:text-5xl font-black select-none">
// //                 {services[activeService].tag}
// //               </span>
// //             </div>

// //             {/* Details Content - API থেকে */}
// //             <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
// //               {/* Left: Description & Key Points - API থেকে */}
// //               <div>
// //                 <div className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-xs sm:text-sm">
// //                   <div
// //                     dangerouslySetInnerHTML={{
// //                       __html: services[activeService].content,
// //                     }}
// //                   />
// //                 </div>

// //                 {services[activeService].keyPoints.length > 0 && (
// //                   <>
// //                     <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
// //                       Key Highlights
// //                     </h3>
// //                     <ul className="space-y-1.5 sm:space-y-2">
// //                       {services[activeService].keyPoints.map((point, idx) => (
// //                         <li
// //                           key={idx}
// //                           className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300"
// //                         >
// //                           <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full flex-shrink-0 mt-1.5" />
// //                           <span>{point}</span>
// //                         </li>
// //                       ))}
// //                     </ul>
// //                   </>
// //                 )}
// //               </div>

// //               {/* Right: Image & Quote - API থেকে */}
// //               <div>
// //                 {services[activeService].image &&
// //                   !imageErrors[services[activeService].id] && (
// //                     <div className="mb-4 sm:mb-6">
// //                       <img
// //                         src={getImageUrl(services[activeService].image)}
// //                         alt={services[activeService].title}
// //                         className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg sm:rounded-xl"
// //                         onError={() =>
// //                           handleImageError(services[activeService].id)
// //                         }
// //                         loading="lazy"
// //                       />
// //                     </div>
// //                   )}

// //                 <div className="bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
// //                   <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
// //                     Need This Service?
// //                   </h3>
// //                   <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
// //                     Get expert assistance with{" "}
// //                     {services[activeService].title.toLowerCase()}. Our team is
// //                     ready to help you.
// //                   </p>
// //                   <button
// //                     onClick={() => setPage("Quote")}
// //                     className="w-full py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all hover:scale-[1.01] active:scale-[0.99]"
// //                   >
// //                     Get Quote for This →
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </FadeIn>

// //         {/* How We Deliver - Static but can be made dynamic */}
// //         <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl text-center mb-6 sm:mb-7 md:mb-8">
// //             How We Deliver Each Service
// //           </h3>

// //           <div className="relative">
// //             <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
// //               {[
// //                 { step: "1", label: "Inquiry", icon: "mail" },
// //                 { step: "2", label: "Quote", icon: "zap" },
// //                 { step: "3", label: "Execute", icon: "package" },
// //                 { step: "4", label: "Deliver", icon: "truck" },
// //               ].map((s, i) => (
// //                 <div key={i} className="text-center">
// //                   <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto bg-[#161616] border border-[#262626] rounded-xl sm:rounded-2xl flex items-center justify-center mb-2 sm:mb-3 hover:border-[#C9A84C]/30 transition-all">
// //                     <span className="text-[#C9A84C] font-black text-lg sm:text-xl md:text-2xl">
// //                       {s.step}
// //                     </span>
// //                   </div>
// //                   <div className="text-white font-semibold text-xs sm:text-sm md:text-base">
// //                     {s.label}
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* CTA Section */}
// //         <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
// //             Need a Custom Service?
// //           </h3>
// //           <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-5 max-w-md mx-auto">
// //             We provide tailored solutions for your specific trade requirements.
// //           </p>
// //           <button
// //             onClick={() => setPage("Quote")}
// //             className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //           >
// //             Get a Custom Quote →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // import { useState, useEffect } from "react";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";

// // // API Base URL
// // const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // export default function ServicesPage({ setPage }) {
// //   const [loading, setLoading] = useState(true);
// //   const [servicesData, setServicesData] = useState(null);
// //   const [pageData, setPageData] = useState(null);
// //   const [error, setError] = useState(null);
// //   const [activeService, setActiveService] = useState(0);

// //   // Services API থেকে ডাটা ফেচ করা
// //   useEffect(() => {
// //     const fetchServices = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE_URL}/page/services-section`);
// //         if (!response.ok) {
// //           throw new Error("API response not ok");
// //         }
// //         const json = await response.json();
// //         setServicesData(json.data?.items || []);
// //         setPageData(json.data || {});
// //         setError(null);
// //       } catch (error) {
// //         console.error("API Error:", error);
// //         setError("Failed to load services");
// //         setServicesData([]);
// //         setPageData({});
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchServices();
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
// //   if (error || !servicesData || servicesData.length === 0) {
// //     return (
// //       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="text-red-500 text-4xl mb-4">⚠️</div>
// //           <p className="text-gray-400">
// //             Failed to load services. Please try again later.
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // HTML ডেসক্রিপশন ক্লিন করা
// //   const cleanDescription = (html) => {
// //     if (!html) return "";
// //     // Remove HTML tags but keep content
// //     const clean = html.replace(/<[^>]*>/g, " ").trim();
// //     // Remove extra spaces
// //     return clean.replace(/\s+/g, " ").trim();
// //   };

// //   // HTML থেকে স্টেপস বের করা
// //   const extractSteps = (html) => {
// //     if (!html) return [];
// //     const steps = [];
// //     const ulMatch = html.match(/<ul[^>]*>([\s\S]*?)<\/ul>/);
// //     if (ulMatch) {
// //       const liMatches = ulMatch[1].match(/<li[^>]*>([\s\S]*?)<\/li>/g);
// //       if (liMatches) {
// //         liMatches.forEach((li) => {
// //           const text = li.replace(/<[^>]*>/g, "").trim();
// //           if (text) steps.push(text);
// //         });
// //       }
// //     }
// //     return steps;
// //   };

// //   // HTML থেকে বিবরণ বের করা (ul বাদে)
// //   const extractDescription = (html) => {
// //     if (!html) return "";
// //     // Remove ul and li tags
// //     let text = html.replace(/<ul[^>]*>[\s\S]*?<\/ul>/g, "");
// //     text = text.replace(/<h3[^>]*>[\s\S]*?<\/h3>/g, "");
// //     text = text.replace(/<[^>]*>/g, " ");
// //     text = text.replace(/\s+/g, " ").trim();
// //     return text;
// //   };

// //   // Services ডাটা প্রস্তুত করা
// //   const services = servicesData.map((item) => {
// //     const iconMap = {
// //       tiem2: "ship",
// //       itme1: "package",
// //       itme3: "truck",
// //       item4: "shield",
// //     };

// //     const tagMap = {
// //       tiem2: "Export",
// //       itme1: "Import",
// //       itme3: "Logistics",
// //       item4: "Customs",
// //     };

// //     const subMap = {
// //       tiem2: "Bangladesh to World",
// //       itme1: "Into Bangladesh",
// //       itme3: "Air · Sea · Express",
// //       item4: "Hassle-Free",
// //     };

// //     const steps = extractSteps(item.item_content);
// //     const description = extractDescription(item.item_content);
// //     const cleanDesc = cleanDescription(item.item_content);

// //     return {
// //       icon: iconMap[item.icon] || "package",
// //       tag: tagMap[item.icon] || "Service",
// //       title: item.item_title || "Service",
// //       sub: subMap[item.icon] || item.item_subtitle || "",
// //       desc: description || cleanDesc || "Service description",
// //       steps:
// //         steps.length > 0 ? steps : ["Service available", "Contact for details"],
// //       example: `We provide comprehensive ${item.item_title || "service"} solutions tailored to your needs.`,
// //     };
// //   });

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
// //         {/* Header */}
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             {pageData?.sub_title || "What We Offer"}
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
// //             {pageData?.title || "Our Services"}
// //           </h1>
// //           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed px-4">
// //             Comprehensive trade solutions tailored to your business needs — from
// //             supplier sourcing to final delivery.
// //           </p>
// //         </div>

// //         {/* Service Tabs */}
// //         <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-8 sm:mb-10 md:mb-12 lg:mb-16">
// //           {services.map((s, i) => (
// //             <button
// //               key={i}
// //               onClick={() => setActiveService(i)}
// //               className={`p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border transition-all text-left ${
// //                 activeService === i
// //                   ? "bg-[#C9A84C]/5 border-[#C9A84C] shadow-lg shadow-[#C9A84C]/10"
// //                   : "bg-[#0A0A0A] border-[#262626] hover:border-[#C9A84C]/30"
// //               }`}
// //             >
// //               <div
// //                 className={`w-9 h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 transition-all ${
// //                   activeService === i ? "border-[#C9A84C]" : ""
// //                 }`}
// //               >
// //                 <Icon
// //                   name={s.icon}
// //                   className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                 />
// //               </div>
// //               <div className="text-[#C9A84C] text-[8px] sm:text-[10px] tracking-widest uppercase mb-0.5 sm:mb-1">
// //                 {s.sub}
// //               </div>
// //               <h3 className="text-white font-bold text-xs sm:text-sm md:text-base">
// //                 {s.title}
// //               </h3>
// //             </button>
// //           ))}
// //         </div>

// //         {/* Active Service Details */}
// //         <FadeIn>
// //           <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all">
// //             {/* Details Header */}
// //             <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 border-b border-[#262626] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
// //               <div className="flex items-center gap-3 sm:gap-4">
// //                 <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
// //                   <Icon
// //                     name={services[activeService].icon}
// //                     className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                   />
// //                 </div>
// //                 <div>
// //                   <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
// //                     {services[activeService].sub}
// //                   </p>
// //                   <h2 className="text-white text-base sm:text-xl md:text-2xl font-bold">
// //                     {services[activeService].title}
// //                   </h2>
// //                 </div>
// //               </div>
// //               <span className="sm:ml-auto text-[#1F1F1F] text-3xl sm:text-4xl md:text-5xl font-black select-none">
// //                 {services[activeService].tag}
// //               </span>
// //             </div>

// //             {/* Details Content */}
// //             <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
// //               {/* Left: Description & Steps */}
// //               <div>
// //                 <p className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-xs sm:text-sm">
// //                   {services[activeService].desc}
// //                 </p>
// //                 <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
// //                   What's Included
// //                 </h3>
// //                 <ul className="space-y-1.5 sm:space-y-2">
// //                   {services[activeService].steps.map((step, idx) => (
// //                     <li
// //                       key={idx}
// //                       className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300"
// //                     >
// //                       <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full flex-shrink-0 mt-1.5" />
// //                       <span>{step}</span>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>

// //               {/* Right: Example & Quote */}
// //               <div className="bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
// //                 <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
// //                   Real Example
// //                 </h3>
// //                 <p className="text-gray-300 text-xs sm:text-sm leading-relaxed italic mb-4 sm:mb-6">
// //                   "{services[activeService].example}"
// //                 </p>
// //                 <button
// //                   onClick={() => setPage("Quote")}
// //                   className="w-full py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all hover:scale-[1.01] active:scale-[0.99]"
// //                 >
// //                   Get Quote for This →
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </FadeIn>

// //         {/* How We Deliver */}
// //         <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl text-center mb-6 sm:mb-7 md:mb-8">
// //             How We Deliver Each Service
// //           </h3>

// //           <div className="relative">
// //             <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
// //               {[
// //                 { step: "1", label: "Inquiry", icon: "mail" },
// //                 { step: "2", label: "Quote", icon: "zap" },
// //                 { step: "3", label: "Execute", icon: "package" },
// //                 { step: "4", label: "Deliver", icon: "truck" },
// //               ].map((s, i) => (
// //                 <div key={i} className="text-center">
// //                   <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto bg-[#161616] border border-[#262626] rounded-xl sm:rounded-2xl flex items-center justify-center mb-2 sm:mb-3 hover:border-[#C9A84C]/30 transition-all">
// //                     <span className="text-[#C9A84C] font-black text-lg sm:text-xl md:text-2xl">
// //                       {s.step}
// //                     </span>
// //                   </div>
// //                   <div className="text-white font-semibold text-xs sm:text-sm md:text-base">
// //                     {s.label}
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* CTA Section */}
// //         <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
// //             Need a Custom Service?
// //           </h3>
// //           <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-5 max-w-md mx-auto">
// //             We provide tailored solutions for your specific trade requirements.
// //           </p>
// //           <button
// //             onClick={() => setPage("Quote")}
// //             className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //           >
// //             Get a Custom Quote →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // import { useState, useEffect } from "react";
// // import { useLocation } from "react-router-dom";
// // import FadeIn from "../components/FadeIn";
// // import Icon from "../components/Icon";

// // // API Base URL
// // const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // // Icon mapping based on service title or slug
// // const getIconForService = (title, slug) => {
// //   const titleLower = title.toLowerCase();
// //   const slugLower = slug.toLowerCase();

// //   if (
// //     titleLower.includes("door") ||
// //     titleLower.includes("import") ||
// //     slugLower.includes("import")
// //   ) {
// //     return "package";
// //   }
// //   if (titleLower.includes("export") || slugLower.includes("export")) {
// //     return "ship";
// //   }
// //   if (
// //     titleLower.includes("customs") ||
// //     slugLower.includes("customs") ||
// //     slugLower.includes("cnf")
// //   ) {
// //     return "shield";
// //   }
// //   if (titleLower.includes("clearance") || slugLower.includes("release")) {
// //     return "check";
// //   }
// //   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
// //     return "truck";
// //   }
// //   return "globe";
// // };

// // // Get tag based on service
// // const getTagForService = (title, slug) => {
// //   const titleLower = title.toLowerCase();
// //   const slugLower = slug.toLowerCase();

// //   if (
// //     titleLower.includes("door") ||
// //     titleLower.includes("import") ||
// //     slugLower.includes("import")
// //   ) {
// //     return "Import";
// //   }
// //   if (titleLower.includes("export") || slugLower.includes("export")) {
// //     return "Export";
// //   }
// //   if (titleLower.includes("customs") || slugLower.includes("cnf")) {
// //     return "Customs";
// //   }
// //   if (titleLower.includes("clearance") || slugLower.includes("release")) {
// //     return "Clearance";
// //   }
// //   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
// //     return "Logistics";
// //   }
// //   return "Service";
// // };

// // // Get subtitle based on service
// // const getSubForService = (title, slug) => {
// //   const titleLower = title.toLowerCase();
// //   const slugLower = slug.toLowerCase();

// //   if (
// //     titleLower.includes("door") ||
// //     titleLower.includes("import") ||
// //     slugLower.includes("import")
// //   ) {
// //     return "Global Sourcing";
// //   }
// //   if (titleLower.includes("export") || slugLower.includes("export")) {
// //     return "Worldwide Shipping";
// //   }
// //   if (titleLower.includes("customs") || slugLower.includes("cnf")) {
// //     return "Hassle-Free";
// //   }
// //   if (titleLower.includes("clearance") || slugLower.includes("release")) {
// //     return "Fast Processing";
// //   }
// //   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
// //     return "Reliable Delivery";
// //   }
// //   return "Service";
// // };

// // // Extract key points from content
// // const extractKeyPoints = (html) => {
// //   if (!html) return [];

// //   const points = [];

// //   const ulMatch = html.match(/<ul[^>]*>([\s\S]*?)<\/ul>/);
// //   if (ulMatch) {
// //     const liMatches = ulMatch[1].match(/<li[^>]*>([\s\S]*?)<\/li>/g);
// //     if (liMatches) {
// //       liMatches.forEach((li) => {
// //         const text = li.replace(/<[^>]*>/g, "").trim();
// //         if (text) points.push(text);
// //       });
// //     }
// //   }

// //   if (points.length === 0) {
// //     const text = html.replace(/<[^>]*>/g, " ").trim();
// //     const sentences = text
// //       .split(/\.\s+/)
// //       .filter((s) => s.length > 20 && s.length < 150);
// //     if (sentences.length > 0) {
// //       points.push(...sentences.slice(0, 4).map((s) => s.trim() + "."));
// //     }
// //   }

// //   return points;
// // };

// // // Extract clean description
// // const extractDescription = (html) => {
// //   if (!html) return "";
// //   const clean = html.replace(/<[^>]*>/g, " ").trim();
// //   return clean.replace(/\s+/g, " ").trim();
// // };

// // export default function ServicesPage({ setPage }) {
// //   const [loading, setLoading] = useState(true);
// //   const [servicesData, setServicesData] = useState(null);
// //   const [pageData, setPageData] = useState(null);
// //   const [error, setError] = useState(null);
// //   const [activeService, setActiveService] = useState(0);
// //   const [imageErrors, setImageErrors] = useState({});
// //   const location = useLocation();

// //   // Services API থেকে ডাটা ফেচ করা
// //   useEffect(() => {
// //     const fetchServices = async () => {
// //       try {
// //         const response = await fetch(`${API_BASE_URL}/page/services-section`);
// //         if (!response.ok) {
// //           throw new Error("API response not ok");
// //         }
// //         const json = await response.json();
// //         console.log("Services Data:", json.data);
// //         setServicesData(json.data?.items || []);
// //         setPageData(json.data || {});
// //         setError(null);

// //         // Check if coming from home with specific service
// //         if (location.state?.activeServiceId) {
// //           const serviceId = location.state.activeServiceId;
// //           const index = json.data?.items?.findIndex(
// //             (item) => item.id === serviceId,
// //           );
// //           if (index !== undefined && index !== -1) {
// //             setActiveService(index);
// //           }
// //         }
// //       } catch (error) {
// //         console.error("API Error:", error);
// //         setError("Failed to load services");
// //         setServicesData([]);
// //         setPageData({});
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchServices();
// //   }, [location.state]);

// //   // Handle image error
// //   const handleImageError = (serviceId) => {
// //     setImageErrors((prev) => ({ ...prev, [serviceId]: true }));
// //   };

// //   // Get image URL
// //   const getImageUrl = (imagePath) => {
// //     if (!imagePath) return null;
// //     if (imagePath.startsWith("http")) {
// //       return imagePath;
// //     }
// //     if (imagePath.startsWith("uploads/")) {
// //       return `${API_BASE_URL}/${imagePath}`;
// //     }
// //     return `${API_BASE_URL}/uploads/${imagePath}`;
// //   };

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
// //   if (error || !servicesData || servicesData.length === 0) {
// //     return (
// //       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="text-red-500 text-4xl mb-4">⚠️</div>
// //           <p className="text-gray-400">
// //             {error || "No services available at the moment."}
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // Services ডাটা প্রস্তুত করা - সব ডেটা API থেকে
// //   const services = servicesData.map((item) => {
// //     const icon = getIconForService(item.item_title, item.slug);
// //     const tag = getTagForService(item.item_title, item.slug);
// //     const sub = getSubForService(item.item_title, item.slug);
// //     const description = extractDescription(item.item_content);
// //     const keyPoints = extractKeyPoints(item.item_content);

// //     return {
// //       id: item.id,
// //       icon: icon,
// //       tag: tag,
// //       title: item.item_title || "Service",
// //       sub: item.item_subtitle || sub,
// //       desc: description || "Service description",
// //       keyPoints: keyPoints,
// //       content: item.item_content,
// //       image: item.item_image,
// //       slug: item.slug,
// //     };
// //   });

// //   return (
// //     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
// //       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
// //         {/* Header - API থেকে */}
// //         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
// //           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
// //             {pageData?.sub_title || "What We Offer"}
// //           </p>
// //           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
// //             {pageData?.title || "Our Services"}
// //           </h1>
// //           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed px-4">
// //             Comprehensive trade solutions tailored to your business needs — from
// //             supplier sourcing to final delivery.
// //           </p>
// //         </div>

// //         {/* Service Tabs - API থেকে */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-8 sm:mb-10 md:mb-12 lg:mb-16">
// //           {services.map((s, i) => (
// //             <button
// //               key={s.id}
// //               onClick={() => setActiveService(i)}
// //               className={`p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border transition-all text-left ${
// //                 activeService === i
// //                   ? "bg-[#C9A84C]/5 border-[#C9A84C] shadow-lg shadow-[#C9A84C]/10"
// //                   : "bg-[#0A0A0A] border-[#262626] hover:border-[#C9A84C]/30"
// //               }`}
// //             >
// //               <div
// //                 className={`w-9 h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 transition-all ${
// //                   activeService === i ? "border-[#C9A84C]" : ""
// //                 }`}
// //               >
// //                 <Icon
// //                   name={s.icon}
// //                   className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                 />
// //               </div>
// //               <div className="text-[#C9A84C] text-[8px] sm:text-[10px] tracking-widest uppercase mb-0.5 sm:mb-1">
// //                 {s.sub}
// //               </div>
// //               <h3 className="text-white font-bold text-xs sm:text-sm md:text-base line-clamp-2">
// //                 {s.title}
// //               </h3>
// //             </button>
// //           ))}
// //         </div>

// //         {/* Active Service Details - API থেকে */}
// //         <FadeIn key={activeService}>
// //           <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all">
// //             {/* Details Header - API থেকে */}
// //             <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 border-b border-[#262626] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
// //               <div className="flex items-center gap-3 sm:gap-4">
// //                 <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
// //                   <Icon
// //                     name={services[activeService].icon}
// //                     className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                   />
// //                 </div>
// //                 <div>
// //                   <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
// //                     {services[activeService].sub}
// //                   </p>
// //                   <h2 className="text-white text-base sm:text-xl md:text-2xl font-bold">
// //                     {services[activeService].title}
// //                   </h2>
// //                 </div>
// //               </div>
// //               <span className="sm:ml-auto text-[#1F1F1F] text-3xl sm:text-4xl md:text-5xl font-black select-none">
// //                 {services[activeService].tag}
// //               </span>
// //             </div>

// //             {/* Details Content - API থেকে */}
// //             <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
// //               {/* Left: Description & Key Points - API থেকে */}
// //               <div>
// //                 <div className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-xs sm:text-sm">
// //                   <div
// //                     dangerouslySetInnerHTML={{
// //                       __html: services[activeService].content,
// //                     }}
// //                   />
// //                 </div>

// //                 {services[activeService].keyPoints.length > 0 && (
// //                   <>
// //                     <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
// //                       Key Highlights
// //                     </h3>
// //                     <ul className="space-y-1.5 sm:space-y-2">
// //                       {services[activeService].keyPoints.map((point, idx) => (
// //                         <li
// //                           key={idx}
// //                           className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300"
// //                         >
// //                           <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full flex-shrink-0 mt-1.5" />
// //                           <span>{point}</span>
// //                         </li>
// //                       ))}
// //                     </ul>
// //                   </>
// //                 )}
// //               </div>

// //               {/* Right: Image & Quote - API থেকে */}
// //               <div>
// //                 {services[activeService].image &&
// //                   !imageErrors[services[activeService].id] && (
// //                     <div className="mb-4 sm:mb-6">
// //                       <img
// //                         src={getImageUrl(services[activeService].image)}
// //                         alt={services[activeService].title}
// //                         className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg sm:rounded-xl"
// //                         onError={() =>
// //                           handleImageError(services[activeService].id)
// //                         }
// //                         loading="lazy"
// //                       />
// //                     </div>
// //                   )}

// //                 <div className="bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
// //                   <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
// //                     Need This Service?
// //                   </h3>
// //                   <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
// //                     Get expert assistance with{" "}
// //                     {services[activeService].title.toLowerCase()}. Our team is
// //                     ready to help you.
// //                   </p>
// //                   <button
// //                     onClick={() => setPage("Quote")}
// //                     className="w-full py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all hover:scale-[1.01] active:scale-[0.99]"
// //                   >
// //                     Get Quote for This →
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </FadeIn>

// //         {/* How We Deliver */}
// //         <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl text-center mb-6 sm:mb-7 md:mb-8">
// //             How We Deliver Each Service
// //           </h3>

// //           <div className="relative">
// //             <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
// //               {[
// //                 { step: "1", label: "Inquiry", icon: "mail" },
// //                 { step: "2", label: "Quote", icon: "zap" },
// //                 { step: "3", label: "Execute", icon: "package" },
// //                 { step: "4", label: "Deliver", icon: "truck" },
// //               ].map((s, i) => (
// //                 <div key={i} className="text-center">
// //                   <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto bg-[#161616] border border-[#262626] rounded-xl sm:rounded-2xl flex items-center justify-center mb-2 sm:mb-3 hover:border-[#C9A84C]/30 transition-all">
// //                     <span className="text-[#C9A84C] font-black text-lg sm:text-xl md:text-2xl">
// //                       {s.step}
// //                     </span>
// //                   </div>
// //                   <div className="text-white font-semibold text-xs sm:text-sm md:text-base">
// //                     {s.label}
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* CTA Section */}
// //         <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
// //           <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
// //             Need a Custom Service?
// //           </h3>
// //           <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-5 max-w-md mx-auto">
// //             We provide tailored solutions for your specific trade requirements.
// //           </p>
// //           <button
// //             onClick={() => setPage("Quote")}
// //             className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
// //           >
// //             Get a Custom Quote →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import FadeIn from "../components/FadeIn";
// import Icon from "../components/Icon";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // Icon mapping based on service title or slug
// const getIconForService = (title, slug) => {
//   const titleLower = title.toLowerCase();
//   const slugLower = slug.toLowerCase();

//   if (
//     titleLower.includes("door") ||
//     titleLower.includes("import") ||
//     slugLower.includes("import")
//   ) {
//     return "package";
//   }
//   if (titleLower.includes("export") || slugLower.includes("export")) {
//     return "ship";
//   }
//   if (
//     titleLower.includes("customs") ||
//     slugLower.includes("customs") ||
//     slugLower.includes("cnf")
//   ) {
//     return "shield";
//   }
//   if (titleLower.includes("clearance") || slugLower.includes("release")) {
//     return "check";
//   }
//   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
//     return "truck";
//   }
//   return "globe";
// };

// // Get tag based on service
// const getTagForService = (title, slug) => {
//   const titleLower = title.toLowerCase();
//   const slugLower = slug.toLowerCase();

//   if (
//     titleLower.includes("door") ||
//     titleLower.includes("import") ||
//     slugLower.includes("import")
//   ) {
//     return "Import";
//   }
//   if (titleLower.includes("export") || slugLower.includes("export")) {
//     return "Export";
//   }
//   if (titleLower.includes("customs") || slugLower.includes("cnf")) {
//     return "Customs";
//   }
//   if (titleLower.includes("clearance") || slugLower.includes("release")) {
//     return "Clearance";
//   }
//   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
//     return "Logistics";
//   }
//   return "Service";
// };

// // Get subtitle based on service
// const getSubForService = (title, slug) => {
//   const titleLower = title.toLowerCase();
//   const slugLower = slug.toLowerCase();

//   if (
//     titleLower.includes("door") ||
//     titleLower.includes("import") ||
//     slugLower.includes("import")
//   ) {
//     return "Global Sourcing";
//   }
//   if (titleLower.includes("export") || slugLower.includes("export")) {
//     return "Worldwide Shipping";
//   }
//   if (titleLower.includes("customs") || slugLower.includes("cnf")) {
//     return "Hassle-Free";
//   }
//   if (titleLower.includes("clearance") || slugLower.includes("release")) {
//     return "Fast Processing";
//   }
//   if (titleLower.includes("logistics") || slugLower.includes("freight")) {
//     return "Reliable Delivery";
//   }
//   return "Service";
// };

// // Extract key points from content
// const extractKeyPoints = (html) => {
//   if (!html) return [];

//   const points = [];

//   const ulMatch = html.match(/<ul[^>]*>([\s\S]*?)<\/ul>/);
//   if (ulMatch) {
//     const liMatches = ulMatch[1].match(/<li[^>]*>([\s\S]*?)<\/li>/g);
//     if (liMatches) {
//       liMatches.forEach((li) => {
//         const text = li.replace(/<[^>]*>/g, "").trim();
//         if (text) points.push(text);
//       });
//     }
//   }

//   if (points.length === 0) {
//     const text = html.replace(/<[^>]*>/g, " ").trim();
//     const sentences = text
//       .split(/\.\s+/)
//       .filter((s) => s.length > 20 && s.length < 150);
//     if (sentences.length > 0) {
//       points.push(...sentences.slice(0, 4).map((s) => s.trim() + "."));
//     }
//   }

//   return points;
// };

// // Extract clean description
// const extractDescription = (html) => {
//   if (!html) return "";
//   const clean = html.replace(/<[^>]*>/g, " ").trim();
//   return clean.replace(/\s+/g, " ").trim();
// };

// export default function ServicesPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [servicesData, setServicesData] = useState(null);
//   const [pageData, setPageData] = useState(null);
//   const [error, setError] = useState(null);
//   const [activeService, setActiveService] = useState(0);
//   const [imageErrors, setImageErrors] = useState({});
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Services API থেকে ডাটা ফেচ করা
//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/page/services-section`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Services Data:", json.data);
//         setServicesData(json.data?.items || []);
//         setPageData(json.data || {});
//         setError(null);

//         // Check if coming from home with specific service
//         if (location.state?.activeServiceId) {
//           const serviceId = location.state.activeServiceId;
//           const index = json.data?.items?.findIndex(
//             (item) => item.id === serviceId,
//           );
//           if (index !== undefined && index !== -1) {
//             setActiveService(index);
//           }
//         }
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load services");
//         setServicesData([]);
//         setPageData({});
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchServices();
//   }, [location.state]);

//   // Handle image error
//   const handleImageError = (serviceId) => {
//     setImageErrors((prev) => ({ ...prev, [serviceId]: true }));
//   };

//   // Get image URL
//   const getImageUrl = (imagePath) => {
//     if (!imagePath) return null;
//     if (imagePath.startsWith("http")) {
//       return imagePath;
//     }
//     if (imagePath.startsWith("uploads/")) {
//       return `${API_BASE_URL}/${imagePath}`;
//     }
//     return `${API_BASE_URL}/uploads/${imagePath}`;
//   };

//   // Handle Get Quote button click - Navigate to Quote page with service data
//   const handleGetQuote = (service) => {
//     navigate("/quote", {
//       state: {
//         service: {
//           name: service.title,
//           type: service.tag,
//           description: service.desc,
//         },
//       },
//     });
//   };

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
//   if (error || !servicesData || servicesData.length === 0) {
//     return (
//       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-500 text-4xl mb-4">⚠️</div>
//           <p className="text-gray-400">
//             {error || "No services available at the moment."}
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // Services ডাটা প্রস্তুত করা - সব ডেটা API থেকে
//   const services = servicesData.map((item) => {
//     const icon = getIconForService(item.item_title, item.slug);
//     const tag = getTagForService(item.item_title, item.slug);
//     const sub = getSubForService(item.item_title, item.slug);
//     const description = extractDescription(item.item_content);
//     const keyPoints = extractKeyPoints(item.item_content);

//     return {
//       id: item.id,
//       icon: icon,
//       tag: tag,
//       title: item.item_title || "Service",
//       sub: item.item_subtitle || sub,
//       desc: description || "Service description",
//       keyPoints: keyPoints,
//       content: item.item_content,
//       image: item.item_image,
//       slug: item.slug,
//     };
//   });

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header - API থেকে */}
//         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
//           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//             {pageData?.sub_title || "What We Offer"}
//           </p>
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
//             {pageData?.title || "Our Services"}
//           </h1>
//           <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed px-4">
//             Comprehensive trade solutions tailored to your business needs — from
//             supplier sourcing to final delivery.
//           </p>
//         </div>

//         {/* Service Tabs - API থেকে - Mobile Responsive */}
//         <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-8 sm:mb-10 md:mb-12 lg:mb-16">
//           {services.map((s, i) => (
//             <button
//               key={s.id}
//               onClick={() => setActiveService(i)}
//               className={`p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl sm:rounded-2xl border transition-all text-left ${
//                 activeService === i
//                   ? "bg-[#C9A84C]/5 border-[#C9A84C] shadow-lg shadow-[#C9A84C]/10"
//                   : "bg-[#0A0A0A] border-[#262626] hover:border-[#C9A84C]/30"
//               }`}
//             >
//               <div
//                 className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 transition-all ${
//                   activeService === i ? "border-[#C9A84C]" : ""
//                 }`}
//               >
//                 <Icon
//                   name={s.icon}
//                   className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-[#C9A84C]"
//                 />
//               </div>
//               <div className="text-[#C9A84C] text-[7px] xs:text-[8px] sm:text-[10px] tracking-widest uppercase mb-0.5 sm:mb-1">
//                 {s.sub}
//               </div>
//               <h3 className="text-white font-bold text-[10px] xs:text-xs sm:text-sm md:text-base line-clamp-2">
//                 {s.title}
//               </h3>
//             </button>
//           ))}
//         </div>

//         {/* Active Service Details - API থেকে - Mobile Responsive */}
//         <FadeIn key={activeService}>
//           <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all">
//             {/* Details Header - API থেকে */}
//             <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-5 lg:py-6 border-b border-[#262626] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4">
//               <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
//                 <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
//                   <Icon
//                     name={services[activeService].icon}
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-[#C9A84C]"
//                   />
//                 </div>
//                 <div>
//                   <p className="text-[#C9A84C] text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs tracking-widest uppercase">
//                     {services[activeService].sub}
//                   </p>
//                   <h2 className="text-white text-sm xs:text-base sm:text-xl md:text-2xl font-bold">
//                     {services[activeService].title}
//                   </h2>
//                 </div>
//               </div>
//               <span className="sm:ml-auto text-[#1F1F1F] text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black select-none">
//                 {services[activeService].tag}
//               </span>
//             </div>

//             {/* Details Content - API থেকে - Mobile Responsive */}
//             <div className="p-3 sm:p-4 md:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
//               {/* Left: Description & Key Points - API থেকে */}
//               <div>
//                 <div className="text-gray-300 leading-relaxed mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm">
//                   <div
//                     dangerouslySetInnerHTML={{
//                       __html: services[activeService].content,
//                     }}
//                   />
//                 </div>

//                 {services[activeService].keyPoints.length > 0 && (
//                   <>
//                     <h3 className="text-[#C9A84C] text-[9px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">
//                       Key Highlights
//                     </h3>
//                     <ul className="space-y-1 sm:space-y-1.5 md:space-y-2">
//                       {services[activeService].keyPoints.map((point, idx) => (
//                         <li
//                           key={idx}
//                           className="flex items-start gap-1.5 sm:gap-2 md:gap-3 text-xs sm:text-sm text-gray-300"
//                         >
//                           <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full flex-shrink-0 mt-1.5" />
//                           <span>{point}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </>
//                 )}
//               </div>

//               {/* Right: Image & Quote - API থেকে - Mobile Responsive */}
//               <div>
//                 {services[activeService].image &&
//                   !imageErrors[services[activeService].id] && (
//                     <div className="mb-3 sm:mb-4 md:mb-6">
//                       <img
//                         src={getImageUrl(services[activeService].image)}
//                         alt={services[activeService].title}
//                         className="w-full h-40 xs:h-48 sm:h-56 md:h-64 object-cover rounded-lg sm:rounded-xl"
//                         onError={() =>
//                           handleImageError(services[activeService].id)
//                         }
//                         loading="lazy"
//                       />
//                     </div>
//                   )}

//                 <div className="bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 lg:p-6">
//                   <h3 className="text-[#C9A84C] text-[9px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">
//                     Need This Service?
//                   </h3>
//                   <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 md:mb-6">
//                     Get expert assistance with{" "}
//                     {services[activeService].title.toLowerCase()}. Our team is
//                     ready to help you.
//                   </p>
//                   <button
//                     onClick={() => handleGetQuote(services[activeService])}
//                     className="w-full py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all hover:scale-[1.01] active:scale-[0.99]"
//                   >
//                     Get Quote for This →
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </FadeIn>

//         {/* How We Deliver - Mobile Responsive */}
//         <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 hover:border-[#C9A84C]/10 transition-all">
//           <h3 className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl text-center mb-4 sm:mb-5 md:mb-6 lg:mb-8">
//             How We Deliver Each Service
//           </h3>

//           <div className="relative">
//             <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

//             <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//               {[
//                 { step: "1", label: "Inquiry", icon: "mail" },
//                 { step: "2", label: "Quote", icon: "zap" },
//                 { step: "3", label: "Execute", icon: "package" },
//                 { step: "4", label: "Deliver", icon: "truck" },
//               ].map((s, i) => (
//                 <div key={i} className="text-center">
//                   <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 mx-auto bg-[#161616] border border-[#262626] rounded-xl sm:rounded-2xl flex items-center justify-center mb-1.5 sm:mb-2 md:mb-3 hover:border-[#C9A84C]/30 transition-all">
//                     <span className="text-[#C9A84C] font-black text-base sm:text-lg md:text-xl lg:text-2xl">
//                       {s.step}
//                     </span>
//                   </div>
//                   <div className="text-white font-semibold text-[10px] xs:text-xs sm:text-sm md:text-base">
//                     {s.label}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* CTA Section - Mobile Responsive */}
//         <div className="mt-8 sm:mt-10 md:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
//           <h3 className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl mb-1.5 sm:mb-2 md:mb-3">
//             Need a Custom Service?
//           </h3>
//           <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 md:mb-5 max-w-md mx-auto px-2">
//             We provide tailored solutions for your specific trade requirements.
//           </p>
//           <button
//             onClick={() => setPage("Quote")}
//             className="px-5 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-2.5 md:py-3 lg:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
//           >
//             Get a Custom Quote →
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";
import ServiceModal from "./ServiceModal";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";
const IMAGE_BASE_URL = "https://admin.softzs.org/storage/";

// Icon mapping based on service title or slug
const getIconForService = (title, slug) => {
  const titleLower = title.toLowerCase();
  const slugLower = slug.toLowerCase();

  if (
    titleLower.includes("door") ||
    titleLower.includes("import") ||
    slugLower.includes("import")
  ) {
    return "package";
  }
  if (titleLower.includes("export") || slugLower.includes("export")) {
    return "ship";
  }
  if (
    titleLower.includes("customs") ||
    slugLower.includes("customs") ||
    slugLower.includes("cnf")
  ) {
    return "shield";
  }
  if (titleLower.includes("clearance") || slugLower.includes("release")) {
    return "check";
  }
  if (titleLower.includes("logistics") || slugLower.includes("freight")) {
    return "truck";
  }
  return "globe";
};

// Get tag based on service
const getTagForService = (title, slug) => {
  const titleLower = title.toLowerCase();
  const slugLower = slug.toLowerCase();

  if (
    titleLower.includes("door") ||
    titleLower.includes("import") ||
    slugLower.includes("import")
  ) {
    return "Import";
  }
  if (titleLower.includes("export") || slugLower.includes("export")) {
    return "Export";
  }
  if (titleLower.includes("customs") || slugLower.includes("cnf")) {
    return "Customs";
  }
  if (titleLower.includes("clearance") || slugLower.includes("release")) {
    return "Clearance";
  }
  if (titleLower.includes("logistics") || slugLower.includes("freight")) {
    return "Logistics";
  }
  return "Service";
};

// Get subtitle based on service
const getSubForService = (title, slug) => {
  const titleLower = title.toLowerCase();
  const slugLower = slug.toLowerCase();

  if (
    titleLower.includes("door") ||
    titleLower.includes("import") ||
    slugLower.includes("import")
  ) {
    return "Global Sourcing";
  }
  if (titleLower.includes("export") || slugLower.includes("export")) {
    return "Worldwide Shipping";
  }
  if (titleLower.includes("customs") || slugLower.includes("cnf")) {
    return "Hassle-Free";
  }
  if (titleLower.includes("clearance") || slugLower.includes("release")) {
    return "Fast Processing";
  }
  if (titleLower.includes("logistics") || slugLower.includes("freight")) {
    return "Reliable Delivery";
  }
  return "Service";
};

export default function ServicesPage() {
  const [loading, setLoading] = useState(true);
  const [servicesData, setServicesData] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Services API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/page/services-section`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Services Data:", json.data);

        setPageData(json.data || {});
        setServicesData(json.data?.items || []);
        setError(null);

        // Check if coming from home with specific service
        if (location.state?.activeServiceId) {
          const serviceId = location.state.activeServiceId;
          const service = json.data?.items?.find(
            (item) => item.id === serviceId,
          );
          if (service) {
            handleServiceClick(service);
          }
        }
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load services");
        setServicesData([]);
        setPageData({});
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [location.state]);

  // Handle service click - Open modal
  const handleServiceClick = (service) => {
    const formattedService = {
      id: service.id,
      title: service.item_title,
      subtitle: service.item_subtitle,
      content: service.item_content,
      image: service.item_image,
      slug: service.slug,
      tag: getTagForService(service.item_title, service.slug),
      sub: getSubForService(service.item_title, service.slug),
      icon: getIconForService(service.item_title, service.slug),
    };
    setSelectedService(formattedService);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  // Navigate to quote page
  const handleGetQuote = (service) => {
    navigate("/quote", {
      state: {
        service: {
          name: service.title,
          type: service.tag,
        },
      },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
          <p className="text-gray-400 text-sm">Loading services...</p>
        </div>
      </div>
    );
  }

  if (error || !servicesData || servicesData.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <p className="text-gray-400 text-sm">
            {error || "No services available at the moment."}
          </p>
        </div>
      </div>
    );
  }

  // Get only first 4 services for quick view
  const quickServices = servicesData.slice(0, 4);

  return (
    <>
      <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header - Dynamic from API */}
          <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
              {pageData?.sub_title || "What We Offer"}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 sm:mb-3">
              {pageData?.title || "Our Services"}
            </h1>
            <div className="w-20 h-1 bg-[#C9A84C] mx-auto mt-4"></div>
          </div>

          {/* 4 Core Services - Click to open modal */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
              Our Core Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              {quickServices.map((service, index) => {
                const tag = getTagForService(service.item_title, service.slug);
                const sub = getSubForService(service.item_title, service.slug);
                const icon = getIconForService(
                  service.item_title,
                  service.slug,
                );

                return (
                  <FadeIn key={service.id || index} delay={index * 100}>
                    <div
                      onClick={() => handleServiceClick(service)}
                      className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all group relative overflow-hidden h-full flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-[#C9A84C]/5"
                    >
                      {/* Tag */}
                      <div className="absolute top-4 sm:top-5 md:top-6 right-4 sm:right-5 md:right-6 text-[#1F1F1F] text-2xl sm:text-3xl md:text-4xl font-black select-none">
                        {tag}
                      </div>

                      {/* Icon */}
                      <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:border-[#C9A84C]/30 transition-all flex-shrink-0">
                        <Icon
                          name={icon}
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-[#C9A84C]"
                        />
                      </div>

                      {/* Subtitle */}
                      <p className="text-[#C9A84C] text-[8px] sm:text-[9px] md:text-[10px] tracking-widest uppercase mb-1">
                        {sub}
                      </p>

                      {/* Title */}
                      <h3 className="text-white text-base sm:text-lg md:text-xl font-bold mb-2 line-clamp-2">
                        {service.item_title}
                      </h3>

                      {/* Click to view indicator */}
                      <div className="mt-3 sm:mt-4 text-[#C9A84C] text-[10px] sm:text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details →
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          {/* All Services Section */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
              All Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {servicesData.map((service, index) => {
                const tag = getTagForService(service.item_title, service.slug);
                const sub = getSubForService(service.item_title, service.slug);
                const icon = getIconForService(
                  service.item_title,
                  service.slug,
                );

                return (
                  <FadeIn key={service.id || index} delay={index * 100}>
                    <div
                      onClick={() => handleServiceClick(service)}
                      className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all group relative overflow-hidden h-full flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-[#C9A84C]/5"
                    >
                      {/* Tag */}
                      <div className="absolute top-4 sm:top-5 md:top-6 right-4 sm:right-5 md:right-6 text-[#1F1F1F] text-2xl sm:text-3xl md:text-4xl font-black select-none">
                        {tag}
                      </div>

                      {/* Icon */}
                      <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:border-[#C9A84C]/30 transition-all flex-shrink-0">
                        <Icon
                          name={icon}
                          className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-[#C9A84C]"
                        />
                      </div>

                      {/* Subtitle */}
                      <p className="text-[#C9A84C] text-[8px] sm:text-[9px] md:text-[10px] tracking-widest uppercase mb-1">
                        {sub}
                      </p>

                      {/* Title */}
                      <h3 className="text-white text-base sm:text-lg md:text-xl font-bold mb-2 line-clamp-2">
                        {service.item_title}
                      </h3>

                      {/* Click to view indicator */}
                      <div className="mt-3 sm:mt-4 text-[#C9A84C] text-[10px] sm:text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details →
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          {/* Get Quote CTA */}
          <div className="mt-12 sm:mt-16 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
            <h3 className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl mb-2 sm:mb-3">
              Need a Custom Service?
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 md:mb-5 max-w-md mx-auto px-2">
              We provide tailored solutions for your specific trade
              requirements.
            </p>
            <button
              onClick={() => navigate("/quote")}
              className="px-5 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-2.5 md:py-3 lg:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm md:text-base w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98]"
            >
              Get a Custom Quote →
            </button>
          </div>
        </div>
      </div>

      {/* Service Details Modal */}
      <ServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
        onGetQuote={handleGetQuote}
      />
    </>
  );
}
