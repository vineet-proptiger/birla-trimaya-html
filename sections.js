
/* ============================================================================
 * MASTER VARIABLES (Single Source of Truth)
 * Edit values here once — they automatically update across all sections below.
 * ============================================================================ */
const P_NAME      = window.PROJECT_NAME || "Birla Trimaya Phase 4";
const P_CITY      = window.CITY_DISPLAY || "Bangalore";
const P_DEVELOPER = "Birla Estates";
const P_LOCATION  = `Shettigere, Airport Road, ${P_CITY}`;
const P_PRICE     = "₹ 1.88 Cr*";
const P_CONFIG    = "3 & 4 BHK Apartments";
const P_LAND_AREA = "52-acre";
const P_GREENS    = "32+ acres";
const P_STATUS    = "NEW LAUNCH";
const P_RERA      = "PRM/KA/RERA/1250/303/PR/300823/006200";

const UNIT_1_TYPE  = "3 BHK Apartments";
const UNIT_1_SIZE  = "1,600 Sq.Ft.";
const UNIT_1_PRICE = P_PRICE;

const UNIT_2_TYPE  = "4 BHK Apartments";
const UNIT_2_SIZE  = "2,551 Sq.Ft.";
const UNIT_2_PRICE = "On Request";

/* ----------------------------------------------------------------------------
 * 0. METADATA & SEO
 * ---------------------------------------------------------------------------- */
window.META_DATA = {
  title: `${P_NAME} | ${P_CONFIG} ${P_CITY}`,
  description:
    `${P_NAME} in ${P_LOCATION} offers premium ${P_CONFIG.toLowerCase()} across a ${P_LAND_AREA} integrated township. Starting from ${P_PRICE}.`,
  keywords:
    `${P_NAME}, ${P_DEVELOPER} ${P_CITY}, 3 BHK Apartments Shettigere, 4 BHK Apartments Airport Road ${P_CITY}, Luxury Apartments North ${P_CITY}`,
  shareImage: "images/hero/banner1.webp",
  ogType: "website",
  favicon: "/images/favicon/favicon.png",
  appleTouchIcon: "/images/favicon/favicon.png"
};

/* ----------------------------------------------------------------------------
 * 1. HERO SECTION
 * ---------------------------------------------------------------------------- */
window.HERO_DATA = {
  developerBadge: `BY ${P_DEVELOPER.toUpperCase()}`,
  projectName: P_NAME,
  location: P_LOCATION,

  banners: [
    { src: "images/hero/banner1.webp", alt: `${P_NAME} Elevation` },
    { src: "images/hero/banner2.webp", alt: `${P_NAME} Landscape` }
  ],

  statusLabel: "STATUS:",
  statusValue: P_STATUS,
  priceLabel: "PRICE STARTS AT",
  priceValue: P_PRICE,
  priceSuffix: "Onwards",
  configLabel: "CONFIGURATION:",
  configValue: P_CONFIG,

  primaryBtnText: "Schedule Site Visit",
  secondaryBtnText: "Download Brochure",

  hotlineText: "Call Us For More Info:",
  hotlineNote: "Submit EOI for Priority Allotment",

  matrixHighlights: [
    {
      title: `${P_LAND_AREA.replace("-a", " A")}s Land Parcel`,
      desc: `Integrated master-planned township in North ${P_CITY}.`
    },
    {
      title: `${P_GREENS.replace("a", "A")} Open Greens & Lake`,
      desc: "Expansive landscaped greenery with a curated central lake."
    },
    {
      title: `${UNIT_1_SIZE.replace(" Sq.Ft.", "")}–${UNIT_2_SIZE} Super Built-up Area`,
      desc: `Spacious ${P_CONFIG.toLowerCase()} with large balconies.`
    },
    {
      title: "Shettigere, Airport Road",
      desc: "Minutes from Kempegowda International Airport."
    }
  ]
};

/* ----------------------------------------------------------------------------
 * 2. OVERVIEW SECTION
 * ---------------------------------------------------------------------------- */
window.OVERVIEW_DATA = {
  eyebrow: "WELLNESS ARCHITECTURE",
  heading: "OVERVIEW",
  image: "images/about/about.webp",
  imageAlt: `About ${P_NAME}`,

  paragraphs: [
    `Premium new launch by ${P_DEVELOPER} in Devanahalli, just minutes from Kempegowda International Airport, North ${P_CITY}. Set within a massive ${P_LAND_AREA} integrated township, this project offers premium 3 and 4 BHK apartments along with select duplex-style homes, crafted for buyers seeking luxury, connectivity, and long-term value.`,
    `With over ${P_GREENS.replace("+", "")} of open green spaces and a beautifully curated central lake, ${P_NAME} delivers a rare low-density lifestyle in a fast-appreciating airport corridor. Spacious layouts, large balconies, excellent ventilation, and premium specifications ensure every home is designed for comfort and modern living.`,
    "Residents enjoy world-class amenities including a grand clubhouse, swimming pool, gymnasium, sports courts, kids’ play areas, jogging tracks, and landscaped leisure zones—creating a complete lifestyle within the township."
  ],

  features: [
    { title: "Grand Clubhouse", desc: "Swimming pool, gym, sports courts & leisure zones." },
    { title: "Low-Density Living", desc: "Excellent ventilation, natural light & serene views." },
    { title: "Select Duplex Homes", desc: `Crafted by ${P_DEVELOPER} for luxury & long-term value.` }
  ]
};

