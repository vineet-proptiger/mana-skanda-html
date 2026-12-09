/**
 * ========================================================
 * PRICING SECTION CONFIGURATION & DATA — Mana Skanda The Right Life
 * ========================================================
 */

window.PRICING_DATA = {
  title: "Configurations & Pricing",
  popularLabel: "Most Preferred Choice",
  units: [
    {
      type: "2 BHK Residences",
      soldOut: false,
      subtitle: "LUXURY RESIDENCES",
      tagline: "Child-Centric Township Living",
      size: "On Request",
      price: "₹ 1.4 Cr*",
      priceSub: "Starting At",
      btnText: "GET DETAILS",
      features: [
        "Homes built with love & foresight",
        "World-class fittings & finishes",
        "Private balcony with panoramic views"
      ],
      isPopular: false
    },
    {
      type: "3 BHK Residences",
      soldOut:false,
      subtitle: "LUXURY RESIDENCES",
      tagline: "Spacious Family Living",
      size: "On Request",
      price: "On Request",
      priceSub: "Status",
      btnText: "GET DETAILS",
      features: [
        "Abundant natural light & ventilation",
        "World-class fittings & finishes",
        "Schools merely a whisper away"
      ],
      isPopular: true
    },
    {
      type: "4 BHK Residences",
      soldOut: false,
      subtitle: "LUXURY RESIDENCES",
      tagline: "Grandeur With Panoramic Views",
      size: "On Request",
      price: "On Request",
      priceSub: "Starting At",
      btnText: "GET DETAILS",
      features: [
        "Exclusive master-planned lifestyle",
        "Panoramic skyline & green views",
        "Ultimate privacy & sophistication"
      ],
      isPopular:false
    }
  ]
};

window.renderPricingSection = function () {
  const data = window.PRICING_DATA;
  if (!data) return;

  const titleEl = document.querySelector("#pricing .pricing-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const grid = document.getElementById("pricingGrid");
  if (grid && Array.isArray(data.units)) {
    grid.innerHTML = data.units.map((unit, idx) => {
      const cardBorderShadow = unit.isPopular
        ? "border-2 border-[#CD9E4B] shadow-[0_20px_45px_rgba(205,158,75,0.18)] hover:shadow-[0_28px_55px_rgba(205,158,75,0.25)] ring-4 ring-[#CD9E4B]/10"
        : "border border-[#DFB362] shadow-[0_12px_32px_rgba(2,132,199,0.06)] hover:shadow-[0_20px_42px_rgba(2,132,199,0.12)]";

      const archBg = unit.isPopular
        ? "bg-gradient-to-b from-[#F4EFE3] via-[#FFFFFF] to-white border-[#DFB362]"
        : "bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-white border-[#DFB362]";

      const iconTone = unit.isPopular ? "border-[#EFE4CD] text-[#CD9E4B]" : "border-[#EFE4CD] text-[#072B4A]";
      const priceTone = unit.soldOut ? "text-[#dc2626]" : (unit.isPopular ? "text-[#A67D37]" : "text-[#072B4A]");
      const priceSize = (unit.price || "").length > 10 ? "text-[20px] sm:text-[22px]" : "text-[23px] sm:text-[26px]";
      const btnStyle = unit.soldOut
        ? "bg-red-50 border-2 border-red-200 text-[#dc2626] hover:bg-red-100 shadow-none"
        : (unit.isPopular
          ? "bg-gradient-to-r from-[#CD9E4B] to-[#A67D37] border-2 border-[#CD9E4B] text-white hover:brightness-110 shadow-[#CD9E4B]/25"
          : "bg-white border-2 border-[#CD9E4B] text-[#072B4A] hover:bg-[#072B4A] hover:text-white");

      const popularCrown = unit.isPopular ? `
        <div class="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#CD9E4B] via-[#A67D37] to-[#CD9E4B] text-white text-[10.5px] font-extrabold px-5 py-1.5 rounded-full whitespace-nowrap z-20 tracking-wider shadow-md flex items-center gap-1.5 uppercase ring-2 ring-white">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-yellow-300"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
          ${data.popularLabel || "Most Preferred Choice"}
        </div>` : "";

      const soldOutTag = unit.soldOut ? `
        <div class="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#dc2626] text-white text-[10.5px] font-extrabold px-5 py-1.5 shadow-md z-30 tracking-wider uppercase rounded-full pointer-events-none whitespace-nowrap ring-2 ring-white">
          SOLD OUT
        </div>` : "";

      const checkTone = unit.soldOut
        ? "bg-red-50 text-[#dc2626] border border-red-200"
        : "bg-[#F4EFE3] text-[#CD9E4B] border border-[#EFE4CD]";

      const featuresHtml = (unit.features || []).map(f => `
        <div class="flex items-center gap-3 text-[13px] text-gray-700 font-medium" style="font-family: var(--font-sans);">
          <div class="w-5 h-5 rounded-full ${checkTone} flex items-center justify-center flex-shrink-0">
            <i class="fa-solid fa-check" style="font-size: 11px;"></i>
          </div>
          <span>${f}</span>
        </div>
      `).join("");

      return `
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="${idx * 150}"
          class="w-full max-w-[400px] bg-white rounded-t-[90px] rounded-b-3xl p-6 sm:p-7 flex flex-col items-center justify-between relative transition-all duration-400 hover:-translate-y-2 ${cardBorderShadow}"
        >
          ${popularCrown}
          ${soldOutTag}
          <div class="w-40 h-36 rounded-t-full rounded-b-2xl border flex flex-col items-center justify-center p-3 mb-4 shadow-xs transition-colors text-center ${archBg}">
            <div class="w-10 h-10 rounded-full flex items-center justify-center mb-1.5 bg-white shadow-xs border ${iconTone}">
              <i class="fa-solid fa-bed fs-5"></i>
            </div>
            <div class="text-[18px] font-bold leading-tight text-gray-900 tracking-tight text-center" style="font-family: var(--font-jost);">
              ${unit.type}
            </div>
            <span class="text-[10px] font-semibold text-[#A67D37] uppercase tracking-wider mt-0.5 text-center">
              ${unit.subtitle}
            </span>
          </div>

          <div class="text-center mb-4 w-full py-3 px-4 rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#F4EFE3] border border-[#EFE4CD]">
            <span class="text-[10.5px] font-semibold uppercase tracking-widest text-[#A67D37] block mb-1">
              ${unit.priceSub}
            </span>
            <div class="font-semibold leading-none ${priceSize} ${priceTone}" style="font-family: var(--font-jost);">
              ${unit.price}
            </div>
          </div>

          <div class="space-y-2 mb-5 w-full px-1">
            ${featuresHtml}
          </div>

          <button
            type="button"
            onclick="openEnquireModal()"
            class="w-full py-3 px-6 rounded-full text-[12.5px] font-extrabold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2 ${btnStyle}"
            style="font-family: var(--font-jost);"
          >
            <span>${unit.btnText}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      `;
    }).join("");
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderPricingSection);
} else {
  window.renderPricingSection();
}
