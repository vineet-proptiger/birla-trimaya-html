/**
 * ========================================================
 * OVERVIEW SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Overview section!
 */

window.OVERVIEW_DATA = {
  eyebrow: "WELLNESS ARCHITECTURE",
  heading: "OVERVIEW",
  image: "images/about/about.webp",
  imageAlt: "About Birla Trimaya Phase 4",

  paragraphs: [
    "Premium new launch by Birla Estates in Devanahalli, just minutes from Kempegowda International Airport, North Bangalore. Set within a massive 52-acre integrated township, this project offers premium 3 and 4 BHK apartments along with select duplex-style homes, crafted for buyers seeking luxury, connectivity, and long-term value.",
    "With over 32 acres of open green spaces and a beautifully curated central lake, Birla Trimaya Phase 4 delivers a rare low-density lifestyle in a fast-appreciating airport corridor. Spacious layouts, large balconies, excellent ventilation, and premium specifications ensure every home is designed for comfort and modern living.",
    "Residents enjoy world-class amenities including a grand clubhouse, swimming pool, gymnasium, sports courts, kids’ play areas, jogging tracks, and landscaped leisure zones—creating a complete lifestyle within the township."
  ],

  features: [
    { title: "Grand Clubhouse", desc: "Swimming pool, gym, sports courts & leisure zones." },
    { title: "Low-Density Living", desc: "Excellent ventilation, natural light & serene views." },
    { title: "Select Duplex Homes", desc: "Crafted by Birla Estates for luxury & long-term value." }
  ]
};

window.renderOverviewSection = function () {
  var data = window.OVERVIEW_DATA;
  if (!data) return;
  var sec = document.getElementById("overview");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".fa-location-dot + span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var img = sec.querySelector("img");
  if (img) {
    if (data.image) img.src = data.image;
    if (data.imageAlt) img.alt = data.imageAlt;
  }

  var pContainer = sec.querySelector(".lg\\:col-span-7 > div > div");
  if (pContainer && data.paragraphs && data.paragraphs.length > 0) {
    var pHtml = "";
    data.paragraphs.forEach(function (text, idx) {
      var marginClass = idx < data.paragraphs.length - 1 ? "m-0 mb-3 text-justify sm:text-left" : "m-0 text-justify sm:text-left";
      pHtml += `<p class="${marginClass}">${text}</p>`;
    });
    pContainer.innerHTML = pHtml;
  }

  var featGrid = sec.querySelector(".grid.grid-cols-1.sm\\:grid-cols-3");
  if (featGrid && data.features && data.features.length > 0) {
    var fHtml = "";
    data.features.forEach(function (feat, idx) {
      var padClass = "py-2 sm:py-0 sm:px-3 text-left";
      if (idx === 0) padClass = "pb-2 sm:pb-0 sm:pr-3 text-left";
      if (idx === data.features.length - 1) padClass = "pt-2 sm:pt-0 sm:pl-3 text-left";
      fHtml += `
        <div class="${padClass}">
          <span class="text-base sm:text-lg font-black text-[#111827] block">${feat.title}</span>
          <span class="text-xs text-neutral-600 font-medium block mt-0.5">${feat.desc}</span>
        </div>
      `;
    });
    featGrid.innerHTML = fHtml;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderOverviewSection);
} else {
  window.renderOverviewSection();
}
