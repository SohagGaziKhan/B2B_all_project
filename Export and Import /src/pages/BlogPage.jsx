// import { useState, useEffect } from "react";
// import FadeIn from "../components/FadeIn";
// import Icon from "../components/Icon";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const STORAGE_URL = "https://admin.softzs.org/storage";

// export default function BlogPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [blogData, setBlogData] = useState(null);
//   const [error, setError] = useState(null);
//   const [selectedBlog, setSelectedBlog] = useState(null);
//   const [imageErrors, setImageErrors] = useState({});

//   // Fetch Blog data from API
//   useEffect(() => {
//     const fetchBlogData = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/page/blog-section`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Blog Data:", json.data);
//         setBlogData(json.data);
//         setError(null);

//         // Set first blog as selected if available
//         if (json.data?.items && json.data.items.length > 0) {
//           setSelectedBlog(0);
//         }
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load blog data");
//         setBlogData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBlogData();
//   }, []);

//   // Get image URL
//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith("http://") || path.startsWith("https://")) {
//       return path;
//     }
//     if (path.startsWith("uploads/")) {
//       return `${STORAGE_URL}/${path}`;
//     }
//     if (path.startsWith("storage/")) {
//       return `${STORAGE_URL}/${path}`;
//     }
//     return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
//   };

//   // Handle image error
//   const handleImageError = (id) => {
//     setImageErrors((prev) => ({ ...prev, [id]: true }));
//   };

//   // Clean HTML content
//   const cleanContent = (html) => {
//     if (!html) return "";
//     return html.replace(/<[^>]*>/g, "").trim();
//   };

//   // Get banner image URL
//   const bannerImage = blogData?.banner_image
//     ? getImageUrl(blogData.banner_image)
//     : null;

//   // Get blog items
//   const blogItems = blogData?.items || [];

//   // Get selected blog data
//   const selectedBlogData =
//     selectedBlog !== null && blogItems[selectedBlog]
//       ? blogItems[selectedBlog]
//       : null;

//   // Format date
//   const formatDate = (dateString) => {
//     if (!dateString) return "Recent";
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen pt-16 sm:pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
//           <p className="text-gray-400 text-sm">Loading blog posts...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error || !blogData || blogItems.length === 0) {
//     return (
//       <div className="min-h-screen pt-16 sm:pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-500 text-4xl mb-4">⚠️</div>
//           <p className="text-gray-400 text-sm">
//             {error || "No blog posts available at the moment."}
//           </p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-4 px-6 py-2 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all text-sm"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const pageTitle = blogData?.title || "Our Blog";
//   const pageSubTitle =
//     blogData?.sub_title || "Insights, Tips, and Industry News";