/* ----------------------------------------------------------------------------
 * 3. HIGHLIGHTS SECTION
 * ---------------------------------------------------------------------------- */
window.HIGHLIGHTS_DATA = {
  eyebrow: "PROJECT HIGHLIGHTS",
  headingPrefix: "What Makes",
  headingHighlight: P_NAME,
  headingSuffix: "Stand Apart",

  leftColumn: [
    {
      title: `${P_LAND_AREA.charAt(0).toUpperCase() + P_LAND_AREA.slice(1).replace("a", "A")} Integrated Township`,
      desc: `Set within a massive ${P_LAND_AREA} integrated township crafted for buyers seeking luxury, connectivity, and long-term value.`,
      icon: "fa-solid fa-tree",
      accent: "gold"
    },
    {
      title: `${P_GREENS.replace("a", "A")} Greens & Central Lake`,
      desc: `Over ${P_GREENS.replace("+", "")} of open green spaces and a beautifully curated central lake delivering a rare low-density lifestyle.`,
      icon: "fa-solid fa-water",
      accent: "white"
    },
    {
      title: `Premium ${P_CONFIG}`,
      desc: `Premium ${P_CONFIG.toLowerCase()} along with select duplex-style homes designed for modern luxury living.`,
      icon: "fa-solid fa-house-chimney",
      accent: "gold"
    }
  ],

  rightColumn: [
    {
      title: `${UNIT_1_SIZE.replace(" Sq.Ft.", "")} – ${UNIT_2_SIZE} Layouts`,
      desc: `Super built-up area of ${UNIT_1_SIZE.replace(" Sq.Ft.", "")} - ${UNIT_2_SIZE} with spacious layouts, large balconies, and excellent ventilation.`,
      icon: "fa-solid fa-vector-square",
      accent: "gold"
    },
    {
      title: `Crafted by ${P_DEVELOPER}`,
      desc: `Developed by ${P_DEVELOPER}, carrying forward the rich legacy of trust, architectural excellence, and quality.`,
      icon: "fa-solid fa-handshake",
      accent: "white"
    },
    {
      title: "Prime Airport Corridor Location",
      desc: "Located in Devanahalli, Shettigere on Airport Road, just minutes from Kempegowda International Airport.",
      icon: "fa-solid fa-plane-departure",
      accent: "gold"
    }
  ]
};

/* ----------------------------------------------------------------------------
 * 4. GALLERY SECTION
 * ---------------------------------------------------------------------------- */
window.GALLERY_DATA = {
  eyebrow: "PROJECT GALLERY",
  heading: "Visual Experience & Gallery",

  items: [
    { src: "images/gallery/g1.webp", title: `${P_NAME} — Master Aerial View` },
    { src: "images/gallery/g2.webp", title: `${P_NAME} — Grand Clubhouse & Promenade` },
    { src: "images/gallery/g3.webp", title: `${P_NAME} — Grand Double Height Entrance Lobby` },
    { src: "images/gallery/g4.webp", title: `${P_NAME} — Living and Dining Area` },
    { src: "images/gallery/g5.webp", title: `${P_NAME} — Master Bedroom Suite` }
  ]
};

/* ----------------------------------------------------------------------------
 * 5. PRICING SECTION
 * ---------------------------------------------------------------------------- */
window.PRICING_DATA = {
  eyebrow: "PRICE LIST",
  heading: "Apartment Options & Special Launch Pricing",

  plans: [
    {
      badge: "3 BHK • APARTMENTS",
      planTag: "3 BHK PLAN",
      title: UNIT_1_TYPE,
      image: "images/masterplan/3bhk.webp",
      imageAlt: `${P_NAME} 3 BHK Floor Plan`,
      highlights: [
        "Expansive living-dining areas & master suite",
        `Located at ${P_LOCATION}`
      ],
      price: UNIT_1_PRICE,
      areaLabel: "Approximate Size:",
      areaValue: UNIT_1_SIZE,
      btnText: "Price Breakup"
    },
    {
      badge: "4 BHK • APARTMENTS",
      planTag: "4 BHK PLAN",
      title: UNIT_2_TYPE,
      image: "images/masterplan/4.5bhk.webp",
      imageAlt: `${P_NAME} 4 BHK Floor Plan`,
      highlights: [
        "Premium specifications, servant room & panoramic balconies",
        `Located at ${P_LOCATION}`
      ],
      price: UNIT_2_PRICE,
      areaLabel: "Approximate Size:",
      areaValue: UNIT_2_SIZE,
      btnText: "Price Breakup"
    }
  ]
};

/* ----------------------------------------------------------------------------
 * 6. AMENITIES SECTION
 * ---------------------------------------------------------------------------- */
