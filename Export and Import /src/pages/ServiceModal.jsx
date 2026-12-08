import { useEffect } from "react";
import Icon from "../components/Icon";

const IMAGE_BASE_URL = "https://admin.softzs.org/storage/";

export default function ServiceModal({ isOpen, onClose, service, onGetQuote }) {
  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0A0A0A] border border-[#262626] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-gray-400 hover:text-white transition-colors bg-black/50 rounded-full p-2 hover:bg-black/70"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Service Details */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Service Image */}
          {service.image && (
            <div className="mb-6 rounded-xl overflow-hidden bg-[#161616]">
              <img
                src={`${IMAGE_BASE_URL}${service.image}`}
                alt={service.title}
                className="w-full h-48 sm:h-56 md:h-64 lg:h-80 object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
                loading="lazy"
              />
            </div>
          )}

          {/* Service Tag and Subtitle */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="bg-[#C9A84C]/10 text-[#C9A84C] px-3 py-1 rounded-full text-xs font-medium">
              {service.tag || "Service"}
            </div>
            <span className="text-gray-500 text-xs">•</span>
            <span className="text-gray-400 text-xs">
              {service.sub || "Service"}
            </span>
          </div>

          {/* Service Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            {service.title}
          </h2>

          {/* Service Subtitle */}
          {service.subtitle && (
            <p className="text-[#C9A84C] text-sm sm:text-base mb-4">
              {service.subtitle}
            </p>
          )}

          {/* Service Content */}
          <div className="prose prose-invert prose-sm sm:prose-base max-w-none mb-6">
            <div
              dangerouslySetInnerHTML={{
                __html: service.content || "No description available.",
              }}
              className="text-gray-300 leading-relaxed"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 border-t border-[#262626]">
            <button
              onClick={() => onGetQuote(service)}
              className="flex-1 px-6 py-3 bg-[#C9A84C] text-black font-bold rounded-lg text-sm hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Icon name="mail" className="w-4 h-4" />
              Get a Quote
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-[#161616] text-white font-bold rounded-lg text-sm hover:bg-[#262626] transition-all border border-[#262626]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
