import { useState, useEffect } from "react";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device for better positioning
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Show button after scroll for better performance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phoneNumber = "8801700000000";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <>
      {/* Mobile-optimized WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`
          fixed z-50 group
          transition-all duration-300 ease-in-out
          ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"}
          ${isMobile ? "bottom-4 right-4" : "bottom-6 right-6"}
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-black
        `}
        aria-label="Chat on WhatsApp"
      >
        <div className="relative">
          {/* Pulsing animation - reduced on mobile for performance */}
          <span
            className={`
              absolute inset-0 rounded-full bg-green-500 
              ${isMobile ? "animate-ping-fast opacity-30" : "animate-ping opacity-40"}
            `}
            style={{ animationDuration: isMobile ? "1.5s" : "2s" }}
          />

          {/* Button Body - Mobile First */}
          <div
            className={`
              relative 
              ${isMobile ? "w-12 h-12" : "w-14 h-14"} 
              bg-gradient-to-br from-green-500 to-green-600 
              rounded-full 
              flex items-center justify-center 
              shadow-lg shadow-green-500/30
              hover:shadow-green-500/50
              hover:scale-110 
              active:scale-95
              transition-all duration-300 
              border border-green-400/20
            `}
          >
            {/* WhatsApp Icon - Responsive */}
            <svg
              className={`
                ${isMobile ? "w-6 h-6" : "w-7 h-7"} 
                text-white 
                transition-transform duration-300
                group-hover:scale-110
              `}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.347-.347.521-.521.173-.174.231-.298.347-.521.116-.223.058-.421-.04-.571-.099-.149-.61-1.475-.84-2.024-.225-.534-.452-.462-.617-.471-.16-.009-.347-.011-.531-.011-.184 0-.483.069-.736.347-.253.279-.97 1.012-.97 2.46 0 1.45 1.005 2.846 1.146 3.044.14.198 1.96 2.992 4.751 4.075 2.79 1.082 2.79.722 3.295.677.504-.045 1.642-.671 1.872-1.317.23-.646.23-1.2.161-1.317-.069-.116-.252-.198-.529-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.121.552 4.121 1.513 5.85L0 24l6.293-1.482A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.948a9.93 9.93 0 01-5.063-1.378l-.363-.215-3.74.88.88-3.65-.236-.375A9.935 9.935 0 012.052 12C2.052 6.498 6.498 2.052 12 2.052S21.948 6.498 21.948 12 17.502 21.948 12 21.948z" />
            </svg>

            {/* Notification Badge - Optional */}
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[8px] text-white font-bold flex items-center justify-center border-2 border-black">
              !
            </span>
          </div>

          {/* Tooltip - Responsive */}
          <span
            className={`
              absolute 
              ${isMobile ? "hidden" : "block"}
              right-full top-1/2 -translate-y-1/2 
              mr-3 
              px-3 py-1.5 
              bg-[#0A0A0A] border border-[#262626] 
              text-white text-xs 
              rounded-lg 
              whitespace-nowrap 
              opacity-0 group-hover:opacity-100 
              transition-all duration-300
              pointer-events-none
              shadow-lg
              group-hover:translate-x-0
              translate-x-2
            `}
          >
            Chat on WhatsApp
          </span>

          {/* Mobile Tooltip - Bottom */}
          <span
            className={`
              ${isMobile ? "block" : "hidden"}
              absolute -bottom-8 left-1/2 -translate-x-1/2
              px-2 py-0.5
              bg-[#0A0A0A] border border-[#262626]
              text-white text-[8px]
              rounded
              whitespace-nowrap
              opacity-0 group-hover:opacity-100
              transition-opacity duration-300
              pointer-events-none
            `}
          >
            WhatsApp
          </span>
        </div>
      </a>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes ping-fast {
          0% {
            transform: scale(1);
            opacity: 0.3;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        .animate-ping-fast {
          animation: ping-fast 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        /* Mobile touch feedback */
        @media (max-width: 768px) {
          .active\\:scale-95:active {
            transform: scale(0.95);
          }
        }

        /* Hover effect for desktop only */
        @media (min-width: 769px) {
          .group:hover .group-hover\\:scale-110 {
            transform: scale(1.1);
          }
        }
      `}</style>
    </>
  );
}
