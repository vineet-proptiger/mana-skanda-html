/**
 * ========================================================
 * ABOUT DEVELOPER SECTION CONFIGURATION — Mana Skanda The Right Life
 * ========================================================
 */

window.DEVELOPER_DATA = {
  sectionHeading: "About the Developer  ",
  title: "Mana Skanda",
  description: "The Right Life is a premier residential development by Mana Skanda. Located in Sarjapur Road, Bangalore East, it is built across a wide, master-planned area. Known for creating homes designed with love and foresight, Mana Skanda ensures every space resonates with warmth, luxury, and world-class craftsmanship. Our commitment to excellence is exemplified in projects approved by Karnataka RERA, offering families a tranquil lifestyle where schools, IT centers, and modern urban conveniences are merely a whisper away.",
  bgImage: "images/developer/dev.webp",
  cardHeading: "Book Site Visit Today",
  cardDescription: "Register now to get the best deal & book your site visit",
  buttonText: "Submit Details"
};

window.renderDeveloperSection = function () {
  const data = window.DEVELOPER_DATA;
  if (!data) return;

  const sec = document.getElementById("developer");
  if (sec && data.bgImage) {
    sec.style.backgroundImage = `url('${data.bgImage}')`;
  }

  const secHeadingEl = document.querySelector("#developer .dev-section-heading");
  if (secHeadingEl && data.sectionHeading) secHeadingEl.textContent = data.sectionHeading;

  const titleEl = document.querySelector("#developer .dev-title");
  if (titleEl && data.title) titleEl.textContent = data.title;

  const descEl = document.querySelector("#developer .dev-desc");
  if (descEl && data.description) descEl.textContent = data.description;

  const cardHead = document.querySelector("#developer .dev-card-heading");
  if (cardHead && data.cardHeading) cardHead.textContent = data.cardHeading;

  const cardDesc = document.querySelector("#developer .dev-card-desc");
  if (cardDesc && data.cardDescription) cardDesc.textContent = data.cardDescription;

  const btnText = document.querySelector("#developer .dev-submit-text");
  if (btnText && data.buttonText) btnText.textContent = data.buttonText;
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderDeveloperSection);
} else {
  window.renderDeveloperSection();
}
