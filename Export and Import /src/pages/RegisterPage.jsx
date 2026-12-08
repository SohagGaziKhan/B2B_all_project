// // // import { useState } from "react";

// // // export default function RegisterPage({ setPage, setUser }) {
// // //   const [form, setForm] = useState({
// // //     name: "",
// // //     email: "",
// // //     phone: "",
// // //     company: "",
// // //     country: "",
// // //     password: "",
// // //     confirm: "",
// // //   });
// // //   const [done, setDone] = useState(false);
// // //   const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

// // //   const submit = () => {
// // //     if (!form.name || !form.email || !form.password) return;
// // //     setUser({
// // //       name: form.name,
// // //       email: form.email,
// // //       role: "user",
// // //       company: form.company,
// // //       phone: form.phone,
// // //       country: form.country,
// // //       joined: "June 2025",
// // //     });
// // //     setDone(true);
// // //   };

// // //   if (done) {
// // //     return (
// // //       <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4">
// // //         <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-2xl p-12 max-w-md w-full text-center">
// // //           <div className="w-16 h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-5">
// // //             <svg
// // //               className="w-8 h-8 text-[#C9A84C]"
// // //               fill="none"
// // //               stroke="currentColor"
// // //               strokeWidth="2"
// // //               viewBox="0 0 24 24"
// // //             >
// // //               <polyline points="20 6 9 17 4 12" />
// // //             </svg>
// // //           </div>
// // //           <h2 className="text-2xl font-black text-white mb-2">
// // //             Account Created!
// // //           </h2>
// // //           <p className="text-gray-400 mb-8 text-sm">
// // //             Welcome, <span className="text-white">{form.name}</span>. Your
// // //             account is ready.
// // //           </p>
// // //           <button
// // //             onClick={() => setPage("UserDashboard")}
// // //             className="w-full py-3 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all text-sm"
// // //           >
// // //             Go to Dashboard →
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   const fields = [
// // //     {
// // //       label: "Full Name",
// // //       name: "name",
// // //       type: "text",
// // //       placeholder: "Your full name",
// // //       full: true,
// // //     },
// // //     {
// // //       label: "Email Address",
// // //       name: "email",
// // //       type: "email",
// // //       placeholder: "email@example.com",
// // //     },
// // //     {
// // //       label: "Phone Number",
// // //       name: "phone",
// // //       type: "tel",
// // //       placeholder: "+880 1700-000000",
// // //     },
// // //     {
// // //       label: "Company Name",
// // //       name: "company",
// // //       type: "text",
// // //       placeholder: "Optional",
// // //     },
// // //     {
// // //       label: "Country",
// // //       name: "country",
// // //       type: "text",
// // //       placeholder: "e.g. Bangladesh",
// // //     },
// // //     {
// // //       label: "Password",
// // //       name: "password",
// // //       type: "password",
// // //       placeholder: "Min 8 characters",
// // //     },
// // //     {
// // //       label: "Confirm Password",
// // //       name: "confirm",
// // //       type: "password",
// // //       placeholder: "Repeat password",
// // //     },
// // //   ];

// // //   return (
// // //     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4 py-12">
// // //       <div className="w-full max-w-lg">
// // //         <div className="text-center mb-10">
// // //           <h1 className="text-3xl font-black text-white mb-2">
// // //             Create Account
// // //           </h1>
// // //           <p className="text-gray-400 text-sm">Join BD Global Trade today</p>
// // //         </div>

// // //         <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8">
// // //           <div className="grid sm:grid-cols-2 gap-4 mb-5">
// // //             {fields.map((f) => (
// // //               <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
// // //                 <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
// // //                   {f.label}
// // //                 </label>
// // //                 <input
// // //                   type={f.type}
// // //                   name={f.name}
// // //                   value={form[f.name]}
// // //                   onChange={handle}
// // //                   placeholder={f.placeholder}
// // //                   className="w-full px-4 py-3 bg-[#000000] border border-[#262626] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all"
// // //                 />
// // //               </div>
// // //             ))}
// // //           </div>

// // //           <label className="flex items-start gap-2 text-xs text-gray-400 mb-6 cursor-pointer">
// // //             <input type="checkbox" className="mt-0.5 rounded" />
// // //             <span>
// // //               I agree to the{" "}
// // //               <button className="text-[#C9A84C] hover:underline">
// // //                 Terms & Conditions
// // //               </button>{" "}
// // //               and{" "}
// // //               <button className="text-[#C9A84C] hover:underline">
// // //                 Privacy Policy
// // //               </button>
// // //             </span>
// // //           </label>

// // //           <button
// // //             onClick={submit}
// // //             className="w-full py-3.5 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all tracking-wide text-sm"
// // //           >
// // //             CREATE ACCOUNT →
// // //           </button>

// // //           <div className="mt-5 text-center text-sm text-gray-400">
// // //             Already have an account?{" "}
// // //             <button
// // //               onClick={() => setPage("Login")}
// // //               className="text-[#C9A84C] font-semibold hover:underline"
// // //             >
// // //               Sign in
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // import { useState } from "react";
// // // import axios from "axios";

// // // // API Base URL
// // // const API_URL = "http://localhost:8000/api";

// // // export default function RegisterPage({ setPage, setUser }) {
// // //   const [form, setForm] = useState({
// // //     name: "",
// // //     email: "",
// // //     phone: "",
// // //     company: "",
// // //     country: "",
// // //     password: "",
// // //     confirm: "",
// // //   });
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [errors, setErrors] = useState({});
// // //   const [done, setDone] = useState(false);

// // //   const handle = (e) => {
// // //     setForm({ ...form, [e.target.name]: e.target.value });
// // //     // Clear error when user starts typing
// // //     if (errors[e.target.name]) {
// // //       setErrors({ ...errors, [e.target.name]: "" });
// // //     }
// // //     setError("");
// // //   };

// // //   const validateForm = () => {
// // //     const newErrors = {};
// // //     if (!form.name) newErrors.name = "Full name is required";
// // //     if (!form.email) newErrors.email = "Email is required";
// // //     else if (!/\S+@\S+\.\S+/.test(form.email)) {
// // //       newErrors.email = "Please enter a valid email";
// // //     }
// // //     if (!form.phone) newErrors.phone = "Phone number is required";
// // //     else if (!/^\d{11}$/.test(form.phone)) {
// // //       newErrors.phone = "Phone number must be 11 digits";
// // //     }
// // //     if (!form.password) newErrors.password = "Password is required";
// // //     else if (form.password.length < 8) {
// // //       newErrors.password = "Password must be at least 8 characters";
// // //     }
// // //     if (!form.confirm) newErrors.confirm = "Please confirm your password";
// // //     else if (form.password !== form.confirm) {
// // //       newErrors.confirm = "Passwords do not match";
// // //     }
// // //     return newErrors;
// // //   };

// // //   const submit = async () => {
// // //     const newErrors = validateForm();
// // //     if (Object.keys(newErrors).length > 0) {
// // //       setErrors(newErrors);
// // //       return;
// // //     }

// // //     setIsLoading(true);
// // //     setError("");

// // //     try {
// // //       const response = await axios.post(`${API_URL}/user/register`, {
// // //         name: form.name,
// // //         email: form.email,
// // //         number: form.phone,
// // //         password: form.password,
// // //       });

// // //       if (response.data.status === true) {
// // //         // Registration successful
// // //         setDone(true);
// // //         // Auto login after registration
// // //         setUser({
// // //           name: form.name,
// // //           email: form.email,
// // //           role: "user",
// // //           company: form.company || "BD Global Trade",
// // //           phone: form.phone,
// // //           country: form.country || "Bangladesh",
// // //           joined: new Date().toLocaleDateString("en-US", {
// // //             month: "long",
// // //             year: "numeric",
// // //           }),
// // //         });
// // //       }
// // //     } catch (err) {
// // //       if (err.response) {
// // //         // Laravel validation errors
// // //         if (err.response.data.errors) {
// // //           const fieldErrors = {};
// // //           Object.keys(err.response.data.errors).forEach((key) => {
// // //             fieldErrors[key] = err.response.data.errors[key][0];
// // //           });
// // //           setErrors(fieldErrors);
// // //         } else {
// // //           setError(err.response.data.message || "Registration failed");
// // //         }
// // //       } else if (err.request) {
// // //         setError("Network error. Please check your connection.");
// // //       } else {
// // //         setError("Something went wrong. Please try again.");
// // //       }
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   if (done) {
// // //     return (
// // //       <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4">
// // //         <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-2xl p-12 max-w-md w-full text-center">
// // //           <div className="w-16 h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-5">
// // //             <svg
// // //               className="w-8 h-8 text-[#C9A84C]"
// // //               fill="none"
// // //               stroke="currentColor"
// // //               strokeWidth="2"
// // //               viewBox="0 0 24 24"
// // //             >
// // //               <polyline points="20 6 9 17 4 12" />
// // //             </svg>
// // //           </div>
// // //           <h2 className="text-2xl font-black text-white mb-2">
// // //             Account Created!
// // //           </h2>
// // //           <p className="text-gray-400 mb-8 text-sm">
// // //             Welcome, <span className="text-white">{form.name}</span>. Your
// // //             account is ready.
// // //           </p>
// // //           <button
// // //             onClick={() => setPage("UserDashboard")}
// // //             className="w-full py-3 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all text-sm"
// // //           >
// // //             Go to Dashboard →
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   const fields = [
// // //     {
// // //       label: "Full Name",
// // //       name: "name",
// // //       type: "text",
// // //       placeholder: "Your full name",
// // //       full: true,
// // //     },
// // //     {
// // //       label: "Email Address",
// // //       name: "email",
// // //       type: "email",
// // //       placeholder: "email@example.com",
// // //     },
// // //     {
// // //       label: "Phone Number",
// // //       name: "phone",
// // //       type: "tel",
// // //       placeholder: "017xxxxxxxx",
// // //     },
// // //     {
// // //       label: "Company Name",
// // //       name: "company",
// // //       type: "text",
// // //       placeholder: "Optional",
// // //     },
// // //     {
// // //       label: "Country",
// // //       name: "country",
// // //       type: "text",
// // //       placeholder: "e.g. Bangladesh",
// // //     },
// // //     {
// // //       label: "Password",
// // //       name: "password",
// // //       type: "password",
// // //       placeholder: "Min 8 characters",
// // //     },
// // //     {
// // //       label: "Confirm Password",
// // //       name: "confirm",
// // //       type: "password",
// // //       placeholder: "Repeat password",
// // //     },
// // //   ];

// // //   return (
// // //     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4 py-12">
// // //       <div className="w-full max-w-lg">
// // //         <div className="text-center mb-10">
// // //           <h1 className="text-3xl font-black text-white mb-2">
// // //             Create Account
// // //           </h1>
// // //           <p className="text-gray-400 text-sm">Join BD Global Trade today</p>
// // //         </div>

// // //         <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8">
// // //           {/* Error Message */}
// // //           {error && (
// // //             <div className="bg-red-900/20 border border-red-800/30 rounded-xl p-3 mb-4">
// // //               <p className="text-red-400 text-sm text-center">{error}</p>
// // //             </div>
// // //           )}

// // //           <div className="grid sm:grid-cols-2 gap-4 mb-5">
// // //             {fields.map((f) => (
// // //               <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
// // //                 <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
// // //                   {f.label}
// // //                   {f.name !== "company" && f.name !== "country" && (
// // //                     <span className="text-[#C9A84C]"> *</span>
// // //                   )}
// // //                 </label>
// // //                 <input
// // //                   type={f.type}
// // //                   name={f.name}
// // //                   value={form[f.name]}
// // //                   onChange={handle}
// // //                   placeholder={f.placeholder}
// // //                   className={`w-full px-4 py-3 bg-[#000000] border ${
// // //                     errors[f.name] ? "border-red-500" : "border-[#262626]"
// // //                   } rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all`}
// // //                 />
// // //                 {errors[f.name] && (
// // //                   <p className="mt-1 text-xs text-red-400">{errors[f.name]}</p>
// // //                 )}
// // //               </div>
// // //             ))}
// // //           </div>

// // //           <label className="flex items-start gap-2 text-xs text-gray-400 mb-6 cursor-pointer">
// // //             <input type="checkbox" className="mt-0.5 rounded" />
// // //             <span>
// // //               I agree to the{" "}
// // //               <button className="text-[#C9A84C] hover:underline">
// // //                 Terms & Conditions
// // //               </button>{" "}
// // //               and{" "}
// // //               <button className="text-[#C9A84C] hover:underline">
// // //                 Privacy Policy
// // //               </button>
// // //             </span>
// // //           </label>

// // //           <button
// // //             onClick={submit}
// // //             disabled={isLoading}
// // //             className={`w-full py-3.5 bg-[#C9A84C] text-black font-black rounded-xl transition-all tracking-wide text-sm ${
// // //               isLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#E8C97A]"
// // //             }`}
// // //           >
// // //             {isLoading ? (
// // //               <span className="flex items-center justify-center gap-2">
// // //                 <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
// // //                   <circle
// // //                     className="opacity-25"
// // //                     cx="12"
// // //                     cy="12"
// // //                     r="10"
// // //                     stroke="currentColor"
// // //                     strokeWidth="4"
// // //                     fill="none"
// // //                   />
// // //                   <path
// // //                     className="opacity-75"
// // //                     fill="currentColor"
// // //                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
// // //                   />
// // //                 </svg>
// // //                 Creating Account...
// // //               </span>
// // //             ) : (
// // //               "CREATE ACCOUNT →"
// // //             )}
// // //           </button>

// // //           <div className="mt-5 text-center text-sm text-gray-400">
// // //             Already have an account?{" "}
// // //             <button
// // //               onClick={() => setPage("Login")}
// // //               className="text-[#C9A84C] font-semibold hover:underline"
// // //             >
// // //               Sign in
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // import { useState } from "react";
// // // import axios from "axios";

// // // // API Base URL
// // // const API_URL = "https://admin.softzs.org/api/v1";

// // // export default function RegisterPage({ setPage, setUser }) {
// // //   const [form, setForm] = useState({
// // //     name: "",
// // //     email: "",
// // //     phone: "",
// // //     password: "",
// // //     confirm: "",
// // //   });
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [errors, setErrors] = useState({});
// // //   const [done, setDone] = useState(false);
// // //   const [showPass, setShowPass] = useState(false);
// // //   const [showConfirmPass, setShowConfirmPass] = useState(false);

// // //   const handle = (e) => {
// // //     setForm({ ...form, [e.target.name]: e.target.value });
// // //     // Clear error when user starts typing
// // //     if (errors[e.target.name]) {
// // //       setErrors({ ...errors, [e.target.name]: "" });
// // //     }
// // //     setError("");
// // //   };

// // //   const validateForm = () => {
// // //     const newErrors = {};
// // //     if (!form.name) newErrors.name = "Full name is required";
// // //     if (!form.email) newErrors.email = "Email is required";
// // //     else if (!/\S+@\S+\.\S+/.test(form.email)) {
// // //       newErrors.email = "Please enter a valid email";
// // //     }
// // //     if (!form.phone) newErrors.phone = "Phone number is required";
// // //     else if (!/^\d{11}$/.test(form.phone)) {
// // //       newErrors.phone = "Phone number must be 11 digits";
// // //     }
// // //     if (!form.password) newErrors.password = "Password is required";
// // //     else if (form.password.length < 8) {
// // //       newErrors.password = "Password must be at least 8 characters";
// // //     }
// // //     if (!form.confirm) newErrors.confirm = "Please confirm your password";
// // //     else if (form.password !== form.confirm) {
// // //       newErrors.confirm = "Passwords do not match";
// // //     }
// // //     return newErrors;
// // //   };

// // //   const submit = async () => {
// // //     const newErrors = validateForm();
// // //     if (Object.keys(newErrors).length > 0) {
// // //       setErrors(newErrors);
// // //       return;
// // //     }

// // //     setIsLoading(true);
// // //     setError("");

// // //     try {
// // //       const response = await axios.post(`${API_URL}/user/registration`, {
// // //         name: form.name,
// // //         email: form.email,
// // //         number: form.phone,
// // //         password: form.password,
// // //         confirmationPassword: form.confirm,
// // //         address: "Dhaka, Bangladesh",
// // //       });

// // //       if (response.data.success === true) {
// // //         // Registration successful
// // //         setDone(true);
// // //         // Auto login after registration
// // //         setUser({
// // //           name: form.name,
// // //           email: form.email,
// // //           role: "user",
// // //           phone: form.phone,
// // //           country: "Bangladesh",
// // //           joined: new Date().toLocaleDateString("en-US", {
// // //             month: "long",
// // //             year: "numeric",
// // //           }),
// // //         });
// // //       }
// // //     } catch (err) {
// // //       if (err.response) {
// // //         // Laravel validation errors
// // //         if (err.response.data.errors) {
// // //           const fieldErrors = {};
// // //           Object.keys(err.response.data.errors).forEach((key) => {
// // //             fieldErrors[key] = err.response.data.errors[key][0];
// // //           });
// // //           setErrors(fieldErrors);
// // //         } else {
// // //           setError(err.response.data.message || "Registration failed");
// // //         }
// // //       } else if (err.request) {
// // //         setError("Network error. Please check your connection.");
// // //       } else {
// // //         setError("Something went wrong. Please try again.");
// // //       }
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   // Enter key press handler
// // //   const handleKeyPress = (e) => {
// // //     if (e.key === "Enter") {
// // //       submit();
// // //     }
// // //   };

// // //   if (done) {
// // //     return (
// // //       <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12">
// // //         <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl xs:rounded-2xl p-6 xs:p-8 sm:p-10 md:p-12 max-w-md w-full text-center">
// // //           <div className="w-14 h-14 xs:w-16 xs:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 xs:mb-5">
// // //             <svg
// // //               className="w-7 h-7 xs:w-8 xs:h-8 text-[#C9A84C]"
// // //               fill="none"
// // //               stroke="currentColor"
// // //               strokeWidth="2"
// // //               viewBox="0 0 24 24"
// // //             >
// // //               <polyline points="20 6 9 17 4 12" />
// // //             </svg>
// // //           </div>
// // //           <h2 className="text-xl xs:text-2xl sm:text-3xl font-black text-white mb-2">
// // //             Account Created!
// // //           </h2>
// // //           <p className="text-gray-400 mb-6 xs:mb-8 text-xs xs:text-sm">
// // //             Welcome, <span className="text-white">{form.name}</span>. Your
// // //             account is ready.
// // //           </p>
// // //           <button
// // //             onClick={() => setPage("UserDashboard")}
// // //             className="w-full py-2.5 xs:py-3 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl hover:bg-[#E8C97A] transition-all text-xs xs:text-sm active:scale-[0.98] touch-manipulation"
// // //           >
// // //             Go to Dashboard →
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   const fields = [
// // //     {
// // //       label: "Full Name",
// // //       name: "name",
// // //       type: "text",
// // //       placeholder: "Your full name",
// // //       full: true,
// // //     },
// // //     {
// // //       label: "Email Address",
// // //       name: "email",
// // //       type: "email",
// // //       placeholder: "email@example.com",
// // //     },
// // //     {
// // //       label: "Phone Number",
// // //       name: "phone",
// // //       type: "tel",
// // //       placeholder: "017xxxxxxxx",
// // //     },
// // //     {
// // //       label: "Password",
// // //       name: "password",
// // //       type: "password",
// // //       placeholder: "Min 8 characters",
// // //     },
// // //     {
// // //       label: "Confirm Password",
// // //       name: "confirm",
// // //       type: "password",
// // //       placeholder: "Repeat password",
// // //     },
// // //   ];

// // //   return (
// // //     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
// // //       <div className="w-full max-w-lg">
// // //         {/* Logo & Header */}
// // //         <div className="text-center mb-6 xs:mb-8 sm:mb-10">
// // //           <div className="inline-flex items-center gap-2 mb-3 xs:mb-4">
// // //             <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
// // //               <svg
// // //                 className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 strokeWidth="1.5"
// // //                 viewBox="0 0 24 24"
// // //               >
// // //                 <circle cx="12" cy="12" r="10" />
// // //                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
// // //               </svg>
// // //             </div>
// // //             <div className="text-left">
// // //               <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
// // //                 BD GLOBAL
// // //               </div>
// // //               <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
// // //                 Trade & Logistics
// // //               </div>
// // //             </div>
// // //           </div>
// // //           <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
// // //             Create Account
// // //           </h1>
// // //           <p className="text-gray-400 text-xs xs:text-sm">
// // //             Join BD Global Trade today
// // //           </p>
// // //         </div>

// // //         {/* Register Form Card */}
// // //         <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
// // //           {/* Error Message */}
// // //           {error && (
// // //             <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
// // //               <p className="text-red-400 text-xs xs:text-sm text-center">
// // //                 {error}
// // //               </p>
// // //             </div>
// // //           )}

// // //           <div className="space-y-3 xs:space-y-4">
// // //             {/* Name - Full Width */}
// // //             <div>
// // //               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// // //                 Full Name <span className="text-[#C9A84C]">*</span>
// // //               </label>
// // //               <input
// // //                 type="text"
// // //                 name="name"
// // //                 value={form.name}
// // //                 onChange={handle}
// // //                 onKeyPress={handleKeyPress}
// // //                 placeholder="Your full name"
// // //                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// // //                   errors.name ? "border-red-500" : "border-[#262626]"
// // //                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// // //               />
// // //               {errors.name && (
// // //                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// // //                   {errors.name}
// // //                 </p>
// // //               )}
// // //             </div>

// // //             {/* Email & Phone - Grid */}
// // //             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
// // //               <div>
// // //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// // //                   Email <span className="text-[#C9A84C]">*</span>
// // //                 </label>
// // //                 <input
// // //                   type="email"
// // //                   name="email"
// // //                   value={form.email}
// // //                   onChange={handle}
// // //                   onKeyPress={handleKeyPress}
// // //                   placeholder="email@example.com"
// // //                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// // //                     errors.email ? "border-red-500" : "border-[#262626]"
// // //                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// // //                 />
// // //                 {errors.email && (
// // //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// // //                     {errors.email}
// // //                   </p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// // //                   Phone <span className="text-[#C9A84C]">*</span>
// // //                 </label>
// // //                 <input
// // //                   type="tel"
// // //                   name="phone"
// // //                   value={form.phone}
// // //                   onChange={handle}
// // //                   onKeyPress={handleKeyPress}
// // //                   placeholder="017xxxxxxxx"
// // //                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// // //                     errors.phone ? "border-red-500" : "border-[#262626]"
// // //                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// // //                 />
// // //                 {errors.phone && (
// // //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// // //                     {errors.phone}
// // //                   </p>
// // //                 )}
// // //               </div>
// // //             </div>

// // //             {/* Password & Confirm Password - Grid */}
// // //             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
// // //               <div>
// // //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// // //                   Password <span className="text-[#C9A84C]">*</span>
// // //                 </label>
// // //                 <div className="relative">
// // //                   <input
// // //                     type={showPass ? "text" : "password"}
// // //                     name="password"
// // //                     value={form.password}
// // //                     onChange={handle}
// // //                     onKeyPress={handleKeyPress}
// // //                     placeholder="Min 8 characters"
// // //                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// // //                       errors.password ? "border-red-500" : "border-[#262626]"
// // //                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// // //                   />
// // //                   <button
// // //                     onClick={() => setShowPass(!showPass)}
// // //                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
// // //                     type="button"
// // //                   >
// // //                     <svg
// // //                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
// // //                       fill="none"
// // //                       stroke="currentColor"
// // //                       viewBox="0 0 24 24"
// // //                     >
// // //                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
// // //                       <circle cx="12" cy="12" r="3" />
// // //                     </svg>
// // //                   </button>
// // //                 </div>
// // //                 {errors.password && (
// // //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// // //                     {errors.password}
// // //                   </p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// // //                   Confirm Password <span className="text-[#C9A84C]">*</span>
// // //                 </label>
// // //                 <div className="relative">
// // //                   <input
// // //                     type={showConfirmPass ? "text" : "password"}
// // //                     name="confirm"
// // //                     value={form.confirm}
// // //                     onChange={handle}
// // //                     onKeyPress={handleKeyPress}
// // //                     placeholder="Repeat password"
// // //                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// // //                       errors.confirm ? "border-red-500" : "border-[#262626]"
// // //                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// // //                   />
// // //                   <button
// // //                     onClick={() => setShowConfirmPass(!showConfirmPass)}
// // //                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
// // //                     type="button"
// // //                   >
// // //                     <svg
// // //                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
// // //                       fill="none"
// // //                       stroke="currentColor"
// // //                       viewBox="0 0 24 24"
// // //                     >
// // //                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
// // //                       <circle cx="12" cy="12" r="3" />
// // //                     </svg>
// // //                   </button>
// // //                 </div>
// // //                 {errors.confirm && (
// // //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// // //                     {errors.confirm}
// // //                   </p>
// // //                 )}
// // //               </div>
// // //             </div>

// // //             {/* Terms & Conditions */}
// // //             <label className="flex items-start gap-2 text-[10px] xs:text-xs text-gray-400 cursor-pointer">
// // //               <input
// // //                 type="checkbox"
// // //                 className="mt-0.5 rounded accent-[#C9A84C]"
// // //               />
// // //               <span>
// // //                 I agree to the{" "}
// // //                 <button
// // //                   onClick={() => setPage("Terms")}
// // //                   className="text-[#C9A84C] hover:underline"
// // //                 >
// // //                   Terms & Conditions
// // //                 </button>{" "}
// // //                 and{" "}
// // //                 <button
// // //                   onClick={() => setPage("Privacy")}
// // //                   className="text-[#C9A84C] hover:underline"
// // //                 >
// // //                   Privacy Policy
// // //                 </button>
// // //               </span>
// // //             </label>

// // //             {/* Submit Button */}
// // //             <button
// // //               onClick={submit}
// // //               disabled={isLoading}
// // //               className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
// // //                 isLoading
// // //                   ? "opacity-50 cursor-not-allowed"
// // //                   : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
// // //               }`}
// // //             >
// // //               {isLoading ? (
// // //                 <span className="flex items-center justify-center gap-2">
// // //                   <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
// // //                     <circle
// // //                       className="opacity-25"
// // //                       cx="12"
// // //                       cy="12"
// // //                       r="10"
// // //                       stroke="currentColor"
// // //                       strokeWidth="4"
// // //                       fill="none"
// // //                     />
// // //                     <path
// // //                       className="opacity-75"
// // //                       fill="currentColor"
// // //                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
// // //                     />
// // //                   </svg>
// // //                   Creating Account...
// // //                 </span>
// // //               ) : (
// // //                 "CREATE ACCOUNT →"
// // //               )}
// // //             </button>
// // //           </div>

// // //           {/* Login Link */}
// // //           <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
// // //             Already have an account?{" "}
// // //             <button
// // //               onClick={() => setPage("Login")}
// // //               className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
// // //             >
// // //               Sign in
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Footer Text */}
// // //         <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
// // //           Secure registration powered by BD Global Trade
// // //         </p>
// // //       </div>

// // //       {/* CSS for touch manipulation */}
// // //       <style jsx>{`
// // //         .touch-manipulation {
// // //           touch-action: manipulation;
// // //         }
// // //       `}</style>
// // //     </div>
// // //   );
// // // }

// // import { useState } from "react";
// // import axios from "axios";

// // // API Base URL
// // const API_URL = "http://127.0.0.1:8000/api/v1";

// // export default function RegisterPage({ setPage, setUser }) {
// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     address: "",
// //     password: "",
// //     confirm: "",
// //   });
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [errors, setErrors] = useState({});
// //   const [done, setDone] = useState(false);
// //   const [showPass, setShowPass] = useState(false);
// //   const [showConfirmPass, setShowConfirmPass] = useState(false);

// //   const handle = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //     // Clear error when user starts typing
// //     if (errors[e.target.name]) {
// //       setErrors({ ...errors, [e.target.name]: "" });
// //     }
// //     setError("");
// //   };

// //   const validateForm = () => {
// //     const newErrors = {};
// //     if (!form.name) newErrors.name = "Full name is required";
// //     if (!form.email) newErrors.email = "Email is required";
// //     else if (!/\S+@\S+\.\S+/.test(form.email)) {
// //       newErrors.email = "Please enter a valid email";
// //     }
// //     if (!form.phone) newErrors.phone = "Phone number is required";
// //     else if (!/^\d{11}$/.test(form.phone)) {
// //       newErrors.phone = "Phone number must be 11 digits";
// //     }
// //     if (!form.address) newErrors.address = "Address is required";
// //     if (!form.password) newErrors.password = "Password is required";
// //     else if (form.password.length < 8) {
// //       newErrors.password = "Password must be at least 8 characters";
// //     }
// //     if (!form.confirm) newErrors.confirm = "Please confirm your password";
// //     else if (form.password !== form.confirm) {
// //       newErrors.confirm = "Passwords do not match";
// //     }
// //     return newErrors;
// //   };

// //   const submit = async () => {
// //     const newErrors = validateForm();
// //     if (Object.keys(newErrors).length > 0) {
// //       setErrors(newErrors);
// //       return;
// //     }

// //     setIsLoading(true);
// //     setError("");

// //     try {
// //       const response = await axios.post(`${API_URL}/user/register`, {
// //         name: form.name,
// //         email: form.email,
// //         number: form.phone,
// //         address: form.address,
// //         password: form.password,
// //         confirmationPassword: form.confirm,
// //       });

// //       console.log("Registration Response:", response.data);

// //       if (response.data.success === true) {
// //         // Registration successful
// //         setDone(true);
// //         // Auto login after registration
// //         setUser({
// //           name: form.name,
// //           email: form.email,
// //           phone: form.phone,
// //           address: form.address,
// //           role: "user",
// //           country: "Bangladesh",
// //           joined: new Date().toLocaleDateString("en-US", {
// //             month: "long",
// //             year: "numeric",
// //           }),
// //         });
// //       } else {
// //         setError(response.data.message || "Registration failed");
// //       }
// //     } catch (err) {
// //       console.error("Registration Error:", err);
// //       if (err.response) {
// //         // Laravel validation errors
// //         if (err.response.data.errors) {
// //           const fieldErrors = {};
// //           Object.keys(err.response.data.errors).forEach((key) => {
// //             fieldErrors[key] = err.response.data.errors[key][0];
// //           });
// //           setErrors(fieldErrors);
// //         } else {
// //           setError(err.response.data.message || "Registration failed");
// //         }
// //       } else if (err.request) {
// //         setError("Network error. Please check your connection.");
// //       } else {
// //         setError("Something went wrong. Please try again.");
// //       }
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   // Enter key press handler
// //   const handleKeyPress = (e) => {
// //     if (e.key === "Enter") {
// //       submit();
// //     }
// //   };

// //   if (done) {
// //     return (
// //       <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12">
// //         <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl xs:rounded-2xl p-6 xs:p-8 sm:p-10 md:p-12 max-w-md w-full text-center">
// //           <div className="w-14 h-14 xs:w-16 xs:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 xs:mb-5">
// //             <svg
// //               className="w-7 h-7 xs:w-8 xs:h-8 text-[#C9A84C]"
// //               fill="none"
// //               stroke="currentColor"
// //               strokeWidth="2"
// //               viewBox="0 0 24 24"
// //             >
// //               <polyline points="20 6 9 17 4 12" />
// //             </svg>
// //           </div>
// //           <h2 className="text-xl xs:text-2xl sm:text-3xl font-black text-white mb-2">
// //             Account Created!
// //           </h2>
// //           <p className="text-gray-400 mb-6 xs:mb-8 text-xs xs:text-sm">
// //             Welcome, <span className="text-white">{form.name}</span>. Your
// //             account is ready.
// //           </p>
// //           <button
// //             onClick={() => setPage("UserDashboard")}
// //             className="w-full py-2.5 xs:py-3 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl hover:bg-[#E8C97A] transition-all text-xs xs:text-sm active:scale-[0.98] touch-manipulation"
// //           >
// //             Go to Dashboard →
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
// //       <div className="w-full max-w-lg">
// //         {/* Logo & Header */}
// //         <div className="text-center mb-6 xs:mb-8 sm:mb-10">
// //           <div className="inline-flex items-center gap-2 mb-3 xs:mb-4">
// //             <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
// //               <svg
// //                 className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="1.5"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <circle cx="12" cy="12" r="10" />
// //                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
// //               </svg>
// //             </div>
// //             <div className="text-left">
// //               <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
// //                 BD GLOBAL
// //               </div>
// //               <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
// //                 Trade & Logistics
// //               </div>
// //             </div>
// //           </div>
// //           <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
// //             Create Account
// //           </h1>
// //           <p className="text-gray-400 text-xs xs:text-sm">
// //             Join BD Global Trade today
// //           </p>
// //         </div>

// //         {/* Register Form Card */}
// //         <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
// //           {/* Error Message */}
// //           {error && (
// //             <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
// //               <p className="text-red-400 text-xs xs:text-sm text-center">
// //                 {error}
// //               </p>
// //             </div>
// //           )}

// //           <div className="space-y-3 xs:space-y-4">
// //             {/* Name - Full Width */}
// //             <div>
// //               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// //                 Full Name <span className="text-[#C9A84C]">*</span>
// //               </label>
// //               <input
// //                 type="text"
// //                 name="name"
// //                 value={form.name}
// //                 onChange={handle}
// //                 onKeyPress={handleKeyPress}
// //                 placeholder="Your full name"
// //                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// //                   errors.name ? "border-red-500" : "border-[#262626]"
// //                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// //               />
// //               {errors.name && (
// //                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// //                   {errors.name}
// //                 </p>
// //               )}
// //             </div>

// //             {/* Email & Phone - Grid */}
// //             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
// //               <div>
// //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// //                   Email <span className="text-[#C9A84C]">*</span>
// //                 </label>
// //                 <input
// //                   type="email"
// //                   name="email"
// //                   value={form.email}
// //                   onChange={handle}
// //                   onKeyPress={handleKeyPress}
// //                   placeholder="email@example.com"
// //                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// //                     errors.email ? "border-red-500" : "border-[#262626]"
// //                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// //                 />
// //                 {errors.email && (
// //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// //                     {errors.email}
// //                   </p>
// //                 )}
// //               </div>

// //               <div>
// //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// //                   Phone <span className="text-[#C9A84C]">*</span>
// //                 </label>
// //                 <input
// //                   type="tel"
// //                   name="phone"
// //                   value={form.phone}
// //                   onChange={handle}
// //                   onKeyPress={handleKeyPress}
// //                   placeholder="017xxxxxxxx"
// //                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// //                     errors.phone ? "border-red-500" : "border-[#262626]"
// //                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// //                 />
// //                 {errors.phone && (
// //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// //                     {errors.phone}
// //                   </p>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Address - Full Width */}
// //             <div>
// //               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// //                 Address <span className="text-[#C9A84C]">*</span>
// //               </label>
// //               <input
// //                 type="text"
// //                 name="address"
// //                 value={form.address}
// //                 onChange={handle}
// //                 onKeyPress={handleKeyPress}
// //                 placeholder="Your address"
// //                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// //                   errors.address ? "border-red-500" : "border-[#262626]"
// //                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// //               />
// //               {errors.address && (
// //                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// //                   {errors.address}
// //                 </p>
// //               )}
// //             </div>

// //             {/* Password & Confirm Password - Grid */}
// //             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
// //               <div>
// //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// //                   Password <span className="text-[#C9A84C]">*</span>
// //                 </label>
// //                 <div className="relative">
// //                   <input
// //                     type={showPass ? "text" : "password"}
// //                     name="password"
// //                     value={form.password}
// //                     onChange={handle}
// //                     onKeyPress={handleKeyPress}
// //                     placeholder="Min 8 characters"
// //                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// //                       errors.password ? "border-red-500" : "border-[#262626]"
// //                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// //                   />
// //                   <button
// //                     onClick={() => setShowPass(!showPass)}
// //                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
// //                     type="button"
// //                   >
// //                     <svg
// //                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
// //                       fill="none"
// //                       stroke="currentColor"
// //                       viewBox="0 0 24 24"
// //                     >
// //                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
// //                       <circle cx="12" cy="12" r="3" />
// //                     </svg>
// //                   </button>
// //                 </div>
// //                 {errors.password && (
// //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// //                     {errors.password}
// //                   </p>
// //                 )}
// //               </div>

// //               <div>
// //                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
// //                   Confirm Password <span className="text-[#C9A84C]">*</span>
// //                 </label>
// //                 <div className="relative">
// //                   <input
// //                     type={showConfirmPass ? "text" : "password"}
// //                     name="confirm"
// //                     value={form.confirm}
// //                     onChange={handle}
// //                     onKeyPress={handleKeyPress}
// //                     placeholder="Repeat password"
// //                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
// //                       errors.confirm ? "border-red-500" : "border-[#262626]"
// //                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
// //                   />
// //                   <button
// //                     onClick={() => setShowConfirmPass(!showConfirmPass)}
// //                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
// //                     type="button"
// //                   >
// //                     <svg
// //                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
// //                       fill="none"
// //                       stroke="currentColor"
// //                       viewBox="0 0 24 24"
// //                     >
// //                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
// //                       <circle cx="12" cy="12" r="3" />
// //                     </svg>
// //                   </button>
// //                 </div>
// //                 {errors.confirm && (
// //                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
// //                     {errors.confirm}
// //                   </p>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Terms & Conditions */}
// //             <label className="flex items-start gap-2 text-[10px] xs:text-xs text-gray-400 cursor-pointer">
// //               <input
// //                 type="checkbox"
// //                 className="mt-0.5 rounded accent-[#C9A84C]"
// //               />
// //               <span>
// //                 I agree to the{" "}
// //                 <button
// //                   onClick={() => setPage("Terms")}
// //                   className="text-[#C9A84C] hover:underline"
// //                 >
// //                   Terms & Conditions
// //                 </button>{" "}
// //                 and{" "}
// //                 <button
// //                   onClick={() => setPage("Privacy")}
// //                   className="text-[#C9A84C] hover:underline"
// //                 >
// //                   Privacy Policy
// //                 </button>
// //               </span>
// //             </label>

// //             {/* Submit Button */}
// //             <button
// //               onClick={submit}
// //               disabled={isLoading}
// //               className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
// //                 isLoading
// //                   ? "opacity-50 cursor-not-allowed"
// //                   : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
// //               }`}
// //             >
// //               {isLoading ? (
// //                 <span className="flex items-center justify-center gap-2">
// //                   <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
// //                     <circle
// //                       className="opacity-25"
// //                       cx="12"
// //                       cy="12"
// //                       r="10"
// //                       stroke="currentColor"
// //                       strokeWidth="4"
// //                       fill="none"
// //                     />
// //                     <path
// //                       className="opacity-75"
// //                       fill="currentColor"
// //                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
// //                     />
// //                   </svg>
// //                   Creating Account...
// //                 </span>
// //               ) : (
// //                 "CREATE ACCOUNT →"
// //               )}
// //             </button>
// //           </div>

// //           {/* Login Link */}
// //           <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
// //             Already have an account?{" "}
// //             <button
// //               onClick={() => setPage("Login")}
// //               className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
// //             >
// //               Sign in
// //             </button>
// //           </div>
// //         </div>

// //         {/* Footer Text */}
// //         <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
// //           Secure registration powered by BD Global Trade
// //         </p>
// //       </div>

// //       {/* CSS for touch manipulation */}
// //       <style jsx>{`
// //         .touch-manipulation {
// //           touch-action: manipulation;
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }

// import { useState } from "react";
// import axios from "axios";

// // API Base URL
// const API_URL = "http://127.0.0.1:8000/api/v1";

// export default function RegisterPage({ setPage, setUser }) {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     password: "",
//     confirm: "",
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [errors, setErrors] = useState({});
//   const [done, setDone] = useState(false);
//   const [showPass, setShowPass] = useState(false);
//   const [showConfirmPass, setShowConfirmPass] = useState(false);

//   const handle = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     // Clear error when user starts typing
//     if (errors[e.target.name]) {
//       setErrors({ ...errors, [e.target.name]: "" });
//     }
//     setError("");
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!form.name) newErrors.name = "Full name is required";
//     if (!form.email) newErrors.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = "Please enter a valid email";
//     }
//     if (!form.phone) newErrors.phone = "Phone number is required";
//     else if (!/^\d{11}$/.test(form.phone)) {
//       newErrors.phone = "Phone number must be 11 digits";
//     }
//     if (!form.address) newErrors.address = "Address is required";
//     if (!form.password) newErrors.password = "Password is required";
//     else if (form.password.length < 8) {
//       newErrors.password = "Password must be at least 8 characters";
//     }
//     if (!form.confirm) newErrors.confirm = "Please confirm your password";
//     else if (form.password !== form.confirm) {
//       newErrors.confirm = "Passwords do not match";
//     }
//     return newErrors;
//   };

//   const submit = async () => {
//     const newErrors = validateForm();
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     setIsLoading(true);
//     setError("");

//     try {
//       const response = await axios.post(`${API_URL}/user/register`, {
//         name: form.name,
//         email: form.email,
//         number: form.phone,
//         address: form.address,
//         password: form.password,
//         confirmationPassword: form.confirm,
//       });

//       console.log("Registration Response:", response.data);

//       if (response.data.success === true) {
//         // Registration successful
//         setDone(true);
//         // Store user data in localStorage
//         const userData = {
//           name: form.name,
//           email: form.email,
//           phone: form.phone,
//           address: form.address,
//           role: "user",
//           country: "Bangladesh",
//           joined: new Date().toLocaleDateString("en-US", {
//             month: "long",
//             year: "numeric",
//           }),
//         };
//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);
//       } else {
//         setError(response.data.message || "Registration failed");
//       }
//     } catch (err) {
//       console.error("Registration Error:", err);
//       if (err.response) {
//         // Laravel validation errors
//         if (err.response.data.errors) {
//           const fieldErrors = {};
//           Object.keys(err.response.data.errors).forEach((key) => {
//             fieldErrors[key] = err.response.data.errors[key][0];
//           });
//           setErrors(fieldErrors);
//         } else {
//           setError(err.response.data.message || "Registration failed");
//         }
//       } else if (err.request) {
//         setError("Network error. Please check your connection.");
//       } else {
//         setError("Something went wrong. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Enter key press handler
//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       submit();
//     }
//   };

//   // After successful registration, show success message with option to login
//   if (done) {
//     return (
//       <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12">
//         <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl xs:rounded-2xl p-6 xs:p-8 sm:p-10 md:p-12 max-w-md w-full text-center">
//           <div className="w-14 h-14 xs:w-16 xs:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 xs:mb-5">
//             <svg
//               className="w-7 h-7 xs:w-8 xs:h-8 text-[#C9A84C]"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <polyline points="20 6 9 17 4 12" />
//             </svg>
//           </div>
//           <h2 className="text-xl xs:text-2xl sm:text-3xl font-black text-white mb-2">
//             Account Created!
//           </h2>
//           <p className="text-gray-400 mb-4 xs:mb-5 text-xs xs:text-sm">
//             Welcome, <span className="text-white">{form.name}</span>. Your
//             account is ready.
//           </p>
//           <p className="text-gray-500 text-[10px] xs:text-xs mb-6 xs:mb-8">
//             Please login to access your dashboard
//           </p>
//           <div className="flex flex-col xs:flex-row gap-3 xs:gap-4">
//             <button
//               onClick={() => setPage("Login")}
//               className="flex-1 py-2.5 xs:py-3 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl hover:bg-[#E8C97A] transition-all text-xs xs:text-sm active:scale-[0.98] touch-manipulation"
//             >
//               Login Now →
//             </button>
//             <button
//               onClick={() => setPage("UserDashboard")}
//               className="flex-1 py-2.5 xs:py-3 border border-[#262626] text-gray-300 font-semibold rounded-lg xs:rounded-xl hover:border-[#C9A84C]/30 hover:text-white transition-all text-xs xs:text-sm active:scale-[0.98] touch-manipulation"
//             >
//               Go to Dashboard
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
//       <div className="w-full max-w-lg">
//         {/* Logo & Header */}
//         <div className="text-center mb-6 xs:mb-8 sm:mb-10">
//           <div className="inline-flex items-center gap-2 mb-3 xs:mb-4">
//             <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
//               <svg
//                 className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
//               </svg>
//             </div>
//             <div className="text-left">
//               <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
//                 BD GLOBAL
//               </div>
//               <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
//                 Trade & Logistics
//               </div>
//             </div>
//           </div>
//           <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
//             Create Account
//           </h1>
//           <p className="text-gray-400 text-xs xs:text-sm">
//             Join BD Global Trade today
//           </p>
//         </div>

//         {/* Register Form Card */}
//         <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
//               <p className="text-red-400 text-xs xs:text-sm text-center">
//                 {error}
//               </p>
//             </div>
//           )}

//           <div className="space-y-3 xs:space-y-4">
//             {/* Name - Full Width */}
//             <div>
//               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                 Full Name <span className="text-[#C9A84C]">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={form.name}
//                 onChange={handle}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Your full name"
//                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                   errors.name ? "border-red-500" : "border-[#262626]"
//                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//               />
//               {errors.name && (
//                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                   {errors.name}
//                 </p>
//               )}
//             </div>

//             {/* Email & Phone - Grid */}
//             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Email <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handle}
//                   onKeyPress={handleKeyPress}
//                   placeholder="email@example.com"
//                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                     errors.email ? "border-red-500" : "border-[#262626]"
//                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                 />
//                 {errors.email && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.email}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Phone <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={form.phone}
//                   onChange={handle}
//                   onKeyPress={handleKeyPress}
//                   placeholder="017xxxxxxxx"
//                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                     errors.phone ? "border-red-500" : "border-[#262626]"
//                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                 />
//                 {errors.phone && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.phone}
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Address - Full Width */}
//             <div>
//               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                 Address <span className="text-[#C9A84C]">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="address"
//                 value={form.address}
//                 onChange={handle}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Your address"
//                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                   errors.address ? "border-red-500" : "border-[#262626]"
//                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//               />
//               {errors.address && (
//                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                   {errors.address}
//                 </p>
//               )}
//             </div>

