/**
 * ========================================================
 * ABOUT DEVELOPER SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the About Developer section!
 */

window.DEVELOPER_DATA = {
  eyebrow: "DEVELOPER PROFILE",
  heading: "Crafted by the Trusted Birla Estates",
  developerName: "Birla Estates",

  paragraphs: [
    "Birla Estates is the real estate arm of the prestigious MP Birla Group, known for delivering landmark residential and mixed-use projects across India's major cities. The developer focuses on quality construction, thoughtful master planning, and contemporary design that enhances lifestyle comfort and long-term value. With a strong emphasis on sustainability, innovation, and transparent practices, Birla Estates is recognised for creating homes that blend modern amenities with functional living spaces."
  ],

  ctaText: "KNOW MORE",
  ctaAction: "KNOW MORE - DEVELOPER",

  formTitle: "Book Site Visit Today",
  formSubtitle: "Register now to get the best deal & book your site visit"
};

window.renderDeveloperSection = function () {
  var data = window.DEVELOPER_DATA;
  if (!data) return;
  var sec = document.getElementById("developer");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector(".text-center h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var cards = sec.querySelectorAll(".grid.grid-cols-1.lg\\:grid-cols-2 > div");
  if (cards[0]) {
    var devH3 = cards[0].querySelector("h3");
    if (devH3 && data.developerName) devH3.textContent = data.developerName;

    var pWrap = cards[0].querySelector(".space-y-4");
    if (pWrap && data.paragraphs && data.paragraphs.length > 0) {
      var pHtml = "";
      data.paragraphs.forEach(function (text) {
        pHtml += `<p class="m-0 text-left">${text}</p>`;
      });
      pWrap.innerHTML = pHtml;
    }

    var ctaBtn = cards[0].querySelector("button");
    if (ctaBtn && data.ctaText) ctaBtn.textContent = data.ctaText;
  }

  if (cards[1]) {
    var formH3 = cards[1].querySelector("h3");
    if (formH3 && data.formTitle) formH3.textContent = data.formTitle;

    var formSub = cards[1].querySelector("h3 + p");
    if (formSub && data.formSubtitle) formSub.textContent = data.formSubtitle;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderDeveloperSection);
} else {
  window.renderDeveloperSection();
}
