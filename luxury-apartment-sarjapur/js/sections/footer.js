/**
 * ========================================================
 * FOOTER CONFIGURATION — Mana Skanda The Right Life
 * ========================================================
 */

window.FOOTER_DATA = {
  logo: "images/logo/Logo.png",
  bgImage: "images/footer/footer.webp",
  title: "Mana The Right Life",
  subtitle: "2,3 & 4 BHK Luxury Residences — Sarjapur Road, Bangalore East",
  description:
    "The Right Life is a prestigious residential development of Mana Skanda in Sarjapur Road, Bangalore East, built across a wide master-planned area. Along with bespoke conveniences and world-class amenities, these luxury apartments render maximum comfort and privacy.",
  reraLabel: "RERA No :",
  reraNumber: "PRM/KA/RERA/1251/308/PR/210325/007611",
  copyright: "© 2026 Mana The Right Life. All rights reserved.",
  disclaimer:
    "This is not the official website of the developer. The information depicted herein, including master plans, floor plans, furniture layout, fittings, illustrations, specifications, designs, dimensions, rendered views, colours, amenities and facilities etc., are subject to change without notification as may be required by the relevant authorities or the Developer's architect. This advertisement is an invitation to offer and shall not be construed as an offer or contract. * Prices subject to change without notice. All taxes extra as applicable."
};

window.renderFooterSection = function () {
  const data = window.FOOTER_DATA;
  if (!data) return;

  const footer = document.querySelector("footer");
  if (footer && data.bgImage) {
    footer.style.backgroundImage = `url('${data.bgImage}')`;
  }

  const titleEl = document.querySelector("footer .footer-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const subEl = document.querySelector("footer .footer-subtitle");
  if (subEl && data.subtitle) subEl.textContent = data.subtitle;

  const descEl = document.querySelector("footer .footer-desc");
  if (descEl && data.description) descEl.textContent = data.description;

  const reraLbl = document.querySelector("footer .footer-rera-label");
  if (reraLbl && data.reraLabel) reraLbl.textContent = data.reraLabel;

  const reraNum = document.querySelector("footer .footer-rera-num");
  if (reraNum && data.reraNumber) reraNum.textContent = data.reraNumber;

  const copyEl = document.querySelector("footer .footer-copy");
  if (copyEl && data.copyright) copyEl.textContent = data.copyright;

  const discEl = document.querySelector("footer .footer-disclaimer-text");
  if (discEl && data.disclaimer) discEl.textContent = data.disclaimer;
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderFooterSection);
} else {
  window.renderFooterSection();
}
