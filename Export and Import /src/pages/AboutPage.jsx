// import { useState, useEffect } from "react";
// import FadeIn from "../components/FadeIn";
// import AnimatedCounter from "../components/AnimatedCounter";
// import Icon from "../components/Icon";

// const API_BASE_URL = "https://admin.softzs.org/api/v1";
// const STORAGE_URL = "https://admin.softzs.org/storage/uploads";

// export default function AboutPage({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [aboutData, setAboutData] = useState(null);
//   const [teamData, setTeamData] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [aboutRes, teamRes] = await Promise.all([
//           fetch(`${API_BASE_URL}/page/about-section`),
//           fetch(`${API_BASE_URL}/page/team`),
//         ]);

//         if (!aboutRes.ok || !teamRes.ok) {
//           throw new Error("API response not ok");
//         }

//         const aboutJson = await aboutRes.json();
//         const teamJson = await teamRes.json();

//         setAboutData(aboutJson.data);
//         setTeamData(teamJson.data);
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load data");
//         setAboutData(null);
//         setTeamData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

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

//   const cleanDescription = (html) => {
//     if (!html) return "";
//     return html.replace(/<[^>]*>/g, "").trim();
//   };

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

//   if (error || !aboutData || !teamData) {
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

//   const about = aboutData?.about || {};
//   const certifications = about.certifications || [];
//   const statistics = about.statistics || [];

//   const teamCategories = teamData?.team_category || [];

//   let ceoData = null;
//   let founderData = null;

//   teamCategories.forEach((category) => {
//     const members = category.team_list || [];
//     members.forEach((member) => {
//       if (category.name?.toLowerCase().includes("ceo")) {
//         ceoData = member;
//       } else if (category.name?.toLowerCase().includes("founder")) {
//         founderData = member;
//       }
//     });
//   });

//   if (!ceoData && teamCategories.length > 0) {
//     const firstCategory = teamCategories[0];
//     if (firstCategory.team_list && firstCategory.team_list.length > 0) {
//       ceoData = firstCategory.team_list[0];
//     }
//   }

//   if (!founderData && teamCategories.length > 1) {
//     const secondCategory = teamCategories[1];
//     if (secondCategory.team_list && secondCategory.team_list.length > 0) {
//       founderData = secondCategory.team_list[0];
//     }
//   }

//   const storyParagraphs = about.description
//     ? about.description.split("\n\n").filter((p) => p.trim())
//     : [];

//   const statsData = statistics.map((stat) => ({
//     value: parseInt(stat.subtitle) || 0,
//     label: stat.title || "",
//   }));

//   // Get banner image URL
//   const bannerImage = aboutData?.banner_image
//     ? getImageUrl(aboutData.banner_image)
//     : null;
//   const hasButton = aboutData?.has_button === "1";
//   const btnTitle = aboutData?.btn_title || "Learn More";
//   const btnLink = aboutData?.btn_link || "#";

//   // Handle button click
//   const handleButtonClick = () => {
//     if (btnLink && btnLink !== "#") {
//       window.open(btnLink, "_blank");
//     } else {
//       setPage("Quote");
//     }
//   };

//   return (
//     <div className="min-h-screen pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
//         {/* Hero Section with Background Image */}
//         <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 lg:mb-14 min-h-[280px] sm:min-h-[320px] md:min-h-[400px] lg:min-h-[480px]">
//           {/* Background Image */}
//           {bannerImage && (
//             <div
//               className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//               style={{ backgroundImage: `url(${bannerImage})` }}
//             >
//               {/* Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/90 via-[#000000]/70 to-[#000000]/40" />
//             </div>
//           )}

//           {/* Fallback if no image */}
//           {!bannerImage && (
//             <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#161616] to-[#0A0A0A]" />
//           )}

//           {/* Content */}
//           <div className="relative z-10 h-full flex flex-col justify-center p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
//             <p className="text-[#C9A84C] text-[9px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">
//               {aboutData?.sub_title || "About Us"}
//             </p>