window.AMENITIES_DATA = {
  eyebrow: "WORLD CLASS AMENITIES",
  heading: "A Lifestyle That Complements Your Vision of Luxury",
  ctaText: "Explore All Amenities",

  items: [
    {
      title: "Grand Clubhouse",
      desc: "Expansive clubhouse for leisure, recreation & wellness",
      icon: "fa-solid fa-landmark"
    },
    {
      title: "Swimming Pool",
      desc: "Resort-style pool with expansive relaxation sun deck",
      icon: "fa-solid fa-person-swimming"
    },
    {
      title: "Modern Gymnasium",
      desc: "Fully-equipped fitness studio & health center",
      icon: "fa-solid fa-dumbbell"
    },
    {
      title: "Sports Courts",
      desc: "Dedicated courts for badminton, tennis & outdoor sports",
      icon: "fa-solid fa-basketball"
    },
    {
      title: "Kids’ Play Areas",
      desc: "Safe and engaging children play zones & adventure park",
      icon: "fa-solid fa-child-reaching"
    },
    {
      title: "Jogging Tracks",
      desc: "Scenic paved tracks weaving through green corridors",
      icon: "fa-solid fa-person-running"
    },
    {
      title: "Landscaped Leisure Zones",
      desc: "Curated green gardens & shaded seating pavilions",
      icon: "fa-solid fa-seedling"
    },
    {
      title: "Central Lake & Greens",
      desc: `${P_GREENS} of open greenery & curated central lake`,
      icon: "fa-solid fa-water"
    }
  ]
};

/* ----------------------------------------------------------------------------
 * 7. LOCATION SECTION
 * ---------------------------------------------------------------------------- */
window.LOCATION_DATA = {
  eyebrow: "LOCATION ADVANTAGES",
  heading: "A Location That Keeps You Connected",

  addressTag: "Prime Location • Airport Corridor",
  address: `Birla Trimaya, Shettigere, Devanahalli, ${P_CITY}`,
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3884.603925330812!2d77.6629831967896!3d13.1873547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1d1ad12b56e9%3A0x7ff62e2150706ba!2sBirla%20Trimaya%20Devanahalli!5e0!3m2!1sen!2sin!4v1793267830777!5m2!1sen!2sin",
  openMapsBtnText: "Open Maps",

  landmarks: [
    { name: "Kempegowda International Airport", distance: "~7–10 Mins*", icon: "fa-solid fa-plane-departure" },
    { name: "Airport City Metro Station", distance: "~7 Mins*", icon: "fa-solid fa-train-subway" },
    { name: "Prestige Tech Cloud", distance: "~10 Mins*", icon: "fa-solid fa-briefcase" },
    { name: "KIADB Aerospace Park", distance: "~15 Mins*", icon: "fa-solid fa-building" },
    { name: "Ryan International School", distance: "~10–12 Mins*", icon: "fa-solid fa-graduation-cap" },
    { name: "Relive Hospital", distance: "~10–12 Mins*", icon: "fa-solid fa-hospital" }
  ]
};

/* ----------------------------------------------------------------------------
 * 8. MASTER PLAN & FLOOR PLANS SECTION
 * ---------------------------------------------------------------------------- */
window.MASTERPLAN_DATA = {
  eyebrow: "MASTER PLAN & FLOOR PLANS",
  heading: "Planned Around Light & Views",

  masterTabLabel: "Master Plan",
  floorTabLabel: "Floor Plans",

  masterPlan: {
    image: "images/masterplan/masterplan.webp",
    alt: `${P_NAME} Master Plan`,
    btnText: "Click to Unlock High-Res Master Plan"
  },

  floorPlans: [
    {
      title: UNIT_1_TYPE,
      area: `Size: ${UNIT_1_SIZE}`,
      image: "images/masterplan/3bhk.webp",
      alt: `${P_NAME} 3 BHK Floor Plan`,
      btnText: "Unlock Floor Plan"
    },
    {
      title: UNIT_2_TYPE,
      area: `Size: ${UNIT_2_SIZE}`,
      image: "images/masterplan/4.5bhk.webp",
      alt: `${P_NAME} 4 BHK Floor Plan`,
      btnText: "Unlock Floor Plan"
    }
  ]
};

/* ----------------------------------------------------------------------------
 * 9. ABOUT DEVELOPER SECTION
 * ---------------------------------------------------------------------------- */
window.DEVELOPER_DATA = {
  eyebrow: "DEVELOPER PROFILE",
  heading: `Crafted by the Trusted ${P_DEVELOPER}`,
  developerName: P_DEVELOPER,

  paragraphs: [
    `${P_DEVELOPER} is the real estate arm of the prestigious MP Birla Group, known for delivering landmark residential and mixed-use projects across India's major cities. The developer focuses on quality construction, thoughtful master planning, and contemporary design that enhances lifestyle comfort and long-term value. With a strong emphasis on sustainability, innovation, and transparent practices, ${P_DEVELOPER} is recognised for creating homes that blend modern amenities with functional living spaces.`
  ],

  ctaText: "KNOW MORE",

  formTitle: "Book Site Visit Today",
  formSubtitle: "Register now to get the best deal & book your site visit",
  formBtnText: "SUBMIT DETAILS"
};