//             {/* Password & Confirm Password - Grid */}
//             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Password <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <div className="relative">
//                   <input
//                     type={showPass ? "text" : "password"}
//                     name="password"
//                     value={form.password}
//                     onChange={handle}
//                     onKeyPress={handleKeyPress}
//                     placeholder="Min 8 characters"
//                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                       errors.password ? "border-red-500" : "border-[#262626]"
//                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                   />
//                   <button
//                     onClick={() => setShowPass(!showPass)}
//                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
//                     type="button"
//                   >
//                     <svg
//                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                       <circle cx="12" cy="12" r="3" />
//                     </svg>
//                   </button>
//                 </div>
//                 {errors.password && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.password}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Confirm Password <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <div className="relative">
//                   <input
//                     type={showConfirmPass ? "text" : "password"}
//                     name="confirm"
//                     value={form.confirm}
//                     onChange={handle}
//                     onKeyPress={handleKeyPress}
//                     placeholder="Repeat password"
//                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                       errors.confirm ? "border-red-500" : "border-[#262626]"
//                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                   />
//                   <button
//                     onClick={() => setShowConfirmPass(!showConfirmPass)}
//                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
//                     type="button"
//                   >
//                     <svg
//                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                       <circle cx="12" cy="12" r="3" />
//                     </svg>
//                   </button>
//                 </div>
//                 {errors.confirm && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.confirm}
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Terms & Conditions */}
//             <label className="flex items-start gap-2 text-[10px] xs:text-xs text-gray-400 cursor-pointer">
//               <input
//                 type="checkbox"
//                 className="mt-0.5 rounded accent-[#C9A84C]"
//               />
//               <span>
//                 I agree to the{" "}
//                 <button
//                   onClick={() => setPage("Terms")}
//                   className="text-[#C9A84C] hover:underline"
//                 >
//                   Terms & Conditions
//                 </button>{" "}
//                 and{" "}
//                 <button
//                   onClick={() => setPage("Privacy")}
//                   className="text-[#C9A84C] hover:underline"
//                 >
//                   Privacy Policy
//                 </button>
//               </span>
//             </label>

