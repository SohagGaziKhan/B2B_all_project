// import { useState } from "react";
// import Icon from "../components/Icon";
// import FadeIn from "../components/FadeIn";

// export default function ContactPage() {
//   const [sent, setSent] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     if (!formData.name || !formData.email || !formData.message) return;
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setSent(true);
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//             Reach Out
//           </p>
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
//             Contact Us
//           </h1>
//           <p className="text-gray-400 max-w-md mx-auto text-xs sm:text-sm px-4">
//             Our team is ready to assist with any trade or logistics inquiry.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
//           <div className="space-y-3 sm:space-y-4">
//             {[
//               {
//                 icon: "location",
//                 title: "Office",
//                 val: "House 12, Road 5, Gulshan-1\nDhaka-1212, Bangladesh",
//               },
//               {
//                 icon: "phone",
//                 title: "Phone",
//                 val: "+880 1700-000000\n+880 1800-000000",
//               },
//               {
//                 icon: "mail",
//                 title: "Email",
//                 val: "info@bdglobaltrade.com\nsupport@bdglobaltrade.com",
//               },
//             ].map((c, i) => (
//               <FadeIn key={i} delay={i * 80}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
//                   <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Icon
//                       name={c.icon}
//                       className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                     />
//                   </div>
//                   <div>
//                     <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
//                       {c.title}
//                     </div>
//                     <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
//                       {c.val}
//                     </div>
//                   </div>
//                 </div>
//               </FadeIn>
//             ))}

//             <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/40 transition-all">
//               <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
//                 <span className="text-lg sm:text-xl">🕐</span>
//                 <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
//                   Business Hours
//                 </div>
//               </div>
//               <div className="text-gray-300 text-xs sm:text-sm leading-relaxed">
//                 <div className="flex justify-between py-1 border-b border-[#1A1A1A]">
//                   <span>Sun – Thu</span>
//                   <span className="text-white">9:00 AM – 6:00 PM</span>
//                 </div>
//                 <div className="flex justify-between py-1">
//                   <span className="text-gray-400">Fri – Sat</span>
//                   <span className="text-gray-500">Closed</span>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/20 transition-all">
//               <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//                 Quick Contact
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 <a
//                   href="tel:+8801700000000"
//                   className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#C9A84C]/30 hover:text-white transition-all flex items-center gap-1.5"
//                 >
//                   📞 Call Now
//                 </a>
//                 <a
//                   href="https://wa.me/8801700000000"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#C9A84C]/30 hover:text-white transition-all flex items-center gap-1.5"
//                 >
//                   💬 WhatsApp
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="lg:col-span-2">
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
//               {sent ? (
//                 <div className="text-center py-8 sm:py-10 md:py-12">
//                   <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5">
//                     <Icon
//                       name="check"
//                       className="w-6 h-6 sm:w-7 sm:h-7 text-[#C9A84C]"
//                     />
//                   </div>
//                   <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
//                     Message Sent!
//                   </h3>
//                   <p className="text-gray-400 mb-5 sm:mb-6 text-xs sm:text-sm">
//                     Thank you for reaching out! We'll get back to you within 24
//                     hours.
//                   </p>
//                   <div className="flex flex-wrap justify-center gap-3">
//                     <button
//                       onClick={() => {
//                         setSent(false);
//                         setFormData({
//                           name: "",
//                           email: "",
//                           phone: "",
//                           subject: "",
//                           message: "",
//                         });
//                       }}
//                       className="px-5 sm:px-6 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-xs sm:text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
//                     >
//                       Send Another Message
//                     </button>
//                     <button
//                       onClick={() => setSent(false)}
//                       className="px-5 sm:px-6 py-2 sm:py-2.5 border border-[#262626] text-gray-300 text-xs sm:text-sm rounded-lg hover:border-[#C9A84C]/30 hover:text-white transition-all"
//                     >
//                       Go Back
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 md:mb-6">
//                     <span className="text-lg sm:text-xl">✉️</span>
//                     <h2 className="text-white font-bold text-base sm:text-lg md:text-xl">
//                       Send a Message
//                     </h2>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-4 sm:mb-5">
//                     {[
//                       {
//                         label: "Full Name",
//                         name: "name",
//                         placeholder: "Your full name",
//                         type: "text",
//                         required: true,
//                       },
//                       {
//                         label: "Email Address",
//                         name: "email",
//                         placeholder: "email@example.com",
//                         type: "email",
//                         required: true,
//                       },
//                       {
//                         label: "Phone Number",
//                         name: "phone",
//                         placeholder: "+880 1700-000000",
//                         type: "tel",
//                       },
//                       {
//                         label: "Subject",
//                         name: "subject",
//                         placeholder: "How can we help?",
//                         type: "text",
//                       },
//                     ].map((f, i) => (
//                       <div key={i}>
//                         <label className="block text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-1.5 sm:mb-2">
//                           {f.label}{" "}
//                           {f.required && (
//                             <span className="text-[#C9A84C]">*</span>
//                           )}
//                         </label>
//                         <input
//                           type={f.type}
//                           name={f.name}
//                           value={formData[f.name]}
//                           onChange={handleChange}
//                           placeholder={f.placeholder}
//                           className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[42px] sm:min-h-[48px]"
//                         />
//                       </div>
//                     ))}
//                   </div>

