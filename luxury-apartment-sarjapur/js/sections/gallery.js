/**
 * ========================================================
 * GALLERY SECTION CONFIGURATION — Mana Skanda The Right Life
 * ========================================================
 */

window.GALLERY_DATA = {
  title: "A Life That Awaits For You",
  featuredBadge: "Featured Residence",
  images: [
    {
      src: "images/gallery/g1.webp",
      title: "Sunset View of Residential Towers",
      label: "Sunset View of Residential Towers",
      desc: "A stunning view of the high-rise luxury towers against a beautiful sunset sky, surrounded by lush green landscapes."
    },
    {
      src: "images/gallery/g2.webp",
      title: "Illuminated Towers at Dusk",
      label: "Illuminated Towers at Dusk",
      desc: "The magnificent architectural towers glowing with warm lights at dusk, showcasing the premium residential lifestyle."
    },
    {
      src: "images/gallery/g3.webp",
      title: "Majestic Residential Towers Elevation",
      label: "Majestic Residential Towers Elevation",
      desc: "Signature contemporary high-rises standing gracefully against open skies, integrated seamlessly with lush podium gardens."
    },
    {
      src: "images/gallery/g4.webp",
      title: "Aerial Masterplan & Nature Reserve View",
      label: "Aerial Masterplan & Nature Reserve View",
      desc: "A sweeping bird’s-eye perspective illustrating the sprawling luxury township surrounded by deep green reserves and tranquil lakes."
    },
    {
      src: "images/gallery/g5.webp",
      title: "Lakeside Aerial View",
      label: "Lakeside Aerial View",
      desc: "A sweeping bird’s-eye perspective illustrating the luxury residential towers situated right next to the tranquil central lake."
    },
    {
      src: "images/gallery/g6.webp",
      title: "Panoramic Waterfront & Towers Skyline",
      label: "Panoramic Waterfront & Towers Skyline",
      desc: "A breathtaking reflection of luxury residential skyscrapers across the peaceful central lake surrounded by lush green landscapes."
    }
  ]
};

window.renderGallerySection = function () {
  const data = window.GALLERY_DATA;
  if (!data) return;

  const titleEl = document.querySelector("#gallery .gallery-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  if (Array.isArray(data.images) && data.images.length > 0) {
    // Sync lightbox list dynamically
    window.galleryData = data.images;

    const mobGrid = document.getElementById("galleryMobileGrid");
    if (mobGrid) {
      mobGrid.innerHTML = data.images.map((img, idx) => `
        <div class="relative w-full rounded-lg overflow-hidden cursor-pointer group" style="aspect-ratio: 16/9; background: #eee;" onclick="openLightbox(${idx})">
          <img src="${img.src}" alt="${img.title || img.label}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute bottom-0 left-0 right-0 p-4 flex flex-col justify-end" style="background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%); min-height: 40%;">
            <h3 class="text-white text-base font-semibold tracking-wide" style="font-family: var(--font-jost);">${img.label || img.title}</h3>
          </div>
        </div>
      `).join("");
    }

    const bentoGrid = document.getElementById("galleryBentoGrid");
    if (bentoGrid) {
      const first = data.images[0];
      const side1 = data.images[1];
      const side2 = data.images[2];
      const rest = data.images.slice(3);

      let html = `
        <div class="col-span-8 row-span-2 relative rounded-2xl overflow-hidden cursor-pointer group shadow-md hover:shadow-2xl transition-all duration-500 bg-gray-100" style="min-height: 484px;" onclick="openLightbox(0)">
          <img src="${first.src}" alt="${first.title}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-between p-6 sm:p-8">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-extrabold uppercase tracking-wider border border-white/30 shadow-sm">
                <span class="text-yellow-400">✨</span> ${data.featuredBadge || "Featured Residence"}
              </span>
              <span class="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
              </span>
            </div>
            <div>
              <h3 class="text-white text-xl lg:text-2xl font-semibold tracking-wide" style="font-family: var(--font-jost);">${first.title}</h3>
            </div>
          </div>
        </div>
      `;

      [side1, side2].forEach((item, sIdx) => {
        if (!item) return;
        const idx = sIdx + 1;
        html += `
          <div class="col-span-4 relative rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-500 bg-gray-100" style="height: 232px;" onclick="openLightbox(${idx})">
            <img src="${item.src}" alt="${item.title}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
              <h4 class="text-white text-[15px] font-semibold tracking-wide" style="font-family: var(--font-jost);">${item.label || item.title}</h4>
            </div>
          </div>
        `;
      });

      rest.forEach((item, rIdx) => {
        const idx = rIdx + 3;
        html += `
          <div class="col-span-4 relative rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-500 bg-gray-100" style="height: 230px;" onclick="openLightbox(${idx})">
            <img src="${item.src}" alt="${item.title}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
              <h4 class="text-white text-[15px] font-semibold tracking-wide" style="font-family: var(--font-jost);">${item.label || item.title}</h4>
            </div>
          </div>
        `;
      });

      bentoGrid.innerHTML = html;
    }
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderGallerySection);
} else {
  window.renderGallerySection();
}