//             {/* Submit Button */}
//             <button
//               onClick={submit}
//               disabled={isLoading}
//               className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
//                 isLoading
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
//               }`}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                       fill="none"
//                     />
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     />
//                   </svg>
//                   Creating Account...
//                 </span>
//               ) : (
//                 "CREATE ACCOUNT →"
//               )}
//             </button>
//           </div>

//           {/* Login Link */}
//           <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
//             Already have an account?{" "}
//             <button
//               onClick={() => setPage("Login")}
//               className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
//             >
//               Sign in
//             </button>
//           </div>
//         </div>

//         {/* Footer Text */}
//         <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
//           Secure registration powered by BD Global Trade
//         </p>
//       </div>

//       {/* CSS for touch manipulation */}
//       <style jsx>{`
//         .touch-manipulation {
//           touch-action: manipulation;
//         }
//       `}</style>
//     </div>
//   );
// }

// import { useState } from "react";
// import axios from "axios";

// // API Base URL
// const API_URL = "https://admin.softzs.org/api/v1";

// export default function RegisterPage({ setPage, setUser }) {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     password: "",
//     confirm: "",
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [errors, setErrors] = useState({});
//   const [showPass, setShowPass] = useState(false);
//   const [showConfirmPass, setShowConfirmPass] = useState(false);

