// import { useState, useEffect } from "react";
// import FadeIn from "../FadeIn";
// import Icon from "../common/Icon";
// import SectionHeader from "../common/SectionHeader";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const STORAGE_URL = "https://admin.softzs.org/storage";

// export default function TestimonialsSection() {
//   const [loading, setLoading] = useState(true);
//   const [testimonialsData, setTestimonialsData] = useState(null);
//   const [error, setError] = useState(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);
//   const [imageErrors, setImageErrors] = useState({});

//   // Fallback testimonials (if API fails)
//   const fallbackTestimonials = [
//     {
//       id: 1,
//       name: "John Doe",
//       country: "USA",
//       company: "Global Trade Co.",
//       text: "SoftZS has been an incredible partner for our import needs. Their team is professional, responsive, and always delivers on time.",
//       rating: 5,
//     },
//     {
//       id: 2,
//       name: "Sarah Ahmed",
//       country: "UAE",
//       company: "Dubai Logistics",
//       text: "The best export facilitation service in Bangladesh. They handled everything from sourcing to shipping with complete transparency.",
//       rating: 5,
//     },
//     {
//       id: 3,
//       name: "Michael Chen",
//       country: "Singapore",
//       company: "Asia Pacific Trading",
//       text: "Working with SoftZS has been a game-changer for our business. Their expertise in customs clearance saved us time and money.",
//       rating: 5,
//     },
//   ];

//   // Get image URL - FIXED
//   const getImageUrl = (path) => {
//     if (!path) return null;

//     // If it's already a full URL
//     if (path.startsWith("http://") || path.startsWith("https://")) {
//       return path;
//     }

//     // If it starts with testimonial/
//     if (path.startsWith("testimonial/")) {
//       return `${STORAGE_URL}/${path}`;
//     }

//     // If it starts with uploads/
//     if (path.startsWith("uploads/")) {
//       return `${API_BASE_URL}/${path}`;
//     }

//     // If it starts with storage/
//     if (path.startsWith("storage/")) {
//       return `${API_BASE_URL}/${path}`;
//     }

//     // Default: prepend storage
//     return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
//   };

//   // Handle image error
//   const handleImageError = (id) => {
//     setImageErrors((prev) => ({ ...prev, [id]: true }));
//   };

//   // Generate a consistent color based on name
//   const getAvatarColor = (name) => {
//     const colors = [
//       "from-blue-500/30 to-blue-600/10 border-blue-400/40 text-blue-400",
//       "from-green-500/30 to-green-600/10 border-green-400/40 text-green-400",
//       "from-purple-500/30 to-purple-600/10 border-purple-400/40 text-purple-400",
//       "from-pink-500/30 to-pink-600/10 border-pink-400/40 text-pink-400",
//       "from-orange-500/30 to-orange-600/10 border-orange-400/40 text-orange-400",
//       "from-teal-500/30 to-teal-600/10 border-teal-400/40 text-teal-400",
//       "from-red-500/30 to-red-600/10 border-red-400/40 text-red-400",
//       "from-indigo-500/30 to-indigo-600/10 border-indigo-400/40 text-indigo-400",
//     ];

//     let hash = 0;
//     for (let i = 0; i < name.length; i++) {
//       hash = name.charCodeAt(i) + ((hash << 5) - hash);
//     }
//     const index = Math.abs(hash) % colors.length;
//     return colors[index];
//   };

//   // Get initials from name
//   const getInitials = (name) => {
//     if (!name) return "C";
//     const parts = name.trim().split(" ");
//     if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
//     return (
//       parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
//     ).toUpperCase();
//   };

//   // Fetch Testimonials data from API
//   useEffect(() => {
//     const fetchTestimonials = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/page/testimonials`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         console.log("Testimonials Data:", json.data);
//         setTestimonialsData(json.data);
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load testimonials");
//         setTestimonialsData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTestimonials();
//   }, []);

//   // Clean HTML content
//   const cleanContent = (html) => {
//     if (!html) return "";
//     return html.replace(/<[^>]*>/g, "").trim();
//   };

