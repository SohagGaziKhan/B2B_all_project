export const T = {
  en: {
    nav: { home:"Home", about:"About", services:"Services", import:"Import", export:"Export", products:"Products", quote:"Quote", contact:"Contact", tracking:"Tracking", faq:"FAQ", pricing:"Pricing", login:"Login", register:"Register", logout:"Logout", dashboard:"Dashboard", admin:"Admin" },
    hero: { tag:"Bangladesh · Global Trade · Logistics", h1a:"We move", h1b:"goods", h1c:"worldwide.", sub:"End-to-end import, export, and logistics from Bangladesh to the world — and back.", cta1:"Get a Free Quote", cta2:"Our Services" },
    stats: [["500+","Clients"],["50+","Countries"],["10k+","Shipments"],["8 yrs","Experience"]],
    services: { tag:"Core Services", title:"Three ways\nwe help you.", btn:"All Services" },
    products: { tag:"Bangladeshi Products We Export" },
    why: { tag:"Why Choose Us", title:"We take trade\nseriously.", desc:"8 years of Bangladesh trade expertise. Every shipment is tracked, insured, and handled by specialists who know customs inside-out.", btn:"Our Story" },
    cta: { tag:"Free. No commitment.", title:"Ready to ship?", sub:"Tell us what you need. We respond within 24 hours.", btn:"Get a Free Quote" },
    quote: { tag:"Free Quote", title:"Get a quote.", sub:"We respond within 24 hours with a detailed, no-commitment quote.", btn:"Submit Inquiry", success:"Inquiry Received.", successSub:"Our team will contact you within 24 hours.", another:"Submit Another", myDash:"My Dashboard" },
    footer: { tagline:"Bangladesh-based international import, export, and logistics solutions for businesses worldwide." },
  },
  bn: {
    nav: { home:"হোম", about:"আমাদের সম্পর্কে", services:"সেবা", import:"আমদানি", export:"রপ্তানি", products:"পণ্য", quote:"কোটেশন", contact:"যোগাযোগ", tracking:"ট্র্যাকিং", faq:"প্রশ্নোত্তর", pricing:"মূল্য", login:"লগইন", register:"নিবন্ধন", logout:"লগআউট", dashboard:"ড্যাশবোর্ড", admin:"এডমিন" },
    hero: { tag:"বাংলাদেশ · বৈশ্বিক বাণিজ্য · লজিস্টিক্স", h1a:"আমরা পণ্য", h1b:"পাঠাই", h1c:"সারা বিশ্বে।", sub:"বাংলাদেশ থেকে সারা বিশ্বে আমদানি, রপ্তানি ও লজিস্টিক্স সেবা — সম্পূর্ণ প্রক্রিয়া আমাদের হাতে।", cta1:"বিনামূল্যে কোটেশন নিন", cta2:"আমাদের সেবা" },
    stats: [["৫০০+","গ্রাহক"],["৫০+","দেশ"],["১০হাজার+","শিপমেন্ট"],["৮ বছর","অভিজ্ঞতা"]],
    services: { tag:"মূল সেবা", title:"তিনটি উপায়ে\nআমরা সাহায্য করি।", btn:"সব সেবা" },
    products: { tag:"বাংলাদেশি রপ্তানি পণ্য" },
    why: { tag:"কেন আমাদের বেছে নেবেন", title:"আমরা ব্যবসাকে\nগুরুত্বের সাথে নিই।", desc:"৮ বছরের বাংলাদেশ বাণিজ্য অভিজ্ঞতা। প্রতিটি শিপমেন্ট ট্র্যাক, বিমাকৃত এবং কাস্টমস বিশেষজ্ঞদের দ্বারা পরিচালিত।", btn:"আমাদের গল্প" },
    cta: { tag:"বিনামূল্যে। কোনো বাধ্যবাধকতা নেই।", title:"পাঠাতে প্রস্তুত?", sub:"আপনার চাহিদা জানান। আমরা ২৪ ঘণ্টার মধ্যে সাড়া দেব।", btn:"বিনামূল্যে কোটেশন নিন" },
    quote: { tag:"বিনামূল্যে কোটেশন", title:"কোটেশন নিন।", sub:"২৪ ঘণ্টার মধ্যে বিস্তারিত কোটেশন পাবেন।", btn:"অনুরোধ পাঠান", success:"অনুরোধ পাওয়া গেছে।", successSub:"আমাদের দল ২৪ ঘণ্টার মধ্যে যোগাযোগ করবে।", another:"আরেকটি পাঠান", myDash:"আমার ড্যাশবোর্ড" },
    footer: { tagline:"বাংলাদেশভিত্তিক আন্তর্জাতিক আমদানি, রপ্তানি ও লজিস্টিক্স সেবা।" },
  },
};

export function t(translations, key) {
  const keys = key.split(".");
  return keys.reduce((obj, k) => obj?.[k], translations) || key;
}
