// import FadeIn from "../FadeIn";
// import Icon from "../common/Icon";
// import SectionHeader from "../common/SectionHeader";
// import { products } from "../../data/data";

// export default function ProductsSection({ setPage }) {
//   return (
//     <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 md:mb-12 lg:mb-14 gap-3 sm:gap-4">
//           <SectionHeader
//             badge="Made in Bangladesh"
//             title="Products We Export"
//             align="left"
//             className="mb-0"
//           />
//           <button
//             onClick={() => setPage("Products")}
//             className="text-[#C9A84C] text-xs sm:text-sm flex items-center gap-1 sm:gap-2 hover:gap-2 sm:hover:gap-3 transition-all flex-shrink-0 self-start sm:self-auto"
//           >
//             View All Products{" "}
//             <Icon name="arrow" className="w-3 h-3 sm:w-4 sm:h-4" />
//           </button>
//         </div>

//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
//           {products.slice(0, 8).map((p, i) => (
//             <FadeIn key={i} delay={(i % 4) * 80}>
//               <div
//                 onClick={() => setPage("ProductDetails", { id: p.id })}
//                 className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/25 transition-all group cursor-pointer h-full flex flex-col"
//               >
//                 <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
//                   {p.emoji}
//                 </div>

//                 <h3 className="text-white font-semibold text-xs sm:text-sm md:text-base mb-1 sm:mb-2">
//                   {p.name}
//                 </h3>

//                 <p className="text-gray-400 text-[10px] sm:text-xs leading-relaxed flex-1">
//                   {p.desc}
//                 </p>