//                   <div className="mb-5 sm:mb-6">
//                     <label className="block text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-1.5 sm:mb-2">
//                       Message <span className="text-[#C9A84C]">*</span>
//                     </label>
//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows={4}
//                       placeholder="Tell us about your requirement..."
//                       className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all resize-none min-h-[100px] sm:min-h-[120px]"
//                     />
//                   </div>

//                   <button
//                     onClick={handleSubmit}
//                     disabled={
//                       isSubmitting ||
//                       !formData.name ||
//                       !formData.email ||
//                       !formData.message
//                     }
//                     className={`w-full py-3 sm:py-3.5 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl transition-all text-xs sm:text-sm tracking-wide min-h-[48px] sm:min-h-[52px] flex items-center justify-center ${
//                       isSubmitting ||
//                       !formData.name ||
//                       !formData.email ||
//                       !formData.message
//                         ? "opacity-50 cursor-not-allowed"
//                         : "hover:bg-[#E8C97A] hover:scale-[1.01] active:scale-[0.99]"
//                     }`}
//                   >
//                     {isSubmitting ? (
//                       <span className="flex items-center gap-2">
//                         <svg
//                           className="animate-spin h-4 w-4"
//                           viewBox="0 0 24 24"
//                         >
//                           <circle
//                             className="opacity-25"
//                             cx="12"
//                             cy="12"
//                             r="10"
//                             stroke="currentColor"
//                             strokeWidth="4"
//                             fill="none"
//                           />
//                           <path
//                             className="opacity-75"
//                             fill="currentColor"
//                             d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                           />
//                         </svg>
//                         Sending...
//                       </span>
//                     ) : (
//                       "SEND MESSAGE →"
//                     )}
//                   </button>

//                   <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
//                     {[
//                       { icon: "shield", label: "Secure & Private" },
//                       { icon: "zap", label: "24h Response" },
//                       { icon: "users", label: "Expert Team" },
//                     ].map((b, i) => (
//                       <div
//                         key={i}
//                         className="bg-[#000000] border border-[#262626] rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2"
//                       >
//                         <Icon
//                           name={b.icon}
//                           className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
//                         />
//                         <span className="text-gray-400 text-[8px] sm:text-[10px]">
//                           {b.label}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// pages/ContactPage.jsx - সব Social Media সহ
// import { useState, useEffect } from "react";
// import Icon from "../components/Icon";
// import FadeIn from "../components/FadeIn";

// // API Base URL
// const API_BASE_URL = "https://admin.softzs.org/api/v1";

// // Social Media Icons Mapping
// const SOCIAL_ICONS = {
//   Facebook: "facebook",
//   YouTube: "youtube",
//   LinkedIn: "linkedin",
//   Twitter: "twitter",
//   Instagram: "instagram",
//   WhatsApp: "whatsapp",
// };

// // Social Media Colors
// const SOCIAL_COLORS = {
//   Facebook: "#1877F2",
//   YouTube: "#FF0000",
//   LinkedIn: "#0A66C2",
//   Twitter: "#1DA1F2",
//   Instagram: "#E4405F",
//   WhatsApp: "#25D366",
// };

// export default function ContactPage() {
//   const [loading, setLoading] = useState(true);
//   const [settingsData, setSettingsData] = useState(null);
//   const [error, setError] = useState(null);

