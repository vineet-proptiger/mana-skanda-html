
// ===============================================================
// 1. MASTER THEME COLORS (1 place se poore project ke colors change karein)
// ===============================================================
window.THEME_COLORS = {
  primary: "#CD9E4B",      // 🟠 Primary / Accent Color (Luxury Gold - Buttons, Badges, Borders, Accents)
  hover: "#072B4A",        // 🔵 Button Hover Color (Navy Blue / Custom Blue on hover)
  btnText: "#ffffff",      // ⚪ Button & Badge Text Color (White text inside all buttons/badges)
  mainHeading: "#072B4A",  // ⚫ Main Headings Color (Dark Brand Navy - Sabhi Section Headings)
  subHeading: "#CD9E4B",   // 🔘 Subheadings & Location Color (Gold Accent)
  heading: "#072B4A",      // 🔷 Card Titles, Form Labels & Subtitles
  text: "#222B26"          // 📝 Body Content & Paragraph Text Color
};

// ===============================================================
// 2. Backend API & Google Sheet Settings
// ===============================================================
window.PROJECT_ID = "3422727";
window.PROJECT_NAME = "Mana Beach Themed Residences";
window.CITY_ID = "1";
window.CITY_DISPLAY = "Bangalore";
window.CITY_SLUG = "Bangalore";
window.SHEET_NAME = "Bangalore";
window.SECRET_KEY = "6c7f9ad8b2a1e0f4d5a8c0b9f6e2a4d190";

window.SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbw2MGrCI0lVGZZD049RrqM52ubNIHHZLzuk7mIg9KMVacJREV9sw05jnPMvT5OeNtWt/exec";
window.PROPTIGER_URL = "https://www.proptiger.com/data/v1/entity/enquiry";

// ===============================================================
// 3. Domain & URLs (Change only DOMAIN_NAME - automatically applies everywhere)
// ===============================================================
window.DOMAIN_NAME = "https://manaskandatherightlife.co.in/luxury-apartment-sarjapur";
window.SITE_URL = window.DOMAIN_NAME;
window.BASE_URL = window.DOMAIN_NAME.replace(/\/+$/, "");

// ===============================================================
// 4. Logo Image
// ===============================================================
window.LOGO_IMAGE = "images/logo/Logo.png";

// ===============================================================
// 5. Calling & WhatsApp Details
// ===============================================================
window.CALL_NO = "919718344024";
window.CALL_DISPLAY = "+91 9718344024";
window.WHATSAPP_NO = "919560582493";
window.WHATSAPP_URL = "https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi i am interested in " + window.PROJECT_NAME);
window._cLink = window.WHATSAPP_URL;

// ===============================================================
// 6. Google Tag Manager (GTM)
// ===============================================================
window.GTM_ID = "GTM-575H8R87";   

// ===============================================================
// 7. Global Buttons (Mobile Sticky Bar)
// ===============================================================
window.GLOBAL_BUTTONS = {
  mobileCall: "CALL US",
  mobileEnquire: "ENQUIRE",
  mobileWhatsApp: "WHATSAPP"
};



/* ===============================================================
   SYSTEM ENGINES & FUNCTIONS (DO NOT EDIT BELOW THIS LINE)
   ---------------------------------------------------------------
   All automation, theme applying & form binding runs automatically.
=============================================================== */

