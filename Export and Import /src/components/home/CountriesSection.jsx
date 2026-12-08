// import { useState, useEffect } from "react";
// import FadeIn from "../FadeIn";
// import SectionHeader from "../common/SectionHeader";

// const API_BASE_URL = "https://admin.softzs.org/api/v1";

// export default function CountriesSection({ setPage }) {
//   const [loading, setLoading] = useState(true);
//   const [countriesData, setCountriesData] = useState({
//     import: [],
//     export: [],
//   });
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchCountries = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/countries`);
//         if (!response.ok) {
//           throw new Error("API response not ok");
//         }
//         const json = await response.json();

//         const allImport = json.data?.countries?.import || [];
//         const allExport = json.data?.countries?.export || [];

//         setCountriesData({
//           import: allImport.slice(0, 4),
//           export: allExport.slice(0, 4),
//         });
//         setError(null);
//       } catch (error) {
//         console.error("API Error:", error);
//         setError("Failed to load countries");
//         setCountriesData({ import: [], export: [] });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCountries();
//   }, []);

//   const getImageUrl = (path) => {
//     if (!path) return null;
//     if (path.startsWith("http")) return path;
//     return `https://admin.softzs.org/storage/${path.replace(/^\/+/, "")}`;
//   };

//   const getCountryDisplay = (country) => {
//     if (country.icon) {
//       return (
//         <img
//           src={getImageUrl(country.icon)}
//           alt={country.country_name}
//           className="w-8 h-8 sm:w-10 sm:h-10 object-contain rounded"
//         />
//       );
//     }

//     return (
//       <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#161616] border border-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C] font-bold text-xs sm:text-sm">
//         {country.country_name?.[0] || "🌍"}
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-center items-center min-h-[200px]">
//             <div className="text-center">
//               <div className="text-[#C9A84C] text-3xl animate-spin mb-3">
//                 ⏳
//               </div>
//               <p className="text-gray-400 text-xs sm:text-sm">
//                 Loading countries...
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <div className="text-red-500 text-3xl mb-3">⚠️</div>
//             <p className="text-gray-400 text-xs sm:text-sm">
//               Failed to load countries
//             </p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   const importCountries = countriesData.import || [];
//   const exportCountries = countriesData.export || [];

//   return (
//     <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionHeader
//           badge="Global Reach"
//           title="Countries We Serve"
//           className="mb-8 sm:mb-10 md:mb-12 lg:mb-14"
//         />

//         {importCountries.length === 0 && exportCountries.length === 0 ? (
//           <div className="text-center py-8">
//             <p className="text-gray-400 text-xs sm:text-sm">
//               No countries available
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
//             {importCountries.length > 0 && (
//               <div>
//                 <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-3 sm:mb-4 md:mb-5 flex items-center gap-2">
//                   <span className="text-xl sm:text-2xl">📦</span>
//                   <span>Import From</span>
//                   <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
//                     {importCountries.length} Countries
//                   </span>
//                 </h3>

//                 <div className="space-y-2 sm:space-y-2.5">
//                   {importCountries.map((country, i) => (
//                     <FadeIn key={country.id || i} delay={i * 50}>
//                       <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#0A0A0A] border border-blue-900/30 rounded-xl sm:rounded-2xl transition-all hover:translate-x-1 hover:border-blue-700/30">
//                         <div className="flex-shrink-0">
//                           {getCountryDisplay(country)}
//                         </div>

//                         <div className="flex-1 min-w-0">
//                           <div className="text-white font-medium text-xs sm:text-sm truncate">
//                             {country.country_name || "Country"}
//                           </div>
//                           <div className="text-gray-400 text-[10px] sm:text-xs truncate">
//                             {country.description || "Import services available"}
//                           </div>
//                         </div>

//                         <button
//                           onClick={() => setPage("Quote")}
//                           className="text-[#C9A84C] text-[10px] sm:text-xs hover:underline flex-shrink-0 hover:text-[#E8C97A] transition-colors"
//                         >
//                           Quote →
//                         </button>
//                       </div>
//                     </FadeIn>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {exportCountries.length > 0 && (
//               <div>
//                 <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-3 sm:mb-4 md:mb-5 flex items-center gap-2">
//                   <span className="text-xl sm:text-2xl">✈️</span>
//                   <span>Export To</span>
//                   <span className="ml-auto text-[10px] sm:text-xs text-gray-500 font-normal">
//                     {exportCountries.length} Countries
//                   </span>
//                 </h3>

//                 <div className="space-y-2 sm:space-y-2.5">
//                   {exportCountries.map((country, i) => (
//                     <FadeIn key={country.id || i} delay={i * 50}>
//                       <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#0A0A0A] border border-[#262626] rounded-xl sm:rounded-2xl transition-all hover:translate-x-1 hover:border-[#C9A84C]/20">
//                         {/* Country Icon/Flag */}
//                         <div className="flex-shrink-0">
//                           {getCountryDisplay(country)}
//                         </div>

//                         {/* Country Info */}
//                         <div className="flex-1 min-w-0">
//                           <div className="text-white font-medium text-xs sm:text-sm truncate">
//                             {country.country_name || "Country"}
//                           </div>
//                           <div className="text-gray-400 text-[10px] sm:text-xs truncate">
//                             {country.description || "Export services available"}
//                           </div>
//                         </div>