//   // Convert API data to testimonials format
//   const getTestimonials = () => {
//     if (
//       testimonialsData &&
//       testimonialsData.testimonials &&
//       testimonialsData.testimonials.length > 0
//     ) {
//       return testimonialsData.testimonials.map((item) => {
//         const name = item.name?.trim() || "Client";
//         let text = "";
//         if (item.review) {
//           text = cleanContent(item.review);
//         }
//         if (!text) {
//           text = "Excellent service! Highly recommended.";
//         }
//         const rating = item.rating ? parseInt(item.rating) : 5;
//         const designation = item.designation || "";
//         const company = item.company || "";

//         // Get image URL
//         let imageUrl = null;
//         if (item.image) {
//           imageUrl = getImageUrl(item.image);
//           console.log(`Image URL for ${name}:`, imageUrl);
//         }

//         return {
//           id: item.id,
//           name: name,
//           designation: designation,
//           company: company,
//           text: text,
//           rating: rating,
//           image: imageUrl,
//         };
//       });
//     }
//     return fallbackTestimonials;
//   };

//   // Determine which testimonials to use
//   const testimonials = loading ? fallbackTestimonials : getTestimonials();

//   // Get page data
//   const pageTitle = testimonialsData?.title || "Client Testimonials";
//   const pageSubTitle = testimonialsData?.sub_title || "What Our Clients Say";
//   const pageBadge = testimonialsData?.btn_title || "Client Stories";

//   // Navigation functions - Mobile responsive
//   const getVisibleCount = () => {
//     if (typeof window === "undefined") return 3;
//     if (window.innerWidth < 640) return 1;
//     if (window.innerWidth < 1024) return 2;
//     return 3;
//   };

//   const nextSlide = () => {
//     const total = testimonials.length;
//     const visible = getVisibleCount();
//     const maxIndex = Math.max(0, total - visible);
//     setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     const total = testimonials.length;
//     const visible = getVisibleCount();
//     const maxIndex = Math.max(0, total - visible);
//     setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
//   };

//   // Get visible testimonials based on screen size
//   const getVisibleTestimonials = () => {
//     const total = testimonials.length;
//     const visible = getVisibleCount();

//     if (total <= visible) {
//       return testimonials;
//     }

//     const start = currentIndex;
//     const end = Math.min(start + visible, total);
//     const result = [];

//     for (let i = start; i < end; i++) {
//       result.push(testimonials[i]);
//     }

//     while (result.length < visible) {
//       const padIndex = result.length % total;
//       result.push(testimonials[padIndex]);
//     }

//     return result;
//   };

//   const visibleTestimonials = getVisibleTestimonials();
//   const totalSlides = Math.max(1, testimonials.length - getVisibleCount() + 1);

//   // Auto-play slider
//   useEffect(() => {
//     if (
//       !isAutoPlaying ||
//       !testimonials ||
//       testimonials.length <= getVisibleCount()
//     )
//       return;

//     const interval = setInterval(() => {
//       nextSlide();
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [isAutoPlaying, currentIndex, testimonials]);

//   // Loading state
//   if (loading) {
//     return (
//       <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
//             <p className="text-gray-400">Loading testimonials...</p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   // If no testimonials, don't render the section
//   if (!testimonials || testimonials.length === 0) {
//     return null;
//   }

//   // Render stars based on rating
//   const renderStars = (rating) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 !== 0;

//     for (let i = 0; i < fullStars; i++) {
//       stars.push(
//         <Icon
//           key={`full-${i}`}
//           name="star"
//           className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
//         />,
//       );
//     }

//     if (hasHalfStar) {
//       stars.push(
//         <Icon
//           key="half"
//           name="star-half"
//           className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
//         />,
//       );
//     }

//     const remaining = 5 - stars.length;
//     for (let i = 0; i < remaining; i++) {
//       stars.push(
//         <Icon
//           key={`empty-${i}`}
//           name="star"
//           className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 text-[#262626]"
//         />,
//       );
//     }

//     return stars;
//   };

//   return (
//     <section className="py-10 sm:py-14 md:py-20 lg:py-24 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
//         <SectionHeader
//           badge={pageBadge}
//           title={pageTitle}
//           subtitle={pageSubTitle}
//           className="mb-6 sm:mb-8 md:mb-10 lg:mb-14"
//         />