//   const handle = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     // Clear error when user starts typing
//     if (errors[e.target.name]) {
//       setErrors({ ...errors, [e.target.name]: "" });
//     }
//     setError("");
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!form.name) newErrors.name = "Full name is required";
//     if (!form.email) newErrors.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = "Please enter a valid email";
//     }
//     if (!form.phone) newErrors.phone = "Phone number is required";
//     else if (!/^\d{11}$/.test(form.phone)) {
//       newErrors.phone = "Phone number must be 11 digits";
//     }
//     if (!form.address) newErrors.address = "Address is required";
//     if (!form.password) newErrors.password = "Password is required";
//     else if (form.password.length < 8) {
//       newErrors.password = "Password must be at least 8 characters";
//     }
//     if (!form.confirm) newErrors.confirm = "Please confirm your password";
//     else if (form.password !== form.confirm) {
//       newErrors.confirm = "Passwords do not match";
//     }
//     return newErrors;
//   };

//   const submit = async () => {
//     const newErrors = validateForm();
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     setIsLoading(true);
//     setError("");

//     try {
//       // Step 1: Register the user
//       const registerResponse = await axios.post(`${API_URL}/user/register`, {
//         name: form.name,
//         email: form.email,
//         number: form.phone,
//         address: form.address,
//         password: form.password,
//         confirmationPassword: form.confirm,
//       });

