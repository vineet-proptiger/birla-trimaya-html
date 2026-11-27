/**
 * ========================================================
 * HIGHLIGHTS SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Highlights section!
 */

window.HIGHLIGHTS_DATA = {
  eyebrow: "PROJECT HIGHLIGHTS",
  headingPrefix: "What Makes",
  headingHighlight: "Birla Trimaya Phase 4",
  headingSuffix: "Stand Apart",

  leftColumn: [
    {
      title: "52-Acre Integrated Township",
      desc: "Set within a massive 52-acre integrated township crafted for buyers seeking luxury, connectivity, and long-term value.",
      icon: "fa-solid fa-tree",
      accent: "gold",
      modalAction: "ENQUIRE: 52-ACRE TOWNSHIP"
    },
    {
      title: "32+ Acres Greens & Central Lake",
      desc: "Over 32 acres of open green spaces and a beautifully curated central lake delivering a rare low-density lifestyle.",
      icon: "fa-solid fa-water",
      accent: "white",
      modalAction: "ENQUIRE: GREENS & CENTRAL LAKE"
    },
    {
      title: "Premium 3 & 4 BHK Apartments",
      desc: "Premium 3 and 4 BHK apartments along with select duplex-style homes designed for modern luxury living.",
      icon: "fa-solid fa-house-chimney",
      accent: "gold",
      modalAction: "ENQUIRE: 3 & 4 BHK APARTMENTS"
    }
  ],

  rightColumn: [
    {
      title: "1,600 – 2,551 Sq.Ft. Layouts",
      desc: "Super built-up area of 1600 - 2551 Sq.Ft. with spacious layouts, large balconies, and excellent ventilation.",
      icon: "fa-solid fa-vector-square",
      accent: "gold",
      modalAction: "ENQUIRE: SPACIOUS LAYOUTS"
    },
    {
      title: "Crafted by Birla Estates",
      desc: "Developed by Birla Estates, carrying forward the rich legacy of trust, architectural excellence, and quality.",
      icon: "fa-solid fa-handshake",
      accent: "white",
      modalAction: "ENQUIRE: BIRLA ESTATES"
    },
    {
      title: "Prime Airport Corridor Location",
      desc: "Located in Devanahalli, Shettigere on Airport Road, just minutes from Kempegowda International Airport.",
      icon: "fa-solid fa-plane-departure",
      accent: "gold",
      modalAction: "ENQUIRE: AIRPORT CORRIDOR LOCATION"
    }
  ]
};

window.renderHighlightsSection = function () {
  var data = window.HIGHLIGHTS_DATA;
  if (!data) return;
  var sec = document.getElementById("highlights");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".fa-shapes + span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.headingHighlight) {
    h2.innerHTML = `${data.headingPrefix} <span class="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E2D5B8] to-[#DFBA73]">${data.headingHighlight}</span> ${data.headingSuffix}`;
  }

  function buildColumnHtml(items) {
    var html = "";
    items.forEach(function (item, idx) {
      var isGold = item.accent !== "white";
      var barColor = isGold ? "#DFBA73" : "#ffffff";
      var shadow = isGold ? "rgba(223, 186, 115, 0.65)" : "rgba(255, 255, 255, 0.65)";
      var stroke = isGold ? "#DFBA73" : "rgba(255, 255, 255, 0.8)";
      var iconColor = isGold ? "text-[#DFBA73]" : "text-white";
      var divider = idx < items.length - 1 ? '<div class="ml-14 border-b border-white/10"></div>' : '';

      html += `
        <div class="relative group">
          <button type="button" onclick="openLeadModal('${item.modalAction}')" class="w-full py-3.5 sm:py-4 flex items-start text-left cursor-pointer transition-all duration-300 hover:bg-white/[0.03] rounded-2xl pr-3">
            <div class="relative w-9 shrink-0 flex items-center justify-end mt-2.5">
              <div class="h-[2px] w-4 rounded-full" style="background-color: ${barColor}; box-shadow: 0 0 8px ${shadow};"></div>
            </div>
            <div class="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 44 44" class="absolute inset-0 w-full h-full" style="filter: drop-shadow(0 0 10px ${shadow});">
                <polygon points="22,3 38.5,12.5 38.5,31.5 22,41 5.5,31.5 5.5,12.5" fill="#111111" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
              </svg>
              <i class="${item.icon} relative z-10 text-xs sm:text-sm ${iconColor}"></i>
            </div>
            <div class="flex-1 min-w-0 pl-4 sm:pl-5">
              <h4 class="text-white font-semibold text-[15px] sm:text-[17px] leading-snug tracking-tight group-hover:text-[#DFBA73] transition-colors m-0">${item.title}</h4>
              <p class="text-neutral-300 text-xs sm:text-[13px] font-normal mt-1 leading-relaxed m-0">${item.desc}</p>
            </div>
          </button>
          ${divider}
        </div>
      `;
    });
    return html;
  }

  var cols = sec.querySelectorAll(".grid.grid-cols-1.lg\\:grid-cols-2 > div");
  if (cols[0] && data.leftColumn) {
    var leftList = cols[0].querySelector(".space-y-1");
    if (leftList) leftList.innerHTML = buildColumnHtml(data.leftColumn);
  }
  if (cols[1] && data.rightColumn) {
    var rightList = cols[1].querySelector(".space-y-1");
    if (rightList) rightList.innerHTML = buildColumnHtml(data.rightColumn);
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderHighlightsSection);
} else {
  window.renderHighlightsSection();
}