//         <div className="relative">
//           {/* Slider Container */}
//           <div className="overflow-hidden">
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6 transition-all duration-500 ease-in-out">
//               {visibleTestimonials.map((t, i) => {
//                 const avatarColor = getAvatarColor(t.name);
//                 const initials = getInitials(t.name);
//                 const showImage = t.image && !imageErrors[t.id];

//                 return (
//                   <FadeIn key={`${t.id}-${i}`} delay={i * 100}>
//                     <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 hover:border-[#C9A84C]/30 transition-all duration-300 h-full flex flex-col hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C9A84C]/5 group">
//                       {/* Stars */}
//                       <div className="flex gap-0.5 sm:gap-1 mb-2 sm:mb-3 md:mb-4">
//                         {renderStars(t.rating || 5)}
//                       </div>

//                       {/* Review Text */}
//                       <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 md:mb-5 lg:mb-6 italic flex-1 line-clamp-4 group-hover:text-gray-200 transition-colors">
//                         "{t.text}"
//                       </p>

//                       {/* User Info with Image */}
//                       <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 pt-3 sm:pt-4 md:pt-5 border-t border-[#1A1A1A] group-hover:border-[#C9A84C]/20 transition-colors">
//                         {/* Image or Avatar */}
//                         {showImage ? (
//                           <div className="relative flex-shrink-0">
//                             <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden border-2 border-[#C9A84C]/30 group-hover:border-[#C9A84C]/60 transition-all duration-300 shadow-lg shadow-[#C9A84C]/10">
//                               <img
//                                 src={t.image}
//                                 alt={t.name}
//                                 className="w-full h-full object-cover"
//                                 onError={() => {
//                                   console.error(
//                                     `Failed to load image for ${t.name}:`,
//                                     t.image,
//                                   );
//                                   handleImageError(t.id);
//                                 }}
//                                 onLoad={() => {
//                                   console.log(
//                                     `Image loaded successfully for ${t.name}`,
//                                   );
//                                 }}
//                                 loading="lazy"
//                               />
//                             </div>
//                             {/* Decorative ring - hidden on very small screens */}
//                             <div className="hidden xs:block absolute -inset-0.5 rounded-full border-2 border-[#C9A84C]/10 group-hover:border-[#C9A84C]/30 transition-all duration-300 animate-pulse-slow" />
//                           </div>
//                         ) : (
//                           <div
//                             className={`w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${avatarColor} rounded-full flex items-center justify-center font-bold text-sm xs:text-base sm:text-lg flex-shrink-0 border-2 shadow-lg transition-all duration-300 group-hover:scale-105`}
//                           >
//                             {initials}
//                           </div>
//                         )}

//                         <div className="flex-1 min-w-0">
//                           <div className="text-white font-semibold text-xs sm:text-sm md:text-base truncate group-hover:text-[#C9A84C] transition-colors duration-300">
//                             {t.name}
//                           </div>
//                           {(t.designation || t.company) && (
//                             <div className="text-gray-400 text-[9px] xs:text-[10px] sm:text-xs truncate">
//                               {t.designation && t.designation}
//                               {t.designation && t.company && " at "}
//                               {t.company && t.company}
//                             </div>
//                           )}
//                         </div>

//                         {/* Quote icon - hidden on very small screens */}
//                         <div className="hidden xs:block text-[#C9A84C]/10 group-hover:text-[#C9A84C]/20 transition-colors duration-300">
//                           <Icon
//                             name="quote"
//                             className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   </FadeIn>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Navigation Buttons - Only show if more than visible count */}
//           {testimonials.length > getVisibleCount() && (
//             <>
//               <button
//                 onClick={() => {
//                   prevSlide();
//                   setIsAutoPlaying(false);
//                 }}
//                 className="absolute -left-1 sm:-left-3 md:-left-4 top-1/2 -translate-y-1/2 bg-[#0A0A0A] border border-[#262626] hover:border-[#C9A84C]/50 rounded-full p-1.5 sm:p-2 md:p-3 text-gray-400 hover:text-white transition-all z-10 hover:scale-110 hover:shadow-lg hover:shadow-[#C9A84C]/10"
//                 aria-label="Previous testimonials"
//               >
//                 <Icon
//                   name="chevron-left"
//                   className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5"
//                 />
//               </button>

