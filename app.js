/* ==========================================================================
   THE CONCEPTORS FOR ANIMAL HEALTH (TCFAH) — CLINICAL COMPENDIUM CONTROLLER
   Powers Portfolio Filtering, 2027 Binder View, Dosage & Rx Builder,
   TCFAH Scientific Hub, and Clinical Monograph Modals
   ========================================================================== */

(function () {
  "use strict";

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
    currentModalProductId: null,
    binderDrawerOpen: { 1: false, 2: false, 3: false },
    toastTimer: null
  };

  /* -------------------- DATA & UTILITIES -------------------- */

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
    base.products = (base.products || []).filter(function (p) { return p && p.brandKey !== "nuion"; });
    return base;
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
    var packBreakdown = [];
    var sizes = Array.isArray(product.packSizes) && product.packSizes.length
      ? product.packSizes
      : (packSize > 0 ? [packSize] : []);
    var unitMatches = !packUnit || packUnit === unitForPack || unitForPack.indexOf(packUnit) === 0 || packUnit.indexOf(unitForPack) === 0;

    if (sizes.length > 0 && dailyConsumption > 0 && unitMatches) {
      if (sizes.length > 1) {
        packBreakdown = sizes.map(function (sz) {
          var d = Math.floor(sz / dailyConsumption);
          var dTxt = d >= 1 ? ("~" + d + (d === 1 ? " day" : " days")) : "<1 day";
          return { sizeLabel: sz + (packUnit ? " " + packUnit : ""), daysText: dTxt };
        });
        packDaysText = packBreakdown.map(function (b) { return b.sizeLabel + ": " + b.daysText; }).join(" | ");
      } else {
        var singleSz = sizes[0];
        var days = Math.floor(singleSz / dailyConsumption);
        if (days >= 1) {
          packDaysText = "~" + days + (days === 1 ? " day" : " days") + " (" + singleSz + (packUnit ? " " + packUnit : "") + ")";
        } else {
          packDaysText = "<1 day (" + singleSz + (packUnit ? " " + packUnit : "") + ")";
        }
      }
    } else if (sizes.length > 0 && packUnit) {
      packDaysText = sizes.join(" / ") + " " + packUnit + " pack";
    }

    if (calc.type === "phyto_weight" && packSize > 0 && dailyConsumption > 0) {
      var daysBid = Math.floor(packSize / dailyConsumption);
      var daysSid = Math.floor(packSize / (dailyConsumption / 2));
      packDaysText = "~" + daysBid + "d BID / ~" + daysSid + "d SID (" + packSize + " " + packUnit + ")";
      packBreakdown = [];
    }

    var scheduleKind = "sid";
    var dailyTotalText = "";
    if (dailyConsumption > 0) {
      if (calc.type === "per_kg_bid" || calc.type === "cat_stage_bid") {
        scheduleKind = "bid";
        dailyTotalText = Number(dailyConsumption.toFixed(2)) + " " + unitForPack + " / day";
      } else if (calc.type === "phyto_weight") {
        scheduleKind = "sid_bid";
        var singlePhy = Number((dailyConsumption / 2).toFixed(2));
        dailyTotalText = singlePhy + "–" + Number(dailyConsumption.toFixed(2)) + " " + unitForPack + " / day";
      } else if (freqLabel.indexOf("weekly") !== -1 || freqLabel.indexOf("2–3x weekly") !== -1 || product.id === "ecosin" || product.id === "blue-cap-pets-shampoo") {
        scheduleKind = "weekly";
      } else if (calc.type === "cat_cm_sid" || calc.type === "cat_dog_stage_sid") {
        scheduleKind = "sid";
        dailyTotalText = "~" + Number(dailyConsumption.toFixed(2)) + " g / day";
      } else if (product.id === "pythie-pet-ointment") {
        scheduleKind = "topical";
      } else {
        scheduleKind = "sid";
        dailyTotalText = Number(dailyConsumption.toFixed(2)) + " " + unitForPack + " / day";
      }
    } else if (product.id === "dermasin-oil" || product.id === "pythie-ear-cleaner" || product.id === "pythie-fresh-breath") {
      scheduleKind = "topical";
    } else if (freqLabel.indexOf("weekly") !== -1) {
      scheduleKind = "weekly";
    }

    return {
      singleDoseText: singleDoseText,
      dailyTotalText: dailyTotalText,
      scheduleKind: scheduleKind,
      freqLabel: freqLabel,
      packDaysText: packDaysText,
      packBreakdown: packBreakdown,
      clinicalNote: clinicalNote
    };
  }

  function renderScheduleBadgeHtml(calc) {
    var kind = calc.scheduleKind || "sid";
    var chip = "";
    if (kind === "bid") {
      chip = '<span class="sched-badge sched-bid">☀️ AM · 🌙 PM (Every 12h)</span>';
    } else if (kind === "sid_bid") {
      chip = '<span class="sched-badge sched-sidbid">☀️ 1–2× Daily</span>';
    } else if (kind === "weekly") {
      chip = '<span class="sched-badge sched-weekly">📅 2–3× Weekly</span>';
    } else if (kind === "topical") {
      chip = '<span class="sched-badge sched-topical">💧 Topical / Local</span>';
    } else {
      chip = '<span class="sched-badge sched-sid">☀️ Once Daily (24h)</span>';
    }
    return chip + '<div class="sched-route-sub">' + escapeHtml(calc.freqLabel) + '</div>';
  }

  function renderPackSupplyHtml(calc) {
    if (calc.packBreakdown && calc.packBreakdown.length > 1) {
      return (
        '<div class="pack-supply-list">' +
          calc.packBreakdown.map(function (b, idx) {
            var cls = idx === 0 ? "pack-size-tag pack-size-sm" : "pack-size-tag pack-size-lg";
            return (
              '<div class="pack-supply-item">' +
                '<span class="' + cls + '">' + escapeHtml(b.sizeLabel) + '</span>' +
                '<span class="pack-days-val">' + escapeHtml(b.daysText) + '</span>' +
              '</div>'
            );
          }).join("") +
        '</div>'
      );
    }
    return '<span class="pack-single-val">' + escapeHtml(calc.packDaysText) + '</span>';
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

  var WEIGHT_PRESET_CONFIG = {
    cat_adult: { min: 1, max: 12, step: 0.5, presets: [2, 3, 4, 5, 7] },
    kitten: { min: 0.3, max: 4, step: 0.1, presets: [0.5, 1, 1.5, 2, 2.5] },
    dog_adult: { min: 2, max: 60, step: 0.5, presets: [5, 10, 15, 25, 40] },
    falcon: { min: 0.4, max: 2.5, step: 0.1, presets: [0.8, 1.0, 1.2, 1.5] },
    avian: { min: 0.1, max: 2.0, step: 0.1, presets: [0.1, 0.3, 0.5, 1.0] }
  };

  function getProtocolIcon(protoId) {
    var icons = {
      "feline-uri": "🫁",
      "acute-diarrhea-abx": "🦠",
      "canine-parvo-distemper": "🛡️",
      "ringworm-pyoderma": "🔬",
      "hepatic-detox": "🧬",
      "urolithiasis": "💎",
      "ortho-osteo": "🦴",
      "falcon-performance": "🦅"
    };
    return icons[protoId] || "🩺";
  }

  function renderWeightPresets(stage) {
    var presetsEl = byId("rx-weight-presets");
    var slider = byId("rx-weight-slider");
    var weightEl = byId("rx-weight");
    var cfg = WEIGHT_PRESET_CONFIG[stage] || WEIGHT_PRESET_CONFIG.cat_adult;
    var curWeight = weightEl ? Number(weightEl.value) || 4 : 4;

    if (slider) {
      slider.min = String(cfg.min);
      slider.max = String(Math.max(cfg.max, curWeight));
      slider.step = String(cfg.step);
      slider.value = String(curWeight);
    }
    if (!presetsEl) return;

    presetsEl.innerHTML =
      '<span class="preset-label">Quick weights:</span>' +
      cfg.presets.map(function (val) {
        var activeCls = Math.abs(curWeight - val) < 0.05 ? " active" : "";
        return (
          '<button type="button" class="weight-preset-btn' + activeCls + '" onclick="setRxWeight(' + val + ')">' +
            val + ' kg' +
          '</button>'
        );
      }).join("");
  }

  function syncSpeciesAndWeightUI() {
    var stage = byId("rx-species") ? byId("rx-species").value : "cat_adult";
    var tiles = document.querySelectorAll("#rx-species-tiles .species-tile");
    for (var i = 0; i < tiles.length; i++) {
      tiles[i].classList.toggle("active", tiles[i].getAttribute("data-stage") === stage);
    }
    renderWeightPresets(stage);
  }

  function selectRxSpecies(stage) {
    var speciesSelect = byId("rx-species");
    var weightInput = byId("rx-weight");
    if (speciesSelect) speciesSelect.value = stage;

    if (weightInput) {
      var cur = Number(weightInput.value) || 4;
      if (stage === "kitten" && cur > 4) weightInput.value = "1.2";
      else if (stage === "cat_adult" && (cur < 2 || cur > 12)) weightInput.value = "4";
      else if (stage === "dog_adult" && cur < 6) weightInput.value = "15";
      else if (stage === "falcon" && cur > 2.5) weightInput.value = "1.1";
      else if (stage === "avian" && cur > 2) weightInput.value = "0.5";
    }

    syncSpeciesAndWeightUI();
    renderRxTable();
  }

  function setRxWeight(val) {
    var clamped = Math.max(0.1, Math.min(90, Number((Number(val) || 4).toFixed(1))));
    var weightInput = byId("rx-weight");
    if (weightInput) weightInput.value = String(clamped);
    syncSpeciesAndWeightUI();
    renderRxTable();
  }

  function stepRxWeight(delta) {
    var stage = byId("rx-species") ? byId("rx-species").value : "cat_adult";
    var weightInput = byId("rx-weight");
    var cur = weightInput ? Number(weightInput.value) || 4 : 4;
    var stepMag = stage === "kitten" || stage === "falcon" || stage === "avian" ? 0.1 : (stage === "dog_adult" && cur >= 10 ? 1 : 0.5);
    var signedDelta = delta < 0 ? -stepMag : stepMag;
    setRxWeight(cur + signedDelta);
  }

  function renderProtocolsView() {
    var bundlesEl = byId("protocol-bundles-list");
    if (bundlesEl) {
      bundlesEl.innerHTML = (appData.protocols || []).map(function (pr) {
        var isActive = state.rxProtocolTitle === pr.title;
        var thumbsHtml = (pr.productIds || []).map(function (pid) {
          var prod = getProductById(pid);
          if (!prod) return "";
          return (
            '<span class="proto-prod-pill">' +
              '<img src="' + escapeHtml(safeImageSrc(prod.image)) + '" alt="" onerror="this.style.display=\'none\'" />' +
              '<span>' + escapeHtml(prod.name.replace(/\s*\([^)]+\)\s*$/, "")) + '</span>' +
            '</span>'
          );
        }).join("");
        return (
          '<button type="button" class="protocol-bundle-btn' + (isActive ? ' active' : '') + '" onclick="loadProtocolBundle(\'' + escapeHtml(pr.id) + '\')">' +
            '<div class="proto-btn-top">' +
              '<span class="proto-icon-box" aria-hidden="true">' + getProtocolIcon(pr.id) + '</span>' +
              '<div class="proto-btn-head">' +
                '<div class="protocol-bundle-title">' +
                  '<span>' + escapeHtml(pr.title) + '</span>' +
                  '<span class="proto-species-tag">' + (isActive ? '✓ Loaded · ' : '') + escapeHtml(pr.species) + '</span>' +
                '</div>' +
                '<div class="protocol-bundle-goal">' + escapeHtml(pr.clinicalGoal) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="proto-mini-thumbs">' + thumbsHtml + '</div>' +
          '</button>'
        );
      }).join("");
    }

    var picker = byId("rx-product-select");
    if (picker) {
      var groups = [
        { key: "catalysis", label: "Catalysis S.L. (MAT Oral Liquids & Dermatology)" },
        { key: "bard", label: "B.A.R.D (Pythium oligandrum Biocontrol)" },
        { key: "vitasigna", label: "Vitasigna (Multimodal Clinical Pastes)" }
      ];
      picker.innerHTML = groups.map(function (g) {
        var opts = (appData.products || [])
          .filter(function (p) { return p.brandKey === g.key; })
          .map(function (p) {
            return '<option value="' + escapeHtml(p.id) + '">' + escapeHtml(p.name) + '</option>';
          }).join("");
        return '<optgroup label="' + escapeHtml(g.label) + '">' + opts + '</optgroup>';
      }).join("");
    }

    syncSpeciesAndWeightUI();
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
          '<img src="' + escapeHtml(safeImageSrc(prod.image)) + '" alt="" class="rx-chip-thumb" onerror="this.style.display=\'none\'" />' +
          '<span>' + escapeHtml(prod.name) + '</span>' +
          '<button type="button" onclick="removeRxProduct(\'' + escapeHtml(pid) + '\')" title="Remove">✕</button>' +
        '</span>'
      );
    }).join("");
  }

  function syncRxPrintHeader() {
    var bar = byId("rx-print-patient-bar");
    if (!bar) return;
    var clinic = byId("rx-clinic") && byId("rx-clinic").value ? byId("rx-clinic").value.trim() : "Attending Veterinarian";
    var patient = byId("rx-patient") && byId("rx-patient").value ? byId("rx-patient").value.trim() : "—";
    var speciesEl = byId("rx-species");
    var stageLabel = speciesEl && speciesEl.selectedOptions && speciesEl.selectedOptions[0]
      ? speciesEl.selectedOptions[0].text
      : (speciesEl ? speciesEl.value : "Adult Cat");
    var weight = byId("rx-weight") && byId("rx-weight").value ? byId("rx-weight").value : "4";
    var dateStr = new Date().toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" });
    bar.innerHTML =
      '<div><strong>Clinic / Vet:</strong> ' + escapeHtml(clinic) + '</div>' +
      '<div><strong>Patient:</strong> ' + escapeHtml(patient) + '</div>' +
      '<div><strong>Species / Weight:</strong> ' + escapeHtml(stageLabel) + ' · ' + escapeHtml(weight) + ' kg</div>' +
      '<div><strong>Date:</strong> ' + escapeHtml(dateStr) + '</div>';
  }

  function renderRxTable() {
    var tbody = byId("rx-table-body");
    var noteBanner = byId("rx-protocol-note-banner");
    var stage = byId("rx-species") ? byId("rx-species").value : "cat_adult";
    var weight = byId("rx-weight") ? Number(byId("rx-weight").value) || 4 : 4;

    syncRxPrintHeader();

    var liveSummary = byId("rx-live-summary");
    if (liveSummary) {
      var stageEl = byId("rx-species");
      var stageTxt = stageEl && stageEl.selectedOptions && stageEl.selectedOptions[0]
        ? stageEl.selectedOptions[0].text
        : stage;
      liveSummary.innerHTML =
        '<div class="live-summary-left">' +
          '<span class="live-dot"></span>' +
          '<span>Calculated for <strong>' + escapeHtml(stageTxt) + ' · ' + escapeHtml(weight) + ' kg</strong></span>' +
        '</div>' +
        '<span class="live-count-pill">' + state.rxIds.length + (state.rxIds.length === 1 ? ' formulation active' : ' formulations active') + '</span>';
    }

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
      tbody.innerHTML = '<tr class="rx-empty-row"><td colspan="5" style="text-align:center;color:#64748B;padding:26px;">Select a clinical protocol on the left or add individual products to build a calculated Rx plan.</td></tr>';
      return;
    }

    tbody.innerHTML = state.rxIds.map(function (pid) {
      var prod = getProductById(pid);
      if (!prod) return "";
      var calc = calculateProductDose(prod, weight, stage);
      var noteHtml = calc.clinicalNote
        ? '<div class="rx-clinical-alert">' + escapeHtml(calc.clinicalNote) + '</div>'
        : "";
      var dailySubHtml = calc.dailyTotalText
        ? '<div class="rx-daily-sub">' + escapeHtml(calc.dailyTotalText) + '</div>'
        : "";
      return (
        '<tr>' +
          '<td class="rx-td-product" data-label="Product">' +
            '<div class="rx-prod-cell">' +
              '<img class="rx-prod-thumb" src="' + escapeHtml(safeImageSrc(prod.image)) + '" alt="' + escapeHtml(prod.name) + '" onclick="openProductModal(\'' + escapeHtml(prod.id) + '\')" onerror="this.src=\'assets/brand/tcfa-logo.png\'" />' +
              '<div class="rx-prod-info">' +
                '<div class="rx-prod-top">' +
                  '<strong class="rx-prod-title" onclick="openProductModal(\'' + escapeHtml(prod.id) + '\')">' + escapeHtml(prod.name) + '</strong>' +
                  '<span class="partner-badge partner-' + escapeHtml(prod.brandKey) + ' rx-mini-partner">' + escapeHtml(prod.brand) + '</span>' +
                '</div>' +
                '<div class="rx-prod-pkg">' + escapeHtml(prod.packaging || prod.form) + '</div>' +
                noteHtml +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td class="rx-td-dose" data-label="Single Dose"><div class="rx-td-val"><span class="rx-dose-badge">' + escapeHtml(calc.singleDoseText) + '</span>' + dailySubHtml + '</div></td>' +
          '<td class="rx-td-schedule" data-label="Schedule & Route"><div class="rx-td-val">' + renderScheduleBadgeHtml(calc) + '</div></td>' +
          '<td class="rx-td-supply" data-label="Pack Supply"><div class="rx-td-val">' + renderPackSupplyHtml(calc) + '</div></td>' +
          '<td class="rx-td-action no-print" data-label="Action"><button class="rx-remove-icon-btn" onclick="removeRxProduct(\'' + escapeHtml(prod.id) + '\')" title="Remove from Rx" aria-label="Remove product">✕</button></td>' +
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
    syncSpeciesAndWeightUI();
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
    syncSpeciesAndWeightUI();
    renderProductGrid();
  }

  function removeRxProduct(pid) {
    state.rxIds = state.rxIds.filter(function (id) { return id !== pid; });
    renderProtocolsView();
    syncSpeciesAndWeightUI();
    renderProductGrid();
  }

  function clearRxList() {
    state.rxIds = [];
    state.rxProtocolTitle = null;
    state.rxProtocolNote = null;
    renderProtocolsView();
    syncSpeciesAndWeightUI();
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

    var servicesHtml = (co.services || []).map(function (srv) {
      return (
        '<div class="card-surface about-card">' +
          '<div style="font-size:1.5rem;margin-bottom:6px;">' + getServiceIcon(srv.icon) + '</div>' +
          '<h3>' + escapeHtml(srv.title) + '</h3>' +
          '<p>' + escapeHtml(srv.desc) + '</p>' +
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
          '<strong>🌐 Official Website</strong>' +
          '<div><a href="' + escapeHtml(safeExternalUrl(co.website)) + '" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline;">www.vetsconcept.com</a></div>' +
          '<strong>📧 Medical &amp; Clinical Desk</strong>' +
          '<div><a href="mailto:' + escapeHtml(co.email) + '" style="color:#fff;text-decoration:underline;">' + escapeHtml(co.email) + '</a></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-header-bar"><div><h2>What We Deliver to UAE Veterinary Practices</h2></div></div>' +
      '<div class="about-grid-4">' + servicesHtml + '</div>' +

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
            '<div id="mono-calc-print-meta" class="mono-calc-print-meta print-only"></div>' +
            '<div class="mono-calc-inputs no-print">' +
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
            '<button class="btn btn-ghost" onclick="printCurrentView(\'modal\')">🖨️ Print</button>' +
            (extUrl ? '<a href="' + escapeHtml(extUrl) + '" target="_blank" rel="noopener" class="btn btn-ghost">🌐 vetsconcept.com</a>' : '') +
          '</div>' +
        '</div>' +
      '</div>';

    modal.hidden = false;
    syncModalPrintMeta();
    body.scrollTop = 0;
  }

  function syncModalPrintMeta() {
    var meta = byId("mono-calc-print-meta");
    if (!meta) return;
    var stageEl = byId("mono-calc-stage");
    var stageTxt = stageEl && stageEl.selectedOptions && stageEl.selectedOptions[0]
      ? stageEl.selectedOptions[0].text
      : (stageEl ? stageEl.value : "");
    var weightVal = byId("mono-calc-weight") ? byId("mono-calc-weight").value : "";
    meta.textContent = "Patient Basis: " + stageTxt + " · " + weightVal + " kg";
  }

  function renderModalCalcResultHtml(res) {
    return (
      '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
        '<div><strong>Single Dose:</strong> <span class="rx-dose-badge" style="margin-left:4px;">' + escapeHtml(res.singleDoseText) + '</span></div>' +
        (res.dailyTotalText ? '<span class="rx-daily-sub" style="margin:0;">' + escapeHtml(res.dailyTotalText) + '</span>' : '') +
      '</div>' +
      '<div style="margin-top:6px;"><strong>Schedule:</strong><div style="margin-top:3px;">' + renderScheduleBadgeHtml(res) + '</div></div>' +
      '<div style="margin-top:6px;"><strong>Pack Supply:</strong><div style="margin-top:3px;">' + renderPackSupplyHtml(res) + '</div></div>' +
      (res.clinicalNote ? '<div class="rx-clinical-alert" style="margin-top:6px;">' + escapeHtml(res.clinicalNote) + '</div>' : '')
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
    syncModalPrintMeta();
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

  /* -------------------- EVENT BINDING & BOOTSTRAP -------------------- */

  function renderAllViews() {
    renderHeroStats();
    renderProductGrid();
    renderBinderView();
    renderProtocolsView();
    renderAboutView();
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

    var rxClinic = byId("rx-clinic");
    var rxPatient = byId("rx-patient");
    var rxSpecies = byId("rx-species");
    var rxWeight = byId("rx-weight");
    var rxSlider = byId("rx-weight-slider");
    if (rxClinic) rxClinic.addEventListener("input", syncRxPrintHeader);
    if (rxPatient) rxPatient.addEventListener("input", syncRxPrintHeader);
    if (rxSpecies) rxSpecies.addEventListener("change", function () { selectRxSpecies(rxSpecies.value); });
    if (rxWeight) {
      rxWeight.addEventListener("input", function () {
        if (rxSlider && rxWeight.value) {
          var maxS = Number(rxSlider.max) || 12;
          if (Number(rxWeight.value) > maxS) rxSlider.max = rxWeight.value;
          rxSlider.value = rxWeight.value;
        }
        renderWeightPresets(rxSpecies ? rxSpecies.value : "cat_adult");
        renderRxTable();
      });
    }
    if (rxSlider) {
      rxSlider.addEventListener("input", function () {
        setRxWeight(rxSlider.value);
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
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("beforeprint", function () { preparePrintMode(); });
      window.addEventListener("afterprint", function () { clearPrintMode(); });
    }
  }

  function resolvePrintMode(explicitMode) {
    if (explicitMode) return explicitMode;
    var modal = byId("product-modal");
    if (modal && !modal.hidden) return "modal";
    if (state.activeTab === "protocols") return "rx";
    return state.activeTab || "compendium";
  }

  function preparePrintMode(explicitMode) {
    if (typeof document === "undefined" || !document.body) return;
    var mode = resolvePrintMode(explicitMode);
    if (mode === "protocols") mode = "rx";
    if (mode === "rx") syncRxPrintHeader();
    if (mode === "modal") syncModalPrintMeta();
    document.body.setAttribute("data-print-mode", mode);
    return mode;
  }

  function clearPrintMode() {
    if (typeof document !== "undefined" && document.body) {
      document.body.removeAttribute("data-print-mode");
    }
  }

  function printCurrentView(explicitMode) {
    preparePrintMode(explicitMode);
    if (typeof window !== "undefined" && window.print) {
      window.print();
      setTimeout(clearPrintMode, 1500);
    }
  }

  function init() {
    appData = loadAppData();
    populateSystemControls();
    bindEvents();
    renderAllViews();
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
  window.selectRxSpecies = selectRxSpecies;
  window.setRxWeight = setRxWeight;
  window.stepRxWeight = stepRxWeight;
  window.printCurrentView = printCurrentView;
  window.TCFAH_CALC = calculateProductDose;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
