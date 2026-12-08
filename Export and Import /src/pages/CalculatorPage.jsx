import { useState } from "react";

const rates = {
  air: {
    base: 850,
    perKg: 450,
    label: "Air Freight",
    icon: "✈️",
    speed: "5-8 days",
  },
  sea: {
    base: 200,
    perKg: 35,
    label: "Sea Freight",
    icon: "🚢",
    speed: "18-25 days",
  },
  courier: {
    base: 1200,
    perKg: 900,
    label: "Express Courier",
    icon: "📦",
    speed: "3-5 days",
  },
};

const countryMultiplier = {
  China: 1.0,
  USA: 1.4,
  India: 0.8,
  UAE: 1.1,
  Germany: 1.5,
  Japan: 1.3,
  UK: 1.45,
  Canada: 1.5,
  Australia: 1.6,
};

export default function CalculatorPage({ setPage }) {
  const [weight, setWeight] = useState(10);
  const [type, setType] = useState("air");
  const [country, setCountry] = useState("China");
  const [direction, setDirection] = useState("import");

  const mult = countryMultiplier[country] || 1;
  const rate = rates[type];
  const estimate = Math.round((rate.base + rate.perKg * weight) * mult);
  const customsDuty = direction === "import" ? Math.round(estimate * 0.15) : 0;
  const total = estimate + customsDuty;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-3">
            Instant Estimate
          </p>
          <h1 className="text-4xl font-black text-white mb-3">
            Shipping Cost Calculator
          </h1>
          <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed">
            একটি আনুমানিক shipping cost পান এখনই। সঠিক quote পেতে আমাদের সাথে
            যোগাযোগ করুন।
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <div className="lg:col-span-3 bg-[#0A0A0A] border border-[#262626] rounded-2xl p-8">
            {/* Direction toggle */}
            <div className="flex bg-black border border-[#262626] rounded-xl p-1 mb-6">
              {["import", "export"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDirection(d)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all ${direction === d ? "bg-[#C9A84C] text-black" : "text-gray-400 hover:text-white"}`}
                >
                  {d === "import" ? "📥 Import" : "📤 Export"}
                </button>
              ))}
            </div>

            {/* Shipping type */}
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">
              Shipping Method
            </label>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {Object.entries(rates).map(([key, r]) => (
                <button
                  key={key}
                  onClick={() => setType(key)}
                  className={`p-4 rounded-xl border text-center transition-all ${type === key ? "border-[#C9A84C] bg-[#C9A84C]/5" : "border-[#262626] hover:border-[#444]"}`}
                >
                  <div className="text-2xl mb-1">{r.icon}</div>
                  <div className="text-white text-xs font-semibold">
                    {r.label}
                  </div>
                  <div className="text-gray-500 text-[10px] mt-1">
                    {r.speed}
                  </div>
                </button>
              ))}
            </div>

            {/* Country */}
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">
              {direction === "import" ? "Import From" : "Export To"}
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-4 py-3 bg-black border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-[#C9A84C]/50 transition-all mb-6 appearance-none"
            >
              {Object.keys(countryMultiplier).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Weight slider */}
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">
              Weight:{" "}
              <span className="text-[#C9A84C] font-bold">{weight} kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="500"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-[#C9A84C] mb-2"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mb-2">
              <span>1 kg</span>
              <span>250 kg</span>
              <span>500 kg</span>
            </div>
          </div>

          {/* Result */}
          <div className="lg:col-span-2">
            <div className="bg-[#0A0A0A] border border-[#C9A84C]/20 rounded-2xl p-7 sticky top-24">
              <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-5">
                Estimated Cost
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    Base Freight ({rate.label})
                  </span>
                  <span className="text-white font-semibold">
                    ৳ {estimate.toLocaleString()}
                  </span>
                </div>
                {direction === "import" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      Est. Customs Duty (~15%)
                    </span>
                    <span className="text-white font-semibold">
                      ৳ {customsDuty.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="h-px bg-[#262626]" />
                <div className="flex justify-between items-baseline">
                  <span className="text-white font-bold">Total Estimate</span>
                  <span className="text-3xl font-black text-[#C9A84C]">
                    ৳ {total.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="bg-black border border-[#1A1A1A] rounded-xl p-4 mb-5 text-xs text-gray-400 leading-relaxed">
                <span className="text-[#C9A84C]">⚠ Note:</span> এটি একটি
                আনুমানিক হিসাব। প্রকৃত cost product type, dimensions, এবং
                current freight rate-এর উপর নির্ভর করে পরিবর্তিত হতে পারে।
              </div>
              <button
                onClick={() => setPage("Quote")}
                className="w-full py-3.5 bg-[#C9A84C] text-black font-black rounded-xl hover:bg-[#E8C97A] transition-all text-sm tracking-wide"
              >
                GET EXACT QUOTE →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