/* ----------------------------------------------------------------------------
 * 10. FOOTER SECTION
 * ---------------------------------------------------------------------------- */
window.FOOTER_DATA = {
  title: P_NAME.toUpperCase(),
  subtitle: `Premium ${P_CONFIG} Starting ${P_PRICE} | ${P_LOCATION} | ${P_STATUS.charAt(0) + P_STATUS.slice(1).toLowerCase()}`,
  description: `${P_NAME} by ${P_DEVELOPER} offers premium ${P_CONFIG.toLowerCase()} across a ${P_LAND_AREA} integrated township with ${P_GREENS} of open greens and a central lake on Airport Road, ${P_CITY}.`,
  reraLabel: "RERA No :",
  reraNumber: P_RERA,
  copyright: `© 2026 ${P_NAME}. All rights reserved.`,
  disclaimer: "This is not the official website of the developer. The information depicted herein, including master plans, floor plans, furniture layout, fittings, illustrations, specifications, designs, dimensions, rendered views, colours, amenities and facilities etc., are subject to change without notification as may be required by the relevant authorities or the Developer's architect. This advertisement is an invitation to offer and shall not be construed as an offer or contract. * Prices subject to change without notice. All taxes extra as applicable."
};

/* ----------------------------------------------------------------------------
 * 11. MODAL & FLOATING TAB
 * ---------------------------------------------------------------------------- */
window.MODAL_DATA = {
  heading: "ENQUIRE NOW",
  submitText: "SUBMIT",
  floatingTabText: "ENQUIRE NOW"
};



/* ############################################################################
 * PART 2: SYSTEM RENDERING ENGINE (DO NOT EDIT BELOW THIS LINE)
 * ############################################################################ */

// 0. Metadata Renderer
window.renderMetaData = function () {
  var data = window.META_DATA;
  if (!data) return;
  if (typeof document === "undefined") return;

  var isPrivacyPage = window.location.pathname.indexOf("privacy") !== -1;
  var projectName = window.PROJECT_NAME ? window.PROJECT_NAME : "";
  var city = window.CITY_DISPLAY ? " " + window.CITY_DISPLAY : "";

  var pageTitle = data.title ? data.title : projectName + city;
  if (isPrivacyPage && projectName) {
    pageTitle = "Privacy Policy | " + projectName + (city ? ", " + window.CITY_DISPLAY : "");
  }
  if (pageTitle) {
    document.title = pageTitle;
  }

  function setMetaTag(attrName, attrVal, contentVal) {
    if (!contentVal) return;
    var meta = document.querySelector("meta[" + attrName + "='" + attrVal + "']");
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attrName, attrVal);
      if (document.head) {
        document.head.appendChild(meta);
      }
    }
    meta.setAttribute("content", contentVal);
  }

  function setLinkTag(relVal, hrefVal, typeVal) {
    if (!hrefVal) return;
    var link = document.querySelector("link[rel='" + relVal + "']");
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", relVal);
      if (document.head) {
        document.head.appendChild(link);
      }
    }
    link.setAttribute("href", hrefVal);
    if (typeVal) {
      link.setAttribute("type", typeVal);
    }
  }

  var pageDesc = data.description ? data.description : "";
  if (isPrivacyPage && projectName) {
    pageDesc = "Privacy Policy for " + projectName + (city ? ", " + window.CITY_DISPLAY : "") + ".";
  }
  if (pageDesc) {
    setMetaTag("name", "description", pageDesc);
  }
  if (data.keywords) {
    setMetaTag("name", "keywords", data.keywords);
  }

  var baseDomain = window.DOMAIN_NAME ? window.DOMAIN_NAME.replace(/\/+$/, "") : "";
  if (baseDomain) {
    var pagePath = isPrivacyPage ? "/privacy-policy.html" : "/";
    var fullUrl = baseDomain + pagePath;
    setLinkTag("canonical", fullUrl);
    setMetaTag("property", "og:url", fullUrl);
    setMetaTag("name", "twitter:url", fullUrl);
  }

  if (pageTitle) setMetaTag("property", "og:title", pageTitle);
  if (pageDesc) setMetaTag("property", "og:description", pageDesc);
  if (data.ogType) setMetaTag("property", "og:type", data.ogType);

  var fullShareImage = data.shareImage ? data.shareImage : "";
  if (fullShareImage && fullShareImage.indexOf("http") !== 0 && baseDomain) {
    fullShareImage = baseDomain + "/" + fullShareImage.replace(/^\/+/, "");
  }
  if (fullShareImage) {
    setMetaTag("property", "og:image", fullShareImage);
    setMetaTag("name", "twitter:image", fullShareImage);
  }

  setMetaTag("name", "twitter:card", "summary_large_image");
  if (pageTitle) setMetaTag("name", "twitter:title", pageTitle);
  if (pageDesc) setMetaTag("name", "twitter:description", pageDesc);

  if (data.favicon) {
    setLinkTag("icon", data.favicon, "image/png");
    setLinkTag("shortcut icon", data.favicon);
  }
  if (data.appleTouchIcon) {
    setLinkTag("apple-touch-icon", data.appleTouchIcon);
  }
};

