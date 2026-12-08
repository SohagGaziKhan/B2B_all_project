import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FadeIn from "../FadeIn";
import Icon from "../common/Icon";
import SectionHeader from "../common/SectionHeader";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function ServicesSection() {
  const [loading, setLoading] = useState(true);
  const [servicesData, setServicesData] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Services API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/page/services-section`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();

        setPageData(json.data);

        // Items গুলো থেকে সার্ভিস তৈরি করা
        const items = json.data?.items || [];
        const mappedServices = items.map((item, index) => {
          // HTML থেকে টেক্সট ক্লিন করা - 30 words only
          const cleanContent = item.item_content
            ? item.item_content.replace(/<[^>]*>/g, "").trim()
            : "";

          // Limit to 30 words
          const words = cleanContent.split(/\s+/);
          const shortDesc =
            words.slice(0, 30).join(" ") + (words.length > 30 ? "..." : "");

          // Icon mapping based on title
          const getIcon = (title, slug) => {
            const titleLower = title.toLowerCase();
            const slugLower = slug.toLowerCase();
            if (
              titleLower.includes("door") ||
              titleLower.includes("import") ||
              slugLower.includes("import")
            )
              return "package";
            if (titleLower.includes("export") || slugLower.includes("export"))
              return "ship";
            if (titleLower.includes("customs") || slugLower.includes("cnf"))
              return "shield";
            if (
              titleLower.includes("clearance") ||
              slugLower.includes("release")
            )
              return "check";
            if (
              titleLower.includes("logistics") ||
              slugLower.includes("freight")
            )
              return "truck";
            return "globe";
          };

          // Get tag based on service
          const getTag = (title, slug) => {
            const titleLower = title.toLowerCase();
            const slugLower = slug.toLowerCase();
            if (
              titleLower.includes("door") ||
              titleLower.includes("import") ||
              slugLower.includes("import")
            )
              return "Import";
            if (titleLower.includes("export") || slugLower.includes("export"))
              return "Export";
            if (titleLower.includes("customs") || slugLower.includes("cnf"))
              return "Customs";
            if (
              titleLower.includes("clearance") ||
              slugLower.includes("release")
            )
              return "Clearance";
            if (
              titleLower.includes("logistics") ||
              slugLower.includes("freight")
            )
              return "Logistics";
            return "Service";
          };

          // Get subtitle
          const getSub = (title, slug) => {
            const titleLower = title.toLowerCase();
            const slugLower = slug.toLowerCase();
            if (
              titleLower.includes("door") ||
              titleLower.includes("import") ||
              slugLower.includes("import")
            )
              return "Global Sourcing";
            if (titleLower.includes("export") || slugLower.includes("export"))
              return "Worldwide Shipping";
            if (titleLower.includes("customs") || slugLower.includes("cnf"))
              return "Hassle-Free";
            if (
              titleLower.includes("clearance") ||
              slugLower.includes("release")
            )
              return "Fast Processing";
            if (
              titleLower.includes("logistics") ||
              slugLower.includes("freight")
            )
              return "Reliable Delivery";
            return "Service";
          };

          return {
            id: item.id || index,
            icon: getIcon(item.item_title, item.slug),
            tag: getTag(item.item_title, item.slug),
            title: item.item_title || `Service ${index + 1}`,
            sub: getSub(item.item_title, item.slug),
            desc: shortDesc || "Service description",
            fullContent: item.item_content || "",
            slug: item.slug || "",
            image: item.item_image || null,
          };
        });

        setServicesData(mappedServices);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load services");
        setServicesData([]);
        setPageData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Handle service click - Navigate to services page with service ID
  const handleServiceClick = (service) => {
    // Navigate to services page with state
    navigate("/services", {
      state: {
        activeServiceId: service.id,
        fromHome: true,
      },
    });
  };

  if (loading) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="text-center">
              <div className="text-[#C9A84C] text-3xl animate-spin mb-3">
                ⏳
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">
                Loading services...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-red-500 text-3xl mb-3">⚠️</div>
            <p className="text-gray-400 text-xs sm:text-sm">
              Failed to load services
            </p>
          </div>
        </div>
      </section>
    );
  }

  const services = servicesData;
  const title = pageData?.title || "What We Handle";
  const subTitle = pageData?.sub_title || "Core Services";

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={subTitle}
          title={title}
          subtitle="Four pillars of international trade, executed flawlessly — every shipment, every time."
          align="left"
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-14"
        />

        {services.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-xs sm:text-sm">
              No services available
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {services.map((s, i) => (
              <FadeIn key={s.id || i} delay={i * 100}>
                <div
                  onClick={() => handleServiceClick(s)}
                  className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/30 transition-all group relative overflow-hidden h-full flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-[#C9A84C]/5"
                >
                  {/* Tag */}
                  <div className="absolute top-4 sm:top-5 md:top-6 right-4 sm:right-5 md:right-6 text-[#1F1F1F] text-2xl sm:text-3xl md:text-4xl font-black select-none">
                    {s.tag}
                  </div>

                  {/* Icon */}
                  <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#161616] border border-[#262626] rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:border-[#C9A84C]/30 transition-all flex-shrink-0">
                    <Icon
                      name={s.icon}
                      className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-[#C9A84C]"
                    />
                  </div>

                  {/* Subtitle */}
                  <p className="text-[#C9A84C] text-[8px] sm:text-[9px] md:text-[10px] tracking-widest uppercase mb-1">
                    {s.sub}
                  </p>

                  {/* Title */}
                  <h3 className="text-white text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 line-clamp-2">
                    {s.title}
                  </h3>

                  {/* Description - 30 words only */}
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed flex-1 line-clamp-3">
                    {s.desc}
                  </p>

                  {/* Click to view indicator */}
                  <div className="mt-3 sm:mt-4 text-[#C9A84C] text-[10px] sm:text-xs flex items-center gap-1 group-hover:gap-2 transition-all opacity-0 group-hover:opacity-100">
                    View Details →
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {/* View All Services Button */}
        <div className="text-center mt-8 sm:mt-10 md:mt-12">
          <button
            onClick={() => navigate("/services")}
            className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            View All Services →
          </button>
        </div>
      </div>
    </section>
  );
}