//       console.log("Registration Response:", registerResponse.data);

//       if (registerResponse.data.success === true) {
//         // Step 2: Auto login after registration
//         try {
//           const loginResponse = await axios.post(`${API_URL}/login/email`, {
//             email: form.email,
//             password: form.password,
//             device_name: "Web Browser",
//           });

//           console.log("Login Response:", loginResponse.data);

//           if (loginResponse.data.status === true) {
//             const { token, user } = loginResponse.data.data;

//             // Token এবং User Data localStorage এ save করো
//             localStorage.setItem("token", token);
//             localStorage.setItem("user", JSON.stringify(user));

//             // User সেট করো
//             setUser({
//               id: user.id,
//               name: user.name || user.username,
//               email: user.email,
//               number: user.number,
//               username: user.username,
//               role: "user",
//               company: "BD Global Trade",
//               phone: user.number || "+880 1700-000000",
//               country: "Bangladesh",
//               joined: "January 2024",
//             });

//             // User Dashboard এ navigate করো
//             setPage("UserDashboard");
//           } else {
//             setError(loginResponse.data.message || "Auto login failed");
//           }
//         } catch (loginErr) {
//           console.error("Auto Login Error:", loginErr);
//           setError(
//             "Registration successful but auto login failed. Please login manually.",
//           );
//           // Still go to login page if auto login fails
//           setPage("Login");
//         }
//       } else {
//         setError(registerResponse.data.message || "Registration failed");
//       }
//     } catch (err) {
//       console.error("Registration Error:", err);
//       if (err.response) {
//         // Laravel validation errors
//         if (err.response.data.errors) {
//           const fieldErrors = {};
//           Object.keys(err.response.data.errors).forEach((key) => {
//             fieldErrors[key] = err.response.data.errors[key][0];
//           });
//           setErrors(fieldErrors);
//         } else {
//           setError(err.response.data.message || "Registration failed");
//         }
//       } else if (err.request) {
//         setError("Network error. Please check your connection.");
//       } else {
//         setError("Something went wrong. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Enter key press handler
//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       submit();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
//       <div className="w-full max-w-lg">
//         {/* Logo & Header */}
//         <div className="text-center mb-6 xs:mb-8 sm:mb-10">
//           <div className="inline-flex items-center gap-2 mb-3 xs:mb-4">
//             <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
//               <svg
//                 className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
//               </svg>
//             </div>
//             <div className="text-left">
//               <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
//                 BD GLOBAL
//               </div>
//               <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
//                 Trade & Logistics
//               </div>
//             </div>
//           </div>
//           <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
//             Create Account
//           </h1>
//           <p className="text-gray-400 text-xs xs:text-sm">
//             Join BD Global Trade today
//           </p>
//         </div>