// A. Dynamic Brand Name Extractor Engine
window.getDomainBrand = function (domainInput) {
  var defaultFallback = "";
  if (window.PROJECT_SLUG) {
    defaultFallback = window.PROJECT_SLUG.toLowerCase().replace(/[^a-z0-9_-]/g, "");
  } else if (window.PROJECT_NAME) {
    defaultFallback = window.PROJECT_NAME.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  }

  var raw = domainInput ? domainInput : (window.DOMAIN_NAME ? window.DOMAIN_NAME : (typeof window !== "undefined" && window.location ? window.location.hostname : ""));
  if (!raw) {
    return defaultFallback;
  } 
  var str = raw.replace(/^(?:https?:)?\/\//i, "");
  str = str.split("/")[0].split("?")[0].split("#")[0].split(":")[0].trim().toLowerCase();
  str = str.replace(/^(?:www|m|lp)\./i, "");

  var isLocal = false;
  if (str === "localhost") {
    isLocal = true;
  } else if (/^[0-9.]+$/.test(str)) { 
    isLocal = true;
  }

  if (isLocal) {
    if (window.DOMAIN_NAME) {
      if (window.DOMAIN_NAME.indexOf("localhost") === -1 && window.DOMAIN_NAME.indexOf("127.0.0.1") === -1) {
        return window.getDomainBrand(window.DOMAIN_NAME);
      }
    }
    return defaultFallback;
  }

  var parts = str.split(".");
  if (parts.length >= 2) {
    return parts[0];
  }
  return str ? str : defaultFallback;
};
window.DOMAIN_BRAND = window.getDomainBrand();

// B. Apply Theme Colors Engine
window.applyThemeColors = function () {
  const c = window.THEME_COLORS;
  if (!c) return;

  const primary = c.primary ? c.primary : "#b95734";
  const hover = c.hover ? c.hover : "#09223f";
  const btnText = c.btnText ? c.btnText : "#ffffff";
  const mainHeading = c.mainHeading ? c.mainHeading : (c.heading ? c.heading : "#111111");
  const subHeading = c.subHeading ? c.subHeading : "#666666";
  const heading = c.heading ? c.heading : "#111111";
  const text = c.text ? c.text : "#444444";

  // 1. Set CSS root variables
  const root = document.documentElement;
  if (root && root.style) {
    root.style.setProperty("--theme-primary", primary);
    root.style.setProperty("--theme-hover", hover);
    root.style.setProperty("--theme-btn-text", btnText);
    root.style.setProperty("--theme-main-heading", mainHeading);
    root.style.setProperty("--theme-sub-heading", subHeading);
    root.style.setProperty("--theme-heading", heading);
    root.style.setProperty("--theme-text", text);

    root.style.setProperty("--gold", primary);
    root.style.setProperty("--green", primary);
    root.style.setProperty("--brand-purple", primary);
    root.style.setProperty("--birla-blue", primary);
    root.style.setProperty("--blue", heading);
  }

  // 2. Remove legacy dynamic stylesheet if it exists
  const styleEl = document.getElementById("dynamicThemeStyle");
  if (styleEl) {
    styleEl.remove();
  }
};

// Run immediately
if (typeof window.applyThemeColors === "function") {
  window.applyThemeColors();
}

// B. Auto-bind Call, WhatsApp, RERA & Global Buttons across UI
window.applyProjectConfig = function () {
  // Apply master theme colors
  if (typeof window.applyThemeColors === "function") {
    window.applyThemeColors();
  }

  // Update WhatsApp links (respects window.WHATSAPP_URL defined at top of config.js)
  const waUrl = window.WHATSAPP_URL || ("https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi interested in " + window.PROJECT_NAME));
  const waBtns = document.querySelectorAll(
    "#mobileStickyWhatsapp, #mobile-whatsapp, .whatsapp-link, a[href*='wa.me']"
  );
  waBtns.forEach((btn) => {
    btn.href = waUrl;
  });

  // Update Calling links & display text
  const callTel = "tel:+" + String(window.CALL_NO).replace(/^\+/, "");
  const callShort = String(window.CALL_NO).replace(/^\+?91/, "");
  const callBtns = document.querySelectorAll(
    "#mobileStickyCall, #mobile-call, .call-link, a[href^='tel:']"
  );
  callBtns.forEach((btn) => {
    btn.href = callTel;
    if (btn.classList.contains("phone-btn") || btn.closest("#popupMenu")) {
      const svg = btn.querySelector("svg");
      btn.innerHTML = (svg ? svg.outerHTML : "") + " " + callShort;
    }
  });

  // Update Call display text
  const callDisplays = document.querySelectorAll(
    ".call-display, .header-phone-display"
  );
  callDisplays.forEach((el) => {
    if (window.CALL_DISPLAY) el.textContent = window.CALL_DISPLAY;
  });

  // Update Project Name across UI
  if (window.PROJECT_NAME) {
    const nameEls = document.querySelectorAll(".project-name");
    nameEls.forEach((el) => {
      el.textContent = window.PROJECT_NAME;
    });
  }

  // Update Logo across UI (Navbar, Header, Lead Modal)
  if (window.LOGO_IMAGE) {
    const logoEls = document.querySelectorAll(".nav-logo, .header-wrap img, #leadModal .logo img");
    logoEls.forEach((img) => {
      img.src = window.LOGO_IMAGE;
      if (window.PROJECT_NAME) img.alt = window.PROJECT_NAME;
    });
  }

  // Update Canonical, OG & Twitter Meta Tags dynamically from DOMAIN_NAME
  if (window.DOMAIN_NAME) {
    const rawDomain = window.DOMAIN_NAME.replace(/\/+$/, "");
    const pagePath = window.location.pathname.indexOf("privacy") !== -1 ? "/privacy-policy.html" : "/";
    const fullPageUrl = rawDomain + pagePath;

    let canonicalLink = document.querySelector("link[rel='canonical']");
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      if (document.head) document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = fullPageUrl;

    let ogUrl = document.querySelector("meta[property='og:url']");
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      if (document.head) document.head.appendChild(ogUrl);
    }
    ogUrl.content = fullPageUrl;

    let twUrl = document.querySelector("meta[name='twitter:url']");
    if (!twUrl) {
      twUrl = document.createElement("meta");
      twUrl.setAttribute("name", "twitter:url");
      if (document.head) document.head.appendChild(twUrl);
    }
    twUrl.content = fullPageUrl;
  }

  // Update Dynamic Domain Brand across site & Privacy Policy
  const domainBrand = typeof window.getDomainBrand === "function" ? window.getDomainBrand() : (window.PROJECT_SLUG ? window.PROJECT_SLUG.toLowerCase().replace(/[^a-z0-9_-]/g, "") : "");
  const domainBrandEls = document.querySelectorAll(".dynamic-domain-brand");
  domainBrandEls.forEach((el) => {
    el.textContent = domainBrand;
  });

  if (window.location.pathname.indexOf("privacy") !== -1) {
    if (window.PROJECT_NAME) {
      document.title = "Privacy Policy | " + window.PROJECT_NAME;
    }
  } else if (!window.META_DATA || !window.META_DATA.title) {
    if (window.PROJECT_NAME) {
      const city = window.CITY_DISPLAY ? " " + window.CITY_DISPLAY.charAt(0).toUpperCase() + window.CITY_DISPLAY.slice(1) : "";
      document.title = window.PROJECT_NAME + city + " | Luxury Residences";
    }
  }

  // Update Global Buttons
  const btns = window.GLOBAL_BUTTONS;
  if (btns) {
    // 1. Mobile Call Button
    const mCallSpan = document.querySelector("#mobileStickyCall span, #mobile-call span");
    if (mCallSpan && btns.mobileCall) {
      mCallSpan.textContent = btns.mobileCall;
    }

    // 3. Mobile Enquire Button
    const mEnquireSpan = document.querySelector("#mobileStickyEnquire span, .mobile-cta .enquire span");
    if (mEnquireSpan && btns.mobileEnquire) {
      mEnquireSpan.textContent = btns.mobileEnquire;
    }

    // 4. Mobile WhatsApp Button
    const mWaSpan = document.querySelector("#mobileStickyWhatsapp span, .mobile-cta .whatsapp span");
    if (mWaSpan && btns.mobileWhatsApp) {
      mWaSpan.textContent = btns.mobileWhatsApp;
    }
  }

  // Equalize desktop top-cta-bar height with header
  function syncTopCtaBarHeight() {
    const headerEl = document.querySelector("header");
    const ctaBarEl = document.querySelector(".top-cta-bar");
    if (headerEl && ctaBarEl && window.innerWidth >= 992) {
      const hHeight = headerEl.offsetHeight;
      if (hHeight > 0) {
        ctaBarEl.style.height = hHeight + "px";
        ctaBarEl.style.minHeight = hHeight + "px";
      }
    }
  }
  syncTopCtaBarHeight();
  window.addEventListener("resize", syncTopCtaBarHeight);

  // Sync hidden form inputs dynamically from config
  if (typeof window.autoPopulateTrackingForms === "function") {
    window.autoPopulateTrackingForms();
  }
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      if (typeof window.applyThemeColors === "function") {
        window.applyThemeColors();
      }
      window.applyProjectConfig();
    });
  } else {
    if (typeof window.applyThemeColors === "function") {
      window.applyThemeColors();
    }
    window.applyProjectConfig();
  }

  window.addEventListener("load", function () {
    if (typeof window.applyThemeColors === "function") {
      window.applyThemeColors();
    }
  });
}
