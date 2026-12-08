import { useState, useEffect, useRef } from "react";

const faqs = [
  {
    q: "Import করতে কত সময় লাগে?",
    a: "সাধারণত China/India থেকে sea freight-এ ১৮-২৫ দিন, air freight-এ ৫-৮ দিন লাগে। Customs clearance যুক্ত করে total timeline নির্ভর করে port অনুযায়ী।",
  },
  {
    q: "Export করার জন্য কী কী documents প্রয়োজন?",
    a: "Commercial Invoice, Packing List, Certificate of Origin, Bill of Lading/Airway Bill, এবং প্রয়োজনে LC (Letter of Credit)। আমরা সব documentation handle করি।",
  },
  {
    q: "Minimum order quantity কত?",
    a: "কোনো fixed minimum নেই — ছোট personal shipment থেকে শুরু করে bulk container order, দুটোই handle করি। Quote request করলে exact pricing পাবেন।",
  },
  {
    q: "কোন courier service গুলো support করেন?",
    a: "DHL, FedEx, UPS, Aramex, TNT, EMS — সব major international courier এর সাথে আমাদের direct partnership আছে।",
  },
  {
    q: "Payment কীভাবে করতে হয়?",
    a: "Bank transfer, LC, এবং কিছু ক্ষেত্রে installment-এ payment করা যায়। Quote অনুযায়ী payment terms discuss করা হবে।",
  },
  {
    q: "Customs duty কে pay করে?",
    a: "সাধারণত importer/exporter duty pay করে, কিন্তু আমরা exact duty calculation করে quote-এর সাথে জানিয়ে দিই — কোনো hidden cost নেই।",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState(0);
  const [contentHeights, setContentHeights] = useState({});
  const contentRefs = useRef({});

  // Calculate content heights for smooth animation
  useEffect(() => {
    const heights = {};
    Object.keys(contentRefs.current).forEach((key) => {
      if (contentRefs.current[key]) {
        heights[key] = contentRefs.current[key].scrollHeight;
      }
    });
    setContentHeights(heights);
  }, []);

  const toggleFAQ = (index) => {
    setOpen(open === index ? -1 : index);
  };

  return (
    <div className="space-y-2 sm:space-y-3 md:space-y-4">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const height = contentHeights[i] || 0;

        return (
          <div
            key={i}
            className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all duration-300"
          >
            {/* Question Button - Mobile Optimized */}
            <button
              onClick={() => toggleFAQ(i)}
              className="w-full flex items-center justify-between gap-2 sm:gap-3 md:gap-4 px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 text-left min-h-[48px] sm:min-h-[56px] md:min-h-[64px] active:bg-[#161616]/50 hover:bg-[#161616]/30 transition-colors"
              aria-expanded={isOpen}
              aria-controls={`faq-content-${i}`}
            >
              {/* Question Text - Mobile এ ছোট */}
              <span className="text-white font-semibold text-xs sm:text-sm md:text-base leading-relaxed flex-1">
                {f.q}
              </span>

              {/* Plus Icon - Mobile এ ছোট */}
              <span
                className={`text-[#C9A84C] text-lg sm:text-xl md:text-2xl flex-shrink-0 transition-all duration-300 ${
                  isOpen ? "rotate-45" : "rotate-0"
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>

            {/* Answer Content - Smooth Animation */}
            <div
              id={`faq-content-${i}`}
              ref={(el) => (contentRefs.current[i] = el)}
              className="transition-all duration-300 ease-in-out overflow-hidden"
              style={{
                maxHeight: isOpen ? `${height}px` : "0px",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(-8px)",
              }}
            >
              <div className="px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-5">
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