//         {/* Register Form Card */}
//         <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
//               <p className="text-red-400 text-xs xs:text-sm text-center">
//                 {error}
//               </p>
//             </div>
//           )}

//           <div className="space-y-3 xs:space-y-4">
//             {/* Name - Full Width */}
//             <div>
//               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                 Full Name <span className="text-[#C9A84C]">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={form.name}
//                 onChange={handle}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Your full name"
//                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                   errors.name ? "border-red-500" : "border-[#262626]"
//                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//               />
//               {errors.name && (
//                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                   {errors.name}
//                 </p>
//               )}
//             </div>

//             {/* Email & Phone - Grid */}
//             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Email <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handle}
//                   onKeyPress={handleKeyPress}
//                   placeholder="email@example.com"
//                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                     errors.email ? "border-red-500" : "border-[#262626]"
//                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                 />
//                 {errors.email && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.email}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Phone <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={form.phone}
//                   onChange={handle}
//                   onKeyPress={handleKeyPress}
//                   placeholder="017xxxxxxxx"
//                   className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                     errors.phone ? "border-red-500" : "border-[#262626]"
//                   } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                 />
//                 {errors.phone && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.phone}
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Address - Full Width */}
//             <div>
//               <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                 Address <span className="text-[#C9A84C]">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="address"
//                 value={form.address}
//                 onChange={handle}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Your address"
//                 className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                   errors.address ? "border-red-500" : "border-[#262626]"
//                 } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//               />
//               {errors.address && (
//                 <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                   {errors.address}
//                 </p>
//               )}
//             </div>