//             <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 sm:mb-3 md:mb-4 max-w-2xl leading-tight">
//               {aboutData?.title || "About Our Mission and Vision"}
//             </h1>

//             {storyParagraphs.length > 0 && (
//               <p className="text-gray-200 text-xs xs:text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-4 sm:mb-5 md:mb-6 line-clamp-3 sm:line-clamp-4">
//                 {cleanDescription(storyParagraphs[0])}
//               </p>
//             )}

//             {/* Button */}
//             {hasButton && (
//               <div className="flex flex-wrap gap-3">
//                 <button
//                   onClick={handleButtonClick}
//                   className="px-5 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
//                 >
//                   {btnTitle} →
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* CEO Section */}
//         {ceoData && (
//           <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//             <div className="order-2 md:order-1">
//               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
//                 Meet Our Founder
//               </p>

//               <div className="space-y-3 sm:space-y-4">
//                 <h2 className="text-white font-black text-xl sm:text-2xl md:text-3xl">
//                   {ceoData.name || ""}
//                 </h2>
//                 <p className="text-[#C9A84C] font-semibold text-sm sm:text-base">
//                   {ceoData.designation || ""}
//                 </p>
//                 <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md">
//                   {cleanDescription(ceoData.description) || ""}
//                 </p>
//                 <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
//                   {ceoData.experience && (
//                     <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-400">
//                       ⭐ {ceoData.experience}+ Years Experience
//                     </span>
//                   )}
//                   {ceoData.responsibility && (
//                     <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-400">
//                       🎯 {ceoData.responsibility}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="order-1 md:order-2 flex justify-center md:justify-end">
//               <div className="relative">
//                 <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-[#C9A84C]/20 via-[#C9A84C]/40 to-[#C9A84C]/20 rounded-2xl blur-sm" />

//                 <div className="relative w-40 h-40 xs:w-48 xs:h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 bg-gradient-to-br from-[#161616] to-[#0A0A0A] border-2 border-[#C9A84C]/30 rounded-2xl overflow-hidden flex items-center justify-center">
//                   {ceoData.profile_banner ? (
//                     <img
//                       src={getImageUrl(ceoData.profile_banner)}
//                       alt={ceoData.name || "CEO"}
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="text-center">
//                       <div className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl mb-2">
//                         👨‍💼
//                       </div>
//                       <p className="text-gray-500 text-[10px] sm:text-xs">
//                         {ceoData.name || "CEO"}
//                       </p>
//                     </div>
//                   )}

//                   <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 bg-[#C9A84C] text-black text-[8px] sm:text-[10px] font-black px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
//                     {ceoData.designation || "CEO"}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Founder Section */}
//         {founderData && (
//           <div className="mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//             <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
//               <span className="text-xl sm:text-2xl">👥</span>
//               <div>
//                 <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
//                   {teamData?.sub_title || "Our Team"}
//                 </p>
//                 <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl">
//                   {teamData?.title || "Meet Our Team"}
//                 </h3>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
//               <FadeIn delay={0}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all hover:-translate-y-1 group">
//                   <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
//                     <div className="relative w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#161616] to-[#0A0A0A] border border-[#C9A84C]/20 rounded-full overflow-hidden flex-shrink-0">
//                       {founderData.profile_banner ? (
//                         <img
//                           src={getImageUrl(founderData.profile_banner)}
//                           alt={founderData.name}
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <div className="w-full h-full flex items-center justify-center text-2xl sm:text-3xl md:text-4xl bg-[#161616] text-[#C9A84C] font-bold">
//                           {founderData.name?.[0] || "👤"}
//                         </div>
//                       )}
//                       <div className="absolute inset-0 rounded-full border-2 border-[#C9A84C]/20 group-hover:border-[#C9A84C]/50 transition-all" />
//                     </div>