if (typeof document !== "undefined" && document.head) {
  window.renderMetaData();
}

// 1. Hero Renderer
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

  var statusLabelEl = home.querySelector(".hero-status-label");
  if (statusLabelEl && data.statusLabel) statusLabelEl.textContent = data.statusLabel;

  var statusStrong = home.querySelector(".glass-luxury-card .animate-pulse + span strong");
  if (statusStrong && data.statusValue) statusStrong.textContent = data.statusValue;

  var priceLabelEl = home.querySelector(".hero-price-label");
  if (priceLabelEl && data.priceLabel) priceLabelEl.textContent = data.priceLabel;

  var priceStrong = home.querySelector(".price-bling-anim");
  if (priceStrong && data.priceValue) priceStrong.textContent = data.priceValue;

  var priceSuffixSpan = priceStrong ? priceStrong.nextElementSibling : null;
  if (priceSuffixSpan && data.priceSuffix) priceSuffixSpan.textContent = data.priceSuffix;

  var configLabelEl = home.querySelector(".hero-config-label");
  if (configLabelEl && data.configLabel) configLabelEl.textContent = data.configLabel;

  var configSpan = home.querySelector(".glass-luxury-card .border-t span:last-child");
  if (configSpan && data.configValue) configSpan.textContent = data.configValue;

  var ctaBtns = home.querySelectorAll(".grid.grid-cols-1.sm\\:grid-cols-2 > button");
  if (ctaBtns[0]) {
    var s0 = ctaBtns[0].querySelector("span");
    if (s0 && data.primaryBtnText) s0.textContent = data.primaryBtnText;
  }
  if (ctaBtns[1]) {
    var s1 = ctaBtns[1].querySelector("span");
    if (s1 && data.secondaryBtnText) s1.textContent = data.secondaryBtnText;
  }

  var callLink = home.querySelector("a[href^='tel:']") || (home.querySelector(".fa-headset") ? home.querySelector(".fa-headset").closest("a") : null);
  if (callLink) {
    if (window.CALL_NO) callLink.href = "tel:+" + window.CALL_NO.replace(/^\+/, "");
    var hotlineLabelEl = callLink.querySelector(".hero-hotline-label");
    if (hotlineLabelEl && data.hotlineText) hotlineLabelEl.textContent = data.hotlineText;
    var callStrong = callLink.querySelector("strong");
    if (callStrong) {
      callStrong.textContent = window.CALL_DISPLAY ? window.CALL_DISPLAY : "+91 9718344024";
    }
  }
  var hotlineNoteEl = home.querySelector(".hero-hotline-note");
  if (hotlineNoteEl && data.hotlineNote) hotlineNoteEl.textContent = data.hotlineNote;

  var matrixContainer = home.querySelector(".grid.grid-cols-1.sm\\:grid-cols-2.mt-4.pt-3\\.5");
  if (matrixContainer && data.matrixHighlights && data.matrixHighlights.length > 0) {
    var html = "";
    data.matrixHighlights.forEach(function (item) {
      html += `
        <div
          class="w-full px-3.5 py-3 bg-[#141414]/90 border-b border-white/40 hover:border-[#DFBA73] text-left text-xs sm:text-[13px] font-medium text-white transition-all duration-300 flex items-center gap-2.5 sm:gap-3 group shadow-sm"
        >
          <span class="w-6 h-6 rounded-full bg-[#DFBA73] flex items-center justify-center shrink-0">
            <i class="fa-solid fa-check text-black text-[11px]"></i>
          </span>
          <div class="flex flex-col text-left">
            <span class="font-bold text-white text-xs sm:text-[13px] tracking-tight group-hover:text-[#DFBA73] transition-colors">${item.title}</span>
            <span class="text-neutral-300 text-[11px] sm:text-xs">${item.desc}</span>
          </div>
        </div>
      `;
    });
    matrixContainer.innerHTML = html;
  }
};

// 2. Overview Renderer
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

// 3. Highlights Renderer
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
          <div class="w-full py-3.5 sm:py-4 flex items-start text-left transition-all duration-300 hover:bg-white/[0.03] rounded-2xl pr-3">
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
          </div>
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

// 4. Gallery Renderer
window.renderGallerySection = function () {
  var data = window.GALLERY_DATA;
  if (!data) return;
  var sec = document.getElementById("gallery");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  if (data.items && data.items.length > 0) {
    window.DYNAMIC_GALLERY_ITEMS = data.items;
    var row1 = sec.querySelector(".grid.grid-cols-1.md\\:grid-cols-2");
    var row2 = sec.querySelector(".grid.grid-cols-1.lg\\:grid-cols-2");

    function createCard(item, idx, aspectClass) {
      return `
        <div onclick="openGalleryLightbox(${idx})" class="gallery-item group relative cursor-pointer overflow-hidden rounded-[20px] shadow-sm hover:shadow-xl transition-all duration-300 bg-gray-100 ${aspectClass}">
          <img src="${item.src}" alt="${item.title}" class="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" />
          <div class="absolute inset-0 bg-[#222222]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
            <div class="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center text-xl shadow-lg transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
              <i class="fa-solid fa-magnifying-glass-plus"></i>
            </div>
          </div>
        </div>
      `;
    }

    if (row1) {
      var r1Html = "";
      data.items.slice(0, 3).forEach(function (item, idx) {
        r1Html += createCard(item, idx, "aspect-[4/3]");
      });
      row1.innerHTML = r1Html;
    }

    if (row2 && data.items.length > 3) {
      var r2Html = "";
      data.items.slice(3, 5).forEach(function (item, idx) {
        r2Html += createCard(item, idx + 3, "aspect-[16/9]");
      });
      row2.innerHTML = r2Html;
    }
  }
};

