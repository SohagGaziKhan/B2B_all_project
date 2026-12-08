// import { useEffect } from "react";
// import Icon from "../components/Icon";
// import FadeIn from "../components/FadeIn";

// export default function NotFoundPage({ setPage }) {
//   useEffect(() => {
//     document.title = "Page Not Found - SoftZS";
//   }, []);

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000] flex items-center justify-center px-4">
//       <div className="max-w-2xl mx-auto text-center">
//         <FadeIn>
//           <div className="text-8xl sm:text-9xl md:text-[10rem] font-black text-[#C9A84C]/20 mb-4 select-none">
//             404
//           </div>
//           <div className="text-6xl sm:text-7xl md:text-8xl mb-4 sm:mb-6">
//             🔍
//           </div>
//           <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3">
//             Page Not Found
//           </h1>
//           <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-6 sm:mb-8">
//             Oops! The page you are looking for might have been moved, deleted,
//             or never existed.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
//             <button
//               onClick={() => setPage("Home")}
//               className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-sm sm:text-base hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
//             >
//               <Icon name="arrow" className="w-4 h-4 rotate-180" />
//               Back to Home
//             </button>
//             <button
//               onClick={() => setPage("Contact")}
//               className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 transition-all text-sm sm:text-base"
//             >
//               Contact Support
//             </button>
//           </div>
//         </FadeIn>

//         {/* Quick Links */}
//         <FadeIn delay={200}>
//           <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#262626]">
//             <p className="text-gray-500 text-[10px] sm:text-xs mb-3 sm:mb-4">
//               You might be looking for:
//             </p>
//             <div className="flex flex-wrap gap-2 justify-center">
//               {["Home", "Products", "Services", "About", "Contact"].map(
//                 (page) => (
//                   <button
//                     key={page}
//                     onClick={() => setPage(page)}
//                     className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-400 hover:text-white hover:border-[#C9A84C]/30 transition-all"
//                   >
//                     {page}
//                   </button>
//                 ),
//               )}
//             </div>
//           </div>
//         </FadeIn>
//       </div>
//     </div>
//   );
// }

import { useEffect } from "react";
import Icon from "../components/Icon";
import FadeIn from "../components/FadeIn";

export default function NotFoundPage({ setPage }) {
  useEffect(() => {
    document.title = "Page Not Found - SoftZS";
  }, []);

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000] flex items-center justify-center px-4 sm:px-6">
      <div className="max-w-2xl mx-auto text-center w-full">
        <FadeIn>
          {/* 404 Number */}
          <div className="text-7xl xs:text-8xl sm:text-9xl md:text-[10rem] font-black text-[#C9A84C]/20 mb-2 sm:mb-4 select-none leading-none">
            404
          </div>

          {/* Icon */}
          <div className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl mb-3 sm:mb-4 md:mb-6">
            🔍
          </div>

          {/* Title */}
          <h1 className="text-lg xs:text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3 px-2">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="text-gray-400 text-xs xs:text-sm sm:text-base max-w-md mx-auto mb-6 sm:mb-8 px-4 leading-relaxed">
            Oops! The page you are looking for might have been moved, deleted,
            or never existed.
          </p>

          {/* Buttons */}
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center px-4 xs:px-0">
            <button
              onClick={() => setPage("Home")}
              className="w-full xs:w-auto px-5 xs:px-6 sm:px-8 md:px-10 py-3 xs:py-2.5 sm:py-3 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs xs:text-sm sm:text-base hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 min-h-[44px] xs:min-h-[40px] sm:min-h-[48px]"
            >
              <Icon
                name="arrow"
                className="w-3.5 h-3.5 xs:w-4 xs:h-4 rotate-180"
              />
              Back to Home
            </button>
            <button
              onClick={() => setPage("Contact")}
              className="w-full xs:w-auto px-5 xs:px-6 sm:px-8 md:px-10 py-3 xs:py-2.5 sm:py-3 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 hover:bg-[#0A0A0A] transition-all text-xs xs:text-sm sm:text-base min-h-[44px] xs:min-h-[40px] sm:min-h-[48px] flex items-center justify-center"
            >
              Contact Support
            </button>
          </div>
        </FadeIn>

        {/* Quick Links */}
        <FadeIn delay={200}>
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#262626]">
            <p className="text-gray-500 text-[10px] xs:text-xs mb-3 sm:mb-4">
              You might be looking for:
            </p>
            <div className="flex flex-wrap gap-1.5 xs:gap-2 justify-center px-2">
              {["Home", "Products", "Services", "About", "Contact"].map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setPage(page)}
                    className="px-3 xs:px-3.5 sm:px-4 py-1.5 xs:py-1.5 sm:py-2 bg-[#0A0A0A] border border-[#262626] rounded-lg text-[9px] xs:text-[10px] sm:text-xs text-gray-400 hover:text-white hover:border-[#C9A84C]/30 transition-all min-h-[32px] xs:min-h-[36px] sm:min-h-[40px] touch-manipulation"
                  >
                    {page}
                  </button>
                ),
              )}
            </div>
          </div>
        </FadeIn>

        {/* Decorative Elements for Mobile */}
        <div className="mt-6 sm:mt-8 flex justify-center gap-1.5 xs:gap-2">
          <div className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse"></div>
          <div className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse delay-100"></div>
          <div className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse delay-200"></div>
        </div>
      </div>
    </div>
  );
}
