/**
 * ========================================================
 * FOOTER SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Footer section!
 */

window.FOOTER_DATA = {
  title: "BIRLA TRIMAYA PHASE 4",
  subtitle: "Premium 3 & 4 BHK Apartments Starting ₹1.88 Cr* | Shettigere, Airport Road, Bangalore | New Launch",
  description: "Birla Trimaya Phase 4 by Birla Estates offers premium 3 & 4 BHK apartments across a 52-acre integrated township with 32+ acres of open greens and a central lake on Airport Road, Bangalore.",
  reraLabel: "RERA No :",
  reraNumber: "PRM/KA/RERA/1250/303/PR/300823/006200",
  copyright: "© 2026 Birla Trimaya Phase 4. All rights reserved.",
  disclaimer: "This is not the official website of the developer. The information depicted herein, including master plans, floor plans, furniture layout, fittings, illustrations, specifications, designs, dimensions, rendered views, colours, amenities and facilities etc., are subject to change without notification as may be required by the relevant authorities or the Developer's architect. This advertisement is an invitation to offer and shall not be construed as an offer or contract. * Prices subject to change without notice. All taxes extra as applicable."
};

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

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderFooterSection);
} else {
  window.renderFooterSection();
}