// 5. Pricing Renderer
window.renderPricingSection = function () {
  var data = window.PRICING_DATA;
  if (!data) return;
  var sec = document.getElementById("pricing");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var container = sec.querySelector(".space-y-5.sm\\:space-y-6");
  if (container && data.plans && data.plans.length > 0) {
    var html = "";
    data.plans.forEach(function (plan) {
      var highlightsHtml = "";
      if (plan.highlights) {
        plan.highlights.forEach(function (h) {
          highlightsHtml += `<div class="flex items-center gap-2.5"><i class="fa-solid fa-circle-check text-black text-[13px]"></i><span>${h}</span></div>`;
        });
      }

      html += `
        <div class="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-7 border border-neutral-200/90 hover:border-black transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.1)] relative overflow-hidden group" data-aos="fade-up">
          <div class="absolute top-0 left-0 right-0 h-1.5 bg-black"></div>
          <div class="hidden lg:flex items-center justify-between gap-6 xl:gap-8">
            <div onclick="openLeadModal()" class="relative w-44 xl:w-48 h-36 rounded-xl bg-[#f8fafc] border border-gray-200/90 p-2.5 flex items-center justify-center shrink-0 cursor-pointer overflow-hidden group/plan shadow-xs">
              <img src="${plan.image}" alt="${plan.imageAlt}" class="w-full h-full object-contain filter blur-[3.5px] scale-105 transition-all duration-500 group-hover/plan:blur-[2px]" />
              <div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#1f2937] text-[9.5px] font-bold text-white tracking-wider uppercase shadow-xs">${plan.planTag}</div>
              <div class="absolute inset-0 bg-black/20 flex items-center justify-center group-hover/plan:bg-black/35 transition-colors"><div class="px-3.5 py-1.5 rounded-lg bg-black/90 border border-white/15 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-md"><i class="fa-solid fa-lock text-[#DFBA73] text-[10px]"></i><span>Unlock Plan</span></div></div>
            </div>
            <div class="flex-1 flex flex-col justify-between">
              <div class="flex flex-wrap items-center gap-2 mb-2"><span class="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#f1f5f9] text-[#1e293b]">${plan.badge}</span></div>
              <h3 class="text-[#0f172a] font-bold text-[20px] xl:text-[22px] tracking-tight m-0 mb-3">${plan.title}</h3>
              <div class="flex flex-col gap-2 text-xs sm:text-[13px] text-gray-700 font-medium">${highlightsHtml}</div>
            </div>
            <div class="pl-6 xl:pl-8 border-l border-gray-200/80 flex flex-col items-end justify-center shrink-0 min-w-[240px]">
              <div class="text-right">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">Starting Price</span>
                <strong class="text-[26px] xl:text-[29px] font-black tracking-tight block text-black leading-tight mt-0.5">${plan.price}</strong>
                <span class="text-xs font-semibold text-gray-700 block mt-1">${plan.areaLabel} <strong class="text-gray-900 font-bold">${plan.areaValue}</strong></span>
              </div>
              <button type="button" onclick="openLeadModal()" class="mt-4 w-full px-5 py-3 rounded-xl font-bold text-xs sm:text-[13.5px] transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap bg-black hover:bg-neutral-800 text-white"><i class="fa-solid fa-file-invoice text-sm"></i><span>${plan.btnText}</span></button>
            </div>
          </div>
          <div class="flex flex-col gap-3.5 lg:hidden">
            <div><span class="inline-block px-2.5 py-0.5 rounded text-[10.5px] font-bold uppercase tracking-wider bg-[#f1f5f9] text-[#1e293b]">${plan.badge}</span><h3 class="text-[#0f172a] font-bold text-[17px] sm:text-[19px] tracking-tight m-0 mt-1.5">${plan.title}</h3></div>
            <div class="flex items-center gap-3.5 p-3 rounded-xl bg-[#f8fafc] border border-gray-200/80"><div class="flex-1 min-w-0"><span class="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block">Starting Price</span><strong class="text-[19px] sm:text-[20px] font-black tracking-tight block text-black leading-tight">${plan.price}</strong><span class="text-[11px] font-semibold text-gray-700 block mt-0.5">Area: <strong class="text-gray-900 font-bold">${plan.areaValue}</strong></span></div></div>
            <button type="button" onclick="openLeadModal()" class="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-[13.5px] transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white"><i class="fa-solid fa-file-invoice text-sm"></i><span>${plan.btnText}</span></button>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }
};

// 6. Amenities Renderer
window.renderAmenitiesSection = function () {
  var data = window.AMENITIES_DATA;
  if (!data) return;
  var sec = document.getElementById("amenities");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var ctaSpan = sec.querySelector("button span");
  if (ctaSpan && data.ctaText) ctaSpan.textContent = data.ctaText;

  var grid = sec.querySelector(".grid.grid-cols-1.md\\:grid-cols-2");
  if (grid && data.items && data.items.length > 0) {
    var html = "";
    data.items.forEach(function (item, idx) {
      var delayAttr = (idx % 2 === 1) ? ' data-aos-delay="50"' : '';
      html += `
        <div class="group bg-white rounded-2xl sm:rounded-[26px] p-5 sm:p-6 border border-neutral-200 hover:border-black shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)] transition-all duration-300 flex items-start gap-4 sm:gap-5" data-aos="fade-up"${delayAttr}>
          <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-black text-[#DFBA73] flex items-center justify-center text-xl sm:text-2xl shrink-0 group-hover:scale-105 group-hover:bg-neutral-800 transition-all duration-300 shadow-md">
            <i class="${item.icon}"></i>
          </div>
          <div class="flex-1 min-w-0 pr-1">
            <h3 class="text-black font-semibold text-[16px] sm:text-[18.5px] leading-snug m-0 group-hover:text-black transition-colors">
              ${item.title}
            </h3>
            <p class="text-gray-600 text-[12.5px] sm:text-[13px] leading-relaxed mt-2 m-0 font-medium">
              ${item.desc}
            </p>
          </div>
        </div>
      `;
    });
    grid.innerHTML = html;
  }
};

// 7. Location Renderer
window.renderLocationSection = function () {
  var data = window.LOCATION_DATA;
  if (!data) return;
  var sec = document.getElementById("location");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var grid = sec.querySelector(".grid.grid-cols-1.sm\\:grid-cols-2");
  if (grid && data.landmarks && data.landmarks.length > 0) {
    var html = "";
    data.landmarks.forEach(function (lm) {
      html += `
        <div class="bg-white rounded-xl p-3 sm:p-3.5 border border-gray-200/80 hover:border-black shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-200 flex flex-col justify-between group">
          <div class="flex items-center gap-2.5 mb-2">
            <span class="w-7 h-7 rounded-lg bg-gray-50 group-hover:bg-neutral-100 text-gray-500 group-hover:text-black flex items-center justify-center text-xs shrink-0 transition-colors">
              <i class="${lm.icon}"></i>
            </span>
            <h5 class="font-extrabold text-[12.5px] sm:text-[13px] text-gray-800 group-hover:text-black leading-snug m-0 transition-colors">
              ${lm.name}
            </h5>
          </div>
          <div class="pt-2 border-t border-gray-100 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Distance</span>
            <span class="px-2 py-0.5 rounded-md bg-[#f8fafc] group-hover:bg-neutral-100 text-black font-black text-[11px] transition-colors border border-gray-100">
              ${lm.distance}
            </span>
          </div>
        </div>
      `;
    });
    grid.innerHTML = html;
  }

  var iframe = sec.querySelector("iframe");
  if (iframe && data.mapEmbedUrl) {
    iframe.src = data.mapEmbedUrl;
    if (data.address) iframe.title = data.address + " Google Maps Location";
  }

  var addressTagEl = sec.querySelector(".backdrop-blur-md span");
  if (addressTagEl && data.addressTag) addressTagEl.textContent = data.addressTag;

  var addressStrong = sec.querySelector(".backdrop-blur-md strong");
  if (addressStrong && data.address) addressStrong.textContent = data.address;

  var openMapsLink = sec.querySelector(".backdrop-blur-md a");
  if (openMapsLink && data.address) {
    openMapsLink.href = "https://maps.google.com/?q=" + encodeURIComponent(data.address);
    var btnSpan = openMapsLink.querySelector("span");
    if (btnSpan && data.openMapsBtnText) btnSpan.textContent = data.openMapsBtnText;
  }
};

// 8. Master & Floor Plan Renderer
window.renderMasterPlanSection = function () {
  var data = window.MASTERPLAN_DATA;
  if (!data) return;
  var sec = document.getElementById("masterplan");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var masterBtnSpan = document.querySelector("#tab-btn-master span");
  if (masterBtnSpan && data.masterTabLabel) masterBtnSpan.textContent = data.masterTabLabel;

  var floorBtnSpan = document.querySelector("#tab-btn-floor span");
  if (floorBtnSpan && data.floorTabLabel) floorBtnSpan.textContent = data.floorTabLabel;

  var masterTab = document.getElementById("tab-content-master");
  if (masterTab && data.masterPlan) {
    var mImg = masterTab.querySelector("img");
    if (mImg) {
      if (data.masterPlan.image) mImg.src = data.masterPlan.image;
      if (data.masterPlan.alt) mImg.alt = data.masterPlan.alt;
    }
    var mBtnSpan = masterTab.querySelector("span.bg-white");
    if (mBtnSpan && data.masterPlan.btnText) {
      mBtnSpan.innerHTML = `<i class="fa-solid fa-file-arrow-down text-black group-hover:text-white"></i> ${data.masterPlan.btnText}`;
    }
  }

  var floorTab = document.getElementById("tab-content-floor");
  if (floorTab && data.floorPlans && data.floorPlans.length > 0) {
    var html = "";
    data.floorPlans.forEach(function (fp) {
      html += `
        <div
          onclick="openLeadModal()"
          class="bg-white rounded-[22px] shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-hidden border border-[#f3f4f6] cursor-pointer hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:border-black/30 transition-all duration-300 group flex flex-col justify-between"
        >
          <div class="relative w-full aspect-[4/3] bg-gray-50 p-6 flex items-center justify-center border-b border-[#f3f4f6] overflow-hidden">
            <img
              src="${fp.image}"
              alt="${fp.alt}"
              class="w-full h-full object-contain filter blur-[6px] transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-black/20 flex flex-col items-center justify-center gap-2 transition-colors group-hover:bg-black/30">
              <div class="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center text-sm shadow-md">
                <i class="fa-solid fa-lock"></i>
              </div>
              <span class="bg-white text-[#111111] px-4 py-2 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5 group-hover:bg-black group-hover:text-white transition-colors">
                <i class="fa-solid fa-eye text-black group-hover:text-white"></i>
                ${fp.btnText}
              </span>
            </div>
          </div>
          <div class="py-5 px-4 text-center">
            <h4 class="text-[#111111] font-semibold text-[17px] sm:text-[19px] m-0">
              ${fp.title}
            </h4>
            <p class="text-[#6c757d] text-[14px] font-semibold mt-1 m-0">
              ${fp.area}
            </p>
          </div>
        </div>
      `;
    });
    floorTab.innerHTML = html;
  }
};

// 9. About Developer Renderer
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

    var formBtnSpan = cards[1].querySelector(".dev-form-submit-text");
    if (formBtnSpan && data.formBtnText) formBtnSpan.textContent = data.formBtnText;
  }
};

// 10. Footer Renderer
window.renderFooterSection = function () {
  var data = window.FOOTER_DATA;
  if (!data) return;
  var footer = document.querySelector("footer");
  if (!footer) return;

  var h2 = footer.querySelector("h2");
  if (h2 && data.title) h2.textContent = data.title;

  var sub = h2 ? h2.nextElementSibling : null;
  if (sub && data.subtitle) sub.textContent = data.subtitle;

  var desc = footer.querySelector("p.text-neutral-400");
  if (desc && data.description) desc.textContent = data.description;

  var reraBadge = footer.querySelector(".inline-flex.items-center");
  if (reraBadge) {
    if (data.reraNumber) {
      reraBadge.style.display = "inline-flex";
      var label = data.reraLabel ? data.reraLabel : "RERA No :";
      reraBadge.innerHTML = `${label} <strong class="text-white font-bold ml-1.5 tracking-wide">${data.reraNumber}</strong>`;
    } else {
      reraBadge.style.display = "none";
    }
  }

  var copyP = footer.querySelector(".flex-col.sm\\:flex-row p");
  if (copyP && data.copyright) copyP.textContent = data.copyright;

  var discP = footer.querySelector(".text-neutral-500 p");
  if (discP && data.disclaimer) {
    discP.innerHTML = `<strong class="text-neutral-400">Disclaimer:</strong> ${data.disclaimer}`;
  }
};

// 11. Modal & Floating Tab Renderer
window.renderModalSection = function () {
  var data = window.MODAL_DATA;
  if (!data) return;

  var modal = document.getElementById("leadModal");
  if (modal) {
    var headingEl = modal.querySelector(".modal-heading");
    if (headingEl && data.heading) headingEl.textContent = data.heading;

    var submitBtn = modal.querySelector(".modal-submit-btn");
    if (submitBtn && data.submitText) submitBtn.textContent = data.submitText;
  }

  var floatTab = document.querySelector(".btn-floating-tab");
  if (floatTab && data.floatingTabText) floatTab.textContent = data.floatingTabText;
};

// Initialize All Sections
window.renderAllSections = function () {
  if (typeof window.renderMetaData === "function") window.renderMetaData();
  if (typeof window.renderHeroSection === "function") window.renderHeroSection();
  if (typeof window.renderOverviewSection === "function") window.renderOverviewSection();
  if (typeof window.renderHighlightsSection === "function") window.renderHighlightsSection();
  if (typeof window.renderGallerySection === "function") window.renderGallerySection();
  if (typeof window.renderPricingSection === "function") window.renderPricingSection();
  if (typeof window.renderAmenitiesSection === "function") window.renderAmenitiesSection();
  if (typeof window.renderLocationSection === "function") window.renderLocationSection();
  if (typeof window.renderMasterPlanSection === "function") window.renderMasterPlanSection();
  if (typeof window.renderDeveloperSection === "function") window.renderDeveloperSection();
  if (typeof window.renderFooterSection === "function") window.renderFooterSection();
  if (typeof window.renderModalSection === "function") window.renderModalSection();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderAllSections);
} else {
  window.renderAllSections();
}
