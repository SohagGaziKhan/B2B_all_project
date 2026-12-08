import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FadeIn from "../components/FadeIn";
import Icon from "../components/Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";
const STORAGE_URL = "https://admin.softzs.org/storage";

export default function BlogDetailsPage({ setPage }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  // Get blog data from location state
  useEffect(() => {
    if (location.state?.blog) {
      setBlog(location.state.blog);
    } else {
      // If no blog data, redirect to blog page
      navigate("/blog");
    }
  }, [location.state, navigate]);

  // Get image URL
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    if (path.startsWith("uploads/")) {
      return `${STORAGE_URL}/${path}`;
    }
    if (path.startsWith("storage/")) {
      return `${STORAGE_URL}/${path}`;
    }
    return `${STORAGE_URL}/${path.replace(/^\/+/, "")}`;
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Recent";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // If no blog, show loading
  if (!blog) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
          <p className="text-gray-400">Loading blog post...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/blog")}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4 sm:mb-6 text-xs sm:text-sm"
        >
          <Icon name="chevron-left" className="w-4 h-4" />
          Back to Blog
        </button>

        {/* Blog Content */}
        <FadeIn>
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl overflow-hidden hover:border-[#C9A84C]/20 transition-all">
            {/* Blog Image */}
            {blog.item_image && (
              <div className="relative w-full h-48 xs:h-56 sm:h-64 md:h-80 lg:h-96">
                <img
                  src={getImageUrl(blog.item_image)}
                  alt={blog.item_title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-60" />
              </div>
            )}

            {/* Blog Content */}
            <div className="p-4 sm:p-5 md:p-6 lg:p-8">
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                {blog.item_subtitle && (
                  <span className="bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs font-semibold">
                    {blog.item_subtitle}
                  </span>
                )}
                <span className="text-gray-500 text-[9px] xs:text-[10px] sm:text-xs">
                  {formatDate(blog.created_at)}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-white font-black text-2xl xs:text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">
                {blog.item_title || "Blog Post"}
              </h1>

              {/* Content */}
              <div className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed prose prose-invert max-w-none">
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      blog.item_content ||
                      "<p>No content available for this post.</p>",
                  }}
                />
              </div>

              {/* Share Section */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#262626]">
                <p className="text-gray-400 text-[10px] xs:text-xs mb-2 sm:mb-3">
                  Share this post:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Facebook", icon: "facebook", color: "#1877F2" },
                    { name: "Twitter", icon: "twitter", color: "#1DA1F2" },
                    { name: "LinkedIn", icon: "linkedin", color: "#0A66C2" },
                    { name: "WhatsApp", icon: "whatsapp", color: "#25D366" },
                  ].map((social) => (
                    <button
                      key={social.name}
                      onClick={() => {
                        const url = encodeURIComponent(window.location.href);
                        const text = encodeURIComponent(
                          blog.item_title || "Check out this blog post",
                        );
                        let shareUrl = "";
                        switch (social.name) {
                          case "Facebook":
                            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                            break;
                          case "Twitter":
                            shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
                            break;
                          case "LinkedIn":
                            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                            break;
                          case "WhatsApp":
                            shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
                            break;
                          default:
                            return;
                        }
                        window.open(shareUrl, "_blank", "width=600,height=400");
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] border border-[#262626] rounded-lg flex items-center justify-center hover:border-[#C9A84C]/40 transition-all hover:scale-110"
                      aria-label={`Share on ${social.name}`}
                    >
                      <Icon
                        name={social.icon}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        style={{ color: social.color }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Back to Blog Button */}
        <div className="mt-6 sm:mt-8 text-center">
          <button
            onClick={() => navigate("/blog")}
            className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl hover:bg-[#E8C97A] transition-all text-xs sm:text-sm"
          >
            ← Back to All Posts
          </button>
        </div>
      </div>
    </div>
  );
}
