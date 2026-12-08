import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Icon from "../components/Icon";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function QuotePage({ setPage }) {
  const location = useLocation();
  const productData = location.state?.product || null;

  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [form, setForm] = useState({
    full_name: "",
    company_name: "",
    country: "",
    service_type: "",
    product_name: productData?.product_name || "",
    quantity_weight: "",
    phone_number: "",
    email_address: "",
    message: `I'm interested in ${productData?.product_name || "your products"}. Please provide a quote.`,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  // চেক করা ইউজার লগিন কিনা (শুধু ডাটা অটো ফিলের জন্য)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          setIsLoggedIn(true);
          // ইউজার ডাটা ফেচ করা
          const response = await fetch(`${API_BASE_URL}/user`, {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          });
          if (response.ok) {
            const data = await response.json();
            setUserData(data.data || data);
            // ফর্মে ইউজার ডাটা সেট করা
            setForm((prev) => ({
              ...prev,
              full_name: data.data?.name || data.name || "",
              email_address: data.data?.email || data.email || "",
              phone_number: data.data?.phone || data.phone || "",
            }));
          }
        }
      } catch (error) {
        console.error("Auth check error:", error);
      }
    };
    checkAuth();
  }, []);

  // Product Data থেকে ফর্ম আপডেট করা
  useEffect(() => {
    if (productData) {
      setForm((prev) => ({
        ...prev,
        product_name: productData.product_name || productData.name || "",
        message: `I'm interested in ${productData.product_name || productData.name || "your products"} (${productData.category_name || productData.category || ""}). Please provide a quote.`,
      }));
    }
  }, [productData]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Submit Handler - API তে ডাটা পাঠানো
  const handleSubmit = async () => {
    // ফর্ম ভ্যালিডেশন - Backend validation অনুযায়ী
    if (!form.full_name) {
      setError("Full Name is required");
      return;
    }
    if (!form.phone_number) {
      setError("Phone Number is required");
      return;
    }
    if (!form.email_address) {
      setError("Email Address is required");
      return;
    }
    if (!form.product_name) {
      setError("Product Name is required");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/requests/quotation`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: form.full_name,
          company_name: form.company_name || "",
          country: form.country || "",
          service_type: form.service_type || "",
          product_name: form.product_name,
          quantity_weight: form.quantity_weight || "",
          phone_number: form.phone_number || "",
          email_address: form.email_address,
          message: form.message || "",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
      } else {
        // API থেকে আসা error মেসেজ দেখানো
        if (result.errors) {
          const errorMessages = Object.values(result.errors).flat().join(", ");
          setError(errorMessages);
        } else {
          setError(result.message || "Failed to submit. Please try again.");
        }
      }
    } catch (error) {
      console.error("Submit Error:", error);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Submitted State
  if (submitted) {
    return (
      <div className="min-h-screen pt-24 bg-[#000000] flex items-center justify-center px-4">
        <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8 sm:p-12 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Icon name="check" className="w-8 h-8 text-[#C9A84C]" />
          </div>
          <h2 className="text-2xl font-black text-white mb-3">
            Inquiry Received ✅
          </h2>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Thank you,{" "}
            <span className="text-white font-semibold">{form.full_name}</span>!
            We'll respond within 24 hours at{" "}
            <span className="text-[#C9A84C] font-semibold">
              {form.email_address}
            </span>
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({
                  ...form,
                  product_name: "",
                  quantity_weight: "",
                  message: "",
                });
              }}
              className="flex-1 py-3 bg-[#C9A84C] text-black font-bold rounded-lg hover:bg-[#E8C97A] transition-all text-sm"
            >
              Submit Another
            </button>
            <button
              onClick={() => setPage("Home")}
              className="flex-1 py-3 bg-[#161616] border border-[#262626] text-gray-300 font-semibold rounded-lg hover:border-[#C9A84C]/30 hover:text-white transition-all text-sm"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#000000]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-3">
            Free Consultation
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Request a Quote
          </h1>
          <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed">
            Fill in the details below. Our specialists respond with a full cost
            breakdown within 24 hours.
          </p>
          {productData && (
            <div className="mt-3 inline-block px-3 py-1.5 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-lg text-[#C9A84C] text-xs">
              📦 {productData.product_name || productData.name} (
              {productData.category_name || productData.category || "Product"})
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs sm:text-sm text-center">
            ⚠️ {error}
          </div>
        )}

        <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-6 sm:p-8">
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mb-5">
            {[
              {
                label: "Full Name",
                name: "full_name",
                type: "text",
                placeholder: "Your full name",
                required: true,
              },
              {
                label: "Company Name",
                name: "company_name",
                type: "text",
                placeholder: "Optional",
              },
              {
                label: "Your Country",
                name: "country",
                type: "text",
                placeholder: "e.g. Bangladesh, USA",
              },
              {
                label: "Phone Number",
                name: "phone_number",
                type: "tel",
                placeholder: "+880 or international",
                required: true,
              },
              {
                label: "Email Address",
                name: "email_address",
                type: "email",
                placeholder: "you@example.com",
                required: true,
              },
              {
                label: "Product Name",
                name: "product_name",
                type: "text",
                placeholder: "e.g. Mobile Accessories",
                required: true,
              },
              {
                label: "Quantity / Weight",
                name: "quantity_weight",
                type: "text",
                placeholder: "e.g. 500 pcs, 2 tons",
              },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs font-medium text-gray-300 uppercase tracking-widest mb-2">
                  {f.label}
                  {f.required && <span className="text-[#C9A84C] ml-1">*</span>}
                </label>
                <input
                  type={f.type}
                  name={f.name}
                  value={form[f.name]}
                  onChange={handle}
                  placeholder={f.placeholder}
                  className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-medium text-gray-300 uppercase tracking-widest mb-2">
                Service Type
              </label>
              <select
                name="service_type"
                value={form.service_type}
                onChange={handle}
                className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-[#C9A84C]/50 transition-all appearance-none"
              >
                <option value="">Select service...</option>
                <option value="Import to Bangladesh">
                  Import to Bangladesh
                </option>
                <option value="Export from Bangladesh">
                  Export from Bangladesh
                </option>
                <option value="Logistics / Courier">Logistics / Courier</option>
                <option value="Customs Clearance">Customs Clearance</option>
              </select>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-xs font-medium text-gray-300 uppercase tracking-widest mb-2">
              Additional Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handle}
              rows={4}
              placeholder="Timeline, special requirements, or anything else..."
              className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all resize-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full py-4 bg-[#C9A84C] text-black font-black rounded-xl transition-all text-sm tracking-wide ${
              loading
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-[#E8C97A] hover:scale-[1.01] active:scale-[0.99]"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                SUBMITTING...
              </span>
            ) : (
              "SUBMIT INQUIRY →"
            )}
          </button>

          <div className="mt-4 text-center text-gray-500 text-[10px] sm:text-xs">
            <span className="text-[#C9A84C]">*</span> Required fields
            {isLoggedIn && (
              <span className="block mt-1 text-green-400 text-[10px]">
                ✅ Logged in as {userData?.name || userData?.email}
              </span>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          {[
            { icon: "shield", label: "Secure & Private" },
            { icon: "zap", label: "24h Response" },
            { icon: "users", label: "Expert Team" },
          ].map((b, i) => (
            <div
              key={i}
              className="bg-[#0A0A0A] border border-[#262626] rounded-xl p-3 sm:p-4 flex flex-col items-center gap-2 text-center"
            >
              <Icon
                name={b.icon}
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A84C]"
              />
              <span className="text-gray-400 text-[10px] sm:text-xs">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
