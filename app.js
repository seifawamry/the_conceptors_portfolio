/* ==========================================================================
   THE CONCEPTORS FOR ANIMAL HEALTH (TCFAH) — CLINICAL COMPENDIUM CONTROLLER
   Powers Portfolio Filtering, 2027 Binder View, Dosage & Rx Builder,
   TCFAH Scientific Hub, Monograph Modals, and Portfolio Expansion Studio
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "TCFAH_PORTFOLIO_DATA_V3";

  var FALLBACK_SYSTEMS = [
    "Immunity & Antiviral",
    "Respiratory",
    "Hepatic & Detox",
    "Renal & Urinary",
    "GI & Microbiome",
    "Oncology",
    "Orthopedic & Musculoskeletal",
    "Metabolic & Endocrine",
    "Dermatology & Fungal Biocontrol",
    "Dental & Oral Care",
    "Ear / Otic Care",
    "Neurology & Geriatric",
    "Fluid, Electrolytes & Minerals",
    "Avian & Falconry"
  ];

  var DEFAULT_CALC_PRESETS = {
    per_kg_bid: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
    per_kg_sid: { type: "per_kg_sid", ratePerKg: 0.2, freqPerDay: 1, unit: "ml", minDose: 0.25 },
    cat_stage_bid: { type: "cat_stage_bid", kittenDose: 1, adultDose: 2, freqPerDay: 2, unit: "ml", maxDays: 15 },
    cat_stage_sid: { type: "cat_stage_sid", kittenDose: 1, adultDose: 2, freqPerDay: 1, unit: "ml", maxDays: 14 },
    cat_cm_sid: { type: "cat_cm_sid", kittenCm: 1.5, adultCm: 5, gramsPerCm: 0.6, freqPerDay: 1, unit: "cm" },
    cat_dog_stage_sid: {
      type: "cat_dog_stage_sid",
      kittenCm: 2,
      catLoadingCm: 4,
      catMaintCm: 2,
      dogCmPer5Kg: 4,
      gramsPerCm: 0.625,
      unit: "cm"
    },
    phyto_weight: { type: "phyto_weight", freqPerDay: 2, unit: "ml" },
    fixed: { type: "fixed", fixedDose: 1, freqPerDay: 1, unit: "dose", fixedNote: "" }
  };

  var appData = null;
  var state = {
    activeTab: "compendium",
    repMode: false,
    filters: {
      search: "",
      scope: "all",
      system: "all",
      partner: "all",
      species: "all"
    },
    rxIds: ["viusid-pets", "asbrip-pets"],
    rxProtocolTitle: null,
    rxProtocolNote: null,
    editingId: null,
    currentModalProductId: null,
    binderDrawerOpen: { 1: false, 2: false, 3: false },
    toastTimer: null
  };

  /* -------------------- STORAGE & UTILITIES -------------------- */

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadAppData() {
    var base = deepClone(window.TCFAH_DEFAULT_DATA || {
      company: {},
      partners: [],
      sciencePillars: [],
      protocols: [],
      clinicalCases: [],
      products: []
    });

    try {
      if (typeof localStorage !== "undefined") {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
            base.products = parsed.products.filter(function (p) { return p && p.brandKey !== "nuion"; });
            if (parsed.company) base.company = parsed.company;
            if (Array.isArray(parsed.partners) && parsed.partners.length) base.partners = parsed.partners.filter(function (pt) { return pt && pt.key !== "nuion"; });
            if (Array.isArray(parsed.sciencePillars) && parsed.sciencePillars.length) base.sciencePillars = parsed.sciencePillars.filter(function (sp) { return sp && sp.partnerKey !== "nuion"; });
            if (Array.isArray(parsed.protocols) && parsed.protocols.length) base.protocols = parsed.protocols;
            if (Array.isArray(parsed.clinicalCases) && parsed.clinicalCases.length) base.clinicalCases = parsed.clinicalCases;
          }
        }
      }
    } catch (err) {
      console.warn("Unable to read saved portfolio data from localStorage:", err);
    }
    base.products = (base.products || []).filter(function (p) { return p && p.brandKey !== "nuion"; });
    return base;
  }

  function saveAppData() {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      }
    } catch (err) {
      console.warn("Unable to persist portfolio data to localStorage:", err);
    }
  }

  function escapeHtml(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeImageSrc(src) {
    if (!src || typeof src !== "string") return "assets/brand/tcfa-logo.png";
    var trimmed = src.trim();
    if (
      trimmed.indexOf("assets/") === 0 ||
      trimmed.indexOf("https://") === 0 ||
      trimmed.indexOf("http://") === 0 ||
      trimmed.indexOf("data:image/") === 0
    ) {
      return trimmed;
    }
    return "assets/brand/tcfa-logo.png";
  }

  function safeExternalUrl(url) {
    if (!url || typeof url !== "string") return "";
    var t = url.trim();
    if (t.indexOf("https://") === 0 || t.indexOf("http://") === 0) return t;
    return "";
  }

  function slugify(str) {
    return String(str || "custom-product")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "custom-product";
  }

  function byId(id) {
    return typeof document !== "undefined" ? document.getElementById(id) : null;
  }

  function getProductById(id) {
    for (var i = 0; i < appData.products.length; i++) {
      if (appData.products[i].id === id) return appData.products[i];
    }
    return null;
  }

  function roundStep(val, step) {
    var inv = 1 / (step || 0.05);
    return Number((Math.round(val * inv) / inv).toFixed(2));
  }

  function showToast(msg) {
    var toast = byId("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3400);
  }

  function getUniqueSystems() {
    var map = {};
    FALLBACK_SYSTEMS.forEach(function (s) { map[s] = true; });
    appData.products.forEach(function (p) {
      if (Array.isArray(p.systems)) {
        p.systems.forEach(function (s) {
          if (s && s.trim()) map[s.trim()] = true;
        });
      }
    });
    return Object.keys(map).sort();
  }

  function getSpeciesEmoji(sp) {
    if (sp === "Cats") return "🐈 Cats";
    if (sp === "Dogs") return "🐕 Dogs";
    if (sp === "Avian & Falcons") return "🦅 Avian & Falcons";
    return sp;
  }

  function speciesMatchesProduct(product, stage) {
    var sp = product.species || [];
    if (stage === "cat_adult" || stage === "kitten") return sp.indexOf("Cats") !== -1;
    if (stage === "dog_adult") return sp.indexOf("Dogs") !== -1;
    if (stage === "falcon" || stage === "avian") return sp.indexOf("Avian & Falcons") !== -1;
    return true;
  }

  /* -------------------- WEIGHT & STAGE DOSAGE CALCULATOR -------------------- */

  function calculateProductDose(product, weightKg, speciesStage) {
    var calc = product.dosingCalc || { type: "fixed", fixedNote: product.dosingText };
    var w = Math.max(0.1, Number(weightKg) || 4);
    var stage = speciesStage || "cat_adult";
    var packSize = Number(product.packSizeNum) || 0;
    var packUnit = product.packUnit || "";
    var mismatchWarning = !speciesMatchesProduct(product, stage)
      ? "⚠ Off-species check: Labelled for " + (product.species || []).join(", ") + "."
      : "";

    var singleDoseText = "";
    var freqLabel = "";
    var dailyConsumption = 0;
    var unitForPack = calc.unit || "ml";
    var clinicalNote = mismatchWarning;

    switch (calc.type) {
      case "per_kg_bid": {
        var rateB = Number(calc.ratePerKg) || 0.2;
        var minB = Number(calc.minDose) || 0.25;
        var doseB = Math.max(minB, roundStep(w * rateB, 0.05));
        singleDoseText = doseB + " ml";
        freqLabel = "Every 12 hours (BID) · Oral";
        dailyConsumption = doseB * 2;
        unitForPack = "ml";
        break;
      }

      case "per_kg_sid": {
        var rateS = Number(calc.ratePerKg) || 0.2;
        var minS = Number(calc.minDose) || 0.25;
        var doseS = Math.max(minS, roundStep(w * rateS, 0.05));
        singleDoseText = doseS + " ml";
        freqLabel = "Once daily (SID) · Oral";
        dailyConsumption = doseS;
        unitForPack = "ml";
        break;
      }

      case "cat_stage_bid": {
        var isKittenB = stage === "kitten";
        var doseCatB = isKittenB ? (Number(calc.kittenDose) || 1) : (Number(calc.adultDose) || 2);
        singleDoseText = doseCatB + " ml";
        freqLabel = "Every 12 hours (BID" + (calc.maxDays ? ", max " + calc.maxDays + "d" : "") + ") · Oral paste";
        dailyConsumption = doseCatB * (Number(calc.freqPerDay) || 2);
        unitForPack = "ml";
        break;
      }

      case "cat_stage_sid": {
        var doseCatS;
        if (stage === "kitten") {
          doseCatS = Number(calc.kittenDose) || 1;
        } else if (stage === "dog_adult" && product.id === "diasolve") {
          doseCatS = w <= 10 ? 2 : w <= 25 ? 3 : 5;
          clinicalNote = (clinicalNote ? clinicalNote + " " : "") + "Dog dosing scaled by weight band (Diasolve 1–5 ml SID).";
        } else {
          doseCatS = Number(calc.adultDose) || 2;
        }
        singleDoseText = doseCatS + " ml";
        freqLabel = "Once daily (SID" + (calc.maxDays ? ", " + calc.maxDays + "d course" : "") + ") · Oral paste";
        dailyConsumption = doseCatS;
        unitForPack = "ml";
        break;
      }

      case "cat_cm_sid": {
        var cmVal = stage === "kitten" ? (Number(calc.kittenCm) || 1.5) : (Number(calc.adultCm) || 5);
        var gPerCm = Number(calc.gramsPerCm) || 0.6;
        var gramsDay = Number((cmVal * gPerCm).toFixed(2));
        singleDoseText = cmVal + " cm (~" + gramsDay + " g)";
        freqLabel = "Once daily (SID) · Direct / food / paw";
        dailyConsumption = gramsDay;
        unitForPack = "g";
        if (stage === "cat_adult") {
          clinicalNote = (clinicalNote ? clinicalNote + " " : "") + "May double briefly during heavy shedding seasons.";
        }
        break;
      }

      case "cat_dog_stage_sid": {
        var optiCm;
        var optiNote = "";
        if (stage === "kitten") {
          optiCm = Number(calc.kittenCm) || 2;
          optiNote = "Kitten maintenance/loading dose.";
        } else if (stage === "cat_adult") {
          optiCm = Number(calc.catLoadingCm) || 4;
          optiNote = "4 cm/day Month 1 loading (2 cm/day maintenance = ~40 days/tube).";
        } else {
          var per5 = Number(calc.dogCmPer5Kg) || 4;
          optiCm = Math.max(1.5, roundStep((w / 5) * per5, 0.5));
          optiNote = "Dog label: 4 cm per 5 kg BW SID.";
        }
        var optiGrams = Number((optiCm * (Number(calc.gramsPerCm) || 0.625)).toFixed(2));
        singleDoseText = optiCm + " cm (~" + optiGrams + " g)";
        freqLabel = "Once daily (SID) · Oral paste";
        dailyConsumption = optiGrams;
        unitForPack = "g";
        clinicalNote = [clinicalNote, optiNote].filter(Boolean).join(" ");
        break;
      }

      case "phyto_weight": {
        var phyDose;
        var bandLabel;
        if (w <= 10) {
          phyDose = w <= 5 ? 1 : 2;
          bandLabel = "0–10 kg band (1–2 ml)";
        } else if (w <= 25) {
          phyDose = w <= 17 ? 3 : 4;
          bandLabel = "10–25 kg band (2–4 ml)";
        } else {
          phyDose = w <= 38 ? 5 : 6;
          bandLabel = ">25 kg band (3–6 ml)";
        }
        singleDoseText = phyDose + " ml";
        freqLabel = "1–2 times daily (SID/BID · 2–4 weeks)";
        dailyConsumption = phyDose * 2;
        unitForPack = "ml";
        var catGate =
          stage === "cat_adult" || stage === "kitten"
            ? " ⚠ Feline protocol requires veterinary assessment & final batch check (trace cinnamon)."
            : "";
        clinicalNote = (bandLabel + "." + catGate + (clinicalNote ? " " + clinicalNote : "")).trim();
        break;
      }

      case "avian": {
        singleDoseText = (calc.fixedDose || 1.5) + " ml (1–2 ml)";
        freqLabel = "Once daily (SID) · On food / water (1–2 ml/L)";
        dailyConsumption = Number(calc.fixedDose) || 1.5;
        unitForPack = "ml";
        clinicalNote = [clinicalNote, calc.fixedNote].filter(Boolean).join(" ");
        break;
      }

      default: {
        var fixedDose = Number(calc.fixedDose) || 0;
        var fixedFreq = Number(calc.freqPerDay) || 1;
        var unit = calc.unit || "protocol dose";
        if (fixedDose > 0) {
          singleDoseText = fixedDose + " " + unit;
          dailyConsumption = fixedDose * fixedFreq;
        } else {
          singleDoseText = "See Label";
          dailyConsumption = 0;
        }
        freqLabel = fixedFreq >= 2 ? "1–2x daily · Label protocol" : fixedFreq < 1 ? "2–3x weekly · Protocol" : "Once daily · Protocol";
        if (product.id === "ecosin") {
          singleDoseText = "1 tablet in 2 L water (34 °C)";
          freqLabel = "3x/week bath/spray · Do not rinse";
          dailyConsumption = 3 / 7;
          unitForPack = "tablets";
        } else if (product.id === "dermasin-oil") {
          singleDoseText = "Few drops (or 5 ml / 1 L water)";
          freqLabel = "1–2x daily · Direct moist lesion";
          dailyConsumption = 0;
        } else if (product.id === "pythie-pet-ointment") {
          singleDoseText = "Thin topical layer (~1–2 g)";
          freqLabel = "1–2x daily · Cleansed wound bed";
          dailyConsumption = 3;
          unitForPack = "g";
        } else if (product.id === "blue-cap-pets-shampoo") {
          singleDoseText = (w <= 10 ? "5–10 ml" : "10–15 ml") + " bath";
          freqLabel = "2–3x weekly · Leave 5–10 min, rinse";
          dailyConsumption = 10 * (2.5 / 7);
          unitForPack = "ml";
        } else {
          clinicalNote = [clinicalNote, calc.fixedNote || product.dosingText].filter(Boolean).join(" ");
        }
        break;
      }
    }

    var packDaysText = "Multi-use pack";
    if (packSize > 0 && dailyConsumption > 0 && (!packUnit || packUnit === unitForPack || unitForPack.indexOf(packUnit) === 0 || packUnit.indexOf(unitForPack) === 0)) {
      var days = Math.floor(packSize / dailyConsumption);
      if (days >= 1) {
        packDaysText = "~" + days + (days === 1 ? " day" : " days") + " (" + packSize + " " + packUnit + ")";
      } else {
        packDaysText = "<1 day (" + packSize + " " + packUnit + ")";
      }
    } else if (packSize > 0 && packUnit) {
      packDaysText = packSize + " " + packUnit + " pack";
    }

    if (calc.type === "phyto_weight" && packSize > 0 && dailyConsumption > 0) {
      var daysBid = Math.floor(packSize / dailyConsumption);
      var daysSid = Math.floor(packSize / (dailyConsumption / 2));
      packDaysText = "~" + daysBid + "d BID / ~" + daysSid + "d SID";
    }

    return {
      singleDoseText: singleDoseText,
      freqLabel: freqLabel,
      packDaysText: packDaysText,
      clinicalNote: clinicalNote
    };
  }

  /* -------------------- NAVIGATION & MODE -------------------- */

  function switchTab(tabName) {
    state.activeTab = tabName;
    if (byId("product-modal") && !byId("product-modal").hidden) {
      closeProductModal();
    }
    var panels = document.querySelectorAll(".tab-panel");
    for (var i = 0; i < panels.length; i++) {
      panels[i].classList.toggle("active", panels[i].id === "tab-" + tabName);
    }
    var navBtns = document.querySelectorAll(".nav-tab, .mobile-bottom-nav .mobile-nav-btn");
    for (var j = 0; j < navBtns.length; j++) {
      navBtns[j].classList.toggle("active", navBtns[j].getAttribute("data-tab") === tabName);
    }
    if (typeof window !== "undefined" && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function applyQuickSearch(term) {
    state.filters.search = term || "";
    var input = byId("search-input");
    if (input) input.value = state.filters.search;
    var clearBtn = byId("clear-search-btn");
    if (clearBtn) clearBtn.hidden = !state.filters.search;
    renderProductGrid();
  }

  /* -------------------- RENDERING: HERO & COUNTS -------------------- */

  function renderHeroStats() {
    var grid = byId("hero-stats-grid");
    var totalCount = appData.products.length;
    var binderCount = appData.products.filter(function (p) { return p.portfolioScope === "binder"; }).length;
    var extCount = totalCount - binderCount;

    var allEl = byId("count-all");
    var binderEl = byId("count-binder");
    var extEl = byId("count-extended");
    if (allEl) allEl.textContent = String(totalCount);
    if (binderEl) binderEl.textContent = String(binderCount);
    if (extEl) extEl.textContent = String(extCount);

    if (!grid) return;

    var baseStats = (appData.company && appData.company.stats) ? appData.company.stats : [];
    var cards = baseStats.map(function (st, idx) {
      if (idx === 1) {
        return {
          value: String(totalCount),
          label: "Clinical Formulations",
          detail: binderCount + " Binder Core SKUs + " + extCount + " Extended Specialty SKUs"
        };
      }
      return st;
    });

    grid.innerHTML = cards.map(function (st) {
      return (
        '<div class="hero-stat-card">' +
          '<div class="hero-stat-val">' + escapeHtml(st.value) + '</div>' +
          '<div class="hero-stat-lbl">' + escapeHtml(st.label) + '</div>' +
          '<div class="hero-stat-sub">' + escapeHtml(st.detail) + '</div>' +
        '</div>'
      );
    }).join("");
  }

  function populateSystemControls() {
    var systems = getUniqueSystems();
    var select = byId("system-filter");
    if (select) {
      var prev = state.filters.system || "all";
      select.innerHTML =
        '<option value="all">All Clinical Systems</option>' +
        systems.map(function (s) {
          return '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + '</option>';
        }).join("");
      select.value = systems.indexOf(prev) !== -1 ? prev : "all";
      state.filters.system = select.value;
    }

    var boxes = byId("ed-systems-boxes");
    if (boxes) {
      var checkedMap = {};
      var currentChecks = boxes.querySelectorAll("input[type='checkbox']");
      for (var i = 0; i < currentChecks.length; i++) {
        if (currentChecks[i].checked) checkedMap[currentChecks[i].value] = true;
      }
      boxes.innerHTML = systems.map(function (s) {
        return (
          '<label><input type="checkbox" value="' + escapeHtml(s) + '"' +
          (checkedMap[s] ? " checked" : "") +
          ' /> ' + escapeHtml(s) + '</label>'
        );
      }).join("");
    }
  }

  /* -------------------- RENDERING: COMPENDIUM GRID -------------------- */

  function matchesFilters(p) {
    if (state.filters.scope !== "all" && p.portfolioScope !== state.filters.scope) return false;
    if (state.filters.partner !== "all" && p.brandKey !== state.filters.partner) return false;
    if (state.filters.species !== "all" && (!p.species || p.species.indexOf(state.filters.species) === -1)) return false;
    if (state.filters.system !== "all" && (!p.systems || p.systems.indexOf(state.filters.system) === -1)) return false;

    var q = (state.filters.search || "").trim().toLowerCase();
    if (!q) return true;

    var compText = (p.fullComposition || []).map(function (c) {
      return c.name + " " + c.role + " " + c.concentration;
    }).join(" ");

    var haystack = [
      p.name,
      p.brand,
      p.sku,
      p.barcode,
      p.category,
      p.slogan,
      p.marketingMessage,
      p.scientificTwist,
      p.mainIngredientsSummary,
      p.dosingText,
      p.clinicalEvidence,
      p.customNotes,
      compText,
      (p.systems || []).join(" "),
      (p.species || []).join(" "),
      (p.indications || []).join(" "),
      (p.mechanismOfAction || []).join(" ")
    ].join(" ").toLowerCase();

    return haystack.indexOf(q) !== -1;
  }

  function renderProductTitleHtml(product, variant) {
    var v = variant || "card";
    if (product && product.nameLogo) {
      var sizeMatch = String(product.name || "").match(/\(([^)]+)\)\s*$/);
      var sizeHtml = sizeMatch
        ? '<span class="brand-wordmark-size">(' + escapeHtml(sizeMatch[1]) + ')</span>'
        : "";
      return (
        '<span class="brand-wordmark-wrap brand-wordmark-' + escapeHtml(v) + '">' +
          '<img src="' + escapeHtml(safeImageSrc(product.nameLogo)) + '" alt="' + escapeHtml(product.name) + '" class="brand-wordmark-img" loading="lazy" />' +
          sizeHtml +
        '</span>'
      );
    }
    return escapeHtml(product ? product.name : "");
  }

  function renderProductGrid() {
    var grid = byId("product-grid");
    var counter = byId("results-counter");
    if (!grid) return;

    var filtered = appData.products.filter(matchesFilters);
    if (counter) {
      counter.textContent = "Showing " + filtered.length + " of " + appData.products.length + " formulations";
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="card-surface p-24" style="grid-column: 1 / -1; text-align:center;">' +
          '<h3>No matching formulations found</h3>' +
          '<p class="muted-text">Try clearing your search query or switching Partner / Species filters.</p>' +
          '<button class="btn btn-primary" onclick="clearAllFilters()">Reset All Filters</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (p) {
      var isInRx = state.rxIds.indexOf(p.id) !== -1;
      var scopeBadge = p.portfolioScope === "binder" && p.binderPage
        ? '<span class="scope-badge binder">Binder Pg ' + escapeHtml(p.binderPage) + '</span>'
        : '<span class="scope-badge">Extended Line</span>';

      var speciesHtml = (p.species || []).map(function (sp) {
        return '<span class="species-pill">' + escapeHtml(getSpeciesEmoji(sp)) + '</span>';
      }).join("");

      var repHtml = state.repMode && p.repHook
        ? '<div class="card-rep-callout"><strong>🎯 Rep Clinic Hook:</strong> ' + escapeHtml(p.repHook) + '</div>'
        : "";

      var pid = escapeHtml(p.id);
      return (
        '<article class="product-card">' +
          '<div class="card-top-badges">' +
            '<span class="partner-badge partner-' + escapeHtml(p.brandKey) + '">' + escapeHtml(p.brand) + '</span>' +
            scopeBadge +
          '</div>' +
          '<div class="card-img-bay" onclick="openProductModal(\'' + pid + '\')" role="button" tabindex="0">' +
            '<img src="' + escapeHtml(safeImageSrc(p.image)) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" onerror="this.src=\'assets/brand/tcfa-logo.png\'" />' +
          '</div>' +
          '<div class="card-body">' +
            '<div class="species-row">' + speciesHtml + '</div>' +
            '<h3 class="card-title" onclick="openProductModal(\'' + pid + '\')">' + renderProductTitleHtml(p, "card") + '</h3>' +
            '<div class="card-category">' + escapeHtml(p.category) + (p.sku ? " · SKU " + escapeHtml(p.sku) : "") + '</div>' +
            '<div class="card-slogan">“' + escapeHtml(p.slogan) + '”</div>' +
            '<p class="card-marketing-snippet">' + escapeHtml(p.marketingMessage) + '</p>' +
            '<div class="card-actives"><strong>Key Actives:</strong> ' + escapeHtml(p.mainIngredientsSummary) + '</div>' +
            repHtml +
            '<div class="card-dosing-strip"><strong>Dosing:</strong> ' + escapeHtml(p.dosingText) + '</div>' +
            '<div class="card-actions">' +
              '<button class="btn btn-sm btn-primary" onclick="openProductModal(\'' + pid + '\')">Full Monograph</button>' +
              '<button class="btn btn-sm ' + (isInRx ? 'btn-secondary' : 'btn-ghost') + '" onclick="toggleRxProduct(\'' + pid + '\')">' +
                (isInRx ? '✓ In Rx' : '+ Add Rx') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function clearAllFilters() {
    state.filters = { search: "", scope: "all", system: "all", partner: "all", species: "all" };
    if (byId("search-input")) byId("search-input").value = "";
    if (byId("clear-search-btn")) byId("clear-search-btn").hidden = true;
    if (byId("system-filter")) byId("system-filter").value = "all";
    syncFilterButtonStates("#scope-filters .seg-btn", "data-scope", "all");
    syncFilterButtonStates("#partner-filters .filter-pill", "data-partner", "all");
    syncFilterButtonStates("#species-filters .filter-pill", "data-species", "all");
    renderProductGrid();
  }

  function syncFilterButtonStates(selector, attr, activeVal) {
    var btns = document.querySelectorAll(selector);
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute(attr) === activeVal);
    }
  }

  /* -------------------- RENDERING: 2027 BINDER VIEW -------------------- */

  function renderBinderMiniCard(p, vertical) {
    var pid = escapeHtml(p.id);
    return (
      '<div class="binder-mini-card' + (vertical ? ' vertical' : '') + '" onclick="openProductModal(\'' + pid + '\')" role="button" tabindex="0">' +
        '<img src="' + escapeHtml(safeImageSrc(p.image)) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" onerror="this.src=\'assets/brand/tcfa-logo.png\'" />' +
        '<div class="binder-mini-info">' +
          '<h4>' + renderProductTitleHtml(p, "binder") + '</h4>' +
          '<div class="binder-mini-slogan">' + escapeHtml(p.slogan) + '</div>' +
          '<div class="binder-mini-meta">' +
            '<div><strong>Main Ingredients:</strong> ' + escapeHtml(p.mainIngredientsSummary) + '</div>' +
            '<div style="margin-top:4px;"><strong>Dosing:</strong> ' + escapeHtml(p.dosingText) + '</div>' +
            '<div style="margin-top:4px;color:#0B6E4F;font-weight:700;"><strong>Clinical Edge:</strong> ' + escapeHtml(p.scientificTwist) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function toggleBinderScan(pageNum) {
    state.binderDrawerOpen[pageNum] = !state.binderDrawerOpen[pageNum];
    renderBinderView();
  }

  function renderBinderView() {
    var container = byId("binder-pages-container");
    if (!container) return;

    var pages = [
      {
        num: 1,
        title: "Product Binder — Page 1 · Catalysis S.L. (MAT Core Antiviral, Respiratory, Renal & GI)",
        subtitle: "6 Clinical Formulations Powered by Molecular Activation Technology (Spain)",
        scanImg: "assets/binder/page-1.png"
      },
      {
        num: 2,
        title: "Product Binder — Page 2 · Catalysis S.L. (Oncology, Ortho, Metabolic, Cardiac & Derm)",
        subtitle: "6 Specialty Clinical Formulations (MAT + Activated Dermatology)",
        scanImg: "assets/binder/page-2.png"
      },
      {
        num: 3,
        title: "Product Binder — Page 3 · B.A.R.D \"Clever Fungus\" Biocontrol & Vitasigna Pastes",
        subtitle: "3 Pythium oligandrum Formulations + 4 Multimodal UAE Clinical Syringes & Tubes",
        scanImg: "assets/binder/page-3.png"
      }
    ];

    container.innerHTML = pages.map(function (pg) {
      var pgProducts = appData.products.filter(function (p) {
        return p.portfolioScope === "binder" && Number(p.binderPage) === pg.num;
      });

      var bodyHtml = "";
      if (pg.num === 3) {
        var bardItems = pgProducts.filter(function (p) { return p.brandKey === "bard"; });
        var vitaItems = pgProducts.filter(function (p) { return p.brandKey === "vitasigna"; });
        var otherItems = pgProducts.filter(function (p) { return p.brandKey !== "bard" && p.brandKey !== "vitasigna"; });

        bodyHtml =
          '<div class="binder-section-divider" style="background:#3F6212;">B.A.R.D · Pythium oligandrum (“Clever Fungus”) Biocontrol</div>' +
          '<div class="binder-cards-3col">' +
            bardItems.map(function (p) { return renderBinderMiniCard(p, true); }).join("") +
          '</div>' +
          '<div class="binder-section-divider" style="background:#9A3412;">VITASIGNA · Multimodal UAE Syringes &amp; Barrier Pastes (Finalized 2027 Messaging)</div>' +
          '<div class="binder-cards-2col">' +
            vitaItems.map(function (p) { return renderBinderMiniCard(p, false); }).join("") +
          '</div>' +
          (otherItems.length
            ? '<div class="binder-section-divider">Additional Binder Additions</div><div class="binder-cards-2col">' +
              otherItems.map(function (p) { return renderBinderMiniCard(p, false); }).join("") +
              '</div>'
            : "");
      } else {
        bodyHtml =
          '<div class="binder-cards-2col">' +
            pgProducts.map(function (p) { return renderBinderMiniCard(p, false); }).join("") +
          '</div>';
      }

      var scanOpen = !!state.binderDrawerOpen[pg.num];
      var scanDrawer = scanOpen
        ? '<div class="binder-scan-drawer">' +
            '<img src="' + escapeHtml(pg.scanImg) + '" alt="Original Binder Page ' + pg.num + ' Scan" onclick="openLightbox(\'' + escapeHtml(pg.scanImg) + '\', \'Original 2027 Binder — Page ' + pg.num + '\')" />' +
            '<div class="muted-text">Click the scanned binder page above to zoom full-screen.</div>' +
          '</div>'
        : "";

      return (
        '<section class="binder-page-sheet">' +
          '<div class="binder-sheet-header">' +
            '<div class="binder-sheet-title">' +
              '<h3>' + escapeHtml(pg.title) + '</h3>' +
              '<p>' + escapeHtml(pg.subtitle) + '</p>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button class="btn btn-sm btn-ghost no-print" onclick="toggleBinderScan(' + pg.num + ')">' +
                (scanOpen ? 'Hide Original Page Scan' : '🖼 View Original Page ' + pg.num + ' Scan') +
              '</button>' +
            '</div>' +
          '</div>' +
          bodyHtml +
          scanDrawer +
        '</section>'
      );
    }).join("");
  }

  /* -------------------- RENDERING: PROTOCOLS & RX BUILDER -------------------- */

  function renderProtocolsView() {
    var bundlesEl = byId("protocol-bundles-list");
    if (bundlesEl) {
      bundlesEl.innerHTML = (appData.protocols || []).map(function (pr) {
        var isActive = state.rxProtocolTitle === pr.title;
        var names = (pr.productIds || []).map(function (pid) {
          var prod = getProductById(pid);
          return prod ? prod.name : pid;
        });
        return (
          '<button type="button" class="protocol-bundle-btn' + (isActive ? ' active' : '') + '" onclick="loadProtocolBundle(\'' + escapeHtml(pr.id) + '\')">' +
            '<div class="protocol-bundle-title">' + escapeHtml(pr.title) + ' <span style="font-weight:600;color:#0B6E4F;">(' + escapeHtml(pr.species) + ')</span></div>' +
            '<div class="protocol-bundle-goal">' + escapeHtml(pr.clinicalGoal) + '</div>' +
            '<div class="protocol-bundle-goal" style="margin-top:4px;font-weight:700;color:#0C2340;">Includes: ' + escapeHtml(names.join(" + ")) + '</div>' +
          '</button>'
        );
      }).join("");
    }

    var picker = byId("rx-product-select");
    if (picker) {
      picker.innerHTML = appData.products.map(function (p) {
        return '<option value="' + escapeHtml(p.id) + '">' + escapeHtml(p.name) + ' (' + escapeHtml(p.brand) + ')</option>';
      }).join("");
    }

    renderRxSelectedChips();
    renderRxTable();
  }

  function updateRxBadge() {
    var countStr = String(state.rxIds.length);
    var isHidden = state.rxIds.length === 0;
    var badge = byId("rx-count-badge");
    if (badge) {
      badge.textContent = countStr;
      badge.hidden = isHidden;
    }
    var mobileBadge = byId("rx-count-badge-mobile");
    if (mobileBadge) {
      mobileBadge.textContent = countStr;
      mobileBadge.hidden = isHidden;
    }
  }

  function renderRxSelectedChips() {
    var chips = byId("rx-selected-chips");
    updateRxBadge();
    if (!chips) return;

    if (!state.rxIds.length) {
      chips.innerHTML = '<span class="muted-text">No products selected yet. Choose a protocol bundle above or pick products to add.</span>';
      return;
    }

    chips.innerHTML = state.rxIds.map(function (pid) {
      var prod = getProductById(pid);
      if (!prod) return "";
      return (
        '<span class="rx-chip">' +
          '<span>' + escapeHtml(prod.name) + '</span>' +
          '<button type="button" onclick="removeRxProduct(\'' + escapeHtml(pid) + '\')" title="Remove">✕</button>' +
        '</span>'
      );
    }).join("");
  }

  function renderRxTable() {
    var tbody = byId("rx-table-body");
    var noteBanner = byId("rx-protocol-note-banner");
    var stage = byId("rx-species") ? byId("rx-species").value : "cat_adult";
    var weight = byId("rx-weight") ? Number(byId("rx-weight").value) || 4 : 4;

    if (noteBanner) {
      if (state.rxProtocolNote) {
        noteBanner.hidden = false;
        noteBanner.innerHTML = "<strong>" + escapeHtml(state.rxProtocolTitle || "Protocol Note") + ":</strong> " + escapeHtml(state.rxProtocolNote);
      } else {
        noteBanner.hidden = true;
        noteBanner.innerHTML = "";
      }
    }

    if (!tbody) return;
    if (!state.rxIds.length) {
      tbody.innerHTML = '<tr class="rx-empty-row"><td colspan="5" style="text-align:center;color:#64748B;padding:24px;">Add products or select a TCFAH Clinical Protocol to generate patient-specific dosing.</td></tr>';
      return;
    }

    tbody.innerHTML = state.rxIds.map(function (pid) {
      var prod = getProductById(pid);
      if (!prod) return "";
      var calc = calculateProductDose(prod, weight, stage);
      var noteHtml = calc.clinicalNote
        ? '<div style="font-size:0.74rem;color:#9A3412;margin-top:3px;">' + escapeHtml(calc.clinicalNote) + '</div>'
        : "";
      return (
        '<tr>' +
          '<td data-label="Product">' +
            '<div>' +
              '<strong style="cursor:pointer;color:#0C2340;" onclick="openProductModal(\'' + escapeHtml(prod.id) + '\')">' + escapeHtml(prod.name) + '</strong>' +
              '<div style="font-size:0.75rem;color:#64748B;">' + escapeHtml(prod.packaging || prod.form) + '</div>' +
              noteHtml +
            '</div>' +
          '</td>' +
          '<td data-label="Single Dose"><span class="rx-dose-highlight">' + escapeHtml(calc.singleDoseText) + '</span></td>' +
          '<td data-label="Schedule"><span>' + escapeHtml(calc.freqLabel) + '</span></td>' +
          '<td data-label="1-Pack Supply"><span>' + escapeHtml(calc.packDaysText) + '</span></td>' +
          '<td data-label="Action" class="no-print"><button class="btn btn-sm btn-ghost" onclick="removeRxProduct(\'' + escapeHtml(prod.id) + '\')" title="Remove">✕ Remove</button></td>' +
        '</tr>'
      );
    }).join("");
  }

  function loadProtocolBundle(protocolId) {
    var list = appData.protocols || [];
    var proto = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === protocolId) { proto = list[i]; break; }
    }
    if (!proto) return;

    state.rxIds = (proto.productIds || []).filter(function (pid) { return !!getProductById(pid); });
    state.rxProtocolTitle = proto.title;
    state.rxProtocolNote = proto.notes;

    // Auto-hint species selector to align with protocol target
    var speciesSelect = byId("rx-species");
    var weightInput = byId("rx-weight");
    if (speciesSelect) {
      var spLower = (proto.species || "").toLowerCase();
      if (spLower.indexOf("falcon") !== -1 || spLower.indexOf("avian") !== -1) {
        speciesSelect.value = "falcon";
        if (weightInput && Number(weightInput.value) > 3) weightInput.value = "1.1";
      } else if (spLower === "dogs") {
        speciesSelect.value = "dog_adult";
        if (weightInput && Number(weightInput.value) < 6) weightInput.value = "15";
      } else if (spLower === "cats") {
        speciesSelect.value = "cat_adult";
        if (weightInput && Number(weightInput.value) > 8) weightInput.value = "4";
      }
    }

    renderProtocolsView();
    renderProductGrid();
    showToast("Loaded protocol: " + proto.title);
  }

  function addSelectedProductToRx() {
    var picker = byId("rx-product-select");
    if (!picker || !picker.value) return;
    if (state.rxIds.indexOf(picker.value) === -1) {
      state.rxIds.push(picker.value);
      state.rxProtocolTitle = null;
      state.rxProtocolNote = null;
      renderProtocolsView();
      renderProductGrid();
      showToast("Added to Rx dosing sheet");
    } else {
      showToast("Product is already on your Rx sheet");
    }
  }

  function toggleRxProduct(pid) {
    var idx = state.rxIds.indexOf(pid);
    if (idx === -1) {
      state.rxIds.push(pid);
      showToast("Added to Protocols & Rx Dosing");
    } else {
      state.rxIds.splice(idx, 1);
      showToast("Removed from Rx Dosing");
    }
    renderProtocolsView();
    renderProductGrid();
  }

  function removeRxProduct(pid) {
    state.rxIds = state.rxIds.filter(function (id) { return id !== pid; });
    renderProtocolsView();
    renderProductGrid();
  }

  function clearRxList() {
    state.rxIds = [];
    state.rxProtocolTitle = null;
    state.rxProtocolNote = null;
    renderProtocolsView();
    renderProductGrid();
    showToast("Cleared Rx list");
  }

  function copyRxSummary() {
    if (!state.rxIds.length) {
      showToast("Add products first to copy a dosing summary.");
      return;
    }
    var clinic = byId("rx-clinic") && byId("rx-clinic").value ? byId("rx-clinic").value.trim() : "Attending Veterinarian";
    var patient = byId("rx-patient") && byId("rx-patient").value ? byId("rx-patient").value.trim() : "Patient";
    var speciesEl = byId("rx-species");
    var stage = speciesEl ? speciesEl.value : "cat_adult";
    var stageLabel = speciesEl && speciesEl.selectedOptions[0] ? speciesEl.selectedOptions[0].text : "Pet";
    var weight = byId("rx-weight") ? Number(byId("rx-weight").value) || 4 : 4;

    var lines = [
      "*THE CONCEPTORS FOR ANIMAL HEALTH (TCFAH)*",
      "Clinical Dosing Plan — " + clinic,
      "Patient: " + patient + " | " + stageLabel + " | " + weight + " kg",
      ""
    ];
    if (state.rxProtocolTitle) {
      lines.push("Protocol: " + state.rxProtocolTitle);
    }

    state.rxIds.forEach(function (pid, idx) {
      var prod = getProductById(pid);
      if (!prod) return;
      var calc = calculateProductDose(prod, weight, stage);
      lines.push((idx + 1) + ". *" + prod.name + "* (" + prod.brand + ")");
      lines.push("   • Dose: " + calc.singleDoseText + " — " + calc.freqLabel);
      lines.push("   • Supply: " + calc.packDaysText);
      if (calc.clinicalNote) lines.push("   • Note: " + calc.clinicalNote);
    });

    if (state.rxProtocolNote) {
      lines.push("", "Clinical Note: " + state.rxProtocolNote);
    }
    lines.push("", "Portal Ref: www.vetsconcept.com | Info@Vetsconcept.com");
    copyTextToClipboard(lines.join("\n"), "Rx dosing plan copied to clipboard for WhatsApp / EMR!");
  }

  function copyTextToClipboard(text, successMsg) {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopyText(text, successMsg);
      });
    } else {
      fallbackCopyText(text, successMsg);
    }
  }

  function fallbackCopyText(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("Copy failed — use Print Sheet or select manually.");
    }
    document.body.removeChild(ta);
  }

  /* -------------------- RENDERING: KNOW MORE ABOUT TCFAH -------------------- */

  function getServiceIcon(iconName) {
    if (iconName === "shield") return "🛡️";
    if (iconName === "trending") return "📈";
    if (iconName === "microscope") return "🔬";
    if (iconName === "truck") return "🚚";
    return "✨";
  }

  function renderAboutView() {
    var container = byId("about-content");
    if (!container) return;

    var co = appData.company || {};
    var footprint = co.uaeFootprint || { summary: "", regions: [] };

    var servicesHtml = (co.services || []).map(function (srv) {
      return (
        '<div class="card-surface about-card">' +
          '<div style="font-size:1.5rem;margin-bottom:6px;">' + getServiceIcon(srv.icon) + '</div>' +
          '<h3>' + escapeHtml(srv.title) + '</h3>' +
          '<p>' + escapeHtml(srv.desc) + '</p>' +
        '</div>'
      );
    }).join("");

    var barsHtml = (footprint.regions || []).map(function (reg) {
      return (
        '<div>' +
          '<div class="bar-row-label">' +
            '<span>' + escapeHtml(reg.region) + ' (' + escapeHtml(reg.clinicsCount) + ' core clinics · ' + escapeHtml(reg.accountsCount) + ' accounts · ' + escapeHtml(reg.pharmaciesCount) + ' pharmacies)</span>' +
            '<span>' + escapeHtml(reg.clinicsShare) + '%</span>' +
          '</div>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, Number(reg.clinicsShare) || 0) + '%;"></div></div>' +
        '</div>'
      );
    }).join("");

    var pillarsHtml = (appData.sciencePillars || []).map(function (pil) {
      var mechList = (pil.mechanisms || []).map(function (m) {
        return '<li>' + escapeHtml(m) + '</li>';
      }).join("");
      return (
        '<article class="card-surface science-card">' +
          '<span class="partner-badge partner-' + escapeHtml(pil.partnerKey) + '">' + escapeHtml(pil.badge) + '</span>' +
          '<h3 style="margin:10px 0 4px;color:#0C2340;">' + escapeHtml(pil.title) + '</h3>' +
          '<div style="font-size:0.84rem;font-weight:700;color:#0B6E4F;margin-bottom:8px;">' + escapeHtml(pil.subtitle) + '</div>' +
          '<p style="font-size:0.85rem;color:#334155;margin:0 0 8px;">' + escapeHtml(pil.summary) + '</p>' +
          '<ul>' + mechList + '</ul>' +
          '<div class="evidence-callout">' + escapeHtml(pil.evidenceCallout) + '</div>' +
        '</article>'
      );
    }).join("");

    var partnersHtml = (appData.partners || []).map(function (pt) {
      return (
        '<div class="card-surface about-card" style="display:flex;flex-direction:column;gap:10px;">' +
          '<img src="' + escapeHtml(safeImageSrc(pt.cardImage)) + '" alt="' + escapeHtml(pt.name) + '" style="height:120px;width:100%;object-fit:cover;border-radius:8px;border:1px solid #E2E8F0;" onerror="this.src=\'assets/brand/tcfa-logo.png\'" />' +
          '<div>' +
            '<span class="partner-badge partner-' + escapeHtml(pt.key) + '">' + escapeHtml(pt.country) + '</span>' +
            '<h3 style="margin-top:8px;">' + escapeHtml(pt.name) + '</h3>' +
            '<div style="font-size:0.78rem;font-weight:700;color:#0B6E4F;margin-bottom:6px;">' + escapeHtml(pt.technology) + '</div>' +
            '<p>' + escapeHtml(pt.summary) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var casesHtml = (appData.clinicalCases || []).map(function (cs) {
      var photosHtml = cs.beforeImg && cs.afterImg
        ? '<div class="case-photos-pair">' +
            '<div class="case-photo-box">' +
              '<img src="' + escapeHtml(safeImageSrc(cs.beforeImg)) + '" alt="Before Treatment" onclick="openLightbox(\'' + escapeHtml(cs.beforeImg) + '\', \'' + escapeHtml(cs.title) + ' — Before\')" style="cursor:zoom-in;" />' +
              '<div class="case-photo-cap">Before Treatment (Day 0)</div>' +
            '</div>' +
            '<div class="case-photo-box">' +
              '<img src="' + escapeHtml(safeImageSrc(cs.afterImg)) + '" alt="After Treatment" onclick="openLightbox(\'' + escapeHtml(cs.afterImg) + '\', \'' + escapeHtml(cs.title) + ' — Recovery\')" style="cursor:zoom-in;" />' +
              '<div class="case-photo-cap" style="background:#0B6E4F;">After Treatment (Day 10–14)</div>' +
            '</div>' +
          '</div>'
        : "";
      return (
        '<article class="card-surface p-24">' +
          '<span class="scope-badge binder">' + escapeHtml(cs.product) + '</span>' +
          '<h3 style="margin:8px 0 4px;color:#0C2340;font-size:1.05rem;">' + escapeHtml(cs.title) + '</h3>' +
          '<div style="font-size:0.76rem;color:#64748B;font-weight:700;margin-bottom:10px;">' + escapeHtml(cs.author) + '</div>' +
          (cs.patient ? '<p style="font-size:0.84rem;margin:4px 0;"><strong>Patient:</strong> ' + escapeHtml(cs.patient) + '</p>' : '') +
          '<p style="font-size:0.84rem;margin:4px 0;"><strong>Presentation:</strong> ' + escapeHtml(cs.presentation) + '</p>' +
          '<p style="font-size:0.84rem;margin:4px 0;"><strong>Protocol:</strong> ' + escapeHtml(cs.protocol) + '</p>' +
          '<div class="evidence-callout"><strong>Outcome:</strong> ' + escapeHtml(cs.outcome) + '</div>' +
          photosHtml +
        '</article>'
      );
    }).join("");

    container.innerHTML =
      '<section class="about-hero">' +
        '<div>' +
          '<span class="hero-eyebrow">' + escapeHtml(co.parentCompany || "The Conceptors SAS · Paris & Dubai") + '</span>' +
          '<h2>' + escapeHtml(co.name || "The Conceptors for Animal Health") + '</h2>' +
          '<p>' + escapeHtml(co.mission) + '</p>' +
          '<p style="font-size:0.86rem;opacity:0.9;">Legal Entity: <strong>' + escapeHtml(co.legalName) + '</strong> · Established in Dubai: <strong>' + escapeHtml(co.foundedDubai) + '</strong></p>' +
          '<div class="hero-cta-row" style="margin-top:14px;">' +
            (safeExternalUrl(co.website) ? '<a href="' + escapeHtml(safeExternalUrl(co.website)) + '" target="_blank" rel="noopener" class="btn btn-primary">🌐 Visit www.vetsconcept.com</a>' : '') +
            (safeExternalUrl(co.linkedin) ? '<a href="' + escapeHtml(safeExternalUrl(co.linkedin)) + '" target="_blank" rel="noopener" class="btn btn-secondary">LinkedIn Profile</a>' : '') +
          '</div>' +
        '</div>' +
        '<div class="address-box">' +
          '<img src="' + escapeHtml(safeImageSrc(co.logo)) + '" alt="TCFAH" style="height:44px;background:#fff;padding:5px 10px;border-radius:8px;margin-bottom:10px;" />' +
          '<strong>🇦🇪 UAE &amp; GCC Regional Office</strong>' +
          '<div>' + escapeHtml(co.dubaiAddress) + '</div>' +
          '<strong>🇫🇷 European Headquarters (Est. 2011)</strong>' +
          '<div>' + escapeHtml(co.parisAddress) + '</div>' +
          '<strong>📧 Medical &amp; Clinical Desk</strong>' +
          '<div><a href="mailto:' + escapeHtml(co.email) + '" style="color:#fff;text-decoration:underline;">' + escapeHtml(co.email) + '</a></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-header-bar"><div><h2>What We Deliver to GCC Veterinary Practices</h2></div></div>' +
      '<div class="about-grid-4">' + servicesHtml + '</div>' +

      '<section class="card-surface p-24 mb-16" style="margin-bottom:24px;">' +
        '<h3 style="margin:0 0 6px;color:#0C2340;">UAE Veterinary Footprint &amp; Distribution Network</h3>' +
        '<p class="muted-text" style="margin:0 0 12px;">' + escapeHtml(footprint.summary) + '</p>' +
        '<div class="footprint-bars">' + barsHtml + '</div>' +
      '</section>' +

      '<div class="section-header-bar"><div><h2>Core Scientific Technologies Across Our Portfolio</h2><p class="section-sub">Peer-reviewed mechanisms that differentiate TCFAH formulations in daily practice.</p></div></div>' +
      '<div class="science-pillars-grid">' + pillarsHtml + '</div>' +

      '<div class="section-header-bar"><div><h2>Global Scientific &amp; Manufacturing Partners</h2></div></div>' +
      '<div class="about-grid-4">' + partnersHtml + '</div>' +

      '<div class="section-header-bar"><div><h2>Clinical Evidence &amp; Field Case Studies</h2><p class="section-sub">Documented veterinary clinic and university trial outcomes.</p></div></div>' +
      '<div class="cases-grid">' + casesHtml + '</div>';
  }

  /* -------------------- RENDERING: PRODUCT MONOGRAPH MODAL -------------------- */

  function openProductModal(productId) {
    var p = getProductById(productId);
    var modal = byId("product-modal");
    var body = byId("modal-body");
    if (!p || !modal || !body) return;

    state.currentModalProductId = p.id;
    var isInRx = state.rxIds.indexOf(p.id) !== -1;

    var defaultStage = "cat_adult";
    var defaultWeight = 4;
    if (p.species && p.species.indexOf("Cats") === -1) {
      if (p.species.indexOf("Avian & Falcons") !== -1) {
        defaultStage = "falcon";
        defaultWeight = 1.1;
      } else if (p.species.indexOf("Dogs") !== -1) {
        defaultStage = "dog_adult";
        defaultWeight = 15;
      }
    }
    var initialDose = calculateProductDose(p, defaultWeight, defaultStage);

    var compRows = (p.fullComposition || []).map(function (c) {
      return (
        '<tr>' +
          '<td data-label="Compound"><strong>' + escapeHtml(c.name) + '</strong></td>' +
          '<td data-label="Clinical Role"><span>' + escapeHtml(c.role) + '</span></td>' +
          '<td data-label="Concentration"><span>' + escapeHtml(c.concentration) + '</span></td>' +
        '</tr>'
      );
    }).join("");

    var indItems = (p.indications || []).map(function (ind) {
      return '<li>' + escapeHtml(ind) + '</li>';
    }).join("");

    var mechItems = (p.mechanismOfAction || []).map(function (m) {
      return '<li>' + escapeHtml(m) + '</li>';
    }).join("");

    var safetyHtml = p.clinicalSafetyNote
      ? '<div class="safety-alert"><strong>⚠ Veterinary Clinical &amp; Regulatory Note:</strong> ' + escapeHtml(p.clinicalSafetyNote) + '</div>'
      : "";

    var customHtml = p.customNotes
      ? '<div class="evidence-callout" style="background:#EFF6FF;color:#1E3A8A;"><strong>📌 Clinic / Custom Note:</strong> ' + escapeHtml(p.customNotes) + '</div>'
      : "";

    var repHtml = state.repMode && p.repHook
      ? '<div class="card-rep-callout" style="margin-top:12px;"><strong>🎯 Medical Rep 30-Second Clinic Hook:</strong> ' + escapeHtml(p.repHook) + '</div>'
      : "";

    var extUrl = safeExternalUrl(p.url);
    var pid = escapeHtml(p.id);

    body.innerHTML =
      '<div class="mono-grid">' +
        '<div>' +
          '<div class="mono-img-box">' +
            '<img src="' + escapeHtml(safeImageSrc(p.image)) + '" alt="' + escapeHtml(p.name) + '" onerror="this.src=\'assets/brand/tcfa-logo.png\'" />' +
          '</div>' +
          '<div class="mono-meta-card">' +
            '<div><strong>Partner:</strong> ' + escapeHtml(p.brand) + '</div>' +
            '<div><strong>Category:</strong> ' + escapeHtml(p.category) + '</div>' +
            (p.sku ? '<div><strong>SKU Code:</strong> ' + escapeHtml(p.sku) + '</div>' : '') +
            (p.barcode ? '<div><strong>Unit Barcode:</strong> ' + escapeHtml(p.barcode) + '</div>' : '') +
            '<div><strong>Presentation:</strong> ' + escapeHtml(p.packaging || p.form) + '</div>' +
            '<div><strong>Species:</strong> ' + escapeHtml((p.species || []).join(", ")) + '</div>' +
            (p.shelfLife ? '<div><strong>Shelf Life:</strong> ' + escapeHtml(p.shelfLife) + '</div>' : '') +
            (p.storage ? '<div><strong>Storage:</strong> ' + escapeHtml(p.storage) + '</div>' : '') +
            (p.analyticalConstituents ? '<div style="margin-top:8px;padding-top:6px;border-top:1px solid #CBD5E1;"><strong>Analytical / Label Spec:</strong> ' + escapeHtml(p.analyticalConstituents) + '</div>' : '') +
          '</div>' +
          '<div class="mono-calc-box">' +
            '<h4>⚖️ Instant Weight Dose Calculator</h4>' +
            '<div class="mono-calc-inputs">' +
              '<select id="mono-calc-stage" onchange="updateModalCalc(\'' + pid + '\')">' +
                '<option value="cat_adult"' + (defaultStage === "cat_adult" ? " selected" : "") + '>Adult Cat</option>' +
                '<option value="kitten"' + (defaultStage === "kitten" ? " selected" : "") + '>Kitten</option>' +
                '<option value="dog_adult"' + (defaultStage === "dog_adult" ? " selected" : "") + '>Dog / Puppy</option>' +
                '<option value="falcon"' + (defaultStage === "falcon" ? " selected" : "") + '>Falcon</option>' +
                '<option value="avian"' + (defaultStage === "avian" ? " selected" : "") + '>Cage Bird</option>' +
              '</select>' +
              '<input type="number" id="mono-calc-weight" value="' + defaultWeight + '" min="0.2" max="90" step="0.1" oninput="updateModalCalc(\'' + pid + '\')" />' +
            '</div>' +
            '<div id="mono-calc-result" class="mono-calc-result">' +
              renderModalCalcResultHtml(initialDose) +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">' +
            '<span class="partner-badge partner-' + escapeHtml(p.brandKey) + '">' + escapeHtml(p.brand) + '</span>' +
            (p.binderPage ? '<span class="scope-badge binder">2027 Binder · Page ' + escapeHtml(p.binderPage) + '</span>' : '<span class="scope-badge">Extended Specialty Line</span>') +
          '</div>' +
          '<h2 style="margin:4px 0 6px;color:#0C2340;font-size:1.65rem;">' + renderProductTitleHtml(p, "modal") + '</h2>' +
          '<div class="card-slogan" style="font-size:0.95rem;">“' + escapeHtml(p.slogan) + '”</div>' +

          '<div class="mono-section">' +
            '<h4>Doctor Marketing Message &amp; Clinical Positioning</h4>' +
            '<p style="margin:0;font-size:0.9rem;color:#1E293B;">' + escapeHtml(p.marketingMessage) + '</p>' +
          '</div>' +

          '<div class="mono-section">' +
            '<h4>Unique Scientific Advantage</h4>' +
            '<p style="margin:0;font-size:0.88rem;color:#0B6E4F;font-weight:600;">' + escapeHtml(p.scientificTwist) + '</p>' +
          '</div>' +

          repHtml +
          safetyHtml +
          customHtml +

          '<div class="mono-section">' +
            '<h4>Dosing &amp; Administration</h4>' +
            '<p style="margin:0;font-size:0.88rem;font-weight:700;color:#0C2340;">' + escapeHtml(p.dosingText) + '</p>' +
          '</div>' +

          '<div class="mono-section">' +
            '<h4>Clinical Indications</h4>' +
            '<ul class="mono-list">' + indItems + '</ul>' +
          '</div>' +

          '<div class="mono-section">' +
            '<h4>Mechanisms of Action</h4>' +
            '<ul class="mono-list">' + mechItems + '</ul>' +
          '</div>' +

          '<div class="mono-section">' +
            '<h4>Active Composition Breakdown</h4>' +
            '<table class="mono-comp-table">' +
              '<thead><tr><th>Active Compound</th><th>Clinical Role</th><th>Concentration</th></tr></thead>' +
              '<tbody>' + (compRows || '<tr><td colspan="3" data-label="Key Actives"><span>' + escapeHtml(p.mainIngredientsSummary) + '</span></td></tr>') + '</tbody>' +
            '</table>' +
          '</div>' +

          (p.clinicalEvidence
            ? '<div class="mono-section"><h4>Clinical Evidence &amp; Reference Trials</h4><div class="evidence-callout">' + escapeHtml(p.clinicalEvidence) + '</div></div>'
            : '') +

          '<div class="mono-footer-actions no-print">' +
            '<button class="btn btn-primary" onclick="toggleRxProduct(\'' + pid + '\'); openProductModal(\'' + pid + '\');">' +
              (isInRx ? '✓ On Rx Builder Sheet' : '+ Add to Protocols & Rx Sheet') +
            '</button>' +
            '<button class="btn btn-secondary" onclick="copyProductMonograph(\'' + pid + '\')">📋 Copy Monograph Summary</button>' +
            '<button class="btn btn-ghost" onclick="window.print()">🖨️ Print</button>' +
            (extUrl ? '<a href="' + escapeHtml(extUrl) + '" target="_blank" rel="noopener" class="btn btn-ghost">🌐 vetsconcept.com</a>' : '') +
            '<button class="btn btn-ghost" onclick="closeProductModal(); switchTab(\'manage\'); loadProductIntoEditor(\'' + pid + '\');">✏️ Edit / Add Details</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    modal.hidden = false;
    body.scrollTop = 0;
  }

  function renderModalCalcResultHtml(res) {
    return (
      '<div><strong>Single Dose:</strong> <span class="rx-dose-highlight">' + escapeHtml(res.singleDoseText) + '</span></div>' +
      '<div style="margin-top:4px;"><strong>Schedule:</strong> ' + escapeHtml(res.freqLabel) + '</div>' +
      '<div style="margin-top:4px;"><strong>1-Pack Supply:</strong> ' + escapeHtml(res.packDaysText) + '</div>' +
      (res.clinicalNote ? '<div style="margin-top:5px;font-size:0.77rem;color:#9A3412;font-weight:600;">' + escapeHtml(res.clinicalNote) + '</div>' : '')
    );
  }

  function updateModalCalc(productId) {
    var p = getProductById(productId);
    if (!p) return;
    var stage = byId("mono-calc-stage") ? byId("mono-calc-stage").value : "cat_adult";
    var weight = byId("mono-calc-weight") ? Number(byId("mono-calc-weight").value) || 4 : 4;
    var res = calculateProductDose(p, weight, stage);
    var out = byId("mono-calc-result");
    if (out) out.innerHTML = renderModalCalcResultHtml(res);
  }

  function copyProductMonograph(productId) {
    var p = getProductById(productId);
    if (!p) return;
    var lines = [
      "*" + p.name + "* (" + p.brand + ")",
      "“" + p.slogan + "”",
      "",
      "Category: " + p.category,
      "Species: " + (p.species || []).join(", "),
      "Presentation: " + (p.packaging || p.form),
      "",
      "Clinical Overview: " + p.marketingMessage,
      "Key Actives: " + p.mainIngredientsSummary,
      "Dosing: " + p.dosingText
    ];
    if (p.clinicalSafetyNote) lines.push("Clinical Note: " + p.clinicalSafetyNote);
    if (p.customNotes) lines.push("Clinic Notes: " + p.customNotes);
    lines.push("", "The Conceptors for Animal Health (TCFAH) — www.vetsconcept.com");
    copyTextToClipboard(lines.join("\n"), "Copied monograph summary for " + p.name);
  }

  function closeProductModal() {
    var modal = byId("product-modal");
    if (modal) modal.hidden = true;
    state.currentModalProductId = null;
  }

  /* -------------------- LIGHTBOX -------------------- */

  function openLightbox(imgSrc, caption) {
    var box = byId("image-lightbox");
    var img = byId("lightbox-img");
    var cap = byId("lightbox-caption");
    if (!box || !img) return;
    img.src = safeImageSrc(imgSrc);
    if (cap) cap.textContent = caption || "";
    box.hidden = false;
  }

  function closeLightbox(event, force) {
    var box = byId("image-lightbox");
    if (!box) return;
    if (force || (event && event.target === box)) {
      box.hidden = true;
    }
  }

  /* -------------------- RENDERING & CRUD: MANAGE / EXPAND STUDIO -------------------- */

  function renderManageView() {
    var listEl = byId("manage-product-list");
    var countEl = byId("manage-count");
    if (countEl) countEl.textContent = String(appData.products.length);
    if (!listEl) return;

    var q = byId("manage-search") ? byId("manage-search").value.trim().toLowerCase() : "";
    var matches = appData.products.filter(function (p) {
      if (!q) return true;
      return (p.name + " " + p.brand + " " + p.category + " " + (p.sku || "")).toLowerCase().indexOf(q) !== -1;
    });

    listEl.innerHTML = matches.map(function (p) {
      var active = state.editingId === p.id;
      return (
        '<button type="button" class="manage-list-item' + (active ? ' active' : '') + '" onclick="loadProductIntoEditor(\'' + escapeHtml(p.id) + '\')">' +
          '<span>' + escapeHtml(p.name) + '</span>' +
          '<span class="manage-list-sub">' + escapeHtml(p.brand) + ' · ' + (p.binderPage ? 'Binder Pg ' + p.binderPage : 'Extended') + '</span>' +
        '</button>'
      );
    }).join("");
  }

  function addCompositionRow(name, role, concentration) {
    var rows = byId("ed-comp-rows");
    if (!rows) return;
    var row = document.createElement("div");
    row.className = "comp-edit-row";
    row.innerHTML =
      '<input type="text" class="comp-name" placeholder="Ingredient name" value="' + escapeHtml(name || "") + '" />' +
      '<input type="text" class="comp-role" placeholder="Clinical role" value="' + escapeHtml(role || "") + '" />' +
      '<input type="text" class="comp-conc" placeholder="Concentration / % / mg" value="' + escapeHtml(concentration || "") + '" />' +
      '<button type="button" class="btn btn-sm btn-ghost" title="Remove row">✕</button>';
    row.querySelector("button").addEventListener("click", function () {
      if (rows.children.length > 1) {
        rows.removeChild(row);
      } else {
        row.querySelector(".comp-name").value = "";
        row.querySelector(".comp-role").value = "";
        row.querySelector(".comp-conc").value = "";
      }
    });
    rows.appendChild(row);
  }

  function startNewProductForm() {
    state.editingId = null;
    if (byId("edit-original-id")) byId("edit-original-id").value = "";
    if (byId("editor-title")) byId("editor-title").textContent = "Add New Veterinary Product";
    if (byId("editor-status")) byId("editor-status").textContent = "New Entry";
    if (byId("ed-delete-btn")) byId("ed-delete-btn").hidden = true;

    var form = byId("product-editor-form");
    if (form) form.reset();

    // Check Cats & Dogs by default for new entries
    var spBoxes = document.querySelectorAll("#ed-species-boxes input[type='checkbox']");
    for (var i = 0; i < spBoxes.length; i++) {
      spBoxes[i].checked = spBoxes[i].value === "Cats" || spBoxes[i].value === "Dogs";
    }
    var sysBoxes = document.querySelectorAll("#ed-systems-boxes input[type='checkbox']");
    for (var j = 0; j < sysBoxes.length; j++) {
      sysBoxes[j].checked = false;
    }

    var compRows = byId("ed-comp-rows");
    if (compRows) compRows.innerHTML = "";
    addCompositionRow("", "", "");
    addCompositionRow("", "", "");
    renderManageView();
    if (byId("ed-name")) byId("ed-name").focus();
  }

  function loadProductIntoEditor(productId) {
    var p = getProductById(productId);
    if (!p) return;

    state.editingId = p.id;
    if (byId("edit-original-id")) byId("edit-original-id").value = p.id;
    if (byId("editor-title")) byId("editor-title").textContent = "Editing: " + p.name;
    if (byId("editor-status")) byId("editor-status").textContent = "Loaded (" + (p.sku || p.id) + ")";
    if (byId("ed-delete-btn")) byId("ed-delete-btn").hidden = false;

    byId("ed-name").value = p.name || "";
    byId("ed-brand").value = (p.brand || "Catalysis S.L.") + "|" + (p.brandKey || "catalysis");
    byId("ed-scope").value = p.portfolioScope === "binder" && p.binderPage ? "binder|" + p.binderPage : "extended|";
    byId("ed-category").value = p.category || "";
    byId("ed-sku").value = p.sku || "";
    byId("ed-barcode").value = p.barcode || "";
    byId("ed-packaging").value = p.packaging || "";
    byId("ed-pack-num").value = p.packSizeNum || "";
    byId("ed-pack-unit").value = p.packUnit || "";

    var spBoxes = document.querySelectorAll("#ed-species-boxes input[type='checkbox']");
    for (var i = 0; i < spBoxes.length; i++) {
      spBoxes[i].checked = (p.species || []).indexOf(spBoxes[i].value) !== -1;
    }

    var sysBoxes = document.querySelectorAll("#ed-systems-boxes input[type='checkbox']");
    for (var j = 0; j < sysBoxes.length; j++) {
      sysBoxes[j].checked = (p.systems || []).indexOf(sysBoxes[j].value) !== -1;
    }

    byId("ed-slogan").value = p.slogan || "";
    byId("ed-marketing").value = p.marketingMessage || "";
    byId("ed-twist").value = p.scientificTwist || "";
    byId("ed-rep-hook").value = p.repHook || "";
    byId("ed-main-ing").value = p.mainIngredientsSummary || "";
    byId("ed-analytical").value = p.analyticalConstituents || "";
    byId("ed-image").value = p.image || "";
    byId("ed-indications").value = (p.indications || []).join("\n");
    byId("ed-mechanisms").value = (p.mechanismOfAction || []).join("\n");
    byId("ed-dosing-text").value = p.dosingText || "";

    var calcSel = byId("ed-calc-type");
    var calcType = (p.dosingCalc && p.dosingCalc.type) ? p.dosingCalc.type : "fixed";
    var hasOption = false;
    for (var k = 0; k < calcSel.options.length; k++) {
      if (calcSel.options[k].value === calcType) { hasOption = true; break; }
    }
    calcSel.value = hasOption ? calcType : "fixed";

    byId("ed-evidence").value = [p.clinicalEvidence || "", p.clinicalSafetyNote || ""].filter(Boolean).join("\n\nSafety Note: ");
    byId("ed-custom-notes").value = p.customNotes || "";

    var compRows = byId("ed-comp-rows");
    compRows.innerHTML = "";
    if (Array.isArray(p.fullComposition) && p.fullComposition.length) {
      p.fullComposition.forEach(function (c) {
        addCompositionRow(c.name, c.role, c.concentration);
      });
    } else {
      addCompositionRow("", "", "");
    }

    renderManageView();
  }

  function saveProductFromForm(event) {
    event.preventDefault();

    var origId = byId("edit-original-id").value.trim();
    var existing = origId ? getProductById(origId) : null;

    var name = byId("ed-name").value.trim();
    if (!name) return;

    var brandParts = (byId("ed-brand").value || "Catalysis S.L.|catalysis").split("|");
    var scopeParts = (byId("ed-scope").value || "extended|").split("|");
    var binderPage = scopeParts[0] === "binder" && scopeParts[1] ? Number(scopeParts[1]) : null;

    var species = [];
    var spBoxes = document.querySelectorAll("#ed-species-boxes input[type='checkbox']");
    for (var i = 0; i < spBoxes.length; i++) {
      if (spBoxes[i].checked) species.push(spBoxes[i].value);
    }
    if (!species.length) species = ["Dogs", "Cats"];

    var systems = [];
    var sysBoxes = document.querySelectorAll("#ed-systems-boxes input[type='checkbox']");
    for (var j = 0; j < sysBoxes.length; j++) {
      if (sysBoxes[j].checked) systems.push(sysBoxes[j].value);
    }
    if (!systems.length) systems = ["Immunity & Antiviral"];

    var compList = [];
    var compRowEls = document.querySelectorAll("#ed-comp-rows .comp-edit-row");
    for (var c = 0; c < compRowEls.length; c++) {
      var cname = compRowEls[c].querySelector(".comp-name").value.trim();
      var crole = compRowEls[c].querySelector(".comp-role").value.trim();
      var cconc = compRowEls[c].querySelector(".comp-conc").value.trim();
      if (cname || crole || cconc) {
        compList.push({ name: cname || "Ingredient", role: crole, concentration: cconc });
      }
    }

    var calcMode = byId("ed-calc-type").value || "fixed";
    var calcObj;
    if (existing && existing.dosingCalc && (existing.dosingCalc.type === calcMode || (existing.dosingCalc.type === "avian" && calcMode === "fixed"))) {
      calcObj = deepClone(existing.dosingCalc);
    } else {
      calcObj = deepClone(DEFAULT_CALC_PRESETS[calcMode] || DEFAULT_CALC_PRESETS.fixed);
    }

    var rawEvidence = byId("ed-evidence").value.trim();
    var evidenceMain = rawEvidence;
    var safetyNote = existing ? (existing.clinicalSafetyNote || "") : "";
    var safetyMarker = rawEvidence.indexOf("Safety Note:");
    if (safetyMarker !== -1) {
      evidenceMain = rawEvidence.slice(0, safetyMarker).trim();
      safetyNote = rawEvidence.slice(safetyMarker + "Safety Note:".length).trim();
    }

    var uniqueId = origId;
    if (!uniqueId) {
      var baseSlug = slugify(name);
      uniqueId = baseSlug;
      var suffix = 2;
      while (getProductById(uniqueId)) {
        uniqueId = baseSlug + "-" + suffix;
        suffix++;
      }
    }

    var newProduct = {
      id: uniqueId,
      name: name,
      nameLogo: existing ? (existing.nameLogo || "") : "",
      brand: brandParts[0],
      brandKey: brandParts[1],
      binderPage: binderPage,
      portfolioScope: scopeParts[0] === "binder" ? "binder" : "extended",
      sku: byId("ed-sku").value.trim(),
      barcode: byId("ed-barcode").value.trim(),
      category: byId("ed-category").value.trim(),
      systems: systems,
      species: species,
      form: existing ? (existing.form || "Veterinary Formulation") : "Veterinary Formulation",
      packaging: byId("ed-packaging").value.trim(),
      packSizeNum: Number(byId("ed-pack-num").value) || 0,
      packUnit: byId("ed-pack-unit").value.trim() || "ml",
      shelfLife: existing ? (existing.shelfLife || "24–36 months") : "24–36 months",
      storage: existing ? (existing.storage || "Store in a cool, dry place (<25 °C).") : "Store in a cool, dry place (<25 °C).",
      image: byId("ed-image").value.trim() || "assets/brand/tcfa-logo.png",
      url: existing ? (existing.url || "https://vetsconcept.com/") : "https://vetsconcept.com/",
      slogan: byId("ed-slogan").value.trim(),
      marketingMessage: byId("ed-marketing").value.trim(),
      repHook: byId("ed-rep-hook").value.trim(),
      scientificTwist: byId("ed-twist").value.trim(),
      mainIngredientsSummary: byId("ed-main-ing").value.trim(),
      fullComposition: compList,
      analyticalConstituents: byId("ed-analytical").value.trim(),
      indications: byId("ed-indications").value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean),
      mechanismOfAction: byId("ed-mechanisms").value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean),
      dosingText: byId("ed-dosing-text").value.trim(),
      dosingCalc: calcObj,
      clinicalEvidence: evidenceMain,
      clinicalSafetyNote: safetyNote,
      customNotes: byId("ed-custom-notes").value.trim()
    };

    if (existing) {
      for (var pIdx = 0; pIdx < appData.products.length; pIdx++) {
        if (appData.products[pIdx].id === origId) {
          appData.products[pIdx] = newProduct;
          break;
        }
      }
      showToast("Updated " + newProduct.name + " and saved locally.");
    } else {
      appData.products.push(newProduct);
      showToast("Added " + newProduct.name + " to your portfolio!");
    }

    saveAppData();
    populateSystemControls();
    renderAllViews();
    loadProductIntoEditor(newProduct.id);
  }

  function deleteEditingProduct() {
    var origId = byId("edit-original-id") ? byId("edit-original-id").value.trim() : "";
    if (!origId) return;
    var p = getProductById(origId);
    if (!p) return;
    if (typeof window !== "undefined" && window.confirm && !window.confirm("Remove " + p.name + " from this portfolio?")) {
      return;
    }

    appData.products = appData.products.filter(function (item) { return item.id !== origId; });
    state.rxIds = state.rxIds.filter(function (id) { return id !== origId; });
    saveAppData();
    renderAllViews();
    startNewProductForm();
    showToast("Deleted " + p.name);
  }

  function triggerDownload(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function downloadUpdatedDataJs() {
    var banner =
      "/* ==========================================================================\n" +
      "   THE CONCEPTORS FOR ANIMAL HEALTH (TCFAH) — CLINICAL PORTFOLIO DATABASE\n" +
      "   Exported from Expand / Edit Data Studio on " + new Date().toISOString().slice(0, 10) + "\n" +
      "   Replace data.js in the application folder to share updates with doctors.\n" +
      "   ========================================================================== */\n\n";
    var jsSource = banner + "window.TCFAH_DEFAULT_DATA = " + JSON.stringify(appData, null, 2) + ";\n";
    triggerDownload("data.js", jsSource, "application/javascript;charset=utf-8");
    showToast("Downloaded updated data.js — replace data.js in this folder to publish permanently.");
  }

  function exportJsonBackup() {
    var dateStamp = new Date().toISOString().slice(0, 10);
    triggerDownload("tcfah-portfolio-" + dateStamp + ".json", JSON.stringify(appData, null, 2), "application/json;charset=utf-8");
    showToast("Exported portfolio JSON backup.");
  }

  function resetPortfolioToDefault() {
    if (typeof window !== "undefined" && window.confirm && !window.confirm("Reset all products and edits back to the original 2027 TCFAH default dataset?")) {
      return;
    }
    try {
      if (typeof localStorage !== "undefined") localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    appData = deepClone(window.TCFAH_DEFAULT_DATA);
    state.rxIds = ["viusid-pets", "asbrip-pets"];
    state.rxProtocolTitle = null;
    state.rxProtocolNote = null;
    populateSystemControls();
    renderAllViews();
    startNewProductForm();
    showToast("Restored original 25-SKU TCFAH dataset.");
  }

  /* -------------------- EVENT BINDING & BOOTSTRAP -------------------- */

  function renderAllViews() {
    renderHeroStats();
    renderProductGrid();
    renderBinderView();
    renderProtocolsView();
    renderAboutView();
    renderManageView();
  }

  function bindEvents() {
    var searchInput = byId("search-input");
    var clearSearchBtn = byId("clear-search-btn");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.filters.search = searchInput.value;
        if (clearSearchBtn) clearSearchBtn.hidden = !state.filters.search;
        renderProductGrid();
      });
    }
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", function () {
        applyQuickSearch("");
      });
    }

    var scopeBtns = document.querySelectorAll("#scope-filters .seg-btn");
    for (var i = 0; i < scopeBtns.length; i++) {
      scopeBtns[i].addEventListener("click", function () {
        state.filters.scope = this.getAttribute("data-scope") || "all";
        syncFilterButtonStates("#scope-filters .seg-btn", "data-scope", state.filters.scope);
        renderProductGrid();
      });
    }

    var partnerBtns = document.querySelectorAll("#partner-filters .filter-pill");
    for (var j = 0; j < partnerBtns.length; j++) {
      partnerBtns[j].addEventListener("click", function () {
        state.filters.partner = this.getAttribute("data-partner") || "all";
        syncFilterButtonStates("#partner-filters .filter-pill", "data-partner", state.filters.partner);
        renderProductGrid();
      });
    }

    var speciesBtns = document.querySelectorAll("#species-filters .filter-pill");
    for (var k = 0; k < speciesBtns.length; k++) {
      speciesBtns[k].addEventListener("click", function () {
        state.filters.species = this.getAttribute("data-species") || "all";
        syncFilterButtonStates("#species-filters .filter-pill", "data-species", state.filters.species);
        renderProductGrid();
      });
    }

    var sysSel = byId("system-filter");
    if (sysSel) {
      sysSel.addEventListener("change", function () {
        state.filters.system = sysSel.value || "all";
        renderProductGrid();
      });
    }

    var repToggle = byId("rep-mode-toggle");
    var modeText = byId("mode-label-text");
    if (repToggle) {
      repToggle.addEventListener("change", function () {
        state.repMode = !!repToggle.checked;
        if (modeText) modeText.textContent = state.repMode ? "Medical Rep Mode" : "Doctor View";
        renderProductGrid();
        if (state.currentModalProductId && byId("product-modal") && !byId("product-modal").hidden) {
          openProductModal(state.currentModalProductId);
        }
        showToast(state.repMode ? "Medical Rep Mode enabled (30s detailing hooks visible)" : "Doctor Clinical View active");
      });
    }

    var rxSpecies = byId("rx-species");
    var rxWeight = byId("rx-weight");
    if (rxSpecies) rxSpecies.addEventListener("change", renderRxTable);
    if (rxWeight) rxWeight.addEventListener("input", renderRxTable);

    var manageSearch = byId("manage-search");
    if (manageSearch) manageSearch.addEventListener("input", renderManageView);

    var imgUpload = byId("ed-image-upload");
    if (imgUpload) {
      imgUpload.addEventListener("change", function () {
        var file = imgUpload.files && imgUpload.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (evt) {
          if (byId("ed-image") && evt.target && evt.target.result) {
            byId("ed-image").value = evt.target.result;
            showToast("Image loaded into form — click Save Product Changes.");
          }
        };
        reader.readAsDataURL(file);
      });
    }

    var jsonImport = byId("import-json-input");
    if (jsonImport) {
      jsonImport.addEventListener("change", function () {
        var file = jsonImport.files && jsonImport.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (evt) {
          try {
            var parsed = JSON.parse(evt.target.result);
            if (Array.isArray(parsed)) {
              appData.products = parsed;
            } else if (parsed && Array.isArray(parsed.products)) {
              appData = Object.assign({}, appData, parsed);
            } else {
              throw new Error("Invalid JSON schema");
            }
            saveAppData();
            populateSystemControls();
            renderAllViews();
            startNewProductForm();
            showToast("Imported " + appData.products.length + " products from JSON!");
          } catch (err) {
            showToast("Invalid JSON file — must contain TCFAH products array.");
          }
          jsonImport.value = "";
        };
        reader.readAsText(file);
      });
    }

    var productModal = byId("product-modal");
    if (productModal) {
      productModal.addEventListener("click", function (evt) {
        if (evt.target === productModal) closeProductModal();
      });
    }

    if (typeof document !== "undefined") {
      document.addEventListener("keydown", function (evt) {
        if (evt.key === "Escape") {
          closeProductModal();
          closeLightbox(null, true);
        }
      });
    }
  }

  function init() {
    appData = loadAppData();
    populateSystemControls();
    bindEvents();
    renderAllViews();
    startNewProductForm();
  }

  // Expose handlers required by inline HTML attributes and tests
  window.switchTab = switchTab;
  window.applyQuickSearch = applyQuickSearch;
  window.clearAllFilters = clearAllFilters;
  window.openProductModal = openProductModal;
  window.closeProductModal = closeProductModal;
  window.updateModalCalc = updateModalCalc;
  window.copyProductMonograph = copyProductMonograph;
  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;
  window.toggleBinderScan = toggleBinderScan;
  window.loadProtocolBundle = loadProtocolBundle;
  window.addSelectedProductToRx = addSelectedProductToRx;
  window.toggleRxProduct = toggleRxProduct;
  window.removeRxProduct = removeRxProduct;
  window.clearRxList = clearRxList;
  window.copyRxSummary = copyRxSummary;
  window.startNewProductForm = startNewProductForm;
  window.loadProductIntoEditor = loadProductIntoEditor;
  window.saveProductFromForm = saveProductFromForm;
  window.addCompositionRow = addCompositionRow;
  window.deleteEditingProduct = deleteEditingProduct;
  window.downloadUpdatedDataJs = downloadUpdatedDataJs;
  window.exportJsonBackup = exportJsonBackup;
  window.resetPortfolioToDefault = resetPortfolioToDefault;
  window.TCFAH_CALC = calculateProductDose;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
