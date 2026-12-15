
(() => {
  const translations = {
    en: {
      "nav": ["Home", "About", "Services", "Process", "Pricing", "Articles"],
      ".ip-kicker": [
        "INDEPENDENT PROPERTY INSPECTION",
        "WHY INSPECTION MATTERS",
        "INSPECTION SCOPE",
        "WHY INSPEKTUR PROPERTI",
        "INSPECTION REPORT",
        "HOW IT WORKS",
        "OUR SERVICES",
        "FAQ",
        "BEFORE YOU ACCEPT, MAKE SURE IT’S PERFECT."
      ],
      ".ip-hero h1": "Know your property's condition <em>before you accept it.</em>",
      ".ip-hero-lead": "Property decisions are significant. Get an independent inspection to better understand a building's condition before handover, purchase, or renovation.",
      ".ip-hero-actions .ip-btn": "Schedule an Inspection <span>↗</span>",
      ".ip-hero-actions .ip-link": "Explore our services <span>→</span>",
      ".ip-hero-assurance": "✓ Independent assessment　|　✓ Documented findings",
      ".ip-photo-inset b": "Independent Property Check",
      ".ip-photo-inset span": "INSPECT · DOCUMENT · REVIEW",
      ".ip-visual-caption": "PROPERTY CONDITION / FIELD INSPECTION",

      ".ip-proofbar p:nth-child(1)": "<b>Independent</b><small>Focused on the property owner's interests</small>",
      ".ip-proofbar p:nth-child(2)": "<b>Structured</b><small>Inspection based on an agreed scope</small>",
      ".ip-proofbar p:nth-child(3)": "<b>Documented</b><small>Findings organized for follow-up</small>",

      ".ip-intro-grid h2": "Don't just look at the finish. <em>Understand the condition.</em>",
      ".ip-intro-grid div p:nth-child(1)": "Paint, tiles, and visible finishes are not the only measures of building quality. Some areas deserve closer attention—from visible building elements and installations to leaks and workmanship details.",
      ".ip-intro-grid div p:nth-child(2)": "Inspektur Properti provides an independent point of view so you can better understand a property's condition before making a decision.",
      ".ip-intro-grid .ip-text-link": "Discover our approach <span>→</span>",

      ".ip-section-heading h2": "Important areas to <em>inspect.</em>",
      ".ip-section-heading > p": "The inspection scope is tailored to the property type and the inspection package agreed before the visit.",

      ".ip-scope-card:nth-child(1) h3": "Structure & Construction",
      ".ip-scope-card:nth-child(1) p": "Visible cracks, accessible building elements, floor levelness, walls, columns, and beams.",
      ".ip-scope-card:nth-child(2) h3": "Roof & Leaks",
      ".ip-scope-card:nth-child(2) p": "Roof condition, gutters, leak-prone areas, and accessible signs of water ingress.",
      ".ip-scope-card:nth-child(3) h3": "Dampness & Moisture",
      ".ip-scope-card:nth-child(3) p": "Signs of damp walls, mold, water ingress, and wet areas such as bathrooms and kitchens.",
      ".ip-scope-card:nth-child(4) h3": "Plumbing & Sanitation",
      ".ip-scope-card:nth-child(4) p": "Water pressure, visible leaks, drainage, sinks, and toilets.",
      ".ip-scope-card:nth-child(5) h3": "Electrical & Safety",
      ".ip-scope-card:nth-child(5) p": "Visual checks of accessible panels, outlets, switches, and electrical points.",
      ".ip-scope-card:nth-child(6) h3": "Drainage & Surroundings",
      ".ip-scope-card:nth-child(6) p": "Water flow, potential ponding, exterior ground slope, and surrounding conditions.",
      ".ip-scope-card:nth-child(7) h3": "Finishes & Workmanship",
      ".ip-scope-card:nth-child(7) p": "Tiles, grout, paint, ceilings, doors, windows, sealant, and workmanship details.",
      ".ip-scope-card:nth-child(8) h3": "Property Documents",
      ".ip-scope-card:nth-child(8) p": "Review of basic documents supplied by the owner, subject to the agreed service scope.",
      ".ip-disclaimer": "Note: A visual inspection and limited testing do not replace a structural audit, laboratory testing, or a comprehensive legal review unless expressly included in the proposal.",

      ".ip-feature h2": "Make better-informed <em>property decisions.</em>",
      ".ip-feature-point:nth-of-type(1) h3": "An independent perspective",
      ".ip-feature-point:nth-of-type(1) p": "The inspection is intended to help you understand the property's condition, not to represent the seller's interests.",
      ".ip-feature-point:nth-of-type(2) h3": "Findings that are easy to understand",
      ".ip-feature-point:nth-of-type(2) p": "Inspection notes are organized with documentation and explanations according to the agreed service scope.",
      ".ip-feature-point:nth-of-type(3) h3": "A basis for next steps",
      ".ip-feature-point:nth-of-type(3) p": "The findings can help you discuss repairs or determine what to do next.",
      ".ip-feature .ip-text-link": "See the inspection process <span>→</span>",

      ".ip-report-copy h2": "Every finding should be <em>documented.</em>",
      ".ip-report-copy > p": "An inspection report helps you review the property's condition after the visit. Depending on the selected package, documentation may include photos, finding locations, condition descriptions, and suggested follow-up actions.",
      ".ip-report-copy .ip-btn": "Ask about a sample report <span>↗</span>",
      ".ip-report-head b": "IP / INSPECTION REPORT",
      ".ip-report-head span": "PROPERTY REVIEW",
      ".ip-report-findings > span": "INSPECTION FINDINGS",
      ".ip-report-findings > b": "Area / Condition / Notes",
      ".ip-report-footer": "INSPEKTUR PROPERTI · SAMPLE LAYOUT",

      ".ip-process-heading h2": "A clear process, from start <em>to finish.</em>",
      ".ip-process-heading .ip-link": "View the full process →",
      ".ip-process-grid article:nth-child(1) h3": "Consultation",
      ".ip-process-grid article:nth-child(1) p": "Tell us about your property type, location, and inspection needs.",
      ".ip-process-grid article:nth-child(2) h3": "Confirmation",
      ".ip-process-grid article:nth-child(2) p": "We discuss the scope, schedule, and quotation before the inspection.",
      ".ip-process-grid article:nth-child(3) h3": "Inspection",
      ".ip-process-grid article:nth-child(3) p": "An inspector visits the property and carries out the agreed inspection.",
      ".ip-process-grid article:nth-child(4) h3": "Report",
      ".ip-process-grid article:nth-child(4) p": "You receive the inspection findings for review and follow-up.",

      ".ip-services .ip-section-heading h2": "Inspections for different <em>property needs.</em>",
      ".ip-services .ip-section-heading .ip-text-link": "All services <span>→</span>",
      ".ip-service-list a:nth-child(1) b": "Pre-Handover Inspection",
      ".ip-service-list a:nth-child(1) small": "Inspection before property handover",
      ".ip-service-list a:nth-child(2) b": "Property Condition Inspection",
      ".ip-service-list a:nth-child(2) small": "Building condition assessment",
      ".ip-service-list a:nth-child(3) b": "Re-Inspection",
      ".ip-service-list a:nth-child(3) small": "Follow-up inspection after repairs",

      ".ip-faq-intro h2": "Frequently asked <em>questions.</em>",
      ".ip-faq-intro > p": "Not sure which service is right for you? Contact our team to discuss your property inspection needs.",
      ".ip-faq-intro .ip-text-link": "Contact us <span>→</span>",
      ".ip-faq-list details:nth-child(1) summary": "When should an inspection be carried out?<span>+</span>",
      ".ip-faq-list details:nth-child(1) p": "Ideally before handover, before completing a property purchase, or before certain renovation works begin—so the findings can still inform your decision.",
      ".ip-faq-list details:nth-child(2) summary": "Can you inspect houses and other types of buildings?<span>+</span>",
      ".ip-faq-list details:nth-child(2) p": "The property type and inspection scope need to be confirmed first. Contact our team with the building type, floor area, and location.",
      ".ip-faq-list details:nth-child(3) summary": "What will I receive after the inspection?<span>+</span>",
      ".ip-faq-list details:nth-child(3) p": "The inspection deliverable is prepared according to the agreed scope and package. The format, contents, and delivery timeline will be explained in the proposal.",
      ".ip-faq-list details:nth-child(4) summary": "Does Inspektur Properti represent a developer or contractor?<span>+</span>",
      ".ip-faq-list details:nth-child(4) p": "Our role is that of an independent inspector, helping owners or prospective buyers understand the property's condition.",

      ".ip-final-cta h2": "Don't guess your property's condition.",
      ".ip-final-cta > p:not(.ip-kicker)": "Start with a consultation. Tell our team about your property and inspection needs.",
      ".ip-final-cta .ip-btn": "Schedule an Inspection <span>↗</span>",

      ".home-footer > p": "Independent inspections for more confident property decisions.",
      ".home-footer .footer-links": ["About", "Services", "Articles", "Contact"],

      /* Booking form translations */
      ".ip-booking-eyebrow": "INDEPENDENT PROPERTY INSPECTION",
      ".ip-booking-info > h2": "PROFESSIONAL PROPERTY INSPECTION",
      ".ip-booking-description": "Structural, architectural, electrical, and plumbing inspections to help identify potential issues before handover or purchase.",

      ".ip-booking-benefit:nth-of-type(1) h3": "Check Property Condition",
      ".ip-booking-benefit:nth-of-type(1) p": "Inspection of property areas and components according to the agreed service scope.",
      ".ip-booking-benefit:nth-of-type(2) h3": "Document the Findings",
      ".ip-booking-benefit:nth-of-type(2) p": "Use the inspection report as a reference when discussing repairs with the developer.",
      ".ip-booking-benefit:nth-of-type(3) h3": "Plan Your Inspection",
      ".ip-booking-benefit:nth-of-type(3) p": "Complete the form to ask about scheduling and fees based on your property needs.",

      ".ip-booking-panel-heading h2": "Schedule Your Property Inspection",
      ".ip-booking-panel-heading p": "Tell us about your property. We will help you with the next steps.",
      "label[for='ip-fullname']": "Full Name <span>*</span>",
      "label[for='ip-location']": "Property Location <span>*</span>",
      "fieldset.ip-property-type legend": "Property Type <span>*</span>",
      "label[for='ip-area']": "Building Area (m²) <span>*</span>",
      "label[for='ip-floors']": "Number of Floors <span>*</span>",
      "label[for='ip-inspection-date']": "Preferred Inspection Date <span>*</span>",
      "label[for='ip-question']": "Questions <small>(optional)</small>",
      ".ip-booking-submit": "<span aria-hidden=\"true\">◷</span> Consult &amp; Secure Your Schedule <span aria-hidden=\"true\">↗</span>",
      ".ip-booking-note": "Your form details will open in WhatsApp for you to send. Our team will confirm the schedule."
    }
  };

  const original = new Map();
  const selectors = Object.keys(translations.en);

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (!original.has(selector)) original.set(selector, []);
      original.get(selector)[index] = el.innerHTML;
    });
  });

  const setLanguage = (lang) => {
    const isEnglish = lang === "en";

    document.documentElement.lang = isEnglish ? "en" : "id";

    document.querySelectorAll(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Navbar menu
    const navLabels = isEnglish
      ? translations.en.nav
      : ["Beranda", "Tentang", "Layanan", "Proses", "Harga", "Artikel"];

    document.querySelectorAll(".main-nav > a:not(.nav-cta)").forEach((a, i) => {
      if (navLabels[i]) a.textContent = navLabels[i];
    });

    // Navbar consultation button
    const navCta = document.querySelector(".nav-cta");

    if (navCta) {
      navCta.innerHTML = isEnglish
        ? "Free Consultation<span></span>"
        : "Konsultasi Gratis<span></span>";
    }

    // Translate page content
    selectors.forEach(selector => {
      const nodes = document.querySelectorAll(selector);
      const value = isEnglish ? translations.en[selector] : null;

      nodes.forEach((el, i) => {
        if (isEnglish) {
          if (Array.isArray(value)) {
            el.innerHTML = value[i] ?? value[value.length - 1];
          } else if (typeof value === "string") {
            el.innerHTML = value;
          }
        } else {
          const saved = original.get(selector)?.[i];
          if (saved !== undefined) el.innerHTML = saved;
        }
      });
    });

    // Booking form placeholders
    const fullname = document.querySelector("#ip-fullname");
    const location = document.querySelector("#ip-location");
    const area = document.querySelector("#ip-area");
    const floors = document.querySelector("#ip-floors");
    const question = document.querySelector("#ip-question");

    if (fullname) {
      fullname.placeholder = isEnglish
        ? "Enter your full name"
        : "Masukkan nama lengkap";
    }

    if (location) {
      location.placeholder = isEnglish
        ? "Example: Bogor, West Java"
        : "Contoh: Bogor, Jawa Barat";
    }

    if (area) {
      area.placeholder = isEnglish
        ? "Example: 130"
        : "Contoh: 130";
    }

    if (question) {
      question.placeholder = isEnglish
        ? "Describe the condition or what you would like to ask..."
        : "Ceritakan kondisi atau hal yang ingin ditanyakan...";
    }

    // Number of floors options
    if (floors) {
      const floorLabelsEn = [
        "Select number of floors",
        "1 floor",
        "2 floors",
        "3 floors",
        "4 floors",
        "5 floors or more"
      ];

      const floorLabelsId = [
        "Pilih jumlah lantai",
        "1 lantai",
        "2 lantai",
        "3 lantai",
        "4 lantai",
        "5 lantai atau lebih"
      ];

      Array.from(floors.options).forEach((option, i) => {
        if (floorLabelsEn[i]) {
          option.textContent = isEnglish
            ? floorLabelsEn[i]
            : floorLabelsId[i];
        }
      });
    }

    // Property type radio labels
    const propertyLabels = document.querySelectorAll(".ip-property-type label");
    const propertyEn = ["House", "Apartment", "Other"];
    const propertyId = ["Rumah", "Apartemen", "Lainnya"];

    propertyLabels.forEach((label, i) => {
      const textNode = Array.from(label.childNodes).find(
        node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
      );

      if (textNode) {
        textNode.textContent = isEnglish
          ? " " + (propertyEn[i] || propertyEn[0])
          : " " + (propertyId[i] || propertyId[0]);
      }
    });

    // Footer links
    const footerLinks = document.querySelectorAll(".home-footer .footer-links a");
    const footerEn = ["About", "Services", "Articles", "Contact"];
    const footerId = ["Tentang", "Layanan", "Artikel", "Kontak"];

    footerLinks.forEach((a, i) => {
      a.textContent = isEnglish ? footerEn[i] : footerId[i];
    });

    // Current year
    const year = document.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

    // Save language preference
    try {
      localStorage.setItem("ip-language", lang);
    } catch (_) {}
  };

  // Language button click
  document.addEventListener("click", event => {
    const button = event.target.closest(".lang-btn");
    if (button) setLanguage(button.dataset.lang);
  });

  // Restore saved language preference
  let preferred = "id";

  try {
    preferred = localStorage.getItem("ip-language") || "id";
  } catch (_) {}

  setLanguage(preferred);
})();
