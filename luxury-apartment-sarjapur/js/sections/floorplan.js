/**
 * ========================================================
 * MASTER & FLOOR PLAN CONFIGURATION — Mana Skanda The Right Life
 * ========================================================
 */

window.FLOORPLAN_DATA = {
  title: "Floor Plans & Layout",
  masterTabLabel: "Site Master Plan",
  floorTabLabel: "Floor Plan",
  masterPlanImage: "images/masterplan/masterplan.webp",
  masterPlanCaption: "Mana Skanda The Right Life — Site Master Plan",
  plans: [
    {
      title: "2 BHK Residences",
      image: "images/masterplan/2bhk.webp",
      buttonText: "Download<br/>Floor Plans"
    },
    {
      title: "3 BHK Residences",
      image: "images/masterplan/3bhk.webp",
      buttonText: "Download<br/>Floor Plans"
    },
    {
      title: "4 BHK Residences",
      image: "images/masterplan/4bhk.webp",
      buttonText: "Download<br/>Floor Plans"
    }
  ]
};

window.renderFloorplanSection = function () {
  const data = window.FLOORPLAN_DATA;
  if (!data) return;

  const titleEl = document.querySelector("#masterplan .masterplan-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const tabMaster = document.getElementById("tabBtnMaster");
  if (tabMaster && data.masterTabLabel) tabMaster.textContent = data.masterTabLabel;
  const tabFloor = document.getElementById("tabBtnFloor");
  if (tabFloor && data.floorTabLabel) tabFloor.textContent = data.floorTabLabel;

  const masterImg = document.querySelector("#planContentMaster img");
  if (masterImg && data.masterPlanImage) masterImg.src = data.masterPlanImage;

  const masterTriggers = document.querySelectorAll("#planContentMaster [data-plan-lightbox]");
  masterTriggers.forEach(el => {
    el.setAttribute("onclick", `openPlanLightbox('${data.masterPlanImage}', '${(data.masterPlanCaption || "").replace(/'/g, "\\'")}')`);
  });

  const floorGrid = document.getElementById("planFloorGrid");
  if (floorGrid && Array.isArray(data.plans)) {
    floorGrid.innerHTML = data.plans.map((plan, idx) => `
      <div class="bg-white rounded-md overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.1)] transition-transform hover:-translate-y-1" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="${idx * 100}">
        <a onclick="openEnquireModal()" class="cursor-pointer block relative h-[260px] overflow-hidden group bg-[#fdfbf7] flex items-center justify-center p-4">
          <img 
            src="${plan.image}" 
            alt="${plan.title}" 
            class="w-full h-full object-contain filter blur-[6px] group-hover:blur-[3px] transition-all duration-300" 
          />
          <div class="absolute inset-0 flex items-center justify-center bg-white/20">
            <span class="bg-[#072B4A] group-hover:bg-[#CD9E4B] text-white px-5 py-3 text-[13px] leading-snug font-semibold uppercase tracking-wider text-center transition-colors duration-300">
              ${plan.buttonText || "Download<br/>Floor Plans"}
            </span>
          </div>
        </a>
        <div class="p-6 text-center border-t border-gray-100 bg-white">
          <h4 class="text-[22px] text-[#072B4A] font-semibold mb-4" style="font-family: var(--font-jost);">${plan.title}</h4>
        </div>
      </div>
    `).join("");
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderFloorplanSection);
} else {
  window.renderFloorplanSection();
}