//   return (
//     <div className="min-h-screen pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header Section with Banner Image */}
//         <div className="relative mb-8 sm:mb-10 md:mb-12 rounded-2xl overflow-hidden">
//           {bannerImage ? (
//             <div className="relative h-48 xs:h-56 sm:h-64 md:h-72 lg:h-80 w-full">
//               <img
//                 src={bannerImage}
//                 alt={pageTitle}
//                 className="w-full h-full object-cover"
//                 onError={(e) => {
//                   console.error("Banner failed to load:", bannerImage);
//                   e.target.style.display = "none";
//                 }}
//                 loading="lazy"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/50 to-[#000000]/30" />
//               <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-6">
//                 <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-2 sm:mb-3">
//                   <Icon
//                     name="book-open"
//                     className="w-3 h-3 sm:w-4 sm:h-4 text-[#C9A84C]"
//                   />
//                   <span className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase font-semibold">
//                     Blog
//                   </span>
//                 </div>
//                 <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1 sm:mb-2">
//                   {pageTitle}
//                 </h1>
//                 <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-2xl">
//                   {pageSubTitle}
//                 </p>
//               </div>
//             </div>
//           ) : (
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-6 sm:p-8 md:p-10 text-center">
//               <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
//                 <Icon
//                   name="book-open"
//                   className="w-3 h-3 sm:w-4 sm:h-4 text-[#C9A84C]"
//                 />
//                 <span className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase font-semibold">
//                   Blog
//                 </span>
//               </div>
//               <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
//                 {pageTitle}
//               </h1>
//               <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto">
//                 {pageSubTitle}
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Blog Content - Mobile Responsive Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//           {/* Blog List - Left Side */}
//           <div className="lg:col-span-1 order-2 lg:order-1">
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5">
//               <h3 className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase font-semibold mb-3 sm:mb-4 px-1">
//                 All Posts ({blogItems.length})
//               </h3>
//               <div className="space-y-2 sm:space-y-3">
//                 {blogItems.map((item, index) => (
//                   <button
//                     key={item.id || index}
//                     onClick={() => setSelectedBlog(index)}
//                     className={`w-full text-left p-2.5 sm:p-3 rounded-lg transition-all ${
//                       selectedBlog === index
//                         ? "bg-[#C9A84C]/10 border border-[#C9A84C]/30"
//                         : "bg-[#161616] border border-[#262626] hover:border-[#C9A84C]/20"
//                     }`}
//                   >
//                     <div className="flex items-center gap-2.5 sm:gap-3">
//                       {item.item_image && !imageErrors[item.id] ? (
//                         <img
//                           src={getImageUrl(item.item_image)}
//                           alt={item.item_title}
//                           className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover flex-shrink-0"
//                           onError={() => handleImageError(item.id)}
//                           loading="lazy"
//                         />
//                       ) : (
//                         <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#161616] border border-[#262626] rounded-lg flex items-center justify-center flex-shrink-0">
//                           <Icon
//                             name="image"
//                             className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
//                           />
//                         </div>
//                       )}
//                       <div className="flex-1 min-w-0">
//                         <h4
//                           className={`text-xs sm:text-sm font-semibold truncate ${
//                             selectedBlog === index
//                               ? "text-[#C9A84C]"
//                               : "text-white"
//                           }`}
//                         >
//                           {item.item_title || "Blog Post"}
//                         </h4>
//                         {item.item_subtitle && (
//                           <p className="text-gray-500 text-[9px] sm:text-[10px] truncate">
//                             {item.item_subtitle}
//                           </p>
//                         )}
//                       </div>
//                       {selectedBlog === index && (
//                         <Icon
//                           name="check"
//                           className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C] flex-shrink-0"
//                         />
//                       )}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Blog Details - Right Side */}
//           <div className="lg:col-span-2 order-1 lg:order-2">
//             {selectedBlogData ? (
//               <FadeIn key={selectedBlog}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all">
//                   {/* Blog Image */}
//                   {selectedBlogData.item_image &&
//                     !imageErrors[selectedBlogData.id] && (
//                       <div className="relative w-full h-48 xs:h-56 sm:h-64 md:h-72">
//                         <img
//                           src={getImageUrl(selectedBlogData.item_image)}
//                           alt={selectedBlogData.item_title}
//                           className="w-full h-full object-cover"
//                           onError={() => handleImageError(selectedBlogData.id)}
//                           loading="lazy"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-50" />
//                       </div>
//                     )}

//                   {/* Blog Content */}
//                   <div className="p-4 sm:p-5 md:p-6 lg:p-8">
//                     {/* Meta Info */}
//                     <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
//                       {selectedBlogData.item_subtitle && (
//                         <span className="bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs font-semibold">
//                           {selectedBlogData.item_subtitle}
//                         </span>
//                       )}
//                       <span className="text-gray-500 text-[9px] xs:text-[10px] sm:text-xs">
//                         {formatDate(selectedBlogData.created_at)}
//                       </span>
//                     </div>

//                     {/* Title */}
//                     <h2 className="text-white font-bold text-lg xs:text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4">
//                       {selectedBlogData.item_title || "Blog Post"}
//                     </h2>

//                     {/* Content */}
//                     <div className="text-gray-300 text-xs sm:text-sm leading-relaxed prose prose-invert max-w-none">
//                       <div
//                         dangerouslySetInnerHTML={{
//                           __html:
//                             selectedBlogData.item_content ||
//                             "<p>No content available for this post.</p>",
//                         }}
//                       />
//                     </div>