//               <button
//                 onClick={() => {
//                   nextSlide();
//                   setIsAutoPlaying(false);
//                 }}
//                 className="absolute -right-1 sm:-right-3 md:-right-4 top-1/2 -translate-y-1/2 bg-[#0A0A0A] border border-[#262626] hover:border-[#C9A84C]/50 rounded-full p-1.5 sm:p-2 md:p-3 text-gray-400 hover:text-white transition-all z-10 hover:scale-110 hover:shadow-lg hover:shadow-[#C9A84C]/10"
//                 aria-label="Next testimonials"
//               >
//                 <Icon
//                   name="chevron-right"
//                   className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5"
//                 />
//               </button>

//               {/* Dot Indicators */}
//               <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-5 md:mt-6 lg:mt-8">
//                 {Array.from({ length: totalSlides }).map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => {
//                       setCurrentIndex(index);
//                       setIsAutoPlaying(false);
//                     }}
//                     className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
//                       currentIndex === index
//                         ? "w-6 sm:w-8 bg-[#C9A84C] shadow-lg shadow-[#C9A84C]/30"
//                         : "w-1.5 sm:w-2 bg-[#262626] hover:bg-[#C9A84C]/50"
//                     }`}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Add custom CSS for pulse animation */}
//       <style jsx>{`
//         @keyframes pulse-slow {
//           0%,
//           100% {
//             opacity: 0.3;
//           }
//           50% {
//             opacity: 0.8;
//           }
//         }
//         .animate-pulse-slow {
//           animation: pulse-slow 3s ease-in-out infinite;
//         }
//       `}</style>
//     </section>
//   );
// }

import { useState, useEffect } from "react";
import FadeIn from "../FadeIn";
import Icon from "../common/Icon";
import SectionHeader from "../common/SectionHeader";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";
const STORAGE_URL = "https://admin.softzs.org/storage";

