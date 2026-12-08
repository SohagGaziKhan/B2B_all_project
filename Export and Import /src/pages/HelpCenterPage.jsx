

import { useState, useEffect } from "react";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";
import FAQAccordion from "../components/FAQAccordion";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function HelpCenterPage({ setPage }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [helpData, setHelpData] = useState(null);
  const [error, setError] = useState(null);

  // Fallback FAQ Data (if API fails)
  const fallbackFaqCategories = [
    {
      id: "general",
      name: "General",
      icon: "help-circle",
      questions: [
        {
          q: "What is SoftZS?",
          a: "SoftZS is a Bangladesh-based import-export facilitation platform that connects buyers with verified suppliers, handles logistics, customs clearance, and trade documentation.",
        },
        {
          q: "Is SoftZS a licensed company?",
          a: "Yes, SoftZS is a fully registered and licensed trade company in Bangladesh with all necessary customs and trade certifications.",
        },
        {
          q: "How long has SoftZS been in business?",
          a: "SoftZS has been operating for over 8 years with a proven track record in international trade and logistics.",
        },
      ],
    },
    {
      id: "shipping",
      name: "Shipping & Logistics",
      icon: "truck",
      questions: [
        {
          q: "Which shipping partners do you work with?",
          a: "We partner with DHL, FedEx, UPS, Aramex, and over 100 freight operators worldwide for reliable and cost-effective shipping.",
        },
        {
          q: "How long does shipping take?",
          a: "Shipping time depends on destination. Typically 3-7 days for air freight and 15-30 days for sea freight. Express options are available.",
        },
        {
          q: "Do you handle customs clearance?",
          a: "Yes, we provide full customs clearance services including documentation, duty calculation, and clearance coordination.",
        },
      ],
    },
    {
      id: "payment",
      name: "Payment & Pricing",
      icon: "credit-card",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept Bank Transfer, Letter of Credit (LC), T/T, PayPal, and major credit cards for eligible transactions.",
        },
        {
          q: "How are prices determined?",
          a: "Prices are determined based on product cost, shipping fees, customs duties, and our service fees. We provide transparent quotes.",
        },
        {
          q: "Is there a minimum order quantity?",
          a: "Minimum order quantity (MOQ) varies by product. Contact us for specific product MOQ requirements.",
        },
      ],
    },
    {
      id: "products",
      name: "Products & Sourcing",
      icon: "package",
      questions: [
        {
          q: "What products do you export?",
          a: "We export a wide range of Bangladeshi products including garments, leather goods, jute products, ceramics, agro-products, and more.",
        },
        {
          q: "Can you source custom products?",
          a: "Yes, we have a network of manufacturers and can source custom products based on your specifications.",
        },
        {
          q: "Do you provide product samples?",
          a: "Yes, samples can be arranged for most products. Sample costs and shipping fees apply.",
        },
      ],
    },
    {
      id: "account",
      name: "Account & Profile",
      icon: "user",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click on the 'Register' button on the top right, fill in your details, and verify your email to create an account.",
        },
        {
          q: "How do I reset my password?",
          a: "On the login page, click 'Forgot Password' and follow the instructions sent to your registered email.",
        },
        {
          q: "Can I update my profile information?",
          a: "Yes, log in to your account and go to 'Profile' to update your personal and company information.",
        },
      ],
    },
  ];

  // Fetch Help Center data from API
  useEffect(() => {
    const fetchHelpData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/page/help-center`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        setHelpData(json.data);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load help center data");
        setHelpData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchHelpData();
  }, []);

  // Convert API data to FAQ categories format
  const getFaqCategories = () => {
    if (helpData && helpData.items && helpData.items.length > 0) {
      return helpData.items.map((item, index) => {
        // Extract questions from content
        let questions = [];
        if (item.item_content) {
          // Remove HTML tags
          const cleanText = item.item_content.replace(/<[^>]*>/g, "").trim();

          if (cleanText) {
            // Try to find Q&A pairs by splitting by new lines or periods
            const lines = cleanText
              .split(/\n|•|●|○|\*/)
              .filter((line) => line.trim() !== "");

            if (lines.length > 0) {
              // Try to detect if lines are Q&A pairs
              const qaPairs = [];
              for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                // Check if line looks like a question (ends with ?)
                if (
                  line.endsWith("?") ||
                  line.toLowerCase().startsWith("what") ||
                  line.toLowerCase().startsWith("how") ||
                  line.toLowerCase().startsWith("which") ||
                  line.toLowerCase().startsWith("can") ||
                  line.toLowerCase().startsWith("do")
                ) {
                  // This is a question, look for answer in next lines
                  let answer = "";
                  for (let j = i + 1; j < lines.length; j++) {
                    const nextLine = lines[j].trim();
                    if (
                      nextLine.endsWith("?") ||
                      nextLine.toLowerCase().startsWith("what") ||
                      nextLine.toLowerCase().startsWith("how") ||
                      nextLine.toLowerCase().startsWith("which")
                    ) {
                      break;
                    }
                    answer += (answer ? " " : "") + nextLine;
                  }
                  qaPairs.push({ q: line, a: answer || "No answer available" });
                } else {
                  // If no question format found, create generic entry
                  if (qaPairs.length === 0 || !qaPairs[qaPairs.length - 1].a) {
                    qaPairs.push({
                      q: `Point ${qaPairs.length + 1}`,
                      a: line,
                    });
                  }
                }
              }

              if (qaPairs.length > 0) {
                questions = qaPairs;
              } else {
                // Fallback: treat as single content
                questions = [
                  {
                    q: item.item_title || "Information",
                    a: cleanText,
                  },
                ];
              }
            } else {
              questions = [
                {
                  q: item.item_title || "Information",
                  a: cleanText || "No content available",
                },
              ];
            }
          } else {
            questions = [
              {
                q: item.item_title || "Information",
                a: item.item_subtitle || "No content available",
              },
            ];
          }
        } else {
          questions = [
            {
              q: item.item_title || "Information",
              a: item.item_subtitle || "No content available",
            },
          ];
        }

        // Map icon based on item_title or use default
        let iconName = "help-circle";
        const title = item.item_title?.toLowerCase() || "";
        if (title.includes("general")) iconName = "help-circle";
        else if (title.includes("shipping") || title.includes("logistic"))
          iconName = "truck";
        else if (
          title.includes("payment") ||
          title.includes("pricing") ||
          title.includes("credit")
        )
          iconName = "credit-card";
        else if (title.includes("product") || title.includes("sourcing"))
          iconName = "package";
        else if (title.includes("account") || title.includes("profile"))
          iconName = "user";
        else if (title.includes("contact")) iconName = "message-circle";

        return {
          id: `category-${item.id || index}`,
          name: item.item_title || "Category",
          icon: iconName,
          questions: questions,
        };
      });
    }
    return fallbackFaqCategories;
  };

  // Get image URL
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    return `https://admin.softzs.org/storage/${path.replace(/^\/+/, "")}`;
  };

  // Use dynamic or fallback data
  const faqCategories = loading ? fallbackFaqCategories : getFaqCategories();

  // Filter FAQs based on search and category
  const filteredCategories = faqCategories
    .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      questions: cat.questions.filter(
        (q) =>
          q.q?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.a?.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.questions.length > 0);

  const totalResults = filteredCategories.reduce(
    (sum, cat) => sum + cat.questions.length,
    0,
  );

  // Quick help topics
  const quickTopics = [
    { icon: "truck", label: "Shipping", action: "shipping" },
    { icon: "credit-card", label: "Payment", action: "payment" },
    { icon: "package", label: "Products", action: "products" },
    { icon: "user", label: "Account", action: "account" },
    { icon: "help-circle", label: "General", action: "general" },
    { icon: "message-circle", label: "Contact", action: "contact" },
  ];

  // Loading state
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

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 xs:mb-8 sm:mb-10 md:mb-12">
          <p className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs tracking-widest uppercase mb-1.5 xs:mb-2 sm:mb-3">
            📖 Support Center
          </p>
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4 px-2">
            {helpData?.title}
          </h1>
          <p className="text-gray-400 max-w-md mx-auto text-[10px] xs:text-xs sm:text-sm px-4">
            {helpData?.sub_title ||
              "Find answers to commonly asked questions about our services, shipping, payment, and more."}
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-lg mx-auto mb-5 xs:mb-6 sm:mb-8 px-2 xs:px-0">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for help articles..."
              className="w-full px-3 xs:px-4 sm:px-5 py-2.5 sm:py-3 pl-9 xs:pl-10 sm:pl-12 bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl text-xs xs:text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[42px] xs:min-h-[44px] sm:min-h-[48px]"
            />
            <Icon
              name="search"
              className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-gray-500 absolute left-2.5 xs:left-3 sm:left-4 top-1/2 -translate-y-1/2"
            />
          </div>
          {searchTerm && (
            <p className="text-gray-500 text-[9px] xs:text-[10px] sm:text-xs mt-1.5 xs:mt-2 text-center">
              Found {totalResults} result{totalResults !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Quick Topics */}
        <div className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-6 gap-1.5 xs:gap-2 sm:gap-3 mb-6 xs:mb-8 sm:mb-10 px-1 xs:px-0">
          {quickTopics.map((topic, i) => (
            <FadeIn key={i} delay={i * 50}>
              <button
                onClick={() => {
                  if (topic.action === "contact") {
                    setPage("Contact");
                  } else {
                    setActiveCategory(topic.action);
                    setSearchTerm("");
                  }
                }}
                className="bg-[#0A0A0A] border border-[#262626] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 text-center hover:border-[#C9A84C]/30 transition-all group min-h-[60px] xs:min-h-[70px] sm:min-h-[80px] w-full flex flex-col items-center justify-center"
              >
                <Icon
                  name={topic.icon}
                  className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-[#C9A84C] mb-0.5 xs:mb-1 sm:mb-2 group-hover:scale-110 transition-transform"
                />
                <span className="text-gray-400 text-[7px] xs:text-[8px] sm:text-[10px] font-medium block leading-tight">
                  {topic.label}
                </span>
              </button>
            </FadeIn>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1 xs:gap-1.5 sm:gap-2 mb-5 xs:mb-6 sm:mb-8 justify-center px-1 xs:px-0">
          <button
            onClick={() => {
              setActiveCategory("all");
              setSearchTerm("");
            }}
            className={`px-2.5 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 rounded-lg text-[8px] xs:text-[10px] sm:text-xs font-semibold transition-all min-h-[28px] xs:min-h-[32px] sm:min-h-[40px] ${
              activeCategory === "all"
                ? "bg-[#C9A84C] text-black"
                : "bg-[#0A0A0A] border border-[#262626] text-gray-400 hover:text-white"
            }`}
          >
            All Topics
          </button>
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSearchTerm("");
              }}
              className={`px-2.5 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 rounded-lg text-[8px] xs:text-[10px] sm:text-xs font-semibold transition-all min-h-[28px] xs:min-h-[32px] sm:min-h-[40px] ${
                activeCategory === cat.id
                  ? "bg-[#C9A84C] text-black"
                  : "bg-[#0A0A0A] border border-[#262626] text-gray-400 hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-10 xs:py-12 sm:py-16 px-4">
            <div className="text-4xl xs:text-5xl sm:text-6xl mb-3 xs:mb-4">
              🔍
            </div>
            <p className="text-gray-400 text-xs xs:text-sm sm:text-base">
              No results found for "{searchTerm}"
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("all");
              }}
              className="mt-3 xs:mt-4 px-5 xs:px-6 py-2 xs:py-2.5 bg-[#C9A84C] text-black text-[10px] xs:text-xs sm:text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all min-h-[36px] xs:min-h-[40px]"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-3 xs:space-y-4 sm:space-y-6 px-1 xs:px-0">
            {filteredCategories.map((cat, catIndex) => (
              <FadeIn key={cat.id} delay={catIndex * 100}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 hover:border-[#C9A84C]/10 transition-all">
                  <h2 className="text-white font-bold text-xs xs:text-sm sm:text-base md:text-lg mb-2 xs:mb-3 sm:mb-4 flex items-center gap-1.5 xs:gap-2">
                    <Icon
                      name={cat.icon}
                      className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-[#C9A84C] flex-shrink-0"
                    />
                    <span className="truncate">{cat.name}</span>
                    <span className="ml-auto text-[8px] xs:text-[10px] sm:text-xs text-gray-500 font-normal flex-shrink-0">
                      {cat.questions.length} article
                      {cat.questions.length !== 1 ? "s" : ""}
                    </span>
                  </h2>
                  <div className="space-y-1.5 xs:space-y-2 sm:space-y-3">
                    {cat.questions.map((faq, i) => (
                      <FAQAccordion
                        key={i}
                        question={faq.q}
                        answer={faq.a}
                        delay={i * 50}
                      />
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {/* Still Need Help */}
        <FadeIn delay={300}>
          <div className="mt-8 xs:mt-10 sm:mt-12 bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-10 text-center hover:border-[#C9A84C]/40 transition-all mx-1 xs:mx-0">
            <div className="text-2xl xs:text-3xl sm:text-4xl mb-2 xs:mb-3">
              💬
            </div>
            <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-black text-white mb-1.5 xs:mb-2 sm:mb-3">
              Still Need Help?
            </h2>
            <p className="text-gray-400 mb-3 xs:mb-4 sm:mb-5 md:mb-6 text-[10px] xs:text-xs sm:text-sm max-w-md mx-auto px-2">
              Our support team is available to assist you with any questions.
            </p>
            <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 justify-center px-2 xs:px-0">
              <button
                onClick={() => setPage("Contact")}
                className="w-full xs:w-auto px-5 xs:px-6 sm:px-8 md:px-10 py-2.5 xs:py-3 sm:py-3.5 md:py-4 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-[10px] xs:text-xs sm:text-sm md:text-base hover:scale-[1.02] active:scale-[0.98] min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]"
              >
                Contact Support →
              </button>
              <button
                onClick={() => setPage("Quote")}
                className="w-full xs:w-auto px-5 xs:px-6 sm:px-8 md:px-10 py-2.5 xs:py-3 sm:py-3.5 md:py-4 border border-[#262626] text-white font-semibold rounded-lg sm:rounded-xl hover:border-[#C9A84C]/30 transition-all text-[10px] xs:text-xs sm:text-sm md:text-base min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Bottom Decorative Element */}
        <div className="mt-6 xs:mt-8 sm:mt-10 flex justify-center gap-1.5 xs:gap-2">
          <div className="w-1 h-1 xs:w-1.5 xs:h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse"></div>
          <div className="w-1 h-1 xs:w-1.5 xs:h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse delay-100"></div>
          <div className="w-1 h-1 xs:w-1.5 xs:h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse delay-200"></div>
          <div className="w-1 h-1 xs:w-1.5 xs:h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse delay-300"></div>
          <div className="w-1 h-1 xs:w-1.5 xs:h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A84C]/20 animate-pulse delay-400"></div>
        </div>
      </div>
    </div>
  );
}
