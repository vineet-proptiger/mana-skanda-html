/**
 * ========================================================
 * AMENITIES SECTION CONFIGURATION — Mana Skanda The Right Life
 * ========================================================
 */

window.AMENITIES_DATA = {
  title: "Lifestyle & Wellness Amenities",
  items: [
    {
      title: "Interactive Aqua Splash & Waterfall Zone",
      image: "images/amenities/a1.webp",
      desc: "A dedicated interactive children’s wading pool and recreational water play zone featuring an impressive cascading architectural waterfall curtain."
    },
    {
      title: "Resort Infinity Pool & Aqua Gym",
      image: "images/amenities/a2.webp",
      desc: "A magnificent resort-style infinity swimming pool featuring submerged aqua cycling stations, cascading water feature walls, and tropical lounge sundecks."
    },
    {
      title: "Clubhouse Lake-View Sky Lounge",
      image: "images/amenities/a3.webp",
      desc: "A premium elevated viewing terrace with sophisticated modern railings looking out over the sparkling swimming pools, nature reserves, and lake."
    },
    {
      title: "Botanical Garden Pavilion & Lounges",
      image: "images/amenities/a4.webp",
      desc: "A serene circular timber pergola pavilion set within verdant landscaped botanical walkways, offering a peaceful retreat for families and strolling residents."
    },
    {
      title: "Open-Air Stepped Amphitheater & Plaza",
      image: "images/amenities/a5.webp",
      desc: "An artistically sculpted tiered amphitheater and community gathering plaza designed for open-air cultural performances, relaxing evenings, and social events."
    },
    {
      title: "Poolside Sundeck & Al-Fresco Lounge",
      image: "images/amenities/a6.webp",
      desc: "An elegant resort-style outdoor dining and leisure deck equipped with shaded umbrellas and comfortable tables overlooking the crystalline pool waters."
    },
    {
      title: "Forest Reserve Wellness Trails & Pergola",
      image: "images/amenities/a7.webp",
      desc: "Tranquil pedestrian walking paths and scenic timber shade pavilions nestled deep within flourishing native tree canopies and botanical gardens."
    },
    {
      title: "Central Sports Arena & Recreation Lawn",
      image: "images/amenities/a8.webp",
      desc: "An expansive multi-purpose green turf field and jogging oval encircled by stepped terrace seating, promoting an active and energetic community lifestyle."
    }
  ]
};

window.renderAmenitiesSection = function () {
  const data = window.AMENITIES_DATA;
  if (!data) return;

  const titleEl = document.querySelector("#amenities .amenities-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  if (Array.isArray(data.items) && data.items.length > 0) {
    // Sync lightbox & slider count dynamically
    window.amenityData = data.items.map(it => ({ src: it.image, title: it.title }));
    window.totalAmenityCards = data.items.length;

    const track = document.getElementById("amenitiesSlideTrack");
    if (track) {
      const renderCard = (item, idx, isClone) => `
        <div
          class="relative flex-shrink-0 group overflow-hidden cursor-pointer rounded-2xl border border-[#DFB362]/30 shadow-[0_20px_45px_rgba(0,0,0,0.65)] bg-[#041A1C]"
          style="width: var(--slide-w); aspect-ratio: 16/9;"
          onclick="openAmenitiesLightbox(${idx})"
        >
          <img src="${item.image}" alt="${item.title}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] ease-out group-hover:scale-110" />
          <div class="absolute bottom-0 left-0 right-0 p-3 md:p-8 lg:p-10 pb-5 md:pb-10 flex flex-col justify-end" style="background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 100%); min-height: 40%;">
            <h3 class="text-white text-base md:text-2xl font-bold mb-1 tracking-wide" style="font-family: var(--font-jost);">${item.title}</h3>
            <div class="absolute bottom-0 left-0 right-0 h-1 md:h-1.5 bg-white/20">
              <div class="h-full bg-white amenity-progress-bar" style="width: ${!isClone && idx === 0 ? '100%; animation: progressLine 4s linear forwards;' : '0%;'}"></div>
            </div>
          </div>
          <div class="absolute right-2 top-1/2 -translate-y-1/2 text-white/80 text-xs tracking-widest hidden md:block" style="writing-mode: vertical-rl; text-orientation: mixed; transform: rotate(180deg);">
            Artistic Impression
          </div>
        </div>
      `;
      const originals = data.items.map((item, idx) => renderCard(item, idx, false)).join("");
      const clones = data.items.map((item, idx) => renderCard(item, idx, true)).join("");
      track.innerHTML = originals + clones;
    }
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderAmenitiesSection);
} else {
  window.renderAmenitiesSection();
}
