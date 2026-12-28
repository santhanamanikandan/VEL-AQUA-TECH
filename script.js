/* ==========================================================================
   VEL AQUA TECH — Interactive Logic
   Features: Mobile nav, product filtering, TDS recommender, countdown timer,
   color variant selector, lightbox modal, WhatsApp booking & toast alerts.
   ========================================================================== */

(function () {
  const PHONE = "6384335121";
  const WA_NUMBER = "916384335121";

  // Helper: Show Toast Notification
  function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  // Helper: Open WhatsApp with pre-filled text
  function openWhatsApp(message) {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  }

  // Sticky Header Shadow on Scroll
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
  });

  // Mobile Menu Drawer Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Product Category Filter Pills
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      productCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Interactive TDS Water Quality & Purifier Recommender
  const tdsSlider = document.getElementById("tdsSlider");
  const tdsReadout = document.getElementById("tdsReadout");
  const tdsZone = document.getElementById("tdsZone");
  const tdsTitle = document.getElementById("tdsTitle");
  const tdsDesc = document.getElementById("tdsDesc");
  const tdsModel = document.getElementById("tdsModel");
  const tdsWaBtn = document.getElementById("tdsWaBtn");
  const familyChips = document.querySelectorAll(".chip-btn[data-size]");
  let familySize = "3–5 members";

  function updateTdsRecommendation() {
    if (!tdsSlider || !tdsReadout) return;
    const val = Number(tdsSlider.value);
    tdsReadout.textContent = `${val} ppm`;

    let zone = "Balanced";
    let title = "UV + Mineral Guard Recommended";
    let desc = "Your water has moderate dissolved solids. Gentle UV purification preserves natural minerals while keeping drinking water safe.";
    let model = "Cloud Aqua Jade (RO + UV + Copper Optional)";

    if (val < 150) {
      zone = "Soft / Low TDS";
      title = "UV / Minimal RO Bypass Recommended";
      desc = "Very low TDS water rarely needs heavy RO filtration. A balanced UV + Copper system maintains healthy mineral taste.";
      model = "Cloud Aqua Jade (10 Ltr., UV + Copper)";
    } else if (val <= 500) {
      zone = "Moderate TDS";
      title = "RO + UV / Mineral Enhancement";
      desc = "Typical municipal or mixed water. A multi-stage RO purifier delivers crisp taste with consistent safety for daily family use.";
      model = "Aqua Mars 9 Ltr. (Offer ₹7,499) or Aqua Era";
    } else if (val <= 1200) {
      zone = "High TDS (Borewell)";
      title = "High-Recovery Domestic RO + Alkaline/Copper";
      desc = "Hard borewell water benefits from a robust RO membrane plus Copper/Zinc/Alkaline conditioning for smooth, healthy hydration.";
      model = "Cloud Aqua One3 Black or Clean Water Hi-Flo";
    } else {
      zone = "Very High TDS (Commercial)";
      title = "Heavy-Duty RO or Water Treatment Plant";
      desc = "Above 1,200 ppm, standard filters clog quickly. We recommend a high-rejection RO setup or custom Water Treatment Plant consultation.";
      model = "Custom RO / Water Treatment Plant — VEL AQUA TECH";
    }

    if (tdsZone) tdsZone.textContent = zone;
    if (tdsTitle) tdsTitle.textContent = title;
    if (tdsDesc) tdsDesc.textContent = `${desc} Sizing for ${familySize}.`;
    if (tdsModel) tdsModel.textContent = model;
    if (tdsWaBtn) {
      tdsWaBtn.dataset.message = `Hello VEL AQUA TECH, my water TDS is around ${val} ppm for ${familySize}. Please recommend the best model (${model}).`;
    }
  }

  if (tdsSlider) {
    tdsSlider.addEventListener("input", updateTdsRecommendation);
    updateTdsRecommendation();
  }

  familyChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      familyChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      familySize = chip.dataset.size;
      updateTdsRecommendation();
    });
  });

  if (tdsWaBtn) {
    tdsWaBtn.addEventListener("click", () => {
      openWhatsApp(tdsWaBtn.dataset.message || "Hello VEL AQUA TECH, I need an RO purifier recommendation.");
    });
  }

  // Offer Page Countdown Timer (to Pongal: Jan 15, 2027)
  function startCountdown() {
    const daysEl = document.getElementById("cdDays");
    const hrsEl = document.getElementById("cdHours");
    const minEl = document.getElementById("cdMins");
    const secEl = document.getElementById("cdSecs");
    if (!daysEl || !hrsEl || !minEl || !secEl) return;

    const target = new Date("2027-01-15T23:59:59+05:30").getTime();

    function tick() {
      const now = Date.now();
      let diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff -= days * (1000 * 60 * 60 * 24);
      const hours = Math.floor(diff / (1000 * 60 * 60));
      diff -= hours * (1000 * 60 * 60);
      const mins = Math.floor(diff / (1000 * 60));
      diff -= mins * (1000 * 60);
      const secs = Math.floor(diff / 1000);

      daysEl.textContent = String(days).padStart(2, "0");
      hrsEl.textContent = String(hours).padStart(2, "0");
      minEl.textContent = String(mins).padStart(2, "0");
      secEl.textContent = String(secs).padStart(2, "0");
    }

    tick();
    clearInterval(window.__offerTimer);
    window.__offerTimer = setInterval(tick, 1000);
  }
  startCountdown();

  // Aqua Mars Color Swatch Selector (Offer Page)
  const swatchBtns = document.querySelectorAll(".swatch-btn");
  const selectedColorLabel = document.getElementById("selectedColorLabel");
  const offerColorInput = document.getElementById("offerColorInput");
  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      swatchBtns.forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      const color = btn.dataset.color;
      if (selectedColorLabel) selectedColorLabel.textContent = color;
      if (offerColorInput) offerColorInput.value = color;
    });
  });

  // Lightbox Modal for Images
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      const img = el.tagName === "IMG" ? el : el.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "VEL AQUA TECH Product";
      if (lightboxCaption) {
        lightboxCaption.textContent = el.dataset.caption || img.alt || "VEL AQUA TECH";
      }
      lightbox.classList.add("open");
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("open");
    });
  }

  // Enquiry / Quick Booking Modal
  const enquiryModal = document.getElementById("enquiryModal");
  const enquiryClose = document.getElementById("enquiryClose");
  const enquiryProduct = document.getElementById("enquiryProduct");
  const enquiryForm = document.getElementById("enquiryForm");

  document.querySelectorAll("[data-enquire]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.dataset.enquire || "RO Water Purifier Sales & Service";
      if (enquiryProduct) enquiryProduct.value = item;
      if (enquiryModal) enquiryModal.classList.add("open");
    });
  });

  if (enquiryClose && enquiryModal) {
    enquiryClose.addEventListener("click", () => enquiryModal.classList.remove("open"));
    enquiryModal.addEventListener("click", (e) => {
      if (e.target === enquiryModal) enquiryModal.classList.remove("open");
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("enqName")?.value || "").trim();
      const phone = (document.getElementById("enqPhone")?.value || "").trim();
      const service = (document.getElementById("enquiryProduct")?.value || "").trim();
      const notes = (document.getElementById("enqNotes")?.value || "").trim();

      const msg = `Hello VEL AQUA TECH,\nName: ${name}\nPhone: ${phone}\nEnquiry: ${service}${notes ? `\nNotes: ${notes}` : ""}`;
      if (enquiryModal) enquiryModal.classList.remove("open");
      enquiryForm.reset();
      showToast("Opening WhatsApp to send your booking request...");
      openWhatsApp(msg);
    });
  }

  // Inline Contact Form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("cName")?.value || "").trim();
      const phone = (document.getElementById("cPhone")?.value || "").trim();
      const service = (document.getElementById("cService")?.value || "").trim();
      const message = (document.getElementById("cMsg")?.value || "").trim();

      const waText = `Hello VEL AQUA TECH,\nName: ${name}\nPhone: ${phone}\nService Needed: ${service}${message ? `\nDetails: ${message}` : ""}`;
      contactForm.reset();
      showToast("Ready! Redirecting your enquiry to WhatsApp...");
      openWhatsApp(waText);
    });
  }

  // Dedicated Offer Claim Form (offers.html)
  const offerClaimForm = document.getElementById("offerClaimForm");
  if (offerClaimForm) {
    offerClaimForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("oName")?.value || "").trim();
      const phone = (document.getElementById("oPhone")?.value || "").trim();
      const color = (document.getElementById("offerColorInput")?.value || "Black").trim();
      const city = (document.getElementById("oCity")?.value || "Gopalpatti").trim();

      const waText = `Hello VEL AQUA TECH! I want to claim the New Year & Pongal Offer:\nModel: Aqua Mars 9 Ltr. (₹7,499 — MRP ₹9,500)\nPreferred Colour: ${color}\nName: ${name}\nPhone: ${phone}\nArea: ${city}`;
      offerClaimForm.reset();
      showToast("Claiming your ₹7,499 Aqua Mars offer on WhatsApp!");
      openWhatsApp(waText);
    });
  }

  // Copy Phone Button
  document.querySelectorAll("[data-copy-phone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PHONE).then(() => {
          showToast(`Phone number ${PHONE} copied!`);
        }).catch(() => {
          showToast(`Call us at ${PHONE}`);
        });
      } else {
        const temp = document.createElement("textarea");
        temp.value = PHONE;
        document.body.appendChild(temp);
        temp.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(temp);
        showToast(`Phone number ${PHONE} copied!`);
      }
    });
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Keyboard ESC to close modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox) lightbox.classList.remove("open");
      if (enquiryModal) enquiryModal.classList.remove("open");
    }
  });
})();