//                     {/* Share Section */}
//                     <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#262626]">
//                       <p className="text-gray-400 text-[10px] xs:text-xs mb-2 sm:mb-3">
//                         Share this post:
//                       </p>
//                       <div className="flex flex-wrap gap-2">
//                         {[
//                           {
//                             name: "Facebook",
//                             icon: "facebook",
//                             color: "#1877F2",
//                           },
//                           {
//                             name: "Twitter",
//                             icon: "twitter",
//                             color: "#1DA1F2",
//                           },
//                           {
//                             name: "LinkedIn",
//                             icon: "linkedin",
//                             color: "#0A66C2",
//                           },
//                           {
//                             name: "WhatsApp",
//                             icon: "whatsapp",
//                             color: "#25D366",
//                           },
//                         ].map((social) => (
//                           <button
//                             key={social.name}
//                             onClick={() => {
//                               const url = encodeURIComponent(
//                                 window.location.href,
//                               );
//                               const text = encodeURIComponent(
//                                 selectedBlogData.item_title ||
//                                   "Check out this blog post",
//                               );
//                               let shareUrl = "";
//                               switch (social.name) {
//                                 case "Facebook":
//                                   shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
//                                   break;
//                                 case "Twitter":
//                                   shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
//                                   break;
//                                 case "LinkedIn":
//                                   shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
//                                   break;
//                                 case "WhatsApp":
//                                   shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
//                                   break;
//                                 default:
//                                   return;
//                               }
//                               window.open(
//                                 shareUrl,
//                                 "_blank",
//                                 "width=600,height=400",
//                               );
//                             }}
//                             className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] border border-[#262626] rounded-lg flex items-center justify-center hover:border-[#C9A84C]/40 transition-all hover:scale-110"
//                             aria-label={`Share on ${social.name}`}
//                           >
//                             <Icon
//                               name={social.icon}
//                               className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                               style={{ color: social.color }}
//                             />
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </FadeIn>
//             ) : (
//               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-8 sm:p-10 md:p-12 text-center">
//                 <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#161616] border border-[#262626] rounded-2xl flex items-center justify-center mx-auto mb-4">
//                   <Icon
//                     name="book-open"
//                     className="w-8 h-8 sm:w-10 sm:h-10 text-[#C9A84C]"
//                   />
//                 </div>
//                 <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2">
//                   Select a Blog Post
//                 </h3>
//                 <p className="text-gray-400 text-xs sm:text-sm">
//                   Choose a post from the list to read more.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* CTA Section */}
//         <FadeIn delay={700}>
//           <div className="mt-8 sm:mt-10 md:mt-12 bg-gradient-to-br from-[#0A0A0A] to-[#111111] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
//             <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
//               <Icon
//                 name="mail"
//                 className="w-3 h-3 sm:w-4 sm:h-4 text-[#C9A84C]"
//               />
//               <span className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase font-semibold">
//                 Stay Updated
//               </span>
//             </div>

//             <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2">
//               Subscribe to Our Newsletter
//             </h3>
//             <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-5 max-w-md mx-auto">
//               Get the latest insights, tips, and industry news delivered to your
//               inbox.
//             </p>
//             <button
//               onClick={() => setPage("Contact")}
//               className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all text-xs sm:text-sm w-full sm:w-auto min-h-[44px] sm:min-h-[48px] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
//             >
//               Subscribe Now
//               <Icon name="arrow-right" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
//             </button>
//           </div>
//         </FadeIn>

//         {/* Bottom Decorative Dots */}
//         <div className="mt-8 sm:mt-10 flex justify-center gap-2">
//           {[...Array(5)].map((_, i) => (
//             <div
//               key={i}
//               className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse`}
//               style={{ animationDelay: `${i * 100}ms` }}
//             ></div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import FadeIn from "../components/FadeIn";
// import Icon from "../components/Icon";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const STORAGE_URL = "https://admin.softzs.org/storage";

// export default function BlogPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [blogData, setBlogData] = useState(null);
//   const [pageData, setPageData] = useState(null);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   // Fetch Blog data from API
//   useEffect(() => {
//     const fetchBlogData = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/page/blog-section`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Blog Data:", json.data);
//         setBlogData(json.data?.items || []);
//         setPageData(json.data || {});
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load blog data");
//         setBlogData([]);
//         setPageData({});
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBlogData();
//   }, []);

//   // Get image URL
//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith("http://") || path.startsWith("https://")) {
//       return path;
//     }
//     if (path.startsWith("uploads/")) {
//       return `${STORAGE_URL}/${path}`;
//     }
//     if (path.startsWith("storage/")) {
//       return `${STORAGE_URL}/${path}`;
//     }
//     return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
//   };

//   // Clean HTML content
//   const cleanDescription = (html) => {
//     if (!html) return "";
//     return html.replace(/<[^>]*>/g, "").trim();
//   };

//   // Get banner image URL
//   const bannerImage = pageData?.banner_image
//     ? getImageUrl(pageData.banner_image)
//     : null;