//                         {/* Quote Button */}
//                         <button
//                           onClick={() => setPage("Quote")}
//                           className="text-[#C9A84C] text-[10px] sm:text-xs hover:underline flex-shrink-0 hover:text-[#E8C97A] transition-colors"
//                         >
//                           Quote →
//                         </button>
//                       </div>
//                     </FadeIn>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

import { useState, useEffect } from "react";
import FadeIn from "../FadeIn";
import SectionHeader from "../common/SectionHeader";

const API_BASE_URL = "https://admin.softzs.org/api/v1";

export default function CountriesSection({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [countriesData, setCountriesData] = useState({
    import: [],
    export: [],
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/countries`);
        if (!response.ok) {
          throw new Error("API response not ok");
        }
        const json = await response.json();

        const allImport = json.data?.countries?.import || [];
        const allExport = json.data?.countries?.export || [];

        setCountriesData({
          import: allImport.slice(0, 4),
          export: allExport.slice(0, 4),
        });
        setError(null);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load countries");
        setCountriesData({ import: [], export: [] });
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    return `https://admin.softzs.org/storage/${path.replace(/^\/+/, "")}`;
  };

  const getCountryDisplay = (country) => {
    if (country.icon) {
      return (
        <img
          src={getImageUrl(country.icon)}
          alt={country.country_name}
          className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 object-contain rounded"
        />
      );
    }

    return (
      <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-[#161616] border border-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C] font-bold text-xs xs:text-sm sm:text-base flex-shrink-0">
        {country.country_name?.[0] || "🌍"}
      </div>
    );
  };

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
                Loading countries...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-red-500 text-3xl mb-3">⚠️</div>
            <p className="text-gray-400 text-xs sm:text-sm">
              Failed to load countries
            </p>
          </div>
        </div>
      </section>
    );
  }

  const importCountries = countriesData.import || [];
  const exportCountries = countriesData.export || [];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Global Reach"
          title="Countries We Serve"
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-14"
        />

        {importCountries.length === 0 && exportCountries.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-xs sm:text-sm">
              No countries available
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xs:gap-5 sm:gap-6 md:gap-8">
            {/* Import Countries */}
            {importCountries.length > 0 && (
              <div>
                <h2 className="text-white font-bold text-sm xs:text-base sm:text-lg md:text-xl mb-2 xs:mb-3 sm:mb-4 md:mb-5 flex items-center gap-1.5 xs:gap-2">
                  <span className="text-lg xs:text-xl sm:text-2xl">📦</span>
                  <span className="truncate">Import From</span>
                  <span className="ml-auto text-[8px] xs:text-[10px] sm:text-xs text-gray-500 font-normal flex-shrink-0">
                    {importCountries.length} Countries
                  </span>
                </h2>

                <div className="space-y-1.5 xs:space-y-2 sm:space-y-2.5">
                  {importCountries.map((country, i) => (
                    <FadeIn key={country.id || i} delay={i * 50}>
                      <div className="flex items-center gap-2 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 bg-[#0A0A0A] border border-blue-900/30 rounded-lg xs:rounded-xl sm:rounded-2xl transition-all hover:translate-x-1 hover:border-blue-700/30">
                        <div className="flex-shrink-0">
                          {getCountryDisplay(country)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium text-[10px] xs:text-xs sm:text-sm truncate">
                            {country.country_name || "Country"}
                          </div>
                          <div className="text-gray-400 text-[8px] xs:text-[10px] sm:text-xs truncate">
                            {country.description || "Import services available"}
                          </div>
                        </div>

                        <button
                          onClick={() => setPage("Quote")}
                          className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs hover:underline flex-shrink-0 hover:text-[#E8C97A] transition-colors min-h-[28px] xs:min-h-[32px] sm:min-h-[36px] px-1.5 xs:px-2"
                        >
                          Quote →
                        </button>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            )}

            {/* Export Countries */}
            {exportCountries.length > 0 && (
              <div>
                <h2 className="text-white font-bold text-sm xs:text-base sm:text-lg md:text-xl mb-2 xs:mb-3 sm:mb-4 md:mb-5 flex items-center gap-1.5 xs:gap-2">
                  <span className="text-lg xs:text-xl sm:text-2xl">✈️</span>
                  <span className="truncate">Export To</span>
                  <span className="ml-auto text-[8px] xs:text-[10px] sm:text-xs text-gray-500 font-normal flex-shrink-0">
                    {exportCountries.length} Countries
                  </span>
                </h2>

                <div className="space-y-1.5 xs:space-y-2 sm:space-y-2.5">
                  {exportCountries.map((country, i) => (
                    <FadeIn key={country.id || i} delay={i * 50}>
                      <div className="flex items-center gap-2 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 bg-[#0A0A0A] border border-[#262626] rounded-lg xs:rounded-xl sm:rounded-2xl transition-all hover:translate-x-1 hover:border-[#C9A84C]/20">
                        <div className="flex-shrink-0">
                          {getCountryDisplay(country)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium text-[10px] xs:text-xs sm:text-sm truncate">
                            {country.country_name || "Country"}
                          </div>
                          <div className="text-gray-400 text-[8px] xs:text-[10px] sm:text-xs truncate">
                            {country.description || "Export services available"}
                          </div>
                        </div>

                        <button
                          onClick={() => setPage("Quote")}
                          className="text-[#C9A84C] text-[8px] xs:text-[10px] sm:text-xs hover:underline flex-shrink-0 hover:text-[#E8C97A] transition-colors min-h-[28px] xs:min-h-[32px] sm:min-h-[36px] px-1.5 xs:px-2"
                        >
                          Quote →
                        </button>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
