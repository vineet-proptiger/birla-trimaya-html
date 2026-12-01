// ===============================================================
// 1. MASTER THEME COLORS (1 place se poore project ke colors change karein)
// ===============================================================
window.THEME_COLORS = {
  primary: "#000000",      // ⚫ Primary / Button Color (Black)
  accent: "#DFBA73",       // ✨ Luxury Gold Accent Color
  hover: "#333333",        // 🔘 Button Hover Color
  btnText: "#ffffff",      // ⚪ Button Text Color
  mainHeading: "#111111",  // ⚫ Main Section Headings Color
  subHeading: "#666666",   // 🔘 Subheadings & Location Color
  text: "#444444"          // 📝 Body Content & Paragraph Text Color
};

// ===============================================================
// 2. Backend API & Google Sheet Settings
// ===============================================================
window.PROJECT_ID = "3482858";
window.PROJECT_NAME = "Birla Trimaya Phase 4";
window.DEVELOPER_NAME = "Birla Estates";
window.CITY_ID = "2";
window.CITY_DISPLAY = "Bangalore";
window.CITY_SLUG = "bangalore";
window.PROJECT_LOCATION = "Shettigere, Airport Road, " + window.CITY_DISPLAY;
window.PROJECT_PRICE = "₹ 1.88 Cr*";
window.PROJECT_CONFIG = "3 & 4 BHK Apartments";
window.PROJECT_LAND_AREA = "52-acre";
window.PROJECT_GREENS = "32+ acres";
window.PROJECT_STATUS = "NEW LAUNCH";
window.RERA_NO = "PRM/KA/RERA/1250/303/PR/300823/006200";

// Unit Configurations (Pricing & Floor Plans)
window.UNIT_1_TYPE = "3 BHK Apartments";
window.UNIT_1_SIZE = "1,600 Sq.Ft.";
window.UNIT_1_PRICE = window.PROJECT_PRICE;

window.UNIT_2_TYPE = "4 BHK Apartments";
window.UNIT_2_SIZE = "2,551 Sq.Ft.";
window.UNIT_2_PRICE = "On Request";

window.MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3884.603925330812!2d77.6629831967896!3d13.1873547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1d1ad12b56e9%3A0x7ff62e2150706ba!2sBirla%20Trimaya%20Devanahalli!5e0!3m2!1sen!2sin!4v1793267830777!5m2!1sen!2sin";

window.SHEET_NAME = "bangalore";
window.SECRET_KEY = "6c7f9ad8b2a1e0f4d5a8c0b9f6e2a4d190";

window.SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbw2MGrCI0lVGZZD049RrqM52ubNIHHZLzuk7mIg9KMVacJREV9sw05jnPMvT5OeNtWt/exec";
window.PROPTIGER_URL = "https://www.proptiger.com/data/v1/entity/enquiry";

// ===============================================================
// 3. Domain & URLs (Change only DOMAIN_NAME - automatically applies everywhere)
// ===============================================================
window.DOMAIN_NAME = "https://birlatrimayaphase4.co.in/";
window.SITE_URL = window.DOMAIN_NAME;
window.BASE_URL = window.DOMAIN_NAME.replace(/\/+$/, "");

// ===============================================================
// 4. Project Images (1 place se sabhi images manage karein)
// ===============================================================
window.LOGO_IMAGE = "images/logo/logo.png";

window.IMAGES = {
  logo: window.LOGO_IMAGE,
  banner1: "images/hero/banner1.webp",
  banner2: "images/hero/banner2.webp",
  about: "images/about/about.webp",
  masterplan: "images/masterplan/masterplan.webp",
  unit1Plan: "images/masterplan/3bhk.webp",
  unit2Plan: "images/masterplan/4.5bhk.webp",
  gallery1: "images/gallery/g1.webp",
  gallery2: "images/gallery/g2.webp",
  gallery3: "images/gallery/g3.webp",
  gallery4: "images/gallery/g4.webp",
  gallery5: "images/gallery/g5.webp"
};

