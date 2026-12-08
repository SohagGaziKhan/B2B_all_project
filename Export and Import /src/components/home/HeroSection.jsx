// import { useState, useEffect } from "react";
// import { videoData } from "../../data/data";

// export default function HeroSection() {
//   const [heroVideo, setHeroVideo] = useState(videoData.heroVideo);

//   useEffect(() => {
//     const checkVideoUpdate = setInterval(() => {
//       if (videoData.heroVideo !== heroVideo) {
//         setHeroVideo(videoData.heroVideo);
//       }
//     }, 1000);
//     return () => clearInterval(checkVideoUpdate);
//   }, [heroVideo]);

//   return (
//     <section className="relative w-full h-screen overflow-hidden pt-14 sm:pt-16">
//       <div
//         className="absolute inset-0 opacity-[0.02] sm:opacity-[0.03]"
//         style={{
//           backgroundImage:
//             "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
//           backgroundSize: "30px 30px sm:60px 60px",
//         }}
//       />
//       <div className="absolute top-1/4 right-0 w-[200px] h-[200px] sm:w-[500px] sm:h-[500px] bg-[#C9A84C]/5 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />
//       <div className="absolute bottom-0 left-1/4 w-[150px] h-[150px] sm:w-[300px] sm:h-[300px] bg-[#C9A84C]/3 rounded-full blur-[50px] sm:blur-[80px] pointer-events-none" />

//       <div className="relative w-full h-full flex items-center justify-center px-3 sm:px-4 md:px-6 lg:px-8">
//         <div className="relative w-full h-full max-h-[85vh] sm:max-h-[88vh] md:max-h-[90vh] rounded-xl sm:rounded-2xl overflow-hidden border border-[#262626] shadow-xl sm:shadow-2xl shadow-[#C9A84C]/5 bg-[#0A0A0A]">
//           {heroVideo ? (
//             <video
//               className="w-full h-full object-cover sm:object-contain"
//               controls
//               autoPlay
//               muted
//               loop
//               playsInline
//               poster="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800"
//             >
//               <source src={heroVideo} type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//           ) : (
//             <div className="w-full h-full flex items-center justify-center bg-[#0A0A0A] p-4">
//               <div className="text-center text-gray-500">
//                 <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🎬</div>
//                 <p className="text-xs sm:text-sm">No video uploaded yet</p>
//                 <p className="text-[10px] sm:text-xs text-gray-600 mt-1 sm:mt-2">
//                   Admin can upload from dashboard
//                 </p>
//               </div>
//             </div>
//           )}

//           <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#000000]/30 sm:from-[#000000]/20 to-transparent" />
//         </div>
//       </div>

//       <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
//         <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-[#C9A84C]/40 rounded-full flex items-start justify-center p-1">
//           <div className="w-1 h-2 sm:h-3 bg-[#C9A84C]/60 rounded-full animate-pulse" />
//         </div>
//       </div>
//     </section>
//   );
// }

// components/HeroSection.jsx - সম্পূর্ণ API ইন্টিগ্রেটেড
// components/HeroSection.jsx - Video Play/Pause on Scroll
// import { useState, useEffect, useRef } from "react";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";

// export default function HeroSection() {
//   const [loading, setLoading] = useState(true);
//   const [bannerData, setBannerData] = useState(null);
//   const [error, setError] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(true);

//   const videoRef = useRef(null);
//   const sectionRef = useRef(null);

//   // Banner API থেকে ডাটা ফেচ করা
//   useEffect(() => {
//     const fetchBanner = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/page/home-banner-section`,
//         );
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         setBannerData(json.data);
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load banner");
//         setBannerData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBanner();
//   }, []);

//   // Intersection Observer - ভিডিও স্ক্রিনে আছে কিনা চেক করা
//   useEffect(() => {
//     if (!videoRef.current) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           const video = videoRef.current;
//           if (!video) return;

//           if (entry.isIntersecting) {
//             // ভিডিও স্ক্রিনে এলে চালু করবে
//             video.play().catch(() => {});
//             setIsPlaying(true);
//           } else {
//             // ভিডিও স্ক্রিনের বাইরে গেলে বন্ধ করবে
//             video.pause();
//             setIsPlaying(false);
//           }
//         });
//       },
//       {
//         threshold: 0.3, // 30% visible হলে ট্রিগার হবে
//         rootMargin: "0px",
//       },
//     );

//     observer.observe(videoRef.current);

//     return () => {
//       if (videoRef.current) {
//         observer.unobserve(videoRef.current);
//       }
//     };
//   }, [loading]);

//   // YouTube Video ID বের করা
//   const getYouTubeVideoId = (url) => {
//     if (!url) return null;
//     const regExp =
//       /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
//     const match = url.match(regExp);
//     return match && match[2].length === 11 ? match[2] : null;
//   };

//   // লোডিং স্টেট
//   if (loading) {
//     return (
//       <section
//         ref={sectionRef}
//         className="relative w-full h-screen overflow-hidden pt-14 sm:pt-16 bg-[#000000] flex items-center justify-center"
//       >
//         <div className="text-center">
//           <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
//           <p className="text-gray-400 text-xs sm:text-sm">Loading...</p>
//         </div>
//       </section>
//     );
//   }