export default function TestimonialsSection() {
  const [loading, setLoading] = useState(true);
  const [testimonialsData, setTestimonialsData] = useState(null);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  // Fallback testimonials (if API fails)
  const fallbackTestimonials = [
    {
      id: 1,
      name: "John Doe",
      country: "USA",
      company: "Global Trade Co.",
      text: "SoftZS has been an incredible partner for our import needs. Their team is professional, responsive, and always delivers on time.",
      rating: 5,
    },
    {
      id: 2,
      name: "Sarah Ahmed",
      country: "UAE",
      company: "Dubai Logistics",
      text: "The best export facilitation service in Bangladesh. They handled everything from sourcing to shipping with complete transparency.",
      rating: 5,
    },
    {
      id: 3,
      name: "Michael Chen",
      country: "Singapore",
      company: "Asia Pacific Trading",
      text: "Working with SoftZS has been a game-changer for our business. Their expertise in customs clearance saved us time and money.",
      rating: 5,
    },
  ];

  // Get image URL - FIXED
  const getImageUrl = (path) => {
    if (!path) return null;

    // If it's already a full URL
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }

    // Remove any leading slashes
    let cleanPath = path.replace(/^\/+/, "");

    // If the path already starts with storage/, remove it to avoid duplication
    if (cleanPath.startsWith("storage/")) {
      cleanPath = cleanPath.replace("storage/", "");
    }

    // If the path starts with uploads/, keep it as is
    // If the path starts with testimonial/, keep it as is
    // Otherwise, just use the path as is
    return `${STORAGE_URL}/${cleanPath}`;
  };

  // Handle image error
  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  // Generate a consistent color based on name
  const getAvatarColor = (name) => {
    const colors = [
      "from-blue-500/30 to-blue-600/10 border-blue-400/40 text-blue-400",
      "from-green-500/30 to-green-600/10 border-green-400/40 text-green-400",
      "from-purple-500/30 to-purple-600/10 border-purple-400/40 text-purple-400",
      "from-pink-500/30 to-pink-600/10 border-pink-400/40 text-pink-400",
      "from-orange-500/30 to-orange-600/10 border-orange-400/40 text-orange-400",
      "from-teal-500/30 to-teal-600/10 border-teal-400/40 text-teal-400",
      "from-red-500/30 to-red-600/10 border-red-400/40 text-red-400",
      "from-indigo-500/30 to-indigo-600/10 border-indigo-400/40 text-indigo-400",
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  // Get initials from name
  const getInitials = (name) => {
    if (!name) return "C";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (
      parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  };

  // Fetch Testimonials data from API
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/page/testimonials`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Testimonials Data:", json.data);
        setTestimonialsData(json.data);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load testimonials");
        setTestimonialsData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  // Clean HTML content
  const cleanContent = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").trim();
  };

  // Convert API data to testimonials format
  const getTestimonials = () => {
    if (
      testimonialsData &&
      testimonialsData.testimonials &&
      testimonialsData.testimonials.length > 0
    ) {
      return testimonialsData.testimonials.map((item) => {
        const name = item.name?.trim() || "Client";
        let text = "";
        if (item.review) {
          text = cleanContent(item.review);
        }
        if (!text) {
          text = "Excellent service! Highly recommended.";
        }
        const rating = item.rating ? parseInt(item.rating) : 5;
        const designation = item.designation || "";
        const company = item.company || "";

        // Get image URL
        let imageUrl = null;
        if (item.image) {
          imageUrl = getImageUrl(item.image);
          console.log(`Image URL for ${name}:`, imageUrl);
        }

        return {
          id: item.id,
          name: name,
          designation: designation,
          company: company,
          text: text,
          rating: rating,
          image: imageUrl,
        };
      });
    }
    return fallbackTestimonials;
  };

  // Determine which testimonials to use
  const testimonials = loading ? fallbackTestimonials : getTestimonials();

  // Get page data
  const pageTitle = testimonialsData?.title || "Client Testimonials";
  const pageSubTitle = testimonialsData?.sub_title || "What Our Clients Say";
  const pageBadge = testimonialsData?.btn_title || "Client Stories";

  // Navigation functions - Mobile responsive
  const getVisibleCount = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const nextSlide = () => {
    const total = testimonials.length;
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, total - visible);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    const total = testimonials.length;
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, total - visible);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Get visible testimonials based on screen size
  const getVisibleTestimonials = () => {
    const total = testimonials.length;
    const visible = getVisibleCount();

    if (total <= visible) {
      return testimonials;
    }

    const start = currentIndex;
    const end = Math.min(start + visible, total);
    const result = [];

    for (let i = start; i < end; i++) {
      result.push(testimonials[i]);
    }

    while (result.length < visible) {
      const padIndex = result.length % total;
      result.push(testimonials[padIndex]);
    }

    return result;
  };

  const visibleTestimonials = getVisibleTestimonials();
  const totalSlides = Math.max(1, testimonials.length - getVisibleCount() + 1);

  // Auto-play slider
  useEffect(() => {
    if (
      !isAutoPlaying ||
      !testimonials ||
      testimonials.length <= getVisibleCount()
    )
      return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex, testimonials]);

  // Loading state
  if (loading) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
            <p className="text-gray-400">Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  // If no testimonials, don't render the section
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  // Render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon
          key={`full-${i}`}
          name="star"
          className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
        />,
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Icon
          key="half"
          name="star-half"
          className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
        />,
      );
    }

    const remaining = 5 - stars.length;
    for (let i = 0; i < remaining; i++) {
      stars.push(
        <Icon
          key={`empty-${i}`}
          name="star"
          className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 text-[#262626]"
        />,
      );
    }

    return stars;
  };

  return (
    <section className="py-10 sm:py-14 md:py-20 lg:py-24 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          badge={pageBadge}
          title={pageTitle}
          subtitle={pageSubTitle}
          className="mb-6 sm:mb-8 md:mb-10 lg:mb-14"
        />

        <div className="relative">
          {/* Slider Container */}
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6 transition-all duration-500 ease-in-out">
              {visibleTestimonials.map((t, i) => {
                const avatarColor = getAvatarColor(t.name);
                const initials = getInitials(t.name);
                const showImage = t.image && !imageErrors[t.id];

                return (
                  <FadeIn key={`${t.id}-${i}`} delay={i * 100}>
                    <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 hover:border-[#C9A84C]/30 transition-all duration-300 h-full flex flex-col hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C9A84C]/5 group">
                      {/* Stars */}
                      <div className="flex gap-0.5 sm:gap-1 mb-2 sm:mb-3 md:mb-4">
                        {renderStars(t.rating || 5)}
                      </div>

                      {/* Review Text */}
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 md:mb-5 lg:mb-6 italic flex-1 line-clamp-4 group-hover:text-gray-200 transition-colors">
                        "{t.text}"
                      </p>

                      {/* User Info with Image */}
                      <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 pt-3 sm:pt-4 md:pt-5 border-t border-[#1A1A1A] group-hover:border-[#C9A84C]/20 transition-colors">
                        {/* Image or Avatar */}
                        {showImage ? (
                          <div className="relative flex-shrink-0">
                            <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden border-2 border-[#C9A84C]/30 group-hover:border-[#C9A84C]/60 transition-all duration-300 shadow-lg shadow-[#C9A84C]/10">
                              <img
                                src={t.image}
                                alt={t.name}
                                className="w-full h-full object-cover"
                                onError={() => {
                                  console.error(
                                    `Failed to load image for ${t.name}:`,
                                    t.image,
                                  );
                                  handleImageError(t.id);
                                }}
                                onLoad={() => {
                                  console.log(
                                    `Image loaded successfully for ${t.name}`,
                                  );
                                }}
                                loading="lazy"
                              />
                            </div>
                            {/* Decorative ring - hidden on very small screens */}
                            <div className="hidden xs:block absolute -inset-0.5 rounded-full border-2 border-[#C9A84C]/10 group-hover:border-[#C9A84C]/30 transition-all duration-300 animate-pulse-slow" />
                          </div>
                        ) : (
                          <div
                            className={`w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${avatarColor} rounded-full flex items-center justify-center font-bold text-sm xs:text-base sm:text-lg flex-shrink-0 border-2 shadow-lg transition-all duration-300 group-hover:scale-105`}
                          >
                            {initials}
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          <div className="text-white font-semibold text-xs sm:text-sm md:text-base truncate group-hover:text-[#C9A84C] transition-colors duration-300">
                            {t.name}
                          </div>
                          {(t.designation || t.company) && (
                            <div className="text-gray-400 text-[9px] xs:text-[10px] sm:text-xs truncate">
                              {t.designation && t.designation}
                              {t.designation && t.company && " at "}
                              {t.company && t.company}
                            </div>
                          )}
                        </div>

                        {/* Quote icon - hidden on very small screens */}
                        <div className="hidden xs:block text-[#C9A84C]/10 group-hover:text-[#C9A84C]/20 transition-colors duration-300">
                          <Icon
                            name="quote"
                            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8"
                          />
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons - Only show if more than visible count */}
          {testimonials.length > getVisibleCount() && (
            <>
              <button
                onClick={() => {
                  prevSlide();
                  setIsAutoPlaying(false);
                }}
                className="absolute -left-1 sm:-left-3 md:-left-4 top-1/2 -translate-y-1/2 bg-[#0A0A0A] border border-[#262626] hover:border-[#C9A84C]/50 rounded-full p-1.5 sm:p-2 md:p-3 text-gray-400 hover:text-white transition-all z-10 hover:scale-110 hover:shadow-lg hover:shadow-[#C9A84C]/10"
                aria-label="Previous testimonials"
              >
                <Icon
                  name="chevron-left"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5"
                />
              </button>

              <button
                onClick={() => {
                  nextSlide();
                  setIsAutoPlaying(false);
                }}
                className="absolute -right-1 sm:-right-3 md:-right-4 top-1/2 -translate-y-1/2 bg-[#0A0A0A] border border-[#262626] hover:border-[#C9A84C]/50 rounded-full p-1.5 sm:p-2 md:p-3 text-gray-400 hover:text-white transition-all z-10 hover:scale-110 hover:shadow-lg hover:shadow-[#C9A84C]/10"
                aria-label="Next testimonials"
              >
                <Icon
                  name="chevron-right"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5"
                />
              </button>

              {/* Dot Indicators */}
              <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-5 md:mt-6 lg:mt-8">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentIndex(index);
                      setIsAutoPlaying(false);
                    }}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? "w-6 sm:w-8 bg-[#C9A84C] shadow-lg shadow-[#C9A84C]/30"
                        : "w-1.5 sm:w-2 bg-[#262626] hover:bg-[#C9A84C]/50"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add custom CSS for pulse animation */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
