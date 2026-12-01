/**
 * ========================================================
 * HERO SECTION CONFIGURATION & DATA — Mana Skanda The Right Life
 * ========================================================
 */

window.HERO_DATA = {
  // Headings & Labels
  statusBadge: "100+ Acre Township",
  projectName: "THE RIGHT LIFE BY MANA GROUP",
  subtitle: "SARJAPUR ROAD, BANGALORE EAST",
  developer: "Mana Skanda",
  pricePrefix: "2 & 4 BHK LUXURY RESIDENCES — Price Starts",
  priceValue: "₹ 1.4 Cr*",
  leafIcon: "images/hero/leaf-bg.png",

  // CTA Button Text
  buttonText1: "Download Brochure",
  buttonText2: "Get Details",

  // Bullets / USPs (distinct from Overview stats)
  bullets: [
    "A 100+ Acre Township on Whitefield–Sarjapur Road",
    "Five Provinces. One Integrated Township.",
    "Live the Right Life. No EMI for 3 Years.",
    "3.5 Lakh Sq. Ft. of Clubhouse Spaces",
    "6.5-Acre World-Class Game Centre"
  ],

  // Banners
  banners: [
    { src: "images/hero/banner1.webp", mobileSrc: "images/hero/smDevice1.webp", alt: "Mana Skanda The Right Life Banner 1" },
    { src: "images/hero/banner2.webp", mobileSrc: "images/hero/smDevice2.webp", alt: "Mana Skanda The Right Life Banner 2" }
  ]
};

window.renderHeroSection = function () {
  const data = window.HERO_DATA;
  if (!data) return;

  // Mobile pill
  const pillEl = document.querySelector("#hero .hero-mobile-pill");
  if (pillEl && data.statusBadge) {
    pillEl.innerHTML = `<span>✨</span> ${data.statusBadge}`;
  }

  // Title
  const titleBadge = document.querySelector("#hero .hero-title-badge");
  if (titleBadge && data.projectName) {
    titleBadge.textContent = data.projectName;
  }

  // Subtitle & Developer
  const locTextSpan = document.querySelector("#hero .hero-location-text span");
  if (locTextSpan && data.subtitle) {
    locTextSpan.textContent = data.subtitle;
  }
  const devBadge = document.querySelector("#hero .hero-by-dev");
  if (devBadge && data.developer) {
    devBadge.innerHTML = `<span style="font-weight: 400; font-style: italic; color: rgba(255, 255, 255, 0.85); margin-right: 5px; font-size: 0.92em;">by</span> ${data.developer}`;
  }

  // Price & Leaf
  const priceTitle = document.querySelector("#hero .hero-price-title");
  if (priceTitle && data.pricePrefix) priceTitle.textContent = data.pricePrefix;
  const priceAmt = document.querySelector("#hero .hero-price-amt");
  if (priceAmt && data.priceValue) priceAmt.textContent = data.priceValue;
  const leafImg = document.querySelector("#hero .hero-price-leaf");
  if (leafImg && data.leafIcon) leafImg.src = data.leafIcon;

  // CTA Buttons
  const btn1 = document.querySelector("#hero .hero-btn-one");
  if (btn1 && data.buttonText1) btn1.textContent = data.buttonText1;
  const btn2Text = document.querySelector("#hero .hero-btn-two-text");
  if (btn2Text && data.buttonText2) btn2Text.textContent = data.buttonText2;

  // Bullets
  const bulletsContainer = document.querySelector("#hero .hero-bullets");
  if (bulletsContainer && Array.isArray(data.bullets) && data.bullets.length > 0) {
    bulletsContainer.innerHTML = data.bullets.map(text => `
      <div class="hero-bullet-item hero-bullet-badge" style="display: inline-flex; align-items: center; gap: 10px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand, #CD9E4B)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; background-color: #fff; border-radius: 50%; padding: 2px;">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span class="hero-bullet-text" style="font-family: var(--font-sans), Open Sans, sans-serif; font-size: clamp(13px, 1.5vw, 17px); font-weight: 500; letter-spacing: 0.02em;">
          ${text}
        </span>
      </div>
    `).join("");
  }

  // Banners (preserve 2-slide crossfade DOM)
  if (Array.isArray(data.banners) && data.banners.length > 0) {
    data.banners.forEach((b, idx) => {
      const slide = document.getElementById(`heroSlide${idx}`);
      if (!slide) return;
      const deskImg = slide.querySelector(".desktop-hero-image");
      const mobImg = slide.querySelector(".mobile-hero-image");
      if (deskImg && b.src) {
        deskImg.src = b.src;
        if (b.alt) deskImg.alt = b.alt;
      }
      if (mobImg && (b.mobileSrc || b.src)) {
        mobImg.src = b.mobileSrc || b.src;
        if (b.alt) mobImg.alt = b.alt;
      }
    });
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderHeroSection);
} else {
  window.renderHeroSection();
}