//                 <div className="mt-3 sm:mt-4 text-[#C9A84C] text-[10px] sm:text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
//                   View Details →
//                 </div>
//               </div>
//             </FadeIn>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// components/home/ProductsSection.jsx - Modal সহ
import { useState, useEffect } from "react";
import FadeIn from "../FadeIn";
import Icon from "../common/Icon";
import SectionHeader from "../common/SectionHeader";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function ProductsSection({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState(null);

  // Products API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        // শুধু প্রথম ৮ টা প্রোডাক্ট নেওয়া
        setProducts(json.data?.slice(0, 8) || []);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load products");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ইমেজ URL বানানোর ফাংশন
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    return `https://admin.softzs.org/storage/${path.replace(/^\/+/, "")}`;
  };

  // HTML ডেসক্রিপশন ক্লিন করা
  const cleanDescription = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").trim();
  };

  // Modal খোলা
  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  // Modal বন্ধ করা
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
    document.body.style.overflow = "auto";
  };

  // লোডিং স্টেট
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
                Loading products...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error স্টেট
  if (error) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-red-500 text-3xl mb-3">⚠️</div>
            <p className="text-gray-400 text-xs sm:text-sm">
              Failed to load products
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 md:mb-12 lg:mb-14 gap-3 sm:gap-4">
          <SectionHeader
            badge="Made in Bangladesh"
            title="Products We Export"
            align="left"
            className="mb-0"
          />
          <button
            onClick={() => setPage("Products")}
            className="text-[#C9A84C] text-xs sm:text-sm flex items-center gap-1 sm:gap-2 hover:gap-2 sm:hover:gap-3 transition-all flex-shrink-0 self-start sm:self-auto"
          >
            View All Products{" "}
            <Icon name="arrow" className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-xs sm:text-sm">
              No products available
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {products.map((p, i) => (
              <FadeIn key={p.id || i} delay={(i % 4) * 80}>
                <div
                  onClick={() => openModal(p)}
                  className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:border-[#C9A84C]/25 transition-all group cursor-pointer h-full flex flex-col"
                >
                  {/* Product Image or Emoji */}
                  <div className="w-full h-16 sm:h-20 md:h-24 bg-[#161616] rounded-lg mb-3 sm:mb-4 overflow-hidden flex items-center justify-center">
                    {p.image ? (
                      <img
                        src={getImageUrl(p.image)}
                        alt={p.product_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl sm:text-4xl md:text-5xl">
                        📦
                      </span>
                    )}
                  </div>

                  <h3 className="text-white font-semibold text-xs sm:text-sm md:text-base mb-1 sm:mb-2 line-clamp-1">
                    {p.product_name || "Product"}
                  </h3>

                  <p className="text-gray-400 text-[10px] sm:text-xs leading-relaxed flex-1 line-clamp-2">
                    {cleanDescription(p.short_description) ||
                      p.category_name ||
                      "Premium product"}
                  </p>

                  <div className="mt-3 sm:mt-4 text-[#C9A84C] text-[10px] sm:text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                    View Details →
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>

      {/* ===== PRODUCT DETAILS MODAL ===== */}
      {isModalOpen && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-sm animate-fadeIn"
          onClick={closeModal}
        >
          <div
            className="bg-[#0A0A0A] border border-[#262626] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-3 sm:top-4 right-3 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-[#161616] border border-[#262626] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-[#C9A84C]/30 transition-all z-10"
            >
              <Icon name="close" className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="p-4 sm:p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                {/* Left: Product Image */}
                <div className="bg-[#161616] rounded-xl overflow-hidden flex items-center justify-center min-h-[200px] sm:min-h-[250px]">
                  {selectedProduct.image ? (
                    <img
                      src={getImageUrl(selectedProduct.image)}
                      alt={selectedProduct.product_name}
                      className="w-full h-full object-cover max-h-[300px] sm:max-h-[400px]"
                    />
                  ) : (
                    <span className="text-6xl sm:text-7xl">📦</span>
                  )}
                </div>

                {/* Right: Product Details */}
                <div className="space-y-3 sm:space-y-4">
                  {/* Category */}
                  <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
                    {selectedProduct.category_name || "Product"}
                  </p>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                    {selectedProduct.product_name || "Product"}
                  </h2>

                  {/* Type Badge */}
                  {selectedProduct.type && (
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                        selectedProduct.type === "export"
                          ? "bg-blue-900/30 text-blue-400 border border-blue-700/30"
                          : "bg-green-900/30 text-green-400 border border-green-700/30"
                      }`}
                    >
                      {selectedProduct.type === "export"
                        ? "📤 Export"
                        : "📥 Import"}
                    </span>
                  )}

                  {/* Description */}
                  <div className="bg-[#000000] border border-[#262626] rounded-lg p-3 sm:p-4">
                    <h3 className="text-[#C9A84C] text-[8px] sm:text-[10px] tracking-widest uppercase mb-1 sm:mb-2">
                      Description
                    </h3>
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {cleanDescription(selectedProduct.description) ||
                        cleanDescription(selectedProduct.short_description) ||
                        "No description available"}
                    </p>
                  </div>

                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {selectedProduct.origin && (
                      <div className="bg-[#000000] border border-[#262626] rounded-lg p-2 sm:p-3">
                        <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
                          Origin
                        </p>
                        <p className="text-white font-semibold text-xs sm:text-sm">
                          {selectedProduct.origin}
                        </p>
                      </div>
                    )}
                    {selectedProduct.quality && (
                      <div className="bg-[#000000] border border-[#262626] rounded-lg p-2 sm:p-3">
                        <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
                          Quality
                        </p>
                        <p className="text-white font-semibold text-xs sm:text-sm">
                          {selectedProduct.quality}
                        </p>
                      </div>
                    )}
                    {selectedProduct.total_pc_weight && (
                      <div className="bg-[#000000] border border-[#262626] rounded-lg p-2 sm:p-3">
                        <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
                          Weight
                        </p>
                        <p className="text-white font-semibold text-xs sm:text-sm">
                          {selectedProduct.total_pc_weight}
                        </p>
                      </div>
                    )}
                    {selectedProduct.export_to && (
                      <div className="bg-[#000000] border border-[#262626] rounded-lg p-2 sm:p-3">
                        <p className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-widest">
                          Export To
                        </p>
                        <p className="text-white font-semibold text-xs sm:text-sm">
                          {selectedProduct.export_to}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
                    <button
                      onClick={() => {
                        closeModal();
                        setPage("Quote", { product: selectedProduct });
                      }}
                      className="flex-1 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg text-xs sm:text-sm hover:bg-[#E8C97A] transition-all"
                    >
                      Request Quote →
                    </button>
                    <button
                      onClick={() => {
                        closeModal();
                        setPage("ProductDetails", { product: selectedProduct });
                      }}
                      className="flex-1 py-2.5 sm:py-3 bg-[#161616] border border-[#262626] text-gray-300 font-semibold rounded-lg text-xs sm:text-sm hover:border-[#C9A84C]/30 hover:text-white transition-all"
                    >
                      Full Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Animation CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}
