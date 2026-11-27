/**
 * ========================================================
 * HERO SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Hero section!
 */

window.HERO_DATA = {
  developerBadge: "BY BIRLA ESTATES",
  projectName: "Birla Trimaya Phase 4",
  location: "Shettigere, Airport Road, Bangalore",

  banners: [
    { src: "images/hero/banner1.webp", alt: "Birla Trimaya Phase 4 Elevation" },
    { src: "images/hero/banner2.webp", alt: "Birla Trimaya Phase 4 Landscape" }
  ],

  statusLabel: "STATUS:",
  statusValue: "NEW LAUNCH",
  priceLabel: "PRICE STARTS AT",
  priceValue: "₹ 1.88 Cr*",
  priceSuffix: "Onwards",
  configLabel: "CONFIGURATION:",
  configValue: "3 & 4 BHK Apartments",

  primaryBtnText: "Schedule Site Visit",
  primaryBtnAction: "SCHEDULE SITE VISIT",
  secondaryBtnText: "Download Brochure",
  secondaryBtnAction: "DOWNLOAD BROCHURE",

  hotlineText: "Call Us For More Info:",
  hotlineNote: "Submit EOI for Priority Allotment",

  matrixHighlights: [
    {
      title: "52 Acres Land Parcel",
      desc: "Integrated master-planned township in North Bangalore.",
      modalAction: "ENQUIRE: 52 ACRES LAND PARCEL"
    },
    {
      title: "32+ Acres Open Greens & Lake",
      desc: "Expansive landscaped greenery with a curated central lake.",
      modalAction: "ENQUIRE: OPEN GREENS & LAKE"
    },
    {
      title: "1,600–2,551 Sq.Ft. Super Built-up Area",
      desc: "Spacious 3 & 4 BHK apartments with large balconies.",
      modalAction: "ENQUIRE: 3 & 4 BHK APARTMENTS"
    },
    {
      title: "Shettigere, Airport Road",
      desc: "Minutes from Kempegowda International Airport.",
      modalAction: "ENQUIRE: PRIME LOCATION"
    }
  ]
};

window.renderHeroSection = function () {
  var data = window.HERO_DATA;
  if (!data) return;
  var home = document.getElementById("home");
  if (!home) return;

  var badgeSpan = home.querySelector(".fa-building + span");
  if (badgeSpan && data.developerBadge) badgeSpan.textContent = data.developerBadge;

  var h1 = home.querySelector("h1");
  if (h1 && data.projectName) h1.textContent = data.projectName;

  var locStrong = home.querySelector(".fa-location-dot + strong");
  if (locStrong && data.location) locStrong.textContent = data.location;

  // Slider images
  var track = document.getElementById("hero-slider-track");
  if (track && data.banners && data.banners.length > 0) {
    var imgs = track.querySelectorAll("img");
    data.banners.forEach(function (b, idx) {
      if (imgs[idx]) {
        imgs[idx].src = b.src;
        imgs[idx].alt = b.alt ? b.alt : data.projectName;
      }
    });
  }

  // Status, Price, Config
  var statusStrong = home.querySelector(".glass-luxury-card .animate-pulse + span strong");
  if (statusStrong && data.statusValue) statusStrong.textContent = data.statusValue;

  var priceStrong = home.querySelector(".price-bling-anim");
  if (priceStrong && data.priceValue) priceStrong.textContent = data.priceValue;

  var priceSuffixSpan = priceStrong ? priceStrong.nextElementSibling : null;
  if (priceSuffixSpan && data.priceSuffix) priceSuffixSpan.textContent = data.priceSuffix;

  var configSpan = home.querySelector(".glass-luxury-card .border-t span:last-child");
  if (configSpan && data.configValue) configSpan.textContent = data.configValue;

  // Buttons
  var ctaBtns = home.querySelectorAll(".grid.grid-cols-1.sm\\:grid-cols-2 > button");
  if (ctaBtns[0]) {
    var s0 = ctaBtns[0].querySelector("span");
    if (s0 && data.primaryBtnText) s0.textContent = data.primaryBtnText;
  }
  if (ctaBtns[1]) {
    var s1 = ctaBtns[1].querySelector("span");
    if (s1 && data.secondaryBtnText) s1.textContent = data.secondaryBtnText;
  }

  // Hotline
  var callLink = home.querySelector("a[href^='tel:']") || (home.querySelector(".fa-headset") ? home.querySelector(".fa-headset").closest("a") : null);
  if (callLink) {
    if (window.CALL_NO) callLink.href = "tel:+" + window.CALL_NO.replace(/^\+/, "");
    var callStrong = callLink.querySelector("strong");
    if (callStrong) {
      callStrong.textContent = window.CALL_DISPLAY ? window.CALL_DISPLAY : "+91 9718344024";
    }
  }

  // Matrix Highlights
  var matrixContainer = home.querySelector(".grid.grid-cols-1.sm\\:grid-cols-2.mt-4.pt-3\\.5");
  if (matrixContainer && data.matrixHighlights && data.matrixHighlights.length > 0) {
    var html = "";
    data.matrixHighlights.forEach(function (item) {
      html += `
        <button
          type="button"
          onclick="openLeadModal('${item.modalAction}')"
          class="w-full px-3.5 py-3 bg-[#141414]/90 hover:bg-[#1f1f1f] border-b border-white/40 hover:border-[#DFBA73] text-left text-xs sm:text-[13px] font-medium text-white transition-all duration-300 flex items-center gap-2.5 sm:gap-3 cursor-pointer group shadow-sm"
        >
          <span class="w-6 h-6 rounded-full bg-[#DFBA73] flex items-center justify-center shrink-0">
            <i class="fa-solid fa-check text-black text-[11px]"></i>
          </span>
          <div class="flex flex-col text-left">
            <span class="font-bold text-white text-xs sm:text-[13px] tracking-tight group-hover:text-[#DFBA73] transition-colors">${item.title}</span>
            <span class="text-neutral-300 text-[11px] sm:text-xs">${item.desc}</span>
          </div>
        </button>
      `;
    });
    matrixContainer.innerHTML = html;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderHeroSection);
} else {
  window.renderHeroSection();
}
