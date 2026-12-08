// import FadeIn from "../FadeIn";
// import SectionHeader from "../common/SectionHeader";

// const steps = [
//   {
//     n: "01",
//     title: "Submit Inquiry",
//     desc: "Fill our quote form with product, quantity, and route details.",
//   },
//   {
//     n: "02",
//     title: "Receive Quote",
//     desc: "Our team sends a full cost breakdown within 24 hours.",
//   },
//   {
//     n: "03",
//     title: "Confirm & Ship",
//     desc: "Approve the quote — we handle supplier, freight, and customs.",
//   },
//   {
//     n: "04",
//     title: "Track & Receive",
//     desc: "Live tracking updates until delivery at your location.",
//   },
// ];

// export default function HowItWorksSection() {
//   return (
//     <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionHeader
//           badge="Simple Process"
//           title="How It Works"
//           className="mb-8 sm:mb-10 md:mb-12 lg:mb-16"
//         />

//         <div className="relative">
//           <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
//             {steps.map((s, i) => (
//               <FadeIn key={i} delay={i * 100} direction="up">
//                 <div className="relative text-center h-full flex flex-col items-center">
//                   <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#161616] border border-[#262626] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 md:mb-5 flex-shrink-0">
//                     <span className="text-[#C9A84C] font-black text-base sm:text-lg md:text-xl">
//                       {s.n}
//                     </span>
//                   </div>

//                   <h3 className="text-white font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">
//                     {s.title}
//                   </h3>

//                   <p className="text-gray-400 text-xs sm:text-sm leading-relaxed flex-1 max-w-xs mx-auto">
//                     {s.desc}
//                   </p>
//                 </div>
//               </FadeIn>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// import { useState, useEffect } from "react";
// import FadeIn from "../FadeIn";
// import SectionHeader from "../common/SectionHeader";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";

// export default function HowItWorksSection() {
//   const [loading, setLoading] = useState(true);
//   const [stepsData, setStepsData] = useState([]);
//   const [pageData, setPageData] = useState(null);
//   const [error, setError] = useState(null);

// //  api call herree
//   useEffect(() => {
//     const fetchSteps = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/page/how-to-work-section`,
//         );
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();

//         setPageData(json.data);

//         const items = json.data?.items || [];
//         const mappedSteps = items.map((item, index) => {

//           const cleanContent = item.item_content
//             ? item.item_content.replace(/<[^>]*>/g, "").trim()
//             : "";

//           return {
//             n: String(index + 1).padStart(2, "0"),
//             title: item.item_title || `Step ${index + 1}`,
//             desc: cleanContent || item.item_subtitle || "Step description",
//             icon: item.icon || "1",
//           };
//         });

//         setStepsData(mappedSteps);
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load steps");
//         setStepsData([]);
//         setPageData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSteps();
//   }, []);

// // this is loding here
//   if (loading) {
//     return (
//       <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-center items-center min-h-[200px]">
//             <div className="text-center">
//               <div className="text-[#C9A84C] text-3xl animate-spin mb-3">
//                 ⏳
//               </div>
//               <p className="text-gray-400 text-xs sm:text-sm">Loading...</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     );
//   }

// // error test here
//   if (error) {
//     return (
//       <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <div className="text-red-500 text-3xl mb-3">⚠️</div>
//             <p className="text-gray-400 text-xs sm:text-sm">
//               Failed to load steps
//             </p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   // if api not coming this by default this show on my frontend
//   const defaultSteps = [
//     {
//       n: "01",
//       title: "Submit Inquiry",
//       desc: "Fill our quote form with product, quantity, and route details.",
//     },
//     {
//       n: "02",
//       title: "Receive Quote",
//       desc: "Our team sends a full cost breakdown within 24 hours.",
//     },
//     {
//       n: "03",
//       title: "Confirm & Ship",
//       desc: "Approve the quote — we handle supplier, freight, and customs.",
//     },
//     {
//       n: "04",
//       title: "Track & Receive",
//       desc: "Live tracking updates until delivery at your location.",
//     },
//   ];

//   const steps = stepsData.length > 0 ? stepsData : defaultSteps;
//   const title = pageData?.title || "How It Works";
//   const subTitle = pageData?.sub_title || "Simple Process";

//   return (
//     <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionHeader
//           badge={subTitle}
//           title={title}
//           className="mb-8 sm:mb-10 md:mb-12 lg:mb-16"
//         />

//         {steps.length === 0 ? (
//           <div className="text-center py-8">
//             <p className="text-gray-400 text-xs sm:text-sm">
//               No steps available
//             </p>
//           </div>
//         ) : (
//           <div className="relative">

//             <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
//               {steps.map((s, i) => (
//                 <FadeIn key={i} delay={i * 100} direction="up">
//                   <div className="relative text-center h-full flex flex-col items-center">
//                     {/* Step Number Circle */}
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#161616] border border-[#262626] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 md:mb-5 flex-shrink-0 group-hover:border-[#C9A84C]/30 transition-all relative">
//                       <span className="text-[#C9A84C] font-black text-base sm:text-lg md:text-xl">
//                         {s.n}
//                       </span>
//                       {/* Small Glow */}
//                       <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-[#C9A84C]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                     </div>

//                     {/* Title */}
//                     <h3 className="text-white font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">
//                       {s.title}
//                     </h3>

//                     {/* Description */}
//                     <p className="text-gray-400 text-xs sm:text-sm leading-relaxed flex-1 max-w-xs mx-auto">
//                       {s.desc}
//                     </p>

//                     {/* Mobile Connector Line */}
//                     {i < steps.length - 1 && (
//                       <div className="lg:hidden w-px h-6 sm:h-8 bg-gradient-to-b from-[#C9A84C]/20 to-transparent mx-auto mt-2 sm:mt-3" />
//                     )}
//                   </div>
//                 </FadeIn>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

