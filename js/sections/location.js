/**
 * ========================================================
 * LOCATION SECTION CONFIGURATION — Mana Skanda The Right Life
 * ========================================================
 */

window.LOCATION_DATA = {
  title: "LOCATION ADVANTAGES",
  subtitle: "SEAMLESS CONNECTIVITY",
  origin: "📍 Origin: Mana Skanda The Right Life",
  mapLabel: "Sarjapur Road, Bangalore",
  mapEmbedUrl: "https://maps.google.com/maps?q=Sarjapur+Road,+Bangalore+East&t=&z=13&ie=UTF8&iwloc=&output=embed",
  bgImage: "images/highlights/highlight.webp",
  mapImage: "images/location/location.webp",
  landmarks: [
    { name: "Wipro Corporate Office", dist: "9 km" },
    { name: "RGA Tech Park", dist: "8 km" },
    { name: "RMZ EcoWorld", dist: "12 km" },
    { name: "Greenwood High International School", dist: "4 kms" },
    { name: "Oakridge International School", dist: "7 kms" },
    { name: "Inventure Academy", dist: "4 kms" },
    { name: "Manipal Hospital Sarjapur", dist: "13 km" },
    { name: "Apollo Hospital Sarjapur Road", dist: "11 km" },
    { name: "Carmelaram Railway Station", dist: "8 km" },
    { name: "Kempegowda International Airport", dist: "48 km" }
  ]
};

window.renderLocationSection = function () {
  const data = window.LOCATION_DATA;
  if (!data) return;

  const sec = document.getElementById("location");
  if (sec && data.bgImage) {
    sec.style.backgroundImage = `url('${data.bgImage}')`;
  }

  const titleEl = document.querySelector("#location .location-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const subEl = document.querySelector("#location .location-subtitle");
  if (subEl && data.subtitle) subEl.textContent = data.subtitle;

  const originEl = document.querySelector("#location .location-origin");
  if (originEl && data.origin) originEl.textContent = data.origin;

  const mapBadgeEl = document.querySelector("#location .location-map-badge");
  if (mapBadgeEl && data.mapLabel) mapBadgeEl.textContent = data.mapLabel;

  const mapFrame = document.querySelector("#location iframe");
  if (mapFrame && data.mapEmbedUrl && mapFrame.src !== data.mapEmbedUrl) {
    mapFrame.src = data.mapEmbedUrl;
  }

  const listEl = document.getElementById("locationLandmarksList");
  if (listEl && Array.isArray(data.landmarks)) {
    const spineHtml = `<div class="absolute left-[11px] top-2 bottom-3 w-[2px] rounded-full pointer-events-none" style="background: linear-gradient(to bottom, #CD9E4B 0%, #072B4A 50%, #CD9E4B 100%);"></div>`;
    const rowsHtml = data.landmarks.map(item => `
      <div class="relative flex items-center justify-between py-1.5 group cursor-default">
        <div class="absolute -left-6 w-[24px] flex items-center justify-center pointer-events-none">
          <span class="w-[10px] h-[10px] rounded-full bg-white border-[2.5px] border-[#CD9E4B] group-hover:scale-125 group-hover:border-[#072B4A] transition-transform duration-200 shadow-xs"></span>
        </div>
        <span class="text-[14.5px] font-semibold text-gray-800 group-hover:text-[#072B4A] transition-colors pl-1" style="font-family: var(--font-sans);">${item.name}</span>
        <span class="text-[12px] font-extrabold text-[#072B4A] bg-[#F4EFE3] border border-[#072B4A]/30 px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-2xs ml-3" style="font-family: var(--font-jost);">${item.dist}</span>
      </div>
    `).join("");
    listEl.innerHTML = spineHtml + rowsHtml;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderLocationSection);
} else {
  window.renderLocationSection();
}
