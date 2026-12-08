

import { useState } from "react";
import Icon from "../components/Icon";

const demoShipments = {
  BDG2025001: {
    product: "Mobile Accessories (500 pcs)",
    type: "Import",
    route: "Shenzhen, China → Dhaka, Bangladesh",
    carrier: "DHL Express",
    eta: "June 22, 2026",
    currentStep: 3,
    steps: [
      {
        label: "Order Confirmed",
        date: "June 1, 2026",
        desc: "Inquiry confirmed and supplier payment processed.",
      },
      {
        label: "Picked Up from Supplier",
        date: "June 4, 2026",
        desc: "Goods collected from supplier warehouse in Shenzhen.",
      },
      {
        label: "In Transit (Air Freight)",
        date: "June 8, 2026",
        desc: "Shipment departed Shenzhen, currently in transit.",
      },
      {
        label: "Customs Clearance (BD)",
        date: "Pending",
        desc: "Awaiting arrival at Hazrat Shahjalal Airport for customs clearance.",
      },
      {
        label: "Out for Delivery",
        date: "Pending",
        desc: "Final delivery to your warehouse in Dhaka.",
      },
    ],
  },
  BDG2025002: {
    product: "Garments (2000 pcs)",
    type: "Export",
    route: "Gazipur, Bangladesh → New York, USA",
    carrier: "Sea Freight (FCL)",
    eta: "July 5, 2026",
    currentStep: 1,
    steps: [
      {
        label: "Order Confirmed",
        date: "May 18, 2026",
        desc: "Export order confirmed with buyer, LC received.",
      },
      {
        label: "Production & QC",
        date: "June 1, 2026",
        desc: "Manufacturing complete, quality check passed.",
      },
      {
        label: "Export Customs Clearance",
        date: "Pending",
        desc: "Awaiting export documentation finalization.",
      },
      {
        label: "Departed Chittagong Port",
        date: "Pending",
        desc: "Container loaded and departed for New York.",
      },
      {
        label: "Delivered",
        date: "Pending",
        desc: "Final delivery to buyer's warehouse.",
      },
    ],
  },
};