//   // যদি ডাটা না থাকে
//   if (error || !bannerData) {
//     return (
//       <section
//         ref={sectionRef}
//         className="relative w-full h-screen overflow-hidden pt-14 sm:pt-16 bg-[#000000] flex items-center justify-center"
//       >
//         <div className="text-center px-4">
//           <div className="text-5xl sm:text-6xl mb-4">🎬</div>
//           <p className="text-gray-400 text-xs sm:text-sm">No video available</p>
//           <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
//             Admin can upload from dashboard
//           </p>
//         </div>
//       </section>
//     );
//   }

//   const videoLink = bannerData.video_link;
//   const videoId = getYouTubeVideoId(videoLink);
//   const title = bannerData.title || "Welcome to Our Website";
//   const subTitle = bannerData.sub_title || "";

//   return (
//     <section
//       ref={sectionRef}
//       className="relative w-full h-screen overflow-hidden pt-14 sm:pt-16 bg-[#000000]"
//     >
//       {/* Background Grid */}
//       <div
//         className="absolute inset-0 opacity-[0.02] sm:opacity-[0.03]"
//         style={{
//           backgroundImage:
//             "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
//           backgroundSize: "30px 30px sm:60px 60px",
//         }}
//       />

//       {/* Glow Effects */}
//       <div className="absolute top-1/4 right-0 w-[150px] h-[150px] sm:w-[500px] sm:h-[500px] bg-[#C9A84C]/5 rounded-full blur-[60px] sm:blur-[120px] pointer-events-none" />
//       <div className="absolute bottom-0 left-1/4 w-[100px] h-[100px] sm:w-[300px] sm:h-[300px] bg-[#C9A84C]/3 rounded-full blur-[40px] sm:blur-[80px] pointer-events-none" />

//       {/* Play/Pause Status Indicator */}
//       <div className="absolute top-20 sm:top-24 right-4 sm:right-6 z-20">
//         <div
//           className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[8px] sm:text-[10px] font-medium transition-all duration-300 ${
//             isPlaying
//               ? "bg-green-500/20 text-green-400 border border-green-500/30"
//               : "bg-red-500/20 text-red-400 border border-red-500/30"
//           }`}
//         >
//           <span
//             className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
//               isPlaying ? "bg-green-400 animate-pulse" : "bg-red-400"
//             }`}
//           />
//           {isPlaying ? "Playing" : "Paused"}
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="relative w-full h-full flex items-center justify-center px-3 sm:px-4 md:px-6 lg:px-8">
//         <div className="relative w-full h-full max-h-[85vh] sm:max-h-[88vh] md:max-h-[90vh] rounded-xl sm:rounded-2xl overflow-hidden border border-[#262626] shadow-xl sm:shadow-2xl shadow-[#C9A84C]/5 bg-[#0A0A0A]">
//           {/* Video Container */}
//           {videoId ? (
//             <div className="w-full h-full relative">
//               {/* YouTube Embed with ref */}
//               <iframe
//                 ref={videoRef}
//                 className="w-full h-full"
//                 src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&loop=1&playlist=${videoId}&controls=1&rel=0&showinfo=0&modestbranding=1&enablejsapi=1`}
//                 title={title}
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                 allowFullScreen
//               />

//               {/* Overlay Gradient */}
//               <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#000000]/40 via-transparent to-transparent" />
//             </div>
//           ) : (
//             // Fallback - যদি ভিডিও না থাকে
//             <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A0A0A] to-[#161616] p-6 sm:p-8">
//               <div className="text-center max-w-2xl mx-auto">
//                 <div className="text-5xl sm:text-7xl mb-4 sm:mb-6">🌍</div>
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4">
//                   {title}
//                 </h1>
//                 {subTitle && (
//                   <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto">
//                     {subTitle}
//                   </p>
//                 )}
//                 <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
//                   <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all">
//                     Get Started →
//                   </button>
//                   <button className="px-6 sm:px-8 py-2.5 sm:py-3 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:border-[#C9A84C]/30 transition-all">
//                     Learn More
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Title Overlay - শুধু মোবাইলে দেখাবে (ছোট স্ক্রিনে) */}
//           {videoId && subTitle && (
//             <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 bg-gradient-to-t from-[#000000]/80 via-[#000000]/40 to-transparent pointer-events-none">
//               <div className="max-w-2xl">
//                 <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2">
//                   {title}
//                 </h1>
//                 <p className="text-gray-300 text-[10px] sm:text-xs md:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
//                   {subTitle}
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Scroll Indicator */}
//           <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
//             <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-[#C9A84C]/40 rounded-full flex items-start justify-center p-1">
//               <div className="w-1 h-2 sm:h-3 bg-[#C9A84C]/60 rounded-full animate-pulse" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { useEffect, useState } from "react";

const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function HeroSection() {
  const [videoId, setVideoId] = useState(null);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/page/home-banner-section`);
        const json = await res.json();

        const url = json?.data?.video_link;
        const id = getYouTubeVideoId(url);
        setVideoId(id);
      } catch (err) {
        console.error("Video fetch error:", err);
      }
    };

    fetchBanner();
  }, []);

  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu\.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {videoId ? (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&loop=1&playlist=${videoId}&controls=1&rel=0&modestbranding=1`}
              title="Background Video"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white text-sm">
          Loading video...
        </div>
      )}
    </section>
  );
}
