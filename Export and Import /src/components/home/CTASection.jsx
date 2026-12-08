import FadeIn from "../FadeIn";

export default function CTASection({ setPage }) {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn>
          <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4">
            Get Started Today
          </p>

          <h2 className="text-lg  md:text-4xl font-black text-white mb-4 sm:mb-5 md:mb-6">
            Ready to Trade Globally?
          </h2>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-8 sm:mb-9 md:mb-10 max-w-xl mx-auto leading-relaxed px-2 sm:px-4">
            Get a free quote for your import or export requirement. Our trade
            specialists respond within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <button
              onClick={() => setPage("Quote")}
              className="px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-black rounded-lg text-sm sm:text-base md:text-lg hover:bg-[#E8C97A] transition-all w-full sm:w-auto"
            >
              Request Free Quote →
            </button>
            <button
              onClick={() => setPage("Contact")}
              className="px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 border border-[#262626] text-white font-semibold rounded-lg text-sm sm:text-base md:text-lg hover:border-[#C9A84C]/30 transition-all w-full sm:w-auto"
            >
              Contact Our Team
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