// ===============================================================
// 5. Calling & WhatsApp Details
// ===============================================================
window.CALL_NO = "919718344024";
window.CALL_DISPLAY = "+91 9718344024";
window.WHATSAPP_NO = "919560582493";
window.WHATSAPP_URL = "https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi I am interested in " + window.PROJECT_NAME);
window._cLink = window.WHATSAPP_URL;

// ===============================================================
// 6. Google Tag Manager (GTM)
// ===============================================================
window.GTM_ID = "GTM-575H8R87";

// ===============================================================
// 7. Global Buttons (Navbar & Mobile Sticky Bar)
// ===============================================================
window.GLOBAL_BUTTONS = {
  navCta: "Book Site Visit",
  mobileCall: "Call Us",
  mobileEnquire: "ENQUIRE",
  mobileWhatsApp: "WhatsApp"
};



/* ===============================================================
   SYSTEM ENGINES & FUNCTIONS (DO NOT EDIT BELOW THIS LINE)
   ---------------------------------------------------------------
   All automation, theme applying & form binding runs automatically.
=============================================================== */

// A. Dynamic Brand Name Extractor Engine
window.getDomainBrand = function (domainInput) {
  var defaultFallback = "";
  if (window.PROJECT_NAME) {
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
  var c = window.THEME_COLORS;
  if (!c) return;

  var primary = c.primary ? c.primary : "#000000";
  var accent = c.accent ? c.accent : "#DFBA73";
  var hover = c.hover ? c.hover : "#333333";
  var btnText = c.btnText ? c.btnText : "#ffffff";
  var mainHeading = c.mainHeading ? c.mainHeading : "#111111";
  var subHeading = c.subHeading ? c.subHeading : "#666666";
  var text = c.text ? c.text : "#444444";

  var root = document.documentElement;
  if (root && root.style) {
    root.style.setProperty("--theme-primary", primary);
    root.style.setProperty("--theme-accent", accent);
    root.style.setProperty("--theme-hover", hover);
    root.style.setProperty("--theme-btn-text", btnText);
    root.style.setProperty("--theme-main-heading", mainHeading);
    root.style.setProperty("--theme-sub-heading", subHeading);
    root.style.setProperty("--theme-text", text);

    root.style.setProperty("--color-primary", primary);
    root.style.setProperty("--color-gold", primary);
    root.style.setProperty("--color-text", text);
  }

  var styleEl = document.getElementById("dynamicThemeStyle");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamicThemeStyle";
  }
  if (document.head) {
    document.head.appendChild(styleEl);
  } else if (document.documentElement) {
    document.documentElement.appendChild(styleEl);
  }

  styleEl.textContent = `
    /* 1. Main Section Headings & Card Titles (mainHeading) */
    #overview h2,
    #gallery h2,
    #pricing h2,
    #amenities h2,
    #location h2,
    #masterplan h2,
    #developer .text-center h2,
    #overview .grid span.text-base,
    #pricing h3,
    #amenities h3,
    #location h5,
    #masterplan h4,
    #leadModal .modal-heading {
      color: ${mainHeading} !important;
    }

    /* 2. Subheadings & Eyebrow Labels (subHeading) */
    #overview .text-center > div > span,
    #gallery .text-center > span,
    #pricing .text-center > div > span,
    #amenities .text-center > span,
    #location .text-center > div > span,
    #masterplan .text-center > span,
    #developer .text-center > span,
    #masterplan #tab-content-floor p,
    #pricing .text-gray-400,
    #location .text-gray-400 {
      color: ${subHeading} !important;
    }

    /* 3. Body Paragraphs & Descriptions (text) */
    #overview .lg\\:col-span-7 p,
    #overview .grid span.text-xs,
    #pricing .text-gray-700,
    #amenities .grid p,
    #developer .space-y-4 p {
      color: ${text} !important;
    }

    /* 4. Primary Theme Color: Buttons, Active Tabs, Headers & Icon Boxes (primary & btnText) */
    .btn-gold,
    .btn-gold *,
    .btn-floating-tab,
    .btn-primary-pp,
    .section-num,
    #mainNavbar button[onclick*="openLeadModal"],
    #mobileNavDropdown button[onclick*="openLeadModal"],
    #pricing button[onclick*="openLeadModal"],
    #pricing button[onclick*="openLeadModal"] *,
    #pricing .bg-black\\/90,
    #pricing .bg-black\\/90 span,
    #amenities button[onclick*="openLeadModal"],
    #amenities button[onclick*="openLeadModal"] *,
    #location .backdrop-blur-md a,
    #location .backdrop-blur-md a *,
    #modalForm button[type="submit"],
    #masterplan button.bg-black,
    #masterplan button.bg-black * {
      background: ${primary} !important;
      background-color: ${primary} !important;
      border-color: ${primary} !important;
      color: ${btnText} !important;
    }

    #pricing .h-1\\.5.bg-black,
    #amenities .w-14.bg-black,
    #developer [style*="linear-gradient(135deg, #1a1a1a, #000000)"] {
      background: ${primary} !important;
      background-color: ${primary} !important;
    }

    #pricing strong[data-config*="PRICE"],
    #pricing .fa-circle-check,
    #location .bg-\\[\\#f8fafc\\].text-black {
      color: ${primary} !important;
    }

    /* Primary Hover States (hover) */
    .btn-gold:hover,
    .btn-floating-tab:hover,
    .btn-primary-pp:hover,
    #mainNavbar button[onclick*="openLeadModal"]:hover,
    #mobileNavDropdown button[onclick*="openLeadModal"]:hover,
    #pricing button[onclick*="openLeadModal"]:hover,
    #amenities button[onclick*="openLeadModal"]:hover,
    #location .backdrop-blur-md a:hover,
    #modalForm button[type="submit"]:hover,
    #masterplan .group:hover span.bg-white {
      background: ${hover} !important;
      background-color: ${hover} !important;
      border-color: ${hover} !important;
      color: ${btnText} !important;
    }

    /* 5. Gold / Luxury Accent Color (accent) */
    .text-\\[\\#DFBA73\\],
    #home .fa-building,
    #home .fa-location-dot,
    #home .fa-file-arrow-down,
    #home .fa-headset,
    #amenities .w-14,
    #highlights i.text-\\[\\#DFBA73\\],
    #highlights .group:hover h4,
    footer .text-\\[\\#DFBA73\\],
    footer a[href*="privacy-policy"] {
      color: ${accent} !important;
    }

    #highlights h2 span[data-config="PROJECT_NAME"] {
      background: none !important;
      -webkit-text-fill-color: ${accent} !important;
      color: ${accent} !important;
    }

    #highlights polygon[stroke="#DFBA73"] {
      stroke: ${accent} !important;
    }

    #home .bg-\\[\\#DFBA73\\],
    #home #hero-dot-0.bg-\\[\\#DFBA73\\],
    #highlights div[style*="#DFBA73"],
    footer .bg-\\[\\#DFBA73\\] {
      background-color: ${accent} !important;
    }

    #highlights .from-\\[\\#DFBA73\\] {
      background: linear-gradient(to bottom, ${accent}, #9ca3af, ${accent}) !important;
    }

    .gold-metallic-btn,
    .sticky-bottom-bar button[onclick*="openLeadModal"] {
      background: linear-gradient(135deg, ${accent} 0%, ${accent} 100%) !important;
      border-color: ${accent} !important;
    }

    #highlights .border-\\[\\#DFBA73\\]\\/40,
    #home .border-\\[\\#DFBA73\\]\\/30,
    #home .border-\\[\\#DFBA73\\]\\/35,
    #home .hover\\:border-\\[\\#DFBA73\\]:hover {
      border-color: ${accent} !important;
    }
  `;
};