//   const [sent, setSent] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email_address: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Settings API থেকে ডাটা ফেচ করা
//   useEffect(() => {
//     const fetchSettings = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/settings`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();
//         setSettingsData(json.data);
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load settings");
//         setSettingsData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSettings();
//   }, []);

//   // লোডিং স্টেট
//   if (loading) {
//     return (
//       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-[#C9A84C] text-4xl animate-spin mb-4">⏳</div>
//           <p className="text-gray-400">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error স্টেট
//   if (error || !settingsData) {
//     return (
//       <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-500 text-4xl mb-4">⚠️</div>
//           <p className="text-gray-400">
//             Failed to load data. Please try again later.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // Settings থেকে ডাটা নেওয়া
//   const {
//     phone,
//     email,
//     address,
//     title,
//     tagline,
//     description,
//     social_media = [],
//   } = settingsData;

//   // ফোন নম্বর ফরম্যাট করা
//   const formatPhone = (num) => {
//     if (!num) return "";
//     return num.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
//   };

//   // Social Media Filter - WhatsApp আলাদা
//   const whatsapp = social_media.find((s) => s.platform === "WhatsApp");
//   const otherSocials = social_media.filter((s) => s.platform !== "WhatsApp");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Contact API তে ডাটা পাঠানো
//   const handleSubmit = async () => {
//     if (!formData.name || !formData.email_address || !formData.message) {
//       alert("Please fill in all required fields");
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const response = await fetch(`${API_BASE_URL}/requests/contact-us`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           name: formData.name,
//           email_address: formData.email_address,
//           phone: formData.phone || "",
//           subject: formData.subject || "",
//           message: formData.message,
//         }),
//       });

//       const result = await response.json();

//       if (result.success) {
//         setSent(true);
//         setFormData({
//           name: "",
//           email_address: "",
//           phone: "",
//           subject: "",
//           message: "",
//         });
//       } else {
//         alert("Failed to send message. Please try again.");
//       }
//     } catch (error) {
//       console.error("Submit Error:", error);
//       alert("Failed to send message. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
//           <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//             Reach Out
//           </p>
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
//             Contact Us
//           </h1>
//           <p className="text-gray-400 max-w-md mx-auto text-xs sm:text-sm px-4">
//             {description ||
//               "Our team is ready to assist with any trade or logistics inquiry."}
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
//           <div className="space-y-3 sm:space-y-4">
//             {/* Address - Settings থেকে */}
//             {address && (
//               <FadeIn delay={0}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
//                   <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Icon
//                       name="location"
//                       className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                     />
//                   </div>
//                   <div>
//                     <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
//                       Office
//                     </div>
//                     <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
//                       {address}
//                     </div>
//                   </div>
//                 </div>
//               </FadeIn>
//             )}

//             {/* Phone - Settings থেকে */}
//             {phone && (
//               <FadeIn delay={80}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
//                   <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Icon
//                       name="phone"
//                       className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                     />
//                   </div>
//                   <div>
//                     <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
//                       Phone
//                     </div>
//                     <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
//                       {formatPhone(phone)}
//                     </div>
//                   </div>
//                 </div>
//               </FadeIn>
//             )}

//             {/* Email - Settings থেকে */}
//             {email && (
//               <FadeIn delay={160}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
//                   <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Icon
//                       name="mail"
//                       className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
//                     />
//                   </div>
//                   <div>
//                     <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
//                       Email
//                     </div>
//                     <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
//                       {email}
//                     </div>
//                   </div>
//                 </div>
//               </FadeIn>
//             )}

//             {/* Business Hours - Static */}
//             <FadeIn delay={240}>
//               <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/40 transition-all">
//                 <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
//                   <span className="text-lg sm:text-xl">🕐</span>
//                   <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
//                     Business Hours
//                   </div>
//                 </div>
//                 <div className="text-gray-300 text-xs sm:text-sm leading-relaxed">
//                   <div className="flex justify-between py-1 border-b border-[#1A1A1A]">
//                     <span>Sun – Thu</span>
//                     <span className="text-white">9:00 AM – 6:00 PM</span>
//                   </div>
//                   <div className="flex justify-between py-1">
//                     <span className="text-gray-400">Fri – Sat</span>
//                     <span className="text-gray-500">Closed</span>
//                   </div>
//                 </div>
//               </div>
//             </FadeIn>

//             {/* Social Media Section - Settings থেকে সব Social Media */}
//             {social_media.length > 0 && (
//               <FadeIn delay={320}>
//                 <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/20 transition-all">
//                   <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//                     Connect With Us
//                   </div>
//                   <div className="flex flex-wrap gap-2">
//                     {/* WhatsApp - আলাদা */}
//                     {whatsapp && (
//                       <a
//                         href={whatsapp.url}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#25D366]/50 hover:text-white transition-all flex items-center gap-1.5"
//                         style={{ "--hover-color": "#25D366" }}
//                       >
//                         <span className="text-[#25D366]">💬</span>
//                         WhatsApp
//                       </a>
//                     )}

//                     {/* অন্যান্য Social Media */}
//                     {otherSocials.map((social, index) => {
//                       const iconName = SOCIAL_ICONS[social.platform] || "globe";
//                       const color = SOCIAL_COLORS[social.platform] || "#C9A84C";

//                       return (
//                         <a
//                           key={index}
//                           href={social.url}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#C9A84C]/30 hover:text-white transition-all flex items-center gap-1.5 group"
//                         >
//                           <Icon
//                             name={iconName}
//                             className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-colors group-hover:text-[#C9A84C]"
//                             style={{ color: color }}
//                           />
//                           <span className="transition-colors group-hover:text-[#C9A84C]">
//                             {social.platform}
//                           </span>
//                         </a>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </FadeIn>
//             )}

//             {/* Quick Contact - Settings থেকে */}
//             <FadeIn delay={400}>
//               <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/20 transition-all">
//                 <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
//                   Quick Contact
//                 </div>
//                 <div className="flex flex-wrap gap-2">
//                   {phone && (
//                     <a
//                       href={`tel:${phone}`}
//                       className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#C9A84C]/30 hover:text-white transition-all flex items-center gap-1.5"
//                     >
//                       📞 Call Now
//                     </a>
//                   )}
//                   {whatsapp && (
//                     <a
//                       href={whatsapp.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#25D366]/50 hover:text-white transition-all flex items-center gap-1.5"
//                     >
//                       💬 WhatsApp
//                     </a>
//                   )}
//                 </div>
//               </div>
//             </FadeIn>
//           </div>

//           <div className="lg:col-span-2">
//             <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
//               {sent ? (
//                 <div className="text-center py-8 sm:py-10 md:py-12">
//                   <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5">
//                     <Icon
//                       name="check"
//                       className="w-6 h-6 sm:w-7 sm:h-7 text-[#C9A84C]"
//                     />
//                   </div>
//                   <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
//                     Message Sent!
//                   </h3>
//                   <p className="text-gray-400 mb-5 sm:mb-6 text-xs sm:text-sm">
//                     Thank you for reaching out! We'll get back to you within 24
//                     hours.
//                   </p>
//                   <div className="flex flex-wrap justify-center gap-3">
//                     <button
//                       onClick={() => {
//                         setSent(false);
//                         setFormData({
//                           name: "",
//                           email_address: "",
//                           phone: "",
//                           subject: "",
//                           message: "",
//                         });
//                       }}
//                       className="px-5 sm:px-6 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-xs sm:text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
//                     >
//                       Send Another Message
//                     </button>
//                     <button
//                       onClick={() => setSent(false)}
//                       className="px-5 sm:px-6 py-2 sm:py-2.5 border border-[#262626] text-gray-300 text-xs sm:text-sm rounded-lg hover:border-[#C9A84C]/30 hover:text-white transition-all"
//                     >
//                       Go Back
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 md:mb-6">
//                     <span className="text-lg sm:text-xl">✉️</span>
//                     <h2 className="text-white font-bold text-base sm:text-lg md:text-xl">
//                       Send a Message
//                     </h2>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-4 sm:mb-5">
//                     {[
//                       {
//                         label: "Full Name",
//                         name: "name",
//                         placeholder: "Your full name",
//                         type: "text",
//                         required: true,
//                       },
//                       {
//                         label: "Email Address",
//                         name: "email_address",
//                         placeholder: "email@example.com",
//                         type: "email",
//                         required: true,
//                       },
//                       {
//                         label: "Phone Number",
//                         name: "phone",
//                         placeholder: "+880 1700-000000",
//                         type: "tel",
//                       },
//                       {
//                         label: "Subject",
//                         name: "subject",
//                         placeholder: "How can we help?",
//                         type: "text",
//                       },
//                     ].map((f, i) => (
//                       <div key={i}>
//                         <label className="block text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-1.5 sm:mb-2">
//                           {f.label}{" "}
//                           {f.required && (
//                             <span className="text-[#C9A84C]">*</span>
//                           )}
//                         </label>
//                         <input
//                           type={f.type}
//                           name={f.name}
//                           value={formData[f.name]}
//                           onChange={handleChange}
//                           placeholder={f.placeholder}
//                           className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[42px] sm:min-h-[48px]"
//                         />
//                       </div>
//                     ))}
//                   </div>

//                   <div className="mb-5 sm:mb-6">
//                     <label className="block text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-1.5 sm:mb-2">
//                       Message <span className="text-[#C9A84C]">*</span>
//                     </label>
//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows={4}
//                       placeholder="Tell us about your requirement..."
//                       className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all resize-none min-h-[100px] sm:min-h-[120px]"
//                     />
//                   </div>

//                   <button
//                     onClick={handleSubmit}
//                     disabled={
//                       isSubmitting ||
//                       !formData.name ||
//                       !formData.email_address ||
//                       !formData.message
//                     }
//                     className={`w-full py-3 sm:py-3.5 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl transition-all text-xs sm:text-sm tracking-wide min-h-[48px] sm:min-h-[52px] flex items-center justify-center ${
//                       isSubmitting ||
//                       !formData.name ||
//                       !formData.email_address ||
//                       !formData.message
//                         ? "opacity-50 cursor-not-allowed"
//                         : "hover:bg-[#E8C97A] hover:scale-[1.01] active:scale-[0.99]"
//                     }`}
//                   >
//                     {isSubmitting ? (
//                       <span className="flex items-center gap-2">
//                         <svg
//                           className="animate-spin h-4 w-4"
//                           viewBox="0 0 24 24"
//                         >
//                           <circle
//                             className="opacity-25"
//                             cx="12"
//                             cy="12"
//                             r="10"
//                             stroke="currentColor"
//                             strokeWidth="4"
//                             fill="none"
//                           />
//                           <path
//                             className="opacity-75"
//                             fill="currentColor"
//                             d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                           />
//                         </svg>
//                         Sending...
//                       </span>
//                     ) : (
//                       "SEND MESSAGE →"
//                     )}
//                   </button>

//                   <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
//                     {[
//                       { icon: "shield", label: "Secure & Private" },
//                       { icon: "zap", label: "24h Response" },
//                       { icon: "users", label: "Expert Team" },
//                     ].map((b, i) => (
//                       <div
//                         key={i}
//                         className="bg-[#000000] border border-[#262626] rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2"
//                       >
//                         <Icon
//                           name={b.icon}
//                           className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
//                         />
//                         <span className="text-gray-400 text-[8px] sm:text-[10px]">
//                           {b.label}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import Icon from "../components/Icon";
import FadeIn from "../components/FadeIn";

// API Base URL
const API_BASE_URL = "https://admin.softzs.org/api/v1";

// Social Media Icons Mapping - Updated with proper names
const SOCIAL_ICONS = {
  Facebook: "facebook",
  YouTube: "youtube",
  Youtube: "youtube", // Added for case sensitivity
  LinkedIn: "linkedin",
  Twitter: "twitter",
  Instagram: "instagram",
  WhatsApp: "whatsapp",
  // Add more if needed
};

// Social Media Colors - Updated
const SOCIAL_COLORS = {
  Facebook: "#1877F2",
  YouTube: "#FF0000",
  Youtube: "#FF0000", // Added for case sensitivity
  LinkedIn: "#0A66C2",
  Twitter: "#1DA1F2",
  Instagram: "#E4405F",
  WhatsApp: "#25D366",
};

// Default icon if platform not found
const DEFAULT_ICON = "globe";
const DEFAULT_COLOR = "#C9A84C";

export default function ContactPage() {
  const [loading, setLoading] = useState(true);
  const [settingsData, setSettingsData] = useState(null);
  const [error, setError] = useState(null);

  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email_address: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Settings API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/settings`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();
        console.log("API Response:", json); // Debug log
        setSettingsData(json.data);
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load settings");
        setSettingsData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // লোডিং স্টেট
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

  // Error স্টেট
  if (error || !settingsData) {
    return (
      <div className="min-h-screen pt-20 bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <p className="text-gray-400">
            Failed to load data. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  // Settings থেকে ডাটা নেওয়া
  const {
    phone,
    email,
    address,
    title,
    tagline,
    description,
    social_media = [],
    meta_data = [], // Added but not used - can be used for SEO
  } = settingsData;

  // ফোন নম্বর ফরম্যাট করা
  const formatPhone = (num) => {
    if (!num) return "";
    return num.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
  };

  // Social Media Filter - WhatsApp আলাদা (if exists)
  const whatsapp = social_media.find((s) => s.platform === "WhatsApp");
  const otherSocials = social_media.filter((s) => s.platform !== "WhatsApp");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Contact API তে ডাটা পাঠানো
  const handleSubmit = async () => {
    if (!formData.name || !formData.email_address || !formData.message) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/requests/contact-us`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email_address: formData.email_address,
          phone: formData.phone || "",
          subject: formData.subject || "",
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSent(true);
        setFormData({
          name: "",
          email_address: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
          <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
            Reach Out
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4">
            Contact Us
          </h1>
          <p className="text-gray-400 max-w-md mx-auto text-xs sm:text-sm px-4">
            {description ||
              "Our team is ready to assist with any trade or logistics inquiry."}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          <div className="space-y-3 sm:space-y-4">
            {/* Address - Settings থেকে */}
            {address && (
              <FadeIn delay={0}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon
                      name="location"
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
                    />
                  </div>
                  <div>
                    <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
                      Office
                    </div>
                    <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                      {address}
                    </div>
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Phone - Settings থেকে */}
            {phone && (
              <FadeIn delay={80}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon
                      name="phone"
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
                    />
                  </div>
                  <div>
                    <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
                      Phone
                    </div>
                    <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                      {formatPhone(phone)}
                    </div>
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Email - Settings থেকে */}
            {email && (
              <FadeIn delay={160}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 hover:border-[#C9A84C]/20 transition-all hover:-translate-y-0.5">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#161616] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon
                      name="mail"
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A84C]"
                    />
                  </div>
                  <div>
                    <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 sm:mb-1">
                      Email
                    </div>
                    <div className="text-gray-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                      {email}
                    </div>
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Business Hours - Static */}
            <FadeIn delay={240}>
              <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/40 transition-all">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <span className="text-lg sm:text-xl">🕐</span>
                  <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase">
                    Business Hours
                  </div>
                </div>
                <div className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  <div className="flex justify-between py-1 border-b border-[#1A1A1A]">
                    <span>Sun – Thu</span>
                    <span className="text-white">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-400">Fri – Sat</span>
                    <span className="text-gray-500">Closed</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Social Media Section - Fixed with fallback */}
            {social_media.length > 0 && (
              <FadeIn delay={320}>
                <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/20 transition-all">
                  <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
                    Connect With Us
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {/* WhatsApp - আলাদা (if exists) */}
                    {whatsapp && (
                      <a
                        href={whatsapp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#25D366]/50 hover:text-white transition-all flex items-center gap-1.5"
                      >
                        <span className="text-[#25D366]">💬</span>
                        WhatsApp
                      </a>
                    )}

                    {/* অন্যান্য Social Media - Fixed with fallback */}
                    {otherSocials.map((social, index) => {
                      // Get icon name or use default
                      const iconName =
                        SOCIAL_ICONS[social.platform] || DEFAULT_ICON;
                      const color =
                        SOCIAL_COLORS[social.platform] || DEFAULT_COLOR;

                      return (
                        <a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#C9A84C]/30 hover:text-white transition-all flex items-center gap-1.5 group"
                        >
                          <Icon
                            name={iconName}
                            className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-colors group-hover:text-[#C9A84C]"
                            style={{ color: color }}
                          />
                          <span className="transition-colors group-hover:text-[#C9A84C]">
                            {social.platform}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Quick Contact - Settings থেকে */}
            <FadeIn delay={400}>
              <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:border-[#C9A84C]/20 transition-all">
                <div className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
                  Quick Contact
                </div>
                <div className="flex flex-wrap gap-2">
                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#C9A84C]/30 hover:text-white transition-all flex items-center gap-1.5"
                    >
                      📞 Call Now
                    </a>
                  )}
                  {whatsapp && (
                    <a
                      href={whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#161616] border border-[#262626] rounded-lg text-[10px] sm:text-xs text-gray-300 hover:border-[#25D366]/50 hover:text-white transition-all flex items-center gap-1.5"
                    >
                      💬 WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#C9A84C]/10 transition-all">
              {sent ? (
                <div className="text-center py-8 sm:py-10 md:py-12">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5">
                    <Icon
                      name="check"
                      className="w-6 h-6 sm:w-7 sm:h-7 text-[#C9A84C]"
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-400 mb-5 sm:mb-6 text-xs sm:text-sm">
                    Thank you for reaching out! We'll get back to you within 24
                    hours.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => {
                        setSent(false);
                        setFormData({
                          name: "",
                          email_address: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="px-5 sm:px-6 py-2 sm:py-2.5 bg-[#C9A84C] text-black text-xs sm:text-sm font-bold rounded-lg hover:bg-[#E8C97A] transition-all"
                    >
                      Send Another Message
                    </button>
                    <button
                      onClick={() => setSent(false)}
                      className="px-5 sm:px-6 py-2 sm:py-2.5 border border-[#262626] text-gray-300 text-xs sm:text-sm rounded-lg hover:border-[#C9A84C]/30 hover:text-white transition-all"
                    >
                      Go Back
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 md:mb-6">
                    <span className="text-lg sm:text-xl">✉️</span>
                    <h2 className="text-white font-bold text-base sm:text-lg md:text-xl">
                      Send a Message
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-4 sm:mb-5">
                    {[
                      {
                        label: "Full Name",
                        name: "name",
                        placeholder: "Your full name",
                        type: "text",
                        required: true,
                      },
                      {
                        label: "Email Address",
                        name: "email_address",
                        placeholder: "email@example.com",
                        type: "email",
                        required: true,
                      },
                      {
                        label: "Phone Number",
                        name: "phone",
                        placeholder: "+880 1700-000000",
                        type: "tel",
                      },
                      {
                        label: "Subject",
                        name: "subject",
                        placeholder: "How can we help?",
                        type: "text",
                      },
                    ].map((f, i) => (
                      <div key={i}>
                        <label className="block text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-1.5 sm:mb-2">
                          {f.label}{" "}
                          {f.required && (
                            <span className="text-[#C9A84C]">*</span>
                          )}
                        </label>
                        <input
                          type={f.type}
                          name={f.name}
                          value={formData[f.name]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[42px] sm:min-h-[48px]"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <label className="block text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest mb-1.5 sm:mb-2">
                      Message <span className="text-[#C9A84C]">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your requirement..."
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#000000] border border-[#262626] rounded-lg sm:rounded-xl text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all resize-none min-h-[100px] sm:min-h-[120px]"
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={
                      isSubmitting ||
                      !formData.name ||
                      !formData.email_address ||
                      !formData.message
                    }
                    className={`w-full py-3 sm:py-3.5 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl transition-all text-xs sm:text-sm tracking-wide min-h-[48px] sm:min-h-[52px] flex items-center justify-center ${
                      isSubmitting ||
                      !formData.name ||
                      !formData.email_address ||
                      !formData.message
                        ? "opacity-50 cursor-not-allowed"
                        : "hover:bg-[#E8C97A] hover:scale-[1.01] active:scale-[0.99]"
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4"
                          viewBox="0 0 24 24"
                        >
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
                        Sending...
                      </span>
                    ) : (
                      "SEND MESSAGE →"
                    )}
                  </button>

                  <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
                    {[
                      { icon: "shield", label: "Secure & Private" },
                      { icon: "zap", label: "24h Response" },
                      { icon: "users", label: "Expert Team" },
                    ].map((b, i) => (
                      <div
                        key={i}
                        className="bg-[#000000] border border-[#262626] rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2"
                      >
                        <Icon
                          name={b.icon}
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A84C]"
                        />
                        <span className="text-gray-400 text-[8px] sm:text-[10px]">
                          {b.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