//   // Handle blog click - Navigate to blog details
//   const handleBlogClick = (blog) => {
//     navigate("/blog-details", { state: { blog: blog } });
//   };

//   // Loading state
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

//   // Error state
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

//   const blogs = blogData || [];
//   const pageTitle = pageData?.title || "Our Blog";
//   const pageSubTitle =
//     pageData?.sub_title || "Insights, Tips, and Industry News";

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header with Banner */}
//         {bannerImage ? (
//           <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 min-h-[100px] sm:min-h-[250px] md:min-h-[200px]">
//             <img
//               src={bannerImage}
//               alt={pageTitle}
//               className="w-full h-full object-cover"
//               onError={(e) => {
//                 e.target.style.display = "none";
//               }}
//               loading="lazy"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/50 to-[#000000]/30 flex flex-col items-center justify-center text-center p-4 sm:p-6">
//               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//                 {pageData?.sub_title || "Insights & Tips"}
//               </p>
//               <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
//                 {pageTitle}
//               </h1>
//               <p className="text-gray-300 text-xs sm:text-sm max-w-2xl">
//                 {pageSubTitle}
//               </p>
//             </div>
//           </div>
//         ) : (
//           <div className="text-center mb-8 sm:mb-10 md:mb-12">
//             <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//               {pageData?.sub_title || "Insights & Tips"}
//             </p>
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
//               {pageTitle}
//             </h1>
//             <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
//               {pageSubTitle}
//             </p>
//           </div>
//         )}

//         {/* Blog Grid - Similar to Products Page */}
//         {blogs.length === 0 ? (
//           <div className="text-center py-12 sm:py-16">
//             <div className="text-5xl sm:text-6xl mb-4">📝</div>
//             <p className="text-gray-400 text-sm sm:text-base">
//               No blog posts available at the moment.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//             {blogs.map((blog, i) => (
//               <FadeIn key={blog.id || i} delay={(i % 3) * 80}>
//                 <div
//                   onClick={() => handleBlogClick(blog)}
//                   className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group cursor-pointer h-full flex flex-col"
//                 >
//                   {/* Blog Image */}
//                   <div className="w-full h-40 sm:h-48 md:h-52 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden">
//                     {blog.item_image ? (
//                       <img
//                         src={getImageUrl(blog.item_image)}
//                         alt={blog.item_title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
//                         📰
//                       </div>
//                     )}
//                   </div>

//                   {/* Title */}
//                   <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1 group-hover:text-[#C9A84C] transition-colors">
//                     {blog.item_title || "Blog Post"}
//                   </h3>

//                   {/* Category/Subtitle Badge */}
//                   {blog.item_subtitle && (
//                     <p className="text-[#C9A84C] text-[10px] sm:text-xs mb-2 sm:mb-3 font-semibold">
//                       {blog.item_subtitle}
//                     </p>
//                   )}

//                   {/* Description */}
//                   <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1 line-clamp-3">
//                     {cleanDescription(blog.item_content) ||
//                       "No description available"}
//                   </p>

//                   {/* Read More Button */}
//                   <div className="flex gap-2 mt-auto">
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleBlogClick(blog);
//                       }}
//                       className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
//                     >
//                       Read More →
//                     </button>
//                   </div>
//                 </div>
//               </FadeIn>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import FadeIn from "../components/FadeIn";
// import Icon from "../components/Icon";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const STORAGE_URL = "https://admin.softzs.org/storage";

// export default function BlogPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [blogData, setBlogData] = useState(null);
//   const [pageData, setPageData] = useState(null);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   // Fetch Blog data from API
//   useEffect(() => {
//     const fetchBlogData = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/page/blog-section`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Blog Data:", json.data);
//         setBlogData(json.data?.items || []);
//         setPageData(json.data || {});
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load blog data");
//         setBlogData([]);
//         setPageData({});
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBlogData();
//   }, []);

//   // Get image URL
//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith("http://") || path.startsWith("https://")) {
//       return path;
//     }
//     if (path.startsWith("uploads/")) {
//       return `${STORAGE_URL}/${path}`;
//     }
//     if (path.startsWith("storage/")) {
//       return `${STORAGE_URL}/${path}`;
//     }
//     return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
//   };

//   // Clean HTML content
//   const cleanDescription = (html) => {
//     if (!html) return "";
//     return html.replace(/<[^>]*>/g, "").trim();
//   };