//                     <div className="flex-1 min-w-0">
//                       <h4 className="text-white font-bold text-sm sm:text-base truncate">
//                         {founderData.name || ""}
//                       </h4>
//                       <p className="text-[#C9A84C] text-[10px] sm:text-xs font-semibold truncate">
//                         {founderData.designation || ""}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="space-y-1.5 sm:space-y-2">
//                     {founderData.experience && (
//                       <div className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-400">
//                         <span className="text-[#C9A84C]">📅</span>
//                         <span>{founderData.experience}+ Years Experience</span>
//                       </div>
//                     )}
//                     {founderData.responsibility && (
//                       <div className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-400">
//                         <span className="text-[#C9A84C]">🎯</span>
//                         <span>{founderData.responsibility}</span>
//                       </div>
//                     )}
//                     {founderData.description && (
//                       <p className="text-gray-500 text-[10px] sm:text-xs leading-relaxed mt-1 sm:mt-2">
//                         {cleanDescription(founderData.description).slice(
//                           0,
//                           120,
//                         )}
//                         {cleanDescription(founderData.description).length > 120
//                           ? "..."
//                           : ""}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </FadeIn>
//             </div>
//           </div>
//         )}

//         {/* Certifications Section */}
//         {certifications.length > 0 && (
//           <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//             <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
//               <span className="text-xl sm:text-2xl">📜</span>
//               <div>
//                 <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
//                   Certifications
//                 </p>
//                 <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl">
//                   Trade License & Certifications
//                 </h3>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
//               {certifications.map((cert, i) => (
//                 <FadeIn key={i} delay={i * 80}>
//                   <div className="bg-[#000000] border border-[#262626] rounded-xl overflow-hidden hover:border-[#C9A84C]/30 transition-all group">
//                     <div className="aspect-[4/3] bg-[#161616] flex items-center justify-center relative overflow-hidden">
//                       {cert.image ? (
//                         <img
//                           src={getImageUrl(cert.image)}
//                           alt={cert.title}
//                           className="w-full h-full object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform duration-300"
//                         />
//                       ) : (
//                         <div className="text-center text-gray-500">
//                           <div className="text-4xl sm:text-5xl mb-2">📄</div>
//                           <p className="text-xs">
//                             {cert.title || "Certificate"}
//                           </p>
//                         </div>
//                       )}
//                       <div className="absolute inset-0 bg-gradient-to-t from-[#C9A84C]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
//                     </div>
//                     <div className="p-3 sm:p-4">
//                       <h4 className="text-white font-semibold text-xs sm:text-sm">
//                         {cert.title || ""}
//                       </h4>
//                       <p className="text-gray-400 text-[10px] sm:text-xs">
//                         {cert.subtitle || ""}
//                       </p>
//                     </div>
//                   </div>
//                 </FadeIn>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Story & Why Choose Us */}
//         {storyParagraphs.length > 0 && (
//           <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//             <div>
//               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
//                 Our Story
//               </p>
//               <div className="space-y-3 sm:space-y-4 text-gray-300 leading-relaxed text-xs sm:text-sm">
//                 {storyParagraphs.slice(0, 3).map((paragraph, index) => (
//                   <p key={index}>{paragraph}</p>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
//                 Why Choose Us
//               </p>
//               <div className="space-y-2 sm:space-y-3">
//                 {[
//                   {
//                     icon: "shield",
//                     title: "Fully Licensed & Compliant",
//                     desc: "Registered trade company with all Bangladesh customs and trade licenses.",
//                   },
//                   {
//                     icon: "zap",
//                     title: "Fast 24h Turnaround",
//                     desc: "Most inquiries quoted within 24 hours. Express options available.",
//                   },
//                   {
//                     icon: "globe",
//                     title: "Global Network",
//                     desc: "Partnerships with DHL, FedEx, UPS, Aramex and 100+ freight operators.",
//                   },
//                   {
//                     icon: "users",
//                     title: "Expert 8+ Year Team",
//                     desc: "Deep expertise in customs clearance, trade documentation, and logistics.",
//                   },
//                 ].map((f, i) => (
//                   <FadeIn key={i} delay={i * 80}>
//                     <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-[#0A0A0A] border border-[#262626] rounded-xl hover:border-[#C9A84C]/20 transition-all">
//                       <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
//                         <Icon
//                           name={f.icon}
//                           className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                         />
//                       </div>
//                       <div>
//                         <div className="text-white font-semibold text-xs sm:text-sm">
//                           {f.title}
//                         </div>
//                         <div className="text-gray-400 text-[10px] sm:text-xs">
//                           {f.desc}
//                         </div>
//                       </div>
//                     </div>
//                   </FadeIn>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Statistics */}
//         {statsData.length > 0 && (
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//             {statsData.map((s, i) => (
//               <FadeIn key={i} delay={i * 80}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-center hover:border-[#C9A84C]/20 transition-all">
//                   <div className="text-2xl sm:text-3xl md:text-4xl font-black text-[#C9A84C] mb-0.5 sm:mb-1">
//                     <AnimatedCounter value={s.value} />
//                   </div>
//                   <div className="text-gray-400 text-[10px] sm:text-xs">
//                     {s.label}
//                   </div>
//                 </div>
//               </FadeIn>
//             ))}
//           </div>
//         )}