export default function TrackingPage({ setPage }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const search = () => {
    const id = input.trim().toUpperCase();
    if (!id) {
      setError("Please enter a tracking ID");
      return;
    }

    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      if (demoShipments[id]) {
        setResult(demoShipments[id]);
        setError("");
      } else {
        setResult(null);
        setError("কোনো shipment পাওয়া যায়নি। সঠিক tracking ID দিন।");
      }
      setIsSearching(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 bg-[#000000]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
     
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-2 sm:mb-3">
            📍 Live Status
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 sm:mb-3">
            Track Your Shipment
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm px-4">
            আপনার tracking ID দিয়ে shipment-এর সর্বশেষ অবস্থান দেখুন।
          </p>
        </div>

       
        <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-2 sm:p-3 flex flex-col sm:flex-row gap-2 sm:gap-3 mb-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="e.g. BDG2025001"
            className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 bg-transparent text-white placeholder-gray-600 text-xs sm:text-sm focus:outline-none min-h-[44px] sm:min-h-[48px]"
          />
          <button
            onClick={search}
            disabled={isSearching}
            className={`px-4 sm:px-6 py-2.5 sm:py-3 bg-[#C9A84C] text-black font-bold rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-[#E8C97A] transition-all min-h-[44px] sm:min-h-[48px] flex items-center justify-center ${
              isSearching
                ? "opacity-70 cursor-not-allowed"
                : "hover:scale-[1.02] active:scale-[0.98]"
            }`}
          >
            {isSearching ? (
              <span className="flex items-center gap-2">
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
                Searching...
              </span>
            ) : (
              "Track →"
            )}
          </button>
        </div>

        {error && (
          <p className="text-red-400 text-xs sm:text-sm mb-4 sm:mb-6 flex items-center gap-2">
            <span>⚠️</span> {error}
          </p>
        )}

      
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-gray-500 mb-6 sm:mb-8 md:mb-10">
          <span>Demo IDs:</span>
          <button
            onClick={() => {
              setInput("BDG2025001");
              setError("");
              setResult(null);
            }}
            className="text-[#C9A84C] hover:underline font-mono px-2 py-0.5 bg-[#161616] rounded-lg hover:bg-[#262626] transition-all"
          >
            BDG2025001
          </button>
          <span className="text-gray-600">(Import)</span>
          <span className="text-gray-600 hidden xs:inline">·</span>
          <button
            onClick={() => {
              setInput("BDG2025002");
              setError("");
              setResult(null);
            }}
            className="text-[#C9A84C] hover:underline font-mono px-2 py-0.5 bg-[#161616] rounded-lg hover:bg-[#262626] transition-all"
          >
            BDG2025002
          </button>
          <span className="text-gray-600">(Export)</span>
        </div>

    
        {result && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 animate-fadeIn">
         
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 pb-6 border-b border-[#1A1A1A]">
              <div>
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mb-1">
                  Product
                </p>
                <p className="text-white font-semibold text-xs sm:text-sm">
                  {result.product}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mb-1">
                  Type
                </p>
                <span
                  className={`inline-block px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-bold ${
                    result.type === "Import"
                      ? "bg-blue-900/20 text-blue-400"
                      : "bg-green-900/20 text-green-400"
                  }`}
                >
                  {result.type}
                </span>
              </div>
              <div>
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mb-1">
                  Route
                </p>
                <p className="text-white font-semibold text-xs sm:text-sm">
                  {result.route}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mb-1">
                  Carrier / Method
                </p>
                <p className="text-white font-semibold text-xs sm:text-sm">
                  {result.carrier}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mb-1">
                  Estimated Arrival
                </p>
                <p className="text-[#C9A84C] font-bold text-xs sm:text-sm">
                  {result.eta}
                </p>
              </div>
            </div>

        
            <p className="text-[#C9A84C] text-[10px] sm:text-xs tracking-widest uppercase mb-4 sm:mb-6 flex items-center gap-2">
              <span>📋</span> Shipment Progress
            </p>

            <div className="space-y-0">
              {result.steps.map((step, i) => {
                const done = i < result.currentStep;
                const active = i === result.currentStep;
                return (
                  <div key={i} className="flex gap-3 sm:gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold flex-shrink-0 ${
                          done
                            ? "bg-[#C9A84C] text-black"
                            : active
                              ? "bg-[#C9A84C]/20 border-2 border-[#C9A84C] text-[#C9A84C]"
                              : "bg-[#161616] border border-[#262626] text-gray-600"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </div>
                      {i < result.steps.length - 1 && (
                        <div
                          className={`w-px flex-1 min-h-[2rem] sm:min-h-[2.5rem] ${
                            done ? "bg-[#C9A84C]/40" : "bg-[#262626]"
                          }`}
                        />
                      )}
                    </div>
                    <div className="pb-4 sm:pb-6 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <h4
                          className={`font-bold text-xs sm:text-sm ${
                            done || active ? "text-white" : "text-gray-500"
                          }`}
                        >
                          {step.label}
                        </h4>
                        {active && (
                          <span className="px-1.5 sm:px-2 py-0.5 bg-[#C9A84C]/10 text-[#C9A84C] text-[8px] sm:text-[10px] font-bold rounded-full border border-[#C9A84C]/20">
                            CURRENT
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-[10px] sm:text-xs mt-0.5 sm:mt-1">
                        {step.date}
                      </p>
                      <p className="text-gray-400 text-[10px] sm:text-xs mt-0.5 sm:mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

     
        {!result && !error && (
          <div className="bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl p-8 sm:p-10 md:p-12 text-center">
            <div className="text-5xl sm:text-6xl mb-4">📦</div>
            <p className="text-gray-400 text-sm sm:text-base">
              Tracking ID দিয়ে আপনার shipment খুঁজুন
            </p>
            <p className="text-gray-500 text-[10px] sm:text-xs mt-2">
              Enter your tracking ID above to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
