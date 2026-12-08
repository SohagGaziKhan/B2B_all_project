import { useState, useEffect } from "react";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function PrivacyPage({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [privacyData, setPrivacyData] = useState(null);
  const [error, setError] = useState(null);

  // Fetch Privacy data from API
  useEffect(() => {
    const fetchPrivacyData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/page/privacy-policy`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("Privacy Data:", json.data);
        setPrivacyData(json.data);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load privacy policy data");
        setPrivacyData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPrivacyData();
  }, []);

  // Parse HTML content to extract sections
  const parseContentToSections = (html) => {
    if (!html) return [];

    const sections = [];

    // Find all h2 tags and their following content
    const h2Regex = /<h2[^>]*>(.*?)<\/h2>/g;
    let match;
    let lastIndex = 0;
    const contentParts = [];

    // First, split by h2 tags
    const tempContent = html;
    const h2Matches = [];
    let tempMatch;
    while ((tempMatch = h2Regex.exec(tempContent)) !== null) {
      h2Matches.push({
        title: tempMatch[1].replace(/<[^>]*>/g, "").trim(),
        index: tempMatch.index,
        endIndex: tempMatch.index + tempMatch[0].length,
      });
    }

    // If no h2 tags found, treat the whole content as one section
    if (h2Matches.length === 0) {
      const cleanText = html.replace(/<[^>]*>/g, "").trim();
      if (cleanText) {
        sections.push({
          title: "Privacy Policy",
          content: cleanText.split(/\n/).filter((p) => p.trim()),
        });
      }
      return sections;
    }

    // Extract content between h2 tags
    for (let i = 0; i < h2Matches.length; i++) {
      const start = h2Matches[i].endIndex;
      const end =
        i < h2Matches.length - 1 ? h2Matches[i + 1].index : tempContent.length;
      const contentHtml = tempContent.substring(start, end);

      // Clean HTML and extract list items or paragraphs
      const cleanContent = contentHtml.replace(/<[^>]*>/g, "").trim();
      const items = cleanContent.split(/\n/).filter((p) => p.trim());

      // Also check for list items
      const liRegex = /<li[^>]*>(.*?)<\/li>/g;
      const listItems = [];
      let liMatch;
      while ((liMatch = liRegex.exec(contentHtml)) !== null) {
        listItems.push(liMatch[1].replace(/<[^>]*>/g, "").trim());
      }

      // Use list items if found, otherwise use paragraphs
      const contentItems = listItems.length > 0 ? listItems : items;

      sections.push({
        title: h2Matches[i].title,
        content:
          contentItems.length > 0
            ? contentItems
            : ["Information about this section."],
      });
    }

    return sections;
  };

  // Get icon based on section title
  const getIconForSection = (title) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes("collect")) return "database";
    if (titleLower.includes("use") || titleLower.includes("process"))
      return "activity";
    if (titleLower.includes("share") || titleLower.includes("third"))
      return "share-2";
    if (titleLower.includes("security") || titleLower.includes("protect"))
      return "lock";
    if (titleLower.includes("cookie")) return "cookie";
    if (titleLower.includes("right")) return "user-check";
    if (titleLower.includes("retention") || titleLower.includes("store"))
      return "clock";
    if (titleLower.includes("third-party") || titleLower.includes("external"))
      return "external-link";
    if (titleLower.includes("child") || titleLower.includes("under"))
      return "users";
    if (titleLower.includes("update") || titleLower.includes("change"))
      return "refresh";
    if (titleLower.includes("contact")) return "mail";
    if (titleLower.includes("international") || titleLower.includes("transfer"))
      return "globe";
    if (titleLower.includes("policy")) return "file-text";
    return "shield";
  };

  // Get icon color based on section
  const getIconColor = (title) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes("collect")) return "text-blue-400";
    if (titleLower.includes("use") || titleLower.includes("process"))
      return "text-green-400";
    if (titleLower.includes("share")) return "text-purple-400";
    if (titleLower.includes("security") || titleLower.includes("protect"))
      return "text-red-400";
    if (titleLower.includes("cookie")) return "text-yellow-400";
    if (titleLower.includes("right")) return "text-indigo-400";
    if (titleLower.includes("retention")) return "text-orange-400";
    if (titleLower.includes("contact")) return "text-pink-400";
    if (titleLower.includes("international") || titleLower.includes("transfer"))
      return "text-cyan-400";
    return "text-[#C9A84C]";
  };

  // Get sections from API data
  const getSections = () => {
    if (privacyData && privacyData.items && privacyData.items.length > 0) {
      const item = privacyData.items[0];
      if (item.item_content) {
        const parsedSections = parseContentToSections(item.item_content);
        if (parsedSections.length > 0) {
          return parsedSections;
        }
      }
    }

    // Fallback sections if no API data
    return [
      {
        title: "Information We Collect",
        content: [
          "Full Name",
          "Company Name",
          "Email Address",
          "Phone Number",
          "Business Address",
          "Shipping & Delivery Information",
          "Import/Export Documentation",
          "Payment Information",
          "Communication Records",
          "Website Usage Data",
        ],
      },
      {
        title: "How We Use Your Information",
        content: [
          "Provide logistics and shipping services",
          "Process import and export documentation",
          "Complete customs and CNF clearance",
          "Respond to inquiries and quotations",
          "Track shipments",
          "Improve our services",
          "Send important service updates",
          "Prevent fraud and unauthorized activities",
          "Comply with applicable laws and regulations",
        ],
      },
    ];
  };

  // Get effective date
  const getEffectiveDate = () => {
    if (privacyData?.updated_at) {
      const date = new Date(privacyData.updated_at);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
    return "July 2026";
  };

  const sections = getSections();
  const pageTitle = privacyData?.title || "Privacy Policy";
  const pageSubTitle = privacyData?.sub_title || "Your Data Matters";
  const effectiveDate = getEffectiveDate();

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen pt-16 sm:pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
          <p className="text-gray-400 text-sm">Loading privacy policy...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen pt-16 sm:pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <p className="text-gray-400 text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section with Gradient Border */}
        <div className="relative mb-8 sm:mb-10 md:mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-[#C9A84C]/5 to-transparent rounded-2xl blur-xl"></div>
          <div className="relative bg-[#0A0A0A] border border-[#262626] rounded-2xl p-6 sm:p-8 md:p-10 text-center">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
              <Icon
                name="shield"
                className="w-3 h-3 sm:w-4 sm:h-4 text-[#C9A84C]"
              />
              <span className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase font-semibold">
                Privacy Policy
              </span>
            </div>

            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
              {pageTitle}
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto">
              {pageSubTitle}
            </p>

            <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 text-[10px] xs:text-xs text-gray-500">
              <Icon name="calendar" className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Effective: {effectiveDate}</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>Last Updated: {effectiveDate}</span>
            </div>
          </div>
        </div>

        {/* Introduction Card */}
        <div className="bg-gradient-to-br from-[#0A0A0A] to-[#111111] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 hover:border-[#C9A84C]/20 transition-all">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon
                name="info"
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#C9A84C]"
              />
            </div>
            <div>
              <h2 className="text-white font-bold text-sm sm:text-base md:text-lg mb-1">
                Welcome to Our Privacy Policy
              </h2>
              <p className="text-gray-400 text-[10px] xs:text-xs sm:text-sm leading-relaxed">
                Your privacy is important to us. This Privacy Policy explains
                how we collect, use, store, and protect your personal
                information when you use our services.
              </p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4 sm:space-y-6">
          {sections.map((section, index) => {
            const iconName = getIconForSection(section.title);
            const iconColor = getIconColor(section.title);

            return (
              <FadeIn key={index} delay={index * 60}>
                <div className="group bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover:border-[#C9A84C]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#C9A84C]/5">
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Icon with gradient background */}
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#C9A84C]/10 to-transparent border border-[#C9A84C]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-[#C9A84C]/40 transition-all group-hover:scale-105`}
                    >
                      <Icon
                        name={iconName}
                        className={`w-4 h-4 sm:w-5 sm:h-5 ${iconColor}`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="text-white font-bold text-sm xs:text-base sm:text-lg md:text-xl mb-2 sm:mb-3 group-hover:text-[#C9A84C] transition-colors">
                        {section.title}
                      </h2>

                      {section.content.length > 0 && (
                        <ul className="space-y-1.5 sm:space-y-2">
                          {section.content.map((item, i) => (
                            <li
                              key={i}
                              className="text-gray-300 text-[10px] xs:text-xs sm:text-sm leading-relaxed flex items-start gap-2"
                            >
                              <span className="text-[#C9A84C] mt-1 flex-shrink-0">
                                <svg
                                  className="w-1.5 h-1.5 sm:w-2 sm:h-2"
                                  fill="currentColor"
                                  viewBox="0 0 8 8"
                                >
                                  <circle cx="4" cy="4" r="4" />
                                </svg>
                              </span>
                              <span className="break-words">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Contact CTA Section */}
        <FadeIn delay={700}>
          <div className="mt-8 sm:mt-10 md:mt-12 bg-gradient-to-br from-[#0A0A0A] to-[#111111] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-center hover:border-[#C9A84C]/40 transition-all">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
              <Icon
                name="mail"
                className="w-3 h-3 sm:w-4 sm:h-4 text-[#C9A84C]"
              />
              <span className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase font-semibold">
                Have Questions?
              </span>
            </div>

            <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2">
              Need Help Understanding Our Privacy Policy?
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-5 max-w-md mx-auto">
              Our team is here to answer any questions you may have about how we
              handle your data.
            </p>
            <button
              onClick={() => setPage("Contact")}
              className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all text-xs sm:text-sm w-full sm:w-auto min-h-[44px] sm:min-h-[48px] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Contact Us
              <Icon name="arrow-right" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </FadeIn>

        {/* Bottom Decorative Dots */}
        <div className="mt-8 sm:mt-10 flex justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse`}
              style={{ animationDelay: `${i * 100}ms` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