//         {/* CTA Section */}
//         <div className="text-center">
//           <button
//             onClick={() => setPage("Quote")}
//             className="px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base md:text-lg w-full sm:w-auto"
//           >
//             Work With Us →
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import FadeIn from "../components/FadeIn";
import AnimatedCounter from "../components/AnimatedCounter";
import Icon from "../components/Icon";

const API_BASE_URL = "https://admin.softzs.org/api/v1";
const STORAGE_URL = "https://admin.softzs.org/storage";

export default function AboutPage({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [aboutData, setAboutData] = useState(null);
  const [teamData, setTeamData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutRes, teamRes] = await Promise.all([
          fetch(`${API_BASE_URL}/page/about-section`),
          fetch(`${API_BASE_URL}/page/team`),
        ]);

        if (!aboutRes.ok || !teamRes.ok) {
          throw new Error("API response not ok");
        }

        const aboutJson = await aboutRes.json();
        const teamJson = await teamRes.json();

        setAboutData(aboutJson.data);
        setTeamData(teamJson.data);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load data");
        setAboutData(null);
        setTeamData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    // Remove any leading slashes and ensure proper path
    const cleanPath = path.replace(/^\/+/, "");
    return `${STORAGE_URL}/${cleanPath}`;
  };

  const cleanDescription = (html) => {
    if (!html) return "";
    // Remove markdown bold/italic markers
    let text = html.replace(/\*\*/g, "");
    // Remove HTML tags
    text = text.replace(/<[^>]*>/g, "");
    return text.trim();
  };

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

  if (error || !aboutData || !teamData) {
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

  const about = aboutData?.about || {};
  const certifications = about.certifications || [];
  const statistics = about.statistics || [];

  const teamCategories = teamData?.team_category || [];

  let ceoData = null;
  let founderData = null;

  teamCategories.forEach((category) => {
    const members = category.team_list || [];
    members.forEach((member) => {
      if (category.name?.toLowerCase().includes("ceo")) {
        ceoData = member;
      } else if (category.name?.toLowerCase().includes("founder")) {
        founderData = member;
      }
    });
  });

  if (!ceoData && teamCategories.length > 0) {
    const firstCategory = teamCategories[0];
    if (firstCategory.team_list && firstCategory.team_list.length > 0) {
      ceoData = firstCategory.team_list[0];
    }
  }

  if (!founderData && teamCategories.length > 1) {
    const secondCategory = teamCategories[1];
    if (secondCategory.team_list && secondCategory.team_list.length > 0) {
      founderData = secondCategory.team_list[0];
    }
  }

  const storyParagraphs = about.description
    ? about.description.split("\n\n").filter((p) => p.trim())
    : [];

  const statsData = statistics.map((stat) => ({
    value: parseInt(stat.subtitle) || 0,
    label: stat.title || "",
  }));

  // Get banner image URL
  const bannerImage = aboutData?.banner_image
    ? getImageUrl(aboutData.banner_image)
    : null;
  const hasButton = aboutData?.has_button === "1";
  const btnTitle = aboutData?.btn_title || "Learn More";
  const btnLink = aboutData?.btn_link || "#";

  // Handle button click
  const handleButtonClick = () => {
    if (btnLink && btnLink !== "#") {
      window.open(btnLink, "_blank");
    } else {
      setPage("Quote");
    }
  };

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Hero Section with Background Image */}
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 lg:mb-14 min-h-[280px] sm:min-h-[320px] md:min-h-[400px] lg:min-h-[480px]">
          {/* Background Image */}
          {bannerImage && (
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${bannerImage})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/90 via-[#000000]/70 to-[#000000]/40" />
            </div>
          )}

          {/* Fallback if no image */}
          {!bannerImage && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#161616] to-[#0A0A0A]" />
          )}

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-center p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
            <p className="text-[#C9A84C] text-[9px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3 md:mb-4">
              {aboutData?.sub_title || "About Us"}
            </p>

            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 sm:mb-3 md:mb-4 max-w-2xl leading-tight">
              {aboutData?.title || "About Our Mission and Vision"}
            </h1>

            {storyParagraphs.length > 0 && (
              <p className="text-gray-200 text-xs xs:text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-4 sm:mb-5 md:mb-6 line-clamp-3 sm:line-clamp-4">
                {cleanDescription(storyParagraphs[0])}
              </p>
            )}

            {/* Button */}
            {hasButton && (
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleButtonClick}
                  className="px-5 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  {btnTitle} →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CEO Section */}
        {ceoData && (
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
            <div className="order-2 md:order-1">
              <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
                Meet Our Founder
              </p>

              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-white font-black text-xl sm:text-2xl md:text-3xl">
                  {ceoData.name || ""}
                </h2>
                <p className="text-[#C9A84C] font-semibold text-sm sm:text-base">
                  {ceoData.designation || ""}
                </p>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md">
                  {cleanDescription(ceoData.description) || ""}
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
                  {ceoData.experience && (
                    <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-400">
                      ⭐ {ceoData.experience}+ Years Experience
                    </span>
                  )}
                  {ceoData.responsibility && (
                    <span className="px-2 sm:px-3 py-1 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-400">
                      🎯 {ceoData.responsibility}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center md:justify-end">
              <div className="relative">
                <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-[#C9A84C]/20 via-[#C9A84C]/40 to-[#C9A84C]/20 rounded-2xl blur-sm" />

                <div className="relative w-40 h-40 xs:w-48 xs:h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 bg-gradient-to-br from-[#161616] to-[#0A0A0A] border-2 border-[#C9A84C]/30 rounded-2xl overflow-hidden flex items-center justify-center">
                  {ceoData.profile_banner ? (
                    <img
                      src={getImageUrl(ceoData.profile_banner)}
                      alt={ceoData.name || "CEO"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center">
                      <div className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl mb-2">
                        👨‍💼
                      </div>
                      <p className="text-gray-500 text-[10px] sm:text-xs">
                        {ceoData.name || "CEO"}
                      </p>
                    </div>
                  )}

                  <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 bg-[#C9A84C] text-black text-[8px] sm:text-[10px] font-black px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                    {ceoData.designation || "CEO"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Founder Section */}
        {founderData && (
          <div className="mb-8 sm:mb-10 md:mb-12 lg:mb-14">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl">👥</span>
              <div>
                <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
                  {teamData?.sub_title || "Our Team"}
                </p>
                <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl">
                  {teamData?.title || "Meet Our Team"}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              <FadeIn delay={0}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all hover:-translate-y-1 group">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="relative w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#161616] to-[#0A0A0A] border border-[#C9A84C]/20 rounded-full overflow-hidden flex-shrink-0">
                      {founderData.profile_banner ? (
                        <img
                          src={getImageUrl(founderData.profile_banner)}
                          alt={founderData.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl sm:text-3xl md:text-4xl bg-[#161616] text-[#C9A84C] font-bold">
                          {founderData.name?.[0] || "👤"}
                        </div>
                      )}
                      <div className="absolute inset-0 rounded-full border-2 border-[#C9A84C]/20 group-hover:border-[#C9A84C]/50 transition-all" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-bold text-sm sm:text-base truncate">
                        {founderData.name || ""}
                      </h4>
                      <p className="text-[#C9A84C] text-[10px] sm:text-xs font-semibold truncate">
                        {founderData.designation || ""}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    {founderData.experience && (
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-400">
                        <span className="text-[#C9A84C]">📅</span>
                        <span>{founderData.experience}+ Years Experience</span>
                      </div>
                    )}
                    {founderData.responsibility && (
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-400">
                        <span className="text-[#C9A84C]">🎯</span>
                        <span>{founderData.responsibility}</span>
                      </div>
                    )}
                    {founderData.description && (
                      <p className="text-gray-500 text-[10px] sm:text-xs leading-relaxed mt-1 sm:mt-2">
                        {cleanDescription(founderData.description).slice(
                          0,
                          120,
                        )}
                        {cleanDescription(founderData.description).length > 120
                          ? "..."
                          : ""}
                      </p>
                    )}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        )}

        {/* Certifications Section */}
        {certifications.length > 0 && (
          <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl">📜</span>
              <div>
                <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
                  Certifications
                </p>
                <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl">
                  Trade License & Certifications
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {certifications.map((cert, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <div className="bg-[#000000] border border-[#262626] rounded-xl overflow-hidden hover:border-[#C9A84C]/30 transition-all group">
                    <div className="aspect-[4/3] bg-[#161616] flex items-center justify-center relative overflow-hidden">
                      {cert.image ? (
                        <img
                          src={getImageUrl(cert.image)}
                          alt={cert.title}
                          className="w-full h-full object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="text-center text-gray-500">
                          <div className="text-4xl sm:text-5xl mb-2">📄</div>
                          <p className="text-xs">
                            {cert.title || "Certificate"}
                          </p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#C9A84C]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-3 sm:p-4">
                      <h4 className="text-white font-semibold text-xs sm:text-sm">
                        {cert.title || ""}
                      </h4>
                      <p className="text-gray-400 text-[10px] sm:text-xs">
                        {cert.subtitle || ""}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        )}

        {/* Story & Why Choose Us */}
        {storyParagraphs.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
            <div>
              <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
                Our Story
              </p>
              <div className="space-y-3 sm:space-y-4 text-gray-300 leading-relaxed text-xs sm:text-sm">
                {storyParagraphs.slice(0, 3).map((paragraph, index) => (
                  <p key={index}>{cleanDescription(paragraph)}</p>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
                Why Choose Us
              </p>
              <div className="space-y-2 sm:space-y-3">
                {[
                  {
                    icon: "shield",
                    title: "Fully Licensed & Compliant",
                    desc: "Registered trade company with all Bangladesh customs and trade licenses.",
                  },
                  {
                    icon: "zap",
                    title: "Fast 24h Turnaround",
                    desc: "Most inquiries quoted within 24 hours. Express options available.",
                  },
                  {
                    icon: "globe",
                    title: "Global Network",
                    desc: "Partnerships with DHL, FedEx, UPS, Aramex and 100+ freight operators.",
                  },
                  {
                    icon: "users",
                    title: "Expert 8+ Year Team",
                    desc: "Deep expertise in customs clearance, trade documentation, and logistics.",
                  },
                ].map((f, i) => (
                  <FadeIn key={i} delay={i * 80}>
                    <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-[#0A0A0A] border border-[#262626] rounded-xl hover:border-[#C9A84C]/20 transition-all">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon
                          name={f.icon}
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
                        />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-xs sm:text-sm">
                          {f.title}
                        </div>
                        <div className="text-gray-400 text-[10px] sm:text-xs">
                          {f.desc}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Statistics */}
        {statsData.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12 lg:mb-14">
            {statsData.map((s, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-center hover:border-[#C9A84C]/20 transition-all">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black text-[#C9A84C] mb-0.5 sm:mb-1">
                    <AnimatedCounter value={s.value} />
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs">
                    {s.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center">
          <button
            onClick={() => setPage("Quote")}
            className="px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base md:text-lg w-full sm:w-auto"
          >
            Work With Us →
          </button>
        </div>
      </div>
    </div>
  );
}