//   // Get banner image URL
//   const bannerImage = pageData?.banner_image
//     ? getImageUrl(pageData.banner_image)
//     : null;

//   // Handle blog click - Navigate to blog details
//   const handleBlogClick = (blog) => {
//     navigate("/blog-details", { state: { blog: blog } });
//   };

//   // Loading state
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

//   // Error state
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

//   const blogs = blogData || [];
//   const pageTitle = pageData?.title || "Our Blog";
//   const pageSubTitle =
//     pageData?.sub_title || "Insights, Tips, and Industry News";

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header with Banner - Reduced Height */}
//         {bannerImage ? (
//           <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 h-[120px] xs:h-[140px] sm:h-[160px] md:h-[180px] lg:h-[200px]">
//             <img
//               src={bannerImage}
//               alt={pageTitle}
//               className="w-full h-full object-cover"
//               onError={(e) => {
//                 e.target.style.display = "none";
//               }}
//               loading="lazy"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/50 to-[#000000]/30 flex flex-col items-center justify-center text-center p-3 sm:p-4 md:p-6">
//               <p className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-1 sm:mb-2">
//                 {pageData?.sub_title || "Insights & Tips"}
//               </p>
//               <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-1 sm:mb-2">
//                 {pageTitle}
//               </h1>
//               <p className="text-gray-300 text-[10px] xs:text-xs sm:text-sm max-w-2xl hidden xs:block">
//                 {pageSubTitle}
//               </p>
//             </div>
//           </div>
//         ) : (
//           <div className="text-center mb-8 sm:mb-10 md:mb-12">
//             <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//               {pageData?.sub_title || "Insights & Tips"}
//             </p>
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
//               {pageTitle}
//             </h1>
//             <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
//               {pageSubTitle}
//             </p>
//           </div>
//         )}

//         {/* Blog Grid - Similar to Products Page */}
//         {blogs.length === 0 ? (
//           <div className="text-center py-12 sm:py-16">
//             <div className="text-5xl sm:text-6xl mb-4">📝</div>
//             <p className="text-gray-400 text-sm sm:text-base">
//               No blog posts available at the moment.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//             {blogs.map((blog, i) => (
//               <FadeIn key={blog.id || i} delay={(i % 3) * 80}>
//                 <div
//                   onClick={() => handleBlogClick(blog)}
//                   className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group cursor-pointer h-full flex flex-col"
//                 >
//                   {/* Blog Image */}
//                   <div className="w-full h-40 sm:h-48 md:h-52 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden">
//                     {blog.item_image ? (
//                       <img
//                         src={getImageUrl(blog.item_image)}
//                         alt={blog.item_title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
//                         📰
//                       </div>
//                     )}
//                   </div>

//                   {/* Title */}
//                   <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1 group-hover:text-[#C9A84C] transition-colors">
//                     {blog.item_title || "Blog Post"}
//                   </h3>

//                   {/* Category/Subtitle Badge */}
//                   {blog.item_subtitle && (
//                     <p className="text-[#C9A84C] text-[10px] sm:text-xs mb-2 sm:mb-3 font-semibold">
//                       {blog.item_subtitle}
//                     </p>
//                   )}

//                   {/* Description */}
//                   <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1 line-clamp-3">
//                     {cleanDescription(blog.item_content) ||
//                       "No description available"}
//                   </p>

//                   {/* Read More Button */}
//                   <div className="flex gap-2 mt-auto">
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleBlogClick(blog);
//                       }}
//                       className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
//                     >
//                       Read More →
//                     </button>
//                   </div>
//                 </div>
//               </FadeIn>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";
const STORAGE_URL = "https://admin.softzs.org/storage";