//             {/* Password & Confirm Password - Grid */}
//             <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Password <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <div className="relative">
//                   <input
//                     type={showPass ? "text" : "password"}
//                     name="password"
//                     value={form.password}
//                     onChange={handle}
//                     onKeyPress={handleKeyPress}
//                     placeholder="Min 8 characters"
//                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                       errors.password ? "border-red-500" : "border-[#262626]"
//                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                   />
//                   <button
//                     onClick={() => setShowPass(!showPass)}
//                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
//                     type="button"
//                   >
//                     <svg
//                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                       <circle cx="12" cy="12" r="3" />
//                     </svg>
//                   </button>
//                 </div>
//                 {errors.password && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.password}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
//                   Confirm Password <span className="text-[#C9A84C]">*</span>
//                 </label>
//                 <div className="relative">
//                   <input
//                     type={showConfirmPass ? "text" : "password"}
//                     name="confirm"
//                     value={form.confirm}
//                     onChange={handle}
//                     onKeyPress={handleKeyPress}
//                     placeholder="Repeat password"
//                     className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
//                       errors.confirm ? "border-red-500" : "border-[#262626]"
//                     } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
//                   />
//                   <button
//                     onClick={() => setShowConfirmPass(!showConfirmPass)}
//                     className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
//                     type="button"
//                   >
//                     <svg
//                       className="w-3.5 h-3.5 xs:w-4 xs:h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                       <circle cx="12" cy="12" r="3" />
//                     </svg>
//                   </button>
//                 </div>
//                 {errors.confirm && (
//                   <p className="mt-1 text-[10px] xs:text-xs text-red-400">
//                     {errors.confirm}
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Terms & Conditions */}
//             <label className="flex items-start gap-2 text-[10px] xs:text-xs text-gray-400 cursor-pointer">
//               <input
//                 type="checkbox"
//                 className="mt-0.5 rounded accent-[#C9A84C]"
//               />
//               <span>
//                 I agree to the{" "}
//                 <button
//                   onClick={() => setPage("Terms")}
//                   className="text-[#C9A84C] hover:underline"
//                 >
//                   Terms & Conditions
//                 </button>{" "}
//                 and{" "}
//                 <button
//                   onClick={() => setPage("Privacy")}
//                   className="text-[#C9A84C] hover:underline"
//                 >
//                   Privacy Policy
//                 </button>
//               </span>
//             </label>

//             {/* Submit Button */}
//             <button
//               onClick={submit}
//               disabled={isLoading}
//               className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
//                 isLoading
//                   ? "opacity-50 cursor-not-allowed"
//                   : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
//               }`}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                       fill="none"
//                     />
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     />
//                   </svg>
//                   Creating Account...
//                 </span>
//               ) : (
//                 "CREATE ACCOUNT →"
//               )}
//             </button>
//           </div>

//           {/* Login Link */}
//           <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
//             Already have an account?{" "}
//             <button
//               onClick={() => setPage("Login")}
//               className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
//             >
//               Sign in
//             </button>
//           </div>
//         </div>

//         {/* Footer Text */}
//         <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
//           Secure registration powered by BD Global Trade
//         </p>
//       </div>

//       {/* CSS for touch manipulation */}
//       <style jsx>{`
//         .touch-manipulation {
//           touch-action: manipulation;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState } from "react";
import axios from "axios";

// API Base URL
const API_URL = "https://admin.softzs.org/api/v1";

