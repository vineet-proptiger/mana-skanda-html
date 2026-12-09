/**
 * ========================================================
 * ABOUT SECTION CONFIGURATION & DATA — Mana Skanda The Right Life
 * ========================================================
 */

window.ABOUT_DATA = {
  // Heading
  title: " Mana Beach Province",
  subtitle: "Bengaluru's Largest 100 Acres Child-Centric Township",

  // Content
  leadText: "Mana The Right Life is a prestigious residential development by NeoBuild Developer, thoughtfully designed around the needs of growing families. Located on Sarjapur-Varthur Road in Bangalore East, this expansive, master-planned township brings together child-centric living, abundant open spaces, thoughtfully designed amenities, and world-class craftsmanship.",
  expandedText: "Built with love and foresight, every home at The Right Life is designed to create a nurturing environment where children can learn, explore, play, and grow while families enjoy a refined and peaceful lifestyle. From thoughtfully planned spaces to enriching experiences, every detail reflects Mana Skanda’s commitment to creating homes that truly put family and childhood at the heart of everyday living. Offering luxurious 2,3 & 4 BHK homes, The Right Life provides the perfect balance of tranquillity and connectivity, with reputed schools, major technology hubs, healthcare, and everyday conveniences within easy reach.",

  stats: [
    { value: "New Launch", label: "PROJECT STATUS", icon: "badge" },
    { value: "100 Acres", label: "TOWNSHIP AREA", icon: "map" },
    { value: "2,3 & 4 BHK", label: "CONFIGURATIONS", icon: "home" },
    { value: "G+32 Tower", label: "RESIDENTIAL", icon: "building" }
  ],
  image: "images/about/about.webp"
};

window.renderAboutSection = function () {
  const data = window.ABOUT_DATA;
  if (!data) return;

  const titleEl = document.querySelector("#overview .overview-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const subEl = document.querySelector("#overview .overview-sub");
  if (subEl && data.subtitle) subEl.textContent = data.subtitle;

  const descEl = document.querySelector("#overview .overview-desc");
  if (descEl && data.leadText) {
    const firstChar = data.leadText.charAt(0);
    const restAfterFirst = data.leadText.slice(1);
    const brandMatch = restAfterFirst.match(/^([^\s]+\s+[^\s]+\s+[^\s]+)(.*)$/);
    const boldPrefix = brandMatch ? brandMatch[1] : "";
    const remainingLead = brandMatch ? brandMatch[2] : restAfterFirst;

    descEl.style.display = "-webkit-box";
    descEl.style.webkitLineClamp = "7";
    descEl.style.webkitBoxOrient = "vertical";
    descEl.style.overflow = "hidden";
    descEl.dataset.clamped = "true";

    descEl.innerHTML = `
      <span style="float: left; font-size: 3.6rem; line-height: 0.8; font-weight: 800; color: #CD9E4B; margin-right: 12px; margin-top: 4px; font-family: var(--font-jost), Montserrat, sans-serif;">
        ${firstChar}
      </span>
      <span style="font-weight: 700; color: #FFFFFF;">${boldPrefix}</span>${remainingLead}${data.expandedText ? " " + data.expandedText : ""}
    `;

    let toggleBtn = document.getElementById("overviewReadMoreBtn");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.id = "overviewReadMoreBtn";
      toggleBtn.type = "button";
      toggleBtn.setAttribute("onclick", "toggleOverviewReadMore()");
      toggleBtn.className = "text-[#CD9E4B] hover:text-[#DFB362] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer mt-2 select-none focus:outline-none";
      toggleBtn.style.fontSize = "15px";
      toggleBtn.innerHTML = `
        <span id="overviewToggleBtnText">Read More</span>
        <svg id="overviewToggleBtnIcon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="transform transition-transform duration-300">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      `;
      descEl.insertAdjacentElement("afterend", toggleBtn);
    }
  }

  const statIcons = {
    badge: `<svg class="w-6 h-6 sm:w-7 sm:h-7 text-[#072B4A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>`,
    map: `<svg class="w-6 h-6 sm:w-7 sm:h-7 text-[#072B4A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4.97-4.97-8-8.58-8-12a8 8 0 1 1 16 0c0 3.42-3.03 7.03-8 12z" /><circle cx="12" cy="9" r="3" /></svg>`,
    home: `<svg class="w-6 h-6 sm:w-7 sm:h-7 text-[#072B4A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16" /><path d="M9 8h2" /><path d="M13 8h2" /><path d="M9 12h2" /><path d="M13 12h2" /><path d="M10 21v-4a2 2 0 0 1 4 0v4" /></svg>`,
    building: `<svg class="w-6 h-6 sm:w-7 sm:h-7 text-[#072B4A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><line x1="9" y1="22" x2="9" y2="2" /><path d="M14 6h2" /><path d="M14 10h2" /><path d="M14 14h2" /><path d="M14 18h2" /></svg>`
  };

  const statsGrid = document.getElementById("overviewStatsGrid");
  if (statsGrid && Array.isArray(data.stats)) {
    statsGrid.innerHTML = data.stats.map(stat => `
      <div class="flex items-center gap-3 p-3 sm:p-3.5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
        <div class="flex-shrink-0">
          ${statIcons[stat.icon] || statIcons.badge}
        </div>
        <div class="flex flex-col">
          <span style="font-family: var(--font-jost), Montserrat, sans-serif;" class="text-[15px] sm:text-[17px] font-bold text-[#072B4A] leading-tight uppercase">${stat.value}</span>
          <span style="font-family: var(--font-sans), Open Sans, sans-serif;" class="text-[11px] sm:text-[11.5px] text-gray-500 font-bold leading-normal mt-0.5 uppercase tracking-wide">${stat.label}</span>
        </div>
      </div>
    `).join("");
  }

  const imgEl = document.querySelector("#overview .overview-img");
  if (imgEl && data.image) imgEl.src = data.image;
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderAboutSection);
} else {
  window.renderAboutSection();
}