import { useState, useEffect } from "react";
import FadeIn from "../FadeIn";
import SectionHeader from "../common/SectionHeader";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function HowItWorksSection() {
  const [loading, setLoading] = useState(true);
  const [stepsData, setStepsData] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState(null);

  // API call here
  useEffect(() => {
    const fetchSteps = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/page/how-to-work-section`,
        );
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();

        setPageData(json.data);

        const items = json.data?.items || [];
        const mappedSteps = items.map((item, index) => {
          // Clean content - remove HTML tags and trim
          const cleanContent = item.item_content
            ? item.item_content.replace(/<[^>]*>/g, "").trim()
            : "";

          // Get title from item_title or generate
          const title = item.item_title || `Step ${index + 1}`;

          // Get description - prioritize clean content, then subtitle, then default
          let desc = cleanContent || item.item_subtitle || "Step description";

          // If description is too long or has weird characters, clean it up
          if (desc.length > 200) {
            desc = desc.substring(0, 150) + "...";
          }

          return {
            n: String(index + 1).padStart(2, "0"),
            title: title,
            desc: desc,
            icon: item.icon || "1",
            id: item.id || index,
          };
        });

        setStepsData(mappedSteps);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load steps");
        setStepsData([]);
        setPageData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSteps();
  }, []);

  // Loading state
  if (loading) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="text-center">
              <div className="text-[#C9A84C] text-3xl animate-spin mb-3">
                ⏳
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">Loading...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-red-500 text-3xl mb-3">⚠️</div>
            <p className="text-gray-400 text-xs sm:text-sm">
              Failed to load steps
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Default steps if API returns no data
  const defaultSteps = [
    {
      n: "01",
      title: "Submit Inquiry",
      desc: "Fill our quote form with product, quantity, and route details.",
    },
    {
      n: "02",
      title: "Receive Quote",
      desc: "Our team sends a full cost breakdown within 24 hours.",
    },
    {
      n: "03",
      title: "Confirm & Ship",
      desc: "Approve the quote — we handle supplier, freight, and customs.",
    },
    {
      n: "04",
      title: "Track & Receive",
      desc: "Live tracking updates until delivery at your location.",
    },
  ];

  // Use API data if available, otherwise use default
  const steps = stepsData.length > 0 ? stepsData : defaultSteps;
  const title = pageData?.title;
  const subTitle = pageData?.sub_title;

  // Make sure steps have clean data
  const cleanSteps = steps.map((step, index) => ({
    ...step,
    n: step.n || String(index + 1).padStart(2, "0"),
    title: step.title || `Step ${index + 1}`,
    desc: step.desc || "Step description",
  }));

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={subTitle}
          title={title}
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-16 "
        />

        {cleanSteps.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-xs sm:text-sm">
              No steps available
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Desktop Connector Line - Hidden on mobile */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent" />

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 xs:gap-5 sm:gap-6 md:gap-8">
              {cleanSteps.map((s, i) => (
                <FadeIn key={s.id || i} delay={i * 100} direction="up">
                  <div className="relative text-center h-full flex flex-col items-center px-2 xs:px-0">
                    {/* Step Number Circle */}
                    <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] bg-[#161616] border border-[#262626] rounded-xl xs:rounded-2xl flex items-center justify-center mx-auto mb-2 xs:mb-3 sm:mb-4 md:mb-5 flex-shrink-0 hover:border-[#C9A84C]/30 transition-all relative group">
                      <span className="text-[#C9A84C] font-black text-base xs:text-lg sm:text-xl md:text-2xl">
                        {s.n}
                      </span>
                      <div className="absolute inset-0 rounded-xl xs:rounded-2xl bg-[#C9A84C]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Title */}
                    <h3 className="text-white font-bold text-xs xs:text-sm sm:text-base md:text-lg mb-1 xs:mb-1.5 sm:mb-2 leading-tight">
                      {s.title}
                    </h3>

                    {/* Description - Clean and truncated if needed */}
                    {/* <p className="text-gray-400 text-[10px] xs:text-xs sm:text-sm leading-relaxed flex-1 max-w-xs mx-auto px-1 xs:px-0 break-words">
                      {s.desc}
                    </p> */}
                    <p className=" text-gray-400 text-[10px] xs:text-xs sm:text-sm leading-relaxed flex-1 max-w-xs mx-auto px-1 xs:px-0 break-words">
                      {s.desc.split(" ").slice(0, 30).join(" ")}
                    </p>
                    {/* <p className="md:hidden text-gray-400 text-[10px] xs:text-xs sm:text-sm leading-relaxed flex-1 max-w-xs mx-auto px-1 xs:px-0 break-words">
                      {s.desc.split(" ").slice(0, 30).join(" ")}
                    </p> */}

                    {/* Mobile Connector Line */}
                    {i < cleanSteps.length - 1 && (
                      <div className="lg:hidden w-px h-4 xs:h-5 sm:h-6 md:h-8 bg-gradient-to-b from-[#C9A84C]/20 to-transparent mx-auto mt-2 xs:mt-2.5 sm:mt-3" />
                    )}

                    {/* Step Number Badge - Mobile */}
                    <div className="lg:hidden mt-1 xs:mt-1.5 sm:mt-2 text-[8px] xs:text-[10px] text-[#C9A84C]/40 font-bold">
                      Step {s.n}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Bottom Progress Indicator - Mobile */}
            <div className="flex justify-center gap-1.5 xs:gap-2 mt-6 xs:mt-8 sm:mt-10 lg:hidden">
              {cleanSteps.map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-[#C9A84C]/20"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