export default function RegisterPage({ setPage, setUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirm: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
    setError("");
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Full name is required";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.phone) newErrors.phone = "Phone number is required";
    else if (!/^\d{11}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be 11 digits";
    }
    if (!form.address) newErrors.address = "Address is required";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (!form.confirm) newErrors.confirm = "Please confirm your password";
    else if (form.password !== form.confirm) {
      newErrors.confirm = "Passwords do not match";
    }
    return newErrors;
  };

  const submit = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Register the user
      const registerResponse = await axios.post(`${API_URL}/user/register`, {
        name: form.name,
        email: form.email,
        number: form.phone,
        address: form.address,
        password: form.password,
        confirmationPassword: form.confirm,
      });

      console.log("Registration Response:", registerResponse.data);

      if (registerResponse.data.success === true) {
        // Registration successful - redirect to login page
        setRegisteredEmail(form.email);
        setRegistrationSuccess(true);

        // Auto redirect to login page after 2 seconds
        setTimeout(() => {
          setPage("Login");
        }, 2000);
      } else {
        setError(registerResponse.data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Registration Error:", err);
      if (err.response) {
        // Laravel validation errors
        if (err.response.data.errors) {
          const fieldErrors = {};
          Object.keys(err.response.data.errors).forEach((key) => {
            fieldErrors[key] = err.response.data.errors[key][0];
          });
          setErrors(fieldErrors);
        } else {
          setError(err.response.data.message || "Registration failed");
        }
      } else if (err.request) {
        setError("Network error. Please check your connection.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Enter key press handler
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      submit();
    }
  };

  // Success message after registration
  if (registrationSuccess) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12">
        <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-xl xs:rounded-2xl p-6 xs:p-8 sm:p-10 md:p-12 max-w-md w-full text-center">
          <div className="w-14 h-14 xs:w-16 xs:h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-2xl flex items-center justify-center mx-auto mb-4 xs:mb-5">
            <svg
              className="w-7 h-7 xs:w-8 xs:h-8 text-[#C9A84C]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-xl xs:text-2xl sm:text-3xl font-black text-white mb-2">
            Registration Successful!
          </h2>
          <p className="text-gray-400 mb-2 text-xs xs:text-sm">
            Welcome, <span className="text-white">{form.name}</span>!
          </p>
          <p className="text-gray-500 text-[10px] xs:text-xs mb-6">
            Redirecting to login page...
          </p>
          <div className="flex justify-center">
            <div className="w-6 h-6 border-2 border-[#C9A84C]/30 border-t-[#C9A84C] rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center px-3 xs:px-4 py-8 xs:py-12 sm:py-16">
      <div className="w-full max-w-lg">
        {/* Logo & Header */}
        <div className="text-center mb-6 xs:mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-3 xs:mb-4">
            <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 border border-[#C9A84C]/50 rounded-xl flex items-center justify-center">
              <svg
                className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-[#C9A84C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-white text-xs xs:text-sm tracking-wide">
                BD GLOBAL
              </div>
              <div className="text-[8px] xs:text-[10px] text-gray-500 tracking-widest uppercase">
                Trade & Logistics
              </div>
            </div>
          </div>
          <h1 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white mb-1 xs:mb-2">
            Create Account
          </h1>
          <p className="text-gray-400 text-xs xs:text-sm">
            Join BD Global Trade today
          </p>
        </div>

        {/* Register Form Card */}
        <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-900/20 border border-red-800/30 rounded-lg xs:rounded-xl p-2.5 xs:p-3 mb-3 xs:mb-4">
              <p className="text-red-400 text-xs xs:text-sm text-center">
                {error}
              </p>
            </div>
          )}

          <div className="space-y-3 xs:space-y-4">
            {/* Name - Full Width */}
            <div>
              <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                Full Name <span className="text-[#C9A84C]">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handle}
                onKeyPress={handleKeyPress}
                placeholder="Your full name"
                className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
                  errors.name ? "border-red-500" : "border-[#262626]"
                } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
              />
              {errors.name && (
                <p className="mt-1 text-[10px] xs:text-xs text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email & Phone - Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
              <div>
                <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                  Email <span className="text-[#C9A84C]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handle}
                  onKeyPress={handleKeyPress}
                  placeholder="email@example.com"
                  className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
                    errors.email ? "border-red-500" : "border-[#262626]"
                  } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
                />
                {errors.email && (
                  <p className="mt-1 text-[10px] xs:text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                  Phone <span className="text-[#C9A84C]">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handle}
                  onKeyPress={handleKeyPress}
                  placeholder="017xxxxxxxx"
                  className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
                    errors.phone ? "border-red-500" : "border-[#262626]"
                  } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
                />
                {errors.phone && (
                  <p className="mt-1 text-[10px] xs:text-xs text-red-400">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Address - Full Width */}
            <div>
              <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                Address <span className="text-[#C9A84C]">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handle}
                onKeyPress={handleKeyPress}
                placeholder="Your address"
                className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
                  errors.address ? "border-red-500" : "border-[#262626]"
                } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
              />
              {errors.address && (
                <p className="mt-1 text-[10px] xs:text-xs text-red-400">
                  {errors.address}
                </p>
              )}
            </div>

            {/* Password & Confirm Password - Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
              <div>
                <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                  Password <span className="text-[#C9A84C]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handle}
                    onKeyPress={handleKeyPress}
                    placeholder="Min 8 characters"
                    className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
                      errors.password ? "border-red-500" : "border-[#262626]"
                    } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
                  />
                  <button
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
                    type="button"
                  >
                    <svg
                      className="w-3.5 h-3.5 xs:w-4 xs:h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-[10px] xs:text-xs text-red-400">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[10px] xs:text-xs text-gray-400 uppercase tracking-widest mb-1.5 xs:mb-2">
                  Confirm Password <span className="text-[#C9A84C]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPass ? "text" : "password"}
                    name="confirm"
                    value={form.confirm}
                    onChange={handle}
                    onKeyPress={handleKeyPress}
                    placeholder="Repeat password"
                    className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 bg-[#000000] border ${
                      errors.confirm ? "border-red-500" : "border-[#262626]"
                    } rounded-lg xs:rounded-xl text-xs xs:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C9A84C]/50 transition-all pr-9 xs:pr-10 min-h-[40px] xs:min-h-[44px] sm:min-h-[48px]`}
                  />
                  <button
                    onClick={() => setShowConfirmPass(!showConfirmPass)}
                    className="absolute right-2.5 xs:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 touch-manipulation"
                    type="button"
                  >
                    <svg
                      className="w-3.5 h-3.5 xs:w-4 xs:h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
                {errors.confirm && (
                  <p className="mt-1 text-[10px] xs:text-xs text-red-400">
                    {errors.confirm}
                  </p>
                )}
              </div>
            </div>

            {/* Terms & Conditions */}
            <label className="flex items-start gap-2 text-[10px] xs:text-xs text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 rounded accent-[#C9A84C]"
              />
              <span>
                I agree to the{" "}
                <button
                  onClick={() => setPage("Terms")}
                  className="text-[#C9A84C] hover:underline"
                >
                  Terms & Conditions
                </button>{" "}
                and{" "}
                <button
                  onClick={() => setPage("Privacy")}
                  className="text-[#C9A84C] hover:underline"
                >
                  Privacy Policy
                </button>
              </span>
            </label>

            {/* Submit Button */}
            <button
              onClick={submit}
              disabled={isLoading}
              className={`w-full py-2.5 xs:py-3 sm:py-3.5 bg-[#C9A84C] text-black font-black rounded-lg xs:rounded-xl transition-all tracking-wide text-[10px] xs:text-xs sm:text-sm min-h-[42px] xs:min-h-[48px] sm:min-h-[52px] ${
                isLoading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#E8C97A] active:scale-[0.98] touch-manipulation"
              }`}
            >
              {isLoading ? (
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
                  Creating Account...
                </span>
              ) : (
                "CREATE ACCOUNT →"
              )}
            </button>
          </div>

          {/* Login Link */}
          <div className="mt-4 xs:mt-5 sm:mt-6 text-center text-[10px] xs:text-xs sm:text-sm text-gray-400">
            Already have an account?{" "}
            <button
              onClick={() => setPage("Login")}
              className="text-[#C9A84C] font-semibold hover:underline touch-manipulation"
            >
              Sign in
            </button>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-[8px] xs:text-[10px] text-gray-600 mt-4 xs:mt-6">
          Secure registration powered by BD Global Trade
        </p>
      </div>

      {/* CSS for touch manipulation */}
      <style jsx>{`
        .touch-manipulation {
          touch-action: manipulation;
        }
      `}</style>
    </div>
  );
}