export default function BlogPage({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState(null);
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Search and Pagination States
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Fetch Blog data from API
  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/page/blog-section`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Blog Data:", json.data);
        setBlogData(json.data?.items || []);
        setPageData(json.data || {});
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load blog data");
        setBlogData([]);
        setPageData({});
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, []);

  // Get image URL
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    if (path.startsWith("uploads/")) {
      return `${STORAGE_URL}/${path}`;
    }
    if (path.startsWith("storage/")) {
      return `${STORAGE_URL}/${path}`;
    }
    return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
  };

  // Clean HTML content
  const cleanDescription = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").trim();
  };

  // Get banner image URL
  const bannerImage = pageData?.banner_image
    ? getImageUrl(pageData.banner_image)
    : null;

  // Handle blog click - Navigate to blog details
  const handleBlogClick = (blog) => {
    navigate("/blog-details", { state: { blog: blog } });
  };

  // Filter blogs based on search
  const filteredBlogs = (blogData || []).filter((blog) => {
    const searchTerm = search.toLowerCase();
    return (
      blog.item_title?.toLowerCase().includes(searchTerm) ||
      blog.item_subtitle?.toLowerCase().includes(searchTerm) ||
      cleanDescription(blog.item_content)?.toLowerCase().includes(searchTerm)
    );
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Loading state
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

  // Error state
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

  const blogs = blogData || [];
  const pageTitle = pageData?.title || "Our Blog";
  const pageSubTitle =
    pageData?.sub_title || "Insights, Tips, and Industry News";

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Banner - Reduced Height */}
        {bannerImage ? (
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 h-[120px] xs:h-[140px] sm:h-[200px] md:h-[240px] lg:h-[300px]">
            <img
              src={bannerImage}
              alt={pageTitle}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/50 to-[#000000]/30 flex flex-col items-center justify-center text-center p-3 sm:p-4 md:p-6">
              <p className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-1 sm:mb-2">
                {pageData?.sub_title || "Insights & Tips"}
              </p>
              <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-1 sm:mb-2">
                {pageTitle}
              </h1>
              <p className="text-gray-300 text-[10px] xs:text-xs sm:text-sm max-w-2xl hidden xs:block">
                {pageSubTitle}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
              {pageData?.sub_title || "Insights & Tips"}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
              {pageTitle}
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm px-4">
              {pageSubTitle}
            </p>
          </div>
        )}

        {/* Search Bar - Like Products Page */}
        <div className="max-w-md mx-auto mb-8 sm:mb-10">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search blog posts by title, category, or content..."
              className="w-full px-4 sm:px-5 py-2.5 sm:py-3 pl-10 sm:pl-12 bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[44px] sm:min-h-[48px]"
            />
            <Icon
              name="search"
              className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2"
            />
            {search && (
              <button
                onClick={() => {
                  setSearch("");
                  setCurrentPage(1);
                }}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                <Icon name="x" className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}
          </div>
          {search && (
            <p className="text-gray-500 text-[10px] sm:text-xs mt-2 text-center">
              Found {filteredBlogs.length} blog post
              {filteredBlogs.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Blog Grid */}
        {currentBlogs.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="text-5xl sm:text-6xl mb-4">🔍</div>
            <p className="text-gray-400 text-sm sm:text-base">
              No blog posts found matching your search.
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
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {currentBlogs.map((blog, i) => (
                <FadeIn key={blog.id || i} delay={(i % 3) * 80}>
                  <div
                    onClick={() => handleBlogClick(blog)}
                    className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#C9A84C]/25 hover:-translate-y-1 transition-all group cursor-pointer h-full flex flex-col"
                  >
                    {/* Blog Image */}
                    <div className="w-full h-40 sm:h-48 md:h-52 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden">
                      {blog.item_image ? (
                        <img
                          src={getImageUrl(blog.item_image)}
                          alt={blog.item_title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl text-gray-600">
                          📰
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-0.5 sm:mb-1 group-hover:text-[#C9A84C] transition-colors line-clamp-2">
                      {blog.item_title || "Blog Post"}
                    </h3>

                    {/* Category/Subtitle Badge */}
                    {blog.item_subtitle && (
                      <p className="text-[#C9A84C] text-[10px] sm:text-xs mb-2 sm:mb-3 font-semibold truncate">
                        {blog.item_subtitle}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 flex-1 line-clamp-3">
                      {cleanDescription(blog.item_content) ||
                        "No description available"}
                    </p>

                    {/* Read More Button */}
                    <div className="flex gap-2 mt-auto">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBlogClick(blog);
                        }}
                        className="flex-1 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-[10px] sm:text-xs font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Read More →
                      </button>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Pagination - Like Products Page */}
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
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next →
                </button>
              </div>
            )}

            {/* Showing results info */}
            {filteredBlogs.length > 0 && (
              <p className="text-center text-gray-500 text-[10px] sm:text-xs mt-4">
                Showing {startIndex + 1} -{" "}
                {Math.min(startIndex + itemsPerPage, filteredBlogs.length)} of{" "}
                {filteredBlogs.length} posts
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