if (typeof document !== "undefined") {
  window.applyThemeColors();
}

// C. Auto-bind Project Config to UI Elements & Forms
window.applyProjectConfig = function () {
  window.applyThemeColors();

  // 1. Update Logo Images
  if (window.LOGO_IMAGE) {
    var logos = document.querySelectorAll("#mainNavbar img, .privacy-nav-logo");
    logos.forEach(function (img) {
      img.src = window.LOGO_IMAGE;
      if (window.PROJECT_NAME) img.alt = window.PROJECT_NAME;
    });
  }

  // 2. Update WhatsApp & Call Links
  var waBtns = document.querySelectorAll("#mobile-whatsapp, .whatsapp-link, a[href*='wa.me']");
  waBtns.forEach(function (btn) {
    if (window.WHATSAPP_URL) btn.href = window.WHATSAPP_URL;
  });

  var callBtns = document.querySelectorAll("#mobile-call, .call-link, a[href^='tel:']");
  callBtns.forEach(function (btn) {
    if (window.CALL_NO) btn.href = "tel:+" + window.CALL_NO.replace(/^\+/, "");
  });

  var callDisplayEls = document.querySelectorAll(".dynamic-call-display");
  callDisplayEls.forEach(function (el) {
    if (window.CALL_DISPLAY) el.textContent = window.CALL_DISPLAY;
  });

  // 3. Update Global Buttons
  if (window.GLOBAL_BUTTONS) {
    var navBtn = document.querySelector("#mainNavbar button[onclick*='openLeadModal']");
    if (navBtn && window.GLOBAL_BUTTONS.navCta) navBtn.textContent = window.GLOBAL_BUTTONS.navCta;

    var mobNavBtn = document.querySelector("#mobileNavDropdown button[onclick*='openLeadModal']");
    if (mobNavBtn && window.GLOBAL_BUTTONS.navCta) mobNavBtn.textContent = window.GLOBAL_BUTTONS.navCta;

    var mobWaSpan = document.querySelector("#mobile-whatsapp span");
    if (mobWaSpan && window.GLOBAL_BUTTONS.mobileWhatsApp) mobWaSpan.textContent = window.GLOBAL_BUTTONS.mobileWhatsApp;

    var mobCallSpan = document.querySelector("#mobile-call span");
    if (mobCallSpan && window.GLOBAL_BUTTONS.mobileCall) mobCallSpan.textContent = window.GLOBAL_BUTTONS.mobileCall;
  }

  // 4. Sync Hidden Form Inputs
  var forms = document.querySelectorAll(".rs-lead-form");
  forms.forEach(function (form) {
    var pidInput = form.querySelector("input[name='projectId']");
    if (pidInput && window.PROJECT_ID) pidInput.value = window.PROJECT_ID;

    var pnameInput = form.querySelector("input[name='projectName']");
    if (pnameInput && window.PROJECT_NAME) pnameInput.value = window.PROJECT_NAME;

    var sheetInput = form.querySelector("input[name='sheet_name']");
    if (sheetInput && window.SHEET_NAME) sheetInput.value = window.SHEET_NAME;

    var secretInput = form.querySelector("input[name='secret']");
    if (secretInput && window.SECRET_KEY) secretInput.value = window.SECRET_KEY;

    var cityInput = form.querySelector("input[name='city']");
    if (cityInput && window.CITY_DISPLAY) cityInput.value = window.CITY_DISPLAY;
  });

  // 5. Update Dynamic Domain Brand across site & Privacy Policy
  var domainBrand = typeof window.getDomainBrand === "function" ? window.getDomainBrand() : (window.PROJECT_NAME ? window.PROJECT_NAME.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "") : "");
  var domainBrandEls = document.querySelectorAll(".dynamic-domain-brand");
  domainBrandEls.forEach(function (el) {
    el.textContent = domainBrand;
  });

  var projectEls = document.querySelectorAll(".dynamic-project-name");
  projectEls.forEach(function (el) {
    if (window.PROJECT_NAME) el.textContent = window.PROJECT_NAME;
  });

  // 6. Bind all [data-config="KEY"] elements across HTML
  var pName = window.PROJECT_NAME || "";
  var devName = window.DEVELOPER_NAME || "";
  var pPrice = window.PROJECT_PRICE || "";
  var pLoc = window.PROJECT_LOCATION || "";
  var pCfg = window.PROJECT_CONFIG || "";
  var pCity = window.CITY_DISPLAY || "";
  var pStatus = window.PROJECT_STATUS || "";
  var configMap = {
    PROJECT_NAME: pName,
    PROJECT_NAME_UPPER: pName.toUpperCase(),
    DEVELOPER_NAME: devName,
    DEVELOPER_BADGE: devName ? "BY " + devName.toUpperCase() : "",
    CITY_DISPLAY: pCity,
    PROJECT_LOCATION: pLoc,
    PROJECT_PRICE: pPrice,
    PROJECT_CONFIG: pCfg,
    PROJECT_CONFIG_LOWER: pCfg.toLowerCase(),
    PROJECT_LAND_AREA: window.PROJECT_LAND_AREA || "",
    PROJECT_GREENS: window.PROJECT_GREENS || "",
    PROJECT_STATUS: pStatus,
    RERA_NO: window.RERA_NO || "",
    UNIT_1_TYPE: window.UNIT_1_TYPE || "",
    UNIT_1_SIZE: window.UNIT_1_SIZE || "",
    UNIT_1_PRICE: window.UNIT_1_PRICE || "",
    UNIT_1_TAG: ((window.UNIT_1_TYPE || "").split(" ").slice(0, 2).join(" ") + " PLAN").toUpperCase(),
    UNIT_1_BADGE: ((window.UNIT_1_TYPE || "").split(" ").slice(0, 2).join(" ") + " • APARTMENTS").toUpperCase(),
    UNIT_2_TYPE: window.UNIT_2_TYPE || "",
    UNIT_2_SIZE: window.UNIT_2_SIZE || "",
    UNIT_2_PRICE: window.UNIT_2_PRICE || "",
    UNIT_2_TAG: ((window.UNIT_2_TYPE || "").split(" ").slice(0, 2).join(" ") + " PLAN").toUpperCase(),
    UNIT_2_BADGE: ((window.UNIT_2_TYPE || "").split(" ").slice(0, 2).join(" ") + " • APARTMENTS").toUpperCase(),
    CALL_DISPLAY: window.CALL_DISPLAY || "",
    FOOTER_SUBTITLE: "Premium " + pCfg + " Starting " + pPrice + " | " + pLoc + " | " + (pStatus ? pStatus.charAt(0) + pStatus.slice(1).toLowerCase() : ""),
    FOOTER_COPYRIGHT: "© 2026 " + pName + ". All rights reserved."
  };

  var dataConfigEls = document.querySelectorAll("[data-config]");
  dataConfigEls.forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (key && Object.prototype.hasOwnProperty.call(configMap, key) && configMap[key]) {
      el.textContent = configMap[key];
    }
  });

  var imageAlts = {
    banner1: pName + " Elevation",
    banner2: pName + " Landscape",
    about: pName + " Overview",
    masterplan: pName + " Master Plan",
    unit1Plan: pName + " " + (window.UNIT_1_TYPE || "Unit 1") + " Floor Plan",
    unit2Plan: pName + " " + (window.UNIT_2_TYPE || "Unit 2") + " Floor Plan",
    gallery1: pName + " — Master Aerial View",
    gallery2: pName + " — Grand Clubhouse & Promenade",
    gallery3: pName + " — Grand Double Height Entrance Lobby",
    gallery4: pName + " — Living and Dining Area",
    gallery5: pName + " — Master Bedroom Suite",
    lightbox: pName + " Gallery Preview"
  };

  var dataAltEls = document.querySelectorAll("[data-config-alt]");
  dataAltEls.forEach(function (img) {
    var key = img.getAttribute("data-config-alt");
    if (key && imageAlts[key]) {
      img.alt = imageAlts[key];
    } else if (pName) {
      img.alt = key ? pName + " " + key : pName;
    }
  });

  if (window.IMAGES) {
    var dataSrcEls = document.querySelectorAll("[data-config-src]");
    dataSrcEls.forEach(function (el) {
      var key = el.getAttribute("data-config-src");
      if (key && window.IMAGES[key]) {
        el.src = window.IMAGES[key];
      }
    });

    window.DYNAMIC_GALLERY_ITEMS = [
      { src: window.IMAGES.gallery1, title: pName + " — Master Aerial View" },
      { src: window.IMAGES.gallery2, title: pName + " — Grand Clubhouse & Promenade" },
      { src: window.IMAGES.gallery3, title: pName + " — Grand Double Height Entrance Lobby" },
      { src: window.IMAGES.gallery4, title: pName + " — Living and Dining Area" },
      { src: window.IMAGES.gallery5, title: pName + " — Master Bedroom Suite" }
    ];
  }

  // Sync Google Map Embed & Directions Link
  var mapSection = document.getElementById("location");
  if (mapSection) {
    var mapIframe = mapSection.querySelector("iframe");
    if (mapIframe) {
      if (window.MAP_EMBED_URL) mapIframe.src = window.MAP_EMBED_URL;
      if (pName) mapIframe.title = pName + " Google Maps Location";
    }
    var mapLink = mapSection.querySelector(".backdrop-blur-md a");
    if (mapLink && (pName || pLoc)) {
      mapLink.href = "https://maps.google.com/?q=" + encodeURIComponent((pName ? pName + ", " : "") + pLoc);
    }
  }

  // 7. Sync SEO Title, Meta Tags, OG/Twitter & Canonical from Config Variables
  var isPrivacy = window.location.pathname.indexOf("privacy") !== -1;
  var metaTitle = isPrivacy
    ? "Privacy Policy | " + pName + (pCity ? ", " + pCity : "")
    : pName + " | " + pCfg + (pCity ? " " + pCity : "");
  var metaDesc = isPrivacy
    ? "Privacy Policy for " + pName + (pCity ? ", " + pCity : "") + "."
    : pName + " in " + pLoc + " offers premium " + pCfg.toLowerCase() + " across a " + (window.PROJECT_LAND_AREA || "") + " integrated township. Starting from " + pPrice + ".";
  var metaKeywords = pName + ", " + devName + " " + pCity + ", 3 BHK Apartments Shettigere, 4 BHK Apartments Airport Road " + pCity + ", Luxury Apartments North " + pCity;

  if (pName) document.title = metaTitle;

  function setMetaContent(attr, val, content) {
    if (!content) return;
    var el = document.querySelector("meta[" + attr + "='" + val + "']");
    if (el) el.setAttribute("content", content);
  }

  setMetaContent("name", "description", metaDesc);
  setMetaContent("name", "keywords", metaKeywords);
  setMetaContent("property", "og:title", metaTitle);
  setMetaContent("property", "og:description", metaDesc);
  setMetaContent("name", "twitter:title", metaTitle);
  setMetaContent("name", "twitter:description", metaDesc);

  if (window.BASE_URL) {
    var pageUrl = window.BASE_URL + (isPrivacy ? "/privacy-policy.html" : "/");
    var canonical = document.querySelector("link[rel='canonical']");
    if (canonical) canonical.setAttribute("href", pageUrl);
    setMetaContent("property", "og:url", pageUrl);
    setMetaContent("name", "twitter:url", pageUrl);

    var bannerPath = (window.IMAGES && window.IMAGES.banner1) ? window.IMAGES.banner1.replace(/^\/+/, "") : "images/hero/banner1.webp";
    var shareImg = window.BASE_URL + "/" + bannerPath;
    setMetaContent("property", "og:image", shareImg);
    setMetaContent("name", "twitter:image", shareImg);
  }
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.applyProjectConfig);
  } else {
    window.applyProjectConfig();
  }
}
