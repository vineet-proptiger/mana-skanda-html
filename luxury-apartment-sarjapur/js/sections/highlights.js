/**
 * ========================================================
 * HIGHLIGHTS SECTION CONFIGURATION & DATA — Mana Skanda The Right Life
 * ========================================================
 */

window.HIGHLIGHTS_DATA = {
  title: "PROJECT HIGHLIGHTS & USPS",
  bgImage: "images/highlights/highlight.webp",
  items: [
    {
      title: "Refined Sense of Arrival",
      desc: "A long foyer for a refined sense of arrival.",
      bg: "#fdf2f8",
      color: "#e11d48",
      icon: "flower"
    },
    {
      title: "Imported Marble Flooring",
      desc: "Imported marble flooring in living spaces.",
      bg: "#eef5fc",
      color: "#2563eb",
      icon: "villa"
    },
    {
      title: "Engineered Wood Flooring",
      desc: "Engineered wood flooring across all bedrooms.",
      bg: "#eefcee",
      color: "#16a34a",
      icon: "trees"
    },
    {
      title: "Private Retreat Suite",
      desc: "A private retreat suite with its own balcony.",
      bg: "#fdf8ee",
      color: "#d97706",
      icon: "layers"
    },
    {
      title: "Spacious Luxury Kitchen",
      desc: "Spacious kitchen with a dedicated utility area.",
      bg: "#f5eefc",
      color: "#9333ea",
      icon: "pin"
    },
    {
      title: "Natural Light & Green Views",
      desc: "Large openings that flood every room with natural light, air and green views.",
      bg: "#f0fdfa",
      color: "#0d9488",
      icon: "sun"
    }
  ]
};

window.renderHighlightsSection = function () {
  const data = window.HIGHLIGHTS_DATA;
  if (!data) return;

  const sec = document.getElementById("highlights");
  if (sec && data.bgImage) {
    sec.style.backgroundImage = `url('${data.bgImage}')`;
  }

  const titleEl = document.querySelector("#highlights .highlights-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const iconSvgs = {
    flower: (c) => `<svg class="w-9 h-9" style="color:${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"></path><path d="M12 7.5V9"></path><path d="M7.5 12H9"></path><path d="M16.5 12H15"></path><path d="M12 16.5V15"></path></svg>`,
    villa: (c) => `<svg class="w-9 h-9" style="color:${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3L21 10.5" /><path d="M5.5 8.5V20C5.5 20.55 5.95 21 6.5 21H17.5C18.05 21 18.5 20.55 18.5 20V8.5" /><path d="M10 21V15C10 14.45 10.45 14 11 14H13C13.55 14 14 14.45 14 15V21" /></svg>`,
    trees: (c) => `<svg class="w-9 h-9" style="color:${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"></path><path d="M7 16v6"></path><path d="M13 19v3"></path><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-4 4.3a1 1 0 0 0 .8 1.7H10l-3 3.3a1 1 0 0 0 .7 1.7H10"></path></svg>`,
    layers: (c) => `<svg class="w-9 h-9" style="color:${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
    pin: (c) => `<svg class="w-9 h-9" style="color:${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    sun: (c) => `<svg class="w-9 h-9" style="color:${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`
  };
  const fallbackOrder = ["flower", "villa", "trees", "layers", "pin", "sun"];

  const grid = document.getElementById("highlightsGrid");
  if (grid && Array.isArray(data.items)) {
    grid.innerHTML = data.items.map((item, idx) => {
      const iconKey = item.icon || fallbackOrder[idx % fallbackOrder.length];
      const svgHtml = (iconSvgs[iconKey] || iconSvgs.flower)(item.color || "#CD9E4B");
      return `
        <div class="highlight-card p-6 sm:p-7 rounded-2xl border-none shadow-md transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col items-center text-center" style="background-color: ${item.bg || '#fdf8ee'};">
          <div class="icon-float mb-4 relative" style="animation: float 3s ease-in-out infinite; animation-delay: ${(idx * 0.2).toFixed(1)}s;">
            ${svgHtml}
          </div>
          <h3 class="text-[18px] sm:text-[19px] font-bold mb-2 text-gray-900" style="font-family: var(--font-jost), Montserrat, sans-serif;">
            ${item.title}
          </h3>
          <p class="text-gray-600 text-[13.5px] sm:text-[14.5px] leading-[1.65]">
            ${item.desc}
          </p>
        </div>
      `;
    }).join("");
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderHighlightsSection);
} else {
  window.renderHighlightsSection();
}
