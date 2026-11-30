/* ==========================================================================
   THE CONCEPTORS FOR ANIMAL HEALTH (TCFAH) — CLINICAL PORTFOLIO DATABASE
   Sources: 2027 UAE Product Binder (Pages 1-3), vetsconcept.com, TCFAH Drive
   ========================================================================== */

window.TCFAH_DEFAULT_DATA = {
  company: {
    name: "The Conceptors for Animal Health",
    shortName: "TCFAH",
    legalName: "The Conceptors for Animals & Birds Feed Trad. Co.",
    tagline: "Dedicated to Animal Well-Being · Veterinary Innovation Across UAE & GCC",
    foundedDubai: 2020,
    parentCompany: "The Conceptors SAS (Paris, France — est. 2011)",
    parisAddress: "7, Rue de Castellane, Paris 75008, France",
    dubaiAddress: "365 Schon Business Park, Dubai Investment Park 1 (DIP 1), Dubai, UAE",
    email: "Info@Vetsconcept.com",
    website: "https://www.vetsconcept.com",
    linkedin: "https://www.linkedin.com/company/the-conceptors-for-animal-health/",
    logo: "assets/brand/tcfa-logo.png",
    mission:
      "Bridging global veterinary biotechnology and evidence-based clinical nutrition with GCC veterinarians—empowering clinics with multimodal, safe, and high-compliance therapeutics across companion animals and hunting falcons.",
    stats: [
      { value: "400+", label: "UAE Veterinary Clinics Served", detail: "79.9% active business via clinics & hospitals" },
      { value: "25", label: "Clinical Formulations", detail: "19 Binder Core SKUs + 6 Extended Specialty SKUs" },
      { value: "3", label: "Global Scientific Partners", detail: "Catalysis (ES), B.A.R.D (CZ), Vitasigna (TR)" },
      { value: "7", label: "GCC & Regional Markets", detail: "UAE, Saudi Arabia, Kuwait, Qatar, Oman, Bahrain & Iraq" }
    ],
    uaeFootprint: {
      summary: "243 core veterinary clinics (708 customer accounts, 79.9% of business) and 61 veterinary pharmacies/warehouses (84 accounts, 20.1% of business) across all seven Emirates, totaling 400+ partner clinics.",
      regions: [
        { region: "Dubai", clinicsShare: 48, clinicsCount: 116, accountsCount: 380, pharmaciesCount: 9 },
        { region: "Abu Dhabi & Al Ain", clinicsShare: 23, clinicsCount: 56, accountsCount: 170, pharmaciesCount: 27 },
        { region: "Sharjah", clinicsShare: 10, clinicsCount: 24, accountsCount: 56, pharmaciesCount: 10 },
        { region: "Northern Emirates (RAK, Ajman, Fujairah, UAQ)", clinicsShare: 19, clinicsCount: 47, accountsCount: 102, pharmaciesCount: 15 }
      ]
    },
    services: [
      {
        title: "In-Licensing & MOHAP Regulatory Affairs",
        icon: "shield",
        desc: "Rapid regulatory registration, veterinary feed/supplement compliance, and quality gatekeeping across UAE (MOHAP / MOCCAE) and GCC authorities."
      },
      {
        title: "Strategic Veterinary Commercialization",
        icon: "trending",
        desc: "Full go-to-market planning, clinical segmentation, clinic margin architecture, and portfolio positioning for companion animals, equine, and falconry."
      },
      {
        title: "Multichannel Medical Detailing & Education",
        icon: "microscope",
        desc: "Science-first face-to-face vet detailing, iPad e-detailing aids, KOL roundtables, seminars in Dubai & Abu Dhabi, and peer-reviewed evidence sharing."
      },
      {
        title: "Temperature-Controlled GCC Distribution",
        icon: "truck",
        desc: "Climate-controlled DIP 1 Dubai warehousing (<25 °C storage) serving 400+ UAE veterinary clinics, hospitals, and specialist vet pharmacies."
      }
    ]
  },

  partners: [
    {
      key: "catalysis",
      name: "Catalysis S.L.",
      country: "Madrid, Spain (Est. 1997)",
      technology: "Molecular Activation Technology (MAT)",
      color: "#0F766E",
      badgeBg: "#CCFBF1",
      cardImage: "assets/brand/catalysis-card.jpg",
      summary: "Independent European laboratory present in 100+ countries, ISO & EU GMP certified. Applies biocatalytic Molecular Activation Technology (MAT) to naturally amplify antioxidant and therapeutic potency without altering chemical structures."
    },
    {
      key: "bard",
      name: "B.A.R.D (Pythie Pet)",
      country: "Czech Republic, EU",
      technology: "Pythium oligandrum \"Clever Fungus\" Biocontrol",
      color: "#3F6212",
      badgeBg: "#ECFCCB",
      cardImage: "assets/brand/bard-card.jpg",
      summary: "Pioneering biotechnological laboratory harnessing the non-pathogenic oomycete Pythium oligandrum—a living biological predator that selectively digests dermatophytes, Malassezia yeasts, and bacterial biofilms while stimulating local tissue repair."
    },
    {
      key: "vitasigna",
      name: "Vitasigna Animal Health",
      country: "Istanbul, Turkey (Est. αTR-3400280)",
      technology: "Multimodal Phyto-Clinical Syringes & Aluminum Barrier Tubes",
      color: "#9A3412",
      badgeBg: "#FFEDD5",
      cardImage: "assets/products/virulys.png",
      summary: "EU Regulation (EC) 183/2005 compliant veterinary nutraceutical manufacturer specializing in high-palatability, stress-free calibrated oral syringes and air-tight <25 °C aluminum tubes designed around multimodal feline & canine physiology."
    }
  ],

  sciencePillars: [
    {
      id: "mat",
      partnerKey: "catalysis",
      badge: "Catalysis S.L. · Spain",
      title: "Molecular Activation Technology (MAT)",
      subtitle: "Amplifying Natural Antioxidant & Biologic Potency Without Altering Structure",
      summary: "Controlled biocatalytic activation boosts the electron-transfer reactivity and free-radical scavenging power of both hydro-soluble and lipo-soluble molecules—delivering faster clinical onset at lower active concentrations with zero toxicity.",
      mechanisms: [
        "Mitigates mitochondrial Electron Transport Chain (ETC) electron leakage and Fenton-driven hydroxyl radical (OH·) cellular damage.",
        "Upregulates endogenous SOD, Catalase, and Glutathione Peroxidase (GPx) redox balance in hepatic, renal, joint, and neoplastic tissues.",
        "Glycyrrhizinic acid MAT activation reduces cell-membrane lipid raft cholesterol and blocks viral attachment + NF-κB inflammation."
      ],
      evidenceCallout: "Clinical Proof: 51.6% recovery rate with VIUSID® Pets in nervous-stage Canine Distemper (UNAM Study) & +34% improved recovery when pairing ASBRIP® + VIUSID®."
    },
    {
      id: "clever-fungus",
      partnerKey: "bard",
      badge: "B.A.R.D · Czech Republic",
      title: "Pythium oligandrum (\"Clever Fungus\") Biocontrol",
      subtitle: "Living Mycoparasitic Predator vs. Dermatophytes, Yeasts & Biofilms",
      summary: "Unlike synthetic azoles that only inhibit fungal growth and risk resistance, Pythium oligandrum is a cellulose-walled non-pathogenic oomycete that physically hunts, penetrates, and enzymatically digests pathogenic fungi, yeasts, and opportunistic bacteria.",
      mechanisms: [
        "1 · Chemotaxis & Attachment: Activated zoospores/hyphae locate chitin-walled dermatophytes (Microsporum canis, Trichophyton) and Malassezia yeasts.",
        "2 · Mycoparasitic Lysis: Secretes lytic chitinases, cellulases, and proteases that collapse pathogen cell walls and extract nutrients.",
        "3 · Biofilm & Wound Clearance: Digests necrotic slough and bacterial biofilms while triggering Systemic Acquired Resistance (SAR) in host tissue.",
        "4 · Self-Limiting Exit: Naturally encysts into dormant oospores once pathogenic food sources are exhausted—safe for kittens, puppies, and licking."
      ],
      evidenceCallout: "Field Case (Dr. Fahi Asgari): 10–14 day clinical lesion clearance & coat regrowth in a community cat with dermatophytosis + secondary pyoderma."
    },
    {
      id: "vitasigna-multimodal",
      partnerKey: "vitasigna",
      badge: "Vitasigna · UAE Multimodal Line",
      title: "\"Beyond Single-Mechanism\" Phyto-Clinical Pastes",
      subtitle: "Stress-Free Oral Delivery Engineered Around Feline & Canine Physiology",
      summary: "Built on TCFAH's multimodal framework to overcome both single-active therapeutic ceilings (e.g., plain L-Lysine, pure kaolin, petrolatum laxatives, crushed SAMe tablets) and pilling refusal in stressed patients.",
      mechanisms: [
        "Virulys 50:1 Arginine Safety Buffer: High L-Lysine (500 mg/2 ml) plus 10 mg L-Arginine protects the obligate-carnivore feline urea cycle against hyperammonemia while Pelargonium clears airways.",
        "Diasolve Antibiotic-Safe BIND·CALM·HEAL: Combines Kaolin/Pectin/Psyllium binders with Boswellia 5-LOX antispasmodic relief and 4,000 mg/L mucosal Zinc—100% effective alongside oral antibiotics.",
        "UAE Heat-Shielded Delivery: 15 ml & 30 ml calibrated oral syringes and air-tight 50 g aluminum barrier tubes prevent oil rancidity in hot GCC climates."
      ],
      evidenceCallout: "Palatability Engineering: Neutral, non-lingering flavor profile with zero artificial aromas, zero pork derivatives, and ultra-low 1.89% fat in Diasolve."
    }
  ],

  protocols: [
    {
      id: "feline-uri",
      title: "Feline URI & Herpesvirus (FHV-1 / FCV) Recovery",
      species: "Cats",
      clinicalGoal: "Block viral replication, protect feline urea cycle, clear nasal/ocular discharge, and restore appetite.",
      productIds: ["virulys", "asbrip-pets", "viusid-pets"],
      notes: "Virulys provides 500 mg L-Lysine + 50:1 Arginine buffer + Pelargonium; pair with VIUSID Pets in severe systemic viral flare-ups or ASBRIP Pets for dense mucopurulent congestion."
    },
    {
      id: "acute-diarrhea-abx",
      title: "Acute Feline/Canine Gastroenteritis + Antibiotic Co-Rx",
      species: "Cats & Dogs",
      clinicalGoal: "Bind enterotoxins during antibiotic therapy, relieve visceral spasm, and rebuild intestinal flora once antibiotics complete.",
      productIds: ["diasolve", "carminal-pets", "viusid-detox-pets"],
      notes: "Diasolve contains no live bacteria so metronidazole or amoxicillin will not inactivate it; add Carminal for gastritis/emesis and follow with Viusid Detox (12 probiotic strains) for microbiome recovery."
    },
    {
      id: "canine-parvo-distemper",
      title: "Canine Parvovirus / Distemper Intensive Support",
      species: "Dogs",
      clinicalGoal: "Antiviral immunomodulation, gastric mucosal protection, and respiratory viral recovery support.",
      productIds: ["viusid-pets", "carminal-pets", "asbrip-pets"],
      notes: "VIUSID Pets improved survival to 51.6% in nervous-stage Distemper and +34% faster recovery when paired with ASBRIP Pets for respiratory sequelae."
    },
    {
      id: "ringworm-pyoderma",
      title: "Ringworm (Dermatophytosis), Malassezia & Infected Wounds",
      species: "Cats & Dogs",
      clinicalGoal: "Biocontrol lysis of dermatophytes/yeasts, lipid barrier repair, and post-lesion coat regrowth.",
      productIds: ["ecosin", "pythie-pet-ointment", "blue-cap-pets-shampoo", "optiderma"],
      notes: "Proven in Dr. Fahi Asgari's community cat case (10–14 day recovery). Follow clearance with OptiDerma paste (Biotin + Hyaluronic Acid + Omega-3) for rapid hair regrowth."
    },
    {
      id: "hepatic-cardiac",
      title: "Hepatic Disease, Lipidosis & Detoxification",
      species: "Dogs & Cats",
      clinicalGoal: "Hepatocyte stabilization (Silymarin), triglyceride clearance (L-Carnitine), and Glutathione (GSH) restoration.",
      productIds: ["phytoaid", "viusid-detox-pets", "obex-pets"],
      notes: "PhytoAid is ideal for canine hepatopathy & biliary stasis (note veterinary monitoring/batch status for cats due to trace cinnamon). Combine with Viusid Detox for post-drug clearance."
    },
    {
      id: "urolithiasis",
      title: "Calcium Oxalate & Struvite Uroliths / Recurrent Cystitis",
      species: "Dogs & Cats",
      clinicalGoal: "Non-surgical calculi fragmentation, gentle diuresis, dysuria pain relief, and recurrence prophylaxis.",
      productIds: ["renalof-pets"],
      notes: "Administer Renalof Pets 1 ml/5 kg BID for 4–8 weeks while encouraging fresh water intake to support gentle diuresis and stone clearance."
    },
    {
      id: "ortho-osteo",
      title: "Osteoarthritis, Hip Dysplasia & Fracture Consolidation",
      species: "Dogs & Cats",
      clinicalGoal: "Steroid-free synovial analgesia, chondroprotection, and accelerated bone callus mineralization.",
      productIds: ["folrex-pets", "kalsis-pets"],
      notes: "Folrex Pets calms painful chronic joints without NSAID GI risk; Kalsis Pets accelerates orthopedic fracture healing (visible callus improvement from Day 10–21)."
    },
    {
      id: "falcon-performance",
      title: "Falconry Performance, Molting, Breeding & Immunity",
      species: "Avian & Falcons",
      clinicalGoal: "Antiviral and hepatoprotective stamina, heat stress resilience, breeding immunity, and molting recovery.",
      productIds: ["viusid-avis"],
      notes: "Administer 1–2 ml VIUSID avis once daily onto quail/food rations (or 1–2 ml/L water) to support immunity, liver detox, breeding vigor, and molting recovery."
    }
  ],

  clinicalCases: [
    {
      id: "pythie-case-asgari",
      title: "Field Clinical Case: Feline Dermatophytosis & Secondary Pyoderma",
      product: "Pythie Pet Veterinary Ointment",
      author: "Reported by Dr. Fahi Asgari (Field Veterinary Observation)",
      patient: "1-year-old intact male community cat",
      presentation: "Severe cervical pruritus, ulcerated alopecic lesions, and secondary bacterial growth—with poor catchability preventing strict daily clinic visits.",
      protocol: "Pythie Pet Veterinary Ointment (7–8 applications total) + Lime sulfur spray (3 applications) over ~10–14 days.",
      outcome: "Marked visual tissue healing, inflammation resolution, and dense hair regrowth within 10–14 days despite irregular application intervals.",
      beforeImg: "assets/cases/pythie_case_before.png",
      afterImg: "assets/cases/pythie_case_after.png"
    },
    {
      id: "viusid-distemper-study",
      title: "University Trial: Canine Distemper (Neurological Stage)",
      product: "VIUSID® Pets + ASBRIP® Pets",
      author: "Faculty of Veterinary Science & Animal Husbandry, UNAM Mexico",
      patient: "Client-owned dogs presenting with advanced viral / nervous-stage Canine Distemper",
      presentation: "Progressive pneumonia, pyrexia, anorexia, and neurological myoclonus/nervous signs typically carrying grave prognosis.",
      protocol: "VIUSID® Pets 1 ml/5 kg BID (and VIUSID® + ASBRIP® combination arm for respiratory cases).",
      outcome: "51.6% survival effectiveness in dogs that had already reached the neurological stage of viral infection, and +34% improved recovery rate when pairing ASBRIP® + VIUSID® vs. controls.",
      beforeImg: null,
      afterImg: null
    },
    {
      id: "bluecap-poodle-case",
      title: "Clinical Dermatology Case: Food Hypersensitivity Kerato-Seborrhea",
      product: "BLUE CAP® Pets Shampoo",
      author: "Catalysis Clinical Dermatology Case Report (Patient: Rihana, 9yo Poodle)",
      presentation: "Dry dorsal kerato-seborrheic disorder triggered by food hypersensitivity with severe pruritus, alopecia, erythema, and cutaneous pain to touch.",
      protocol: "BLUE CAP® Pets Shampoo therapeutic bath every 4 days.",
      outcome: "Day 3: Decreased alopecia, mild pruritus/erythema, complete disappearance of seborrhea. Day 24: 100% clinical resolution with healthy skin barrier & coat.",
      beforeImg: null,
      afterImg: null
    }
  ],

  products: [
    // ==================== BINDER PAGE 1: CATALYSIS CLINICAL CORE ====================
    {
      id: "viusid-pets",
      name: "VIUSID® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 1,
      portfolioScope: "binder",
      sku: "CAT-VIU-01",
      barcode: "8470001592804",
      category: "Antiviral · Immunomodulator · Hepatoprotector",
      systems: ["Immunity & Antiviral", "Hepatic & Detox"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C). Protect from direct light.",
      image: "assets/products/viusid-pets.webp",
      url: "https://vetsconcept.com/products/viusid-pets/",
      slogan: "Revive Immunity. Restore Vitality.",
      marketingMessage:
        "Broad-spectrum antiviral, immunomodulator, and hepatoprotective oral solution powered by Molecular Activation Technology (MAT). Blocks viral attachment at host lipid rafts, stimulates endogenous interferon, restores appetite, and has demonstrated 51.6% clinical survival even in neurological-stage Canine Distemper.",
      repHook:
        "Lead with UNAM's 51.6% survival data in neurological Canine Distemper & TLR-4/lipid-raft viral blockade. Pair with ASBRIP® Pets (+34% recovery boost) on Parvo, Distemper, FIV/FeLV, FIP, and neonatal/vaccination calls.",
      scientificTwist:
        "Activated Glycyrrhizinic acid reduces cholesterol concentration in host cell lipid rafts and inhibits TLR-4 translocation to lipid rafts, blocking viral entry and cytoplasmic replication of DNA & RNA viruses without impairing normal host cell viability.",
      mainIngredientsSummary: "Activated Glycyrrhizinic Acid, L-Arginine, Glucosamine, Malic Acid, Zinc & B-Complex.",
      fullComposition: [
        { name: "D-Glucosamine Sulfate", role: "Antiviral glycoprotein inhibitor & hepatoprotector", concentration: "3,000 mg / 150 ml (20 g/L)" },
        { name: "L-Arginine", role: "Nitric oxide donor, T-cell proliferation & urea cycle", concentration: "3,000 mg / 150 ml (20 g/L)" },
        { name: "Malic Acid", role: "Mitochondrial Krebs cycle & synergistic MAT cofactor", concentration: "3,000 mg / 150 ml (20 g/L)" },
        { name: "L-Glycine", role: "Cytoprotective amino acid & glutathione synthesis", concentration: "1,500 mg / 150 ml (10 g/L)" },
        { name: "Glycyrrhizinic Acid (Licorice extract)", role: "Lipid-raft viral entry blocker, IFN inducer & anti-inflammatory", concentration: "150 mg / 150 ml (1 g/L)" },
        { name: "Maltodextrin", role: "Energy carrier & MAT stabilizer", concentration: "150 mg / 150 ml" },
        { name: "Ascorbic Acid (Vitamin C)", role: "Hydro-soluble ROS scavenger & neutrophil booster", concentration: "90 mg / 150 ml" },
        { name: "Zinc Sulfate", role: "Thymic hormone cofactor & viral protease inhibitor", concentration: "22.5 mg / 150 ml" },
        { name: "Vitamins B5, B6, Folic Acid (B9), B12", role: "Hematopoiesis, appetite stimulation & cellular energy", concentration: "B5 9mg · B6 3mg · B9 0.3mg · B12 1.5µg" },
        { name: "Liver Flavor Base", role: "High-acceptance companion animal palatability", concentration: "600 mg / 150 ml" }
      ],
      analyticalConstituents: "Palatable oral solution. Available in 30 ml (cats/puppies) & 150 ml (canine/multi-pet).",
      indications: [
        "Viral infections (Canine Parvovirus, Canine Distemper, FIV, FeLV, FHV-1, FCV, Papillomatosis)",
        "Adjunctive therapy in protozoal/parasitic infections (Leishmaniosis, Ehrlichiosis, Babesia)",
        "Pre- and post-vaccination immunomodulation & maternal/neonatal immunity",
        "Chronic wasting diseases, anorexia, and hepatic dysfunction (stabilizes hepatocyte membranes)"
      ],
      mechanismOfAction: [
        "Blocks viral envelope attachment by depleting cholesterol in cell-membrane lipid rafts and inhibiting TLR-4 translocation.",
        "Inhibits viral protein synthesis and cytopathic replication inside host cytoplasm across enveloped & non-enveloped viruses.",
        "Elevates endogenous Interferon-γ, NK cell cytotoxicity, and reduced Glutathione (GSH) while calming oxidative cytokine storm.",
        "Hepatoprotective membrane stabilization prevents hepatocyte apoptosis and rapidly restores voluntary food intake."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID). Can be mixed with food or drinking water, or given directly.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "UNAM Faculty of Veterinary Science trial demonstrated 51.6% effectiveness in dogs with Canine Distemper already at the nervous stage. Co-administration with ASBRIP® Pets improved clinical recovery rate by +34% over controls.",
      clinicalSafetyNote: "Safe for neonates, pregnant/lactating females, and long-term chronic administration with no documented toxicity.",
      customNotes: ""
    },
    {
      id: "asbrip-pets",
      name: "ASBRIP® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 1,
      portfolioScope: "binder",
      sku: "CAT-ASB-02",
      barcode: "8470001592811",
      category: "Respiratory · Mucolytic · Bronchodilator",
      systems: ["Respiratory", "Immunity & Antiviral"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C). Shake lightly before use.",
      image: "assets/products/asbrip-pets.webp",
      url: "https://vetsconcept.com/products/asbrip-pets/",
      slogan: "Clear Airways. Reduce Infection.",
      marketingMessage:
        "Fast-acting MAT respiratory solution combining Eucalyptus and Mint essential oils with activated Ascorbic, Malic, and Fumaric acids. Delivers simultaneous respiratory antisepsis, mucolytic expectoration, and smooth bronchodilation in Kennel Cough, feline URI, bronchitis, and pneumonia—boosting recovery by +34% alongside VIUSID® Pets.",
      repHook:
        "Position as the non-sedating airway opener for CIRDC (Kennel Cough) & brachycephalic rhinitis. Always co-detail ASBRIP® + VIUSID® for infectious respiratory outbreaks (+34% recovery data).",
      scientificTwist:
        "Synergistic coupling of volatile airway terpenes (1,8-cineole from Eucalyptus & menthol) with MAT-activated organic acids lowers mucus viscosity, restores ciliary beat clearance, and quenches neutrophil ROS inside inflamed bronchi.",
      mainIngredientsSummary: "Activated Eucalyptus Oil, Mint (Mentha), Ascorbic Acid (Vit C), Malic Acid.",
      fullComposition: [
        { name: "Malic Acid", role: "Mucolytic acidifier & cellular energy donor", concentration: "3,000 mg / 150 ml (20 g/L)" },
        { name: "Fumaric Acid", role: "Antimicrobial & mucosal epithelial protectant", concentration: "1,500 mg / 150 ml (10 g/L)" },
        { name: "Ascorbic Acid (Vitamin C)", role: "Pulmonary antioxidant & capillary integrity", concentration: "300 mg / 150 ml (2 g/L)" },
        { name: "Eucalyptus globulus Oil", role: "Expectorant, secretolytic & airway antiseptic", concentration: "150 mg / 150 ml (1 g/L)" },
        { name: "Mint Oil (Mentha piperita)", role: "Cooling bronchodilator, antitussive & airway soothing", concentration: "90 mg / 150 ml (0.6 g/L)" },
        { name: "Liver Flavor & Purified Excipients", role: "Palatable veterinary vehicle", concentration: "600 mg / 150 ml" }
      ],
      analyticalConstituents: "Oral liquid solution in 30 ml & 150 ml presentations.",
      indications: [
        "Canine Infectious Respiratory Disease Complex (CIRDC / Kennel Cough / Bordetella tracheobronchitis)",
        "Feline Viral Rhinotracheitis, chronic rhinitis, pharyngitis, and laryngitis",
        "Productive or dry honking cough, wheezing, and airway mucus plugging",
        "Supportive adjunct during bacterial/aspiration pneumonia and brachycephalic airway inflammation"
      ],
      mechanismOfAction: [
        "Breaks disulfide mucopolysaccharide bonds in thick bronchial mucus to accelerate mucociliary expectoration.",
        "Eucalyptus 1,8-cineole and Menthol exert direct antiseptic action against URT bacteria while relaxing bronchial smooth muscle.",
        "Activated Vitamin C & Malic Acid suppress pulmonary cytokines (IL-1β, TNF-α) and shield alveolar epithelium from oxidative stress."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID).",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Canine Distemper comparative field trial showed ASBRIP® + VIUSID® improved recovery rates by +34% compared with untreated control groups.",
      clinicalSafetyNote: "Safe across puppies, kittens, and brachycephalic breeds alongside antibiotics (Doxycycline, Amoxicillin-Clavulanate).",
      customNotes: ""
    },
    {
      id: "viusid-detox-pets",
      name: "VIUSID® Pets DETOX",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 1,
      portfolioScope: "binder",
      sku: "CAT-VDTX-03",
      barcode: "8470001592828",
      category: "Hepatorenal Detox · Synbiotic · Gut Restoration",
      systems: ["GI & Enteric", "Hepatic & Detox", "Immunity & Antiviral", "Renal & Urinary"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/viusid-pets-detox-effect.webp",
      url: "https://vetsconcept.com/products/viusid-pets-detox-effect/",
      slogan: "Detox. Restore. Strengthen.",
      marketingMessage:
        "Dual-action systemic detoxification and microbiome restoration solution combining MAT-activated VIUSID® antioxidants (Arginine, Glucosamine, Malic Acid, Zinc, Vit C & B12) with Prebiotics and 12 live Probiotic strains. Drains metabolic toxins from the liver, kidneys, and gut while rapidly rebuilding intestinal flora after antibiotics, NSAIDs, or chemotherapy.",
      repHook:
        "Position for EVERY patient finishing an antibiotic, dewormer, steroid, or NSAID course—and chronic dull coat, lethargy, or toxin-burden cases needing triple liver-kidney-gut drainage.",
      scientificTwist:
        "Uniquely bridges the gut–liver–kidney axis: 12 multi-genus probiotic strains reduce gut-derived uremic toxins and endotoxins while MAT-activated Glucosamine & Arginine support hepatic phase II conjugation and renal urea clearance.",
      mainIngredientsSummary: "Prebiotic Base + 12 Probiotic Strains, Activated Arginine, Glucosamine & Malic Acid.",
      fullComposition: [
        { name: "12 Live Probiotic Strains", role: "Enterococcus faecium, Pediococcus pentosaceus, L. plantarum, L. fermentum, L. casei, L. paracasei, etc. restore eubiosis", concentration: "Multi-strain active consortium" },
        { name: "Prebiotic Fibers", role: "Promote selective implantation & SCFA production by beneficial flora", concentration: "Prebiotic base" },
        { name: "L-Arginine (Activated)", role: "Lowers blood ammonia/urea & boosts GALT mucosal immunity", concentration: "Activated amino complex" },
        { name: "Glucosamine & Malic Acid", role: "Hepatoprotective membrane defense & metabolic acidifier", concentration: "Activated MAT core" },
        { name: "Zinc Sulfate, Vitamin C & Vitamin B12", role: "Enterocyte brush-border regeneration & hematinic vitality", concentration: "Trace antioxidant complex" }
      ],
      analyticalConstituents: "Once-daily oral liquid solution (30 ml & 150 ml).",
      indications: [
        "Post-antibiotic, post-NSAID, post-corticosteroid, or post-chemotherapy microbiota & organ recovery",
        "Chronic diarrhea, constipation, bloating, flatulence, and stress-induced colitis (travel, weaning, boarding)",
        "Hepatorenal toxin burden, elevated liver enzymes, dull coat, and chronic fatigue",
        "Heavy dietary, environmental, or metabolic waste accumulation in senior pets"
      ],
      mechanismOfAction: [
        "Prebiotics selectively nourish the 12 probiotic strains to competitively exclude enteric pathogens and seal tight junctions (70% of immunity lives in GALT).",
        "MAT-activated Glucosamine & antioxidants prevent lipid peroxidation in hepatocytes and renal tubular cells.",
        "Reduces absorption of gut-generated ammonia, indoxyl sulfate, and metabolic toxins."
      ],
      dosingText: "1 ml per 5 kg body weight ONCE daily (SID).",
      dosingCalc: { type: "per_kg_sid", ratePerKg: 0.2, freqPerDay: 1, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Formulated per Catalysis veterinary protocols targeting combined hepatic, renal, and intestinal drainage in chronically medicated or toxin-exposed pets.",
      clinicalSafetyNote: "Give at least 2 hours apart from bactericidal oral antibiotics during active antimicrobial therapy, or immediately upon finishing antibiotics.",
      customNotes: ""
    },
    {
      id: "viusid-avis",
      name: "VIUSID® avis",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 1,
      portfolioScope: "binder",
      sku: "CAT-VAV-04",
      barcode: "8470001592835",
      category: "Avian & Falconry · Antiviral · Hepatoprotector",
      systems: ["Immunity & Antiviral", "Hepatic & Detox"],
      species: ["Avian & Falcons"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dropper/syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/viusid-avis.webp",
      url: "https://vetsconcept.com/products/viusid-avis/",
      slogan: "For Birds with High Energy Needs — Stronger · Higher · Faster.",
      marketingMessage:
        "Specialized avian & falconry MAT immunomodulator and hepatoprotector engineered for hunting falcons, racing pigeons, parrots, and breeding birds. Prevents viral stress, stabilizes avian hepatocyte membranes against mycotoxins/medications, and boosts fertility, eggshell quality, hatchability, and chick survival.",
      repHook:
        "Essential staple for UAE falcon hospitals and breeders: highlight pre-hunting stamina, viral defense (Adenovirus, Pox, Herpes, PMV), liver rescue after azole/anti-protozoal courses, and chick survival.",
      scientificTwist:
        "Tailored for the unique avian immune architecture (Bursa of Fabricius & Harderian gland IgY response), counteracting extreme flight oxidative stress and mycotoxin hepatotoxicity.",
      mainIngredientsSummary: "Activated Glycyrrhizinic Acid, L-Arginine, Glucosamine, Malic Acid, Zinc & Vitamins.",
      fullComposition: [
        { name: "Glucosamine Sulfate", role: "Viral attachment inhibition & hepatic cell membrane stabilization", concentration: "2,000 mg / 100 ml" },
        { name: "L-Arginine", role: "Critical avian amino acid for muscle stamina & immune defense", concentration: "2,000 mg / 100 ml" },
        { name: "Malic Acid", role: "High-energy Krebs cycle fuel for flight musculature", concentration: "2,000 mg / 100 ml" },
        { name: "Glycine", role: "Feather & uric-acid detoxification cofactor", concentration: "1,000 mg / 100 ml" },
        { name: "Monoammonium Glycyrrhizinate", role: "Antiviral, interferon modulator & liver regenerator", concentration: "100 mg / 100 ml" },
        { name: "Ascorbic Acid (Vitamin C)", role: "Heat & exertion oxidative stress neutralizer", concentration: "60 mg / 100 ml" },
        { name: "Zinc Sulfate, B5, B6, Folic Acid, B12", role: "Plumage quality, fertility, embryo viability & hematopoiesis", concentration: "Zn 15mg · B5 6mg · B6 2mg · B9 200µg · B12 1µg" }
      ],
      analyticalConstituents: "Avian complementary liquid feed (30 ml & 150 ml).",
      indications: [
        "Hunting falcons & racing birds: flight endurance, stress adaptation, pre-/post-training recovery",
        "Avian viral & fungal co-support (Adenovirus, Circovirus, Poxvirus, Herpesvirus, Aspergillosis adjunct)",
        "Avian hepatopathy, fatty liver, and drug/mycotoxin liver detoxification",
        "Breeding pairs: improved fertility, eggshell thickness, reduced embryonic mortality & higher chick birth weight"
      ],
      mechanismOfAction: [
        "Blocks viral receptor binding and inhibits cytoplasmic viral replication in avian macrophages and mucosal cells.",
        "Protects avian hepatocytes from lipid peroxidation during intense hunting metabolism or antifungal (voriconazole/itraconazole) treatment.",
        "Elevates avian antioxidant reserves to lower chick mortality and strengthen early immunocompetence."
      ],
      dosingText: "Falcons & Cage Birds: Add 1–2 ml directly onto food once daily (or dilute 1–2 ml per liter of clean drinking water daily).",
      dosingCalc: { type: "avian", fixedDose: 1.5, freqPerDay: 1, unit: "ml", fixedNote: "1–2 ml onto quail/food ration once daily (or 1–2 ml/L water for aviaries)." },
      clinicalEvidence:
        "Validated in catalysis avian trials showing improved feed conversion, lowered embryonic & early chick mortality, stronger eggshells, and accelerated hepatic recovery in high-performance birds.",
      clinicalSafetyNote: "100% hormone- and doping-free natural formulation safe year-round including breeding and molting seasons.",
      customNotes: ""
    },
    {
      id: "renalof-pets",
      name: "RENALOF® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 1,
      portfolioScope: "binder",
      sku: "CAT-REN-05",
      barcode: "8470001592842",
      category: "Urolithiasis · Recurrent Cystitis · Diuretic",
      systems: ["Renal & Urinary"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/renalof-pets.webp",
      url: "https://vetsconcept.com/products/renalof-pets/",
      slogan: "Clear the Stones. Block Recurrence.",
      marketingMessage:
        "MAT-activated Agropyron repens (Couch Grass) extract engineered to soften, fragment, and flush both Calcium Oxalate and Struvite uroliths within weeks—turning recurrent FLUTD, dysuria, and post-catheterization patients into pain-free urinary flow while preventing stone recurrence.",
      repHook:
        "Highlight its unmatched efficacy on Calcium Oxalate stones (which prescription diets alone cannot dissolve!), gentle non-potassium-depleting diuresis, rapid dysuria relief, and post-cystotomy recurrence prevention.",
      scientificTwist:
        "Standard urinary acidifiers fail against Calcium Oxalate and risk acidosis; MAT-activated Agropyrene, Triticin, Mannitol, and Inositol disrupt stone crystal matrices cleanly regardless of stone type while soothing ureteral spasm.",
      mainIngredientsSummary: "Activated Agropyron repens (Couch Grass Extract: Triticin, Mannitol, Inositol, Salicylic Acid).",
      fullComposition: [
        { name: "Agropyron repens (Activated Couch Grass Extract)", role: "Disintegrates calcium oxalate & struvite micro-crystals; soft urinary diuretic", concentration: "Primary MAT extract (180 mg/L active eq.)" },
        { name: "Triticin (Potassium Salt) & Mannitol", role: "Osmotic diuresis increasing urine volume & flushing urinary sludge", concentration: "Active phytocomplex" },
        { name: "Inositol & Organic Silica", role: "Prevents crystal aggregation & supports urothelial GAG lining", concentration: "Antilithiasic cofactors" },
        { name: "Natural Salicylic Acid Fraction", role: "Relieves lumbar pain syndrome, urethral spasm & dysuria", concentration: "Trace botanical fraction" },
        { name: "D-Glucosamine & Liver Flavor", role: "Bladder wall glycosaminoglycan barrier & feline/canine acceptance", concentration: "Supportive matrix" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Disintegration and flushing of Calcium Oxalate, Struvite, and mixed renal/vesical uroliths",
        "Feline Lower Urinary Tract Disease (FLUTD), idiopathic/recurrent cystitis, and urethral plug prevention",
        "Lumbar renal pain syndrome, stranguria, and hematuria relief",
        "Post-cystotomy / post-ureteral catheterization prophylactic protocol to block stone reformation"
      ],
      mechanismOfAction: [
        "Breaks down crystal binding matrices of calcium oxalate and magnesium ammonium phosphate (struvite) stones into passable sand.",
        "Provides gentle osmotic diuresis (Mannitol/Triticin) to dilute urinary supersaturation and wash out debris without electrolyte depletion.",
        "Calms urothelial inflammation and sphincter spasm, rapidly relieving dysuria and post-obstructive soreness."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID). Typical course: 4–8 weeks (ultrasound check) or chronic prophylaxis.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Veterinary clinical reports document measurable reduction in stone diameter and complete clearance of small calcium oxalate & struvite calculi within 2–8 weeks of twice-daily MAT therapy.",
      clinicalSafetyNote: "Monitor obstructive patients initially to ensure urethral patency before diuretic flushing.",
      customNotes: ""
    },
    {
      id: "carminal-pets",
      name: "CARMINAL® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 1,
      portfolioScope: "binder",
      sku: "CAT-CAR-06",
      barcode: "8470001592859",
      category: "Gastrointestinal · Anti-Ulcer · Anti-Reflux",
      systems: ["GI & Enteric"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/carminal-pets.webp",
      url: "https://vetsconcept.com/products/carminal-pets/",
      slogan: "Soothe the Gut. Heal from Within.",
      marketingMessage:
        "Comprehensive gastro-esophageal mucosal repair and pro-digestive oral solution combining MAT-activated Aloe Vera, Fennel, L-Glutamine, L-Carnosine, Glycyrrhizinic Acid, and Zinc. Rapidly stops acid reflux, gastritis, vomiting, bloating, and painful colic while actively healing gastric and duodenal ulcers without chronic PPI rebound.",
      repHook:
        "Position as the mucosal healer alongside or after omeprazole/NSAIDs—stops bilious morning vomiting, GERD, post-parvo enterocyte sloughing, and gas colic.",
      scientificTwist:
        "Unites Zinc + L-Carnosine mucosal adherence + L-Glutamine enterocyte fuel + Activated Aloe Vera mucopolysaccharides to reconstruct gastric tight junctions rather than merely masking acidity.",
      mainIngredientsSummary: "Activated Aloe Vera, Fennel, L-Glutamine, L-Carnosine, Glycyrrhizinic Acid & Zinc.",
      fullComposition: [
        { name: "Aloe vera (Activated Dry Extract)", role: "Soothing mucilage film protecting gastric mucosa & healing ulcers", concentration: "Activated botanical core" },
        { name: "L-Glutamine", role: "Primary metabolic fuel for enterocyte proliferation & villous repair", concentration: "Amino repair agent" },
        { name: "L-Carnosine + Zinc Sulfate", role: "Synergistic mucosal stabilizer accelerating peptic ulcer epithelialization", concentration: "Zn-Carnosine axis" },
        { name: "Glycyrrhizinic Acid (Deglycyrrhizinated action)", role: "Stimulates endogenous gastric prostaglandin/mucus defense", concentration: "Activated licorice fraction" },
        { name: "Foeniculum vulgare (Fennel Extract)", role: "Carminative antispasmodic eliminating gas, bloating & colic", concentration: "Botanical antispasmodic" },
        { name: "B-Complex (Vitamins B1, B2, B6)", role: "Restores digestive enzyme cofactor activity & appetite", concentration: "B-vitamin support" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Acute and chronic gastritis, gastroesophageal acid reflux (GERD), and peptic/NSAID-induced ulcers",
        "Abdominal distension, flatulence, intestinal colic, and GI dysmotility",
        "Adjunctive therapy for vomiting, diarrhea, Helicobacter gastritis, and post-Parvovirus mucosal recovery",
        "Safe alternative or taper partner to prolonged proton-pump inhibitors (Omeprazole)"
      ],
      mechanismOfAction: [
        "Coats inflamed gastric and esophageal epithelia with soothing Aloe polysaccharides and increases protective mucus bicarbonate barrier.",
        "Fuels crypt-cell mitosis (L-Glutamine) and stabilizes injured ulcer beds (L-Carnosine + Zinc).",
        "Relaxes smooth-muscle GI spasms and expels trapped luminal gas via Fennel anethole terpenoids."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID), ideally 15–30 minutes before meals.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Widely adopted in UAE veterinary clinics as first-line gastroprotection during NSAID/corticosteroid therapy and recovery from hemorrhagic gastroenteritis.",
      clinicalSafetyNote: "Compatible with antiemetics (Maropitant) and gastroprotectants; zero systemic acid-rebound side effects.",
      customNotes: ""
    },

    // ==================== BINDER PAGE 2: CATALYSIS SPECIALTY & DERMATOLOGY ====================
    {
      id: "ocoxin-pets",
      name: "OCOXIN® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 2,
      portfolioScope: "binder",
      sku: "CAT-OCO-07",
      barcode: "8470001592866",
      category: "Veterinary Oncology · Anti-Cachexia",
      systems: ["Oncology", "Immunity & Antiviral"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/ocoxin-pets.webp",
      url: "https://vetsconcept.com/products/ocoxin-pets/",
      slogan: "Complementary Cancer Therapy — Reduces Cachexia & Prevents Weight Loss.",
      marketingMessage:
        "MAT-activated oncological support formula built on Green Tea Epigallocatechin-3-gallate (EGCG), Glycyrrhizinic Acid, Cinnamon, Arginine, Cysteine, and targeted trace elements. Downregulates TNF-α / NF-κB cachexia pathways, inhibits VEGF tumor angiogenesis and MMP metastasis, boosts chemotherapy tolerance, and preserves patient body weight and quality of life.",
      repHook:
        "Focus on quality of life, chemo-tolerance, and preventing cancer cachexia (which kills many oncology patients faster than the tumor mass). Great surgical adjunct before & after tumor excision.",
      scientificTwist:
        "Published oncology research shows MAT-activated EGCG + Glycyrrhizinic Acid disrupts multiple hallmarks of malignancy—suppressing NF-κB pro-survival signaling, VEGF blood-vessel sprouting, and Ephrin-A1 cell migration simultaneously.",
      mainIngredientsSummary: "Activated Green Tea Extract (EGCG), Glycyrrhizinic Acid, L-Arginine, Glucosamine & Cinnamon.",
      fullComposition: [
        { name: "Glucosamine Sulfate & Glycine", role: "Matrix metalloproteinase (MMP) modulation & tissue stability", concentration: "3,000 mg each / 150 ml" },
        { name: "Malic Acid", role: "Antioxidant cofactor & cellular bioenergetics", concentration: "1,800 mg / 150 ml" },
        { name: "L-Arginine & L-Cysteine", role: "Glutathione restoration & anti-cachexia muscle preservation", concentration: "960 mg & 306 mg / 150 ml" },
        { name: "Green Tea Extract (EGCG)", role: "Potent anti-angiogenic (VEGF↓), NF-κB & TNF-α inhibitor", concentration: "37.5 mg / 150 ml" },
        { name: "Cinnamomum verum (Cinnamon) Extract", role: "Insulin sensitizer & tumor glucose uptake modulator", concentration: "4.5 mg / 150 ml" },
        { name: "Vitamins C, B5, B6, Folic Acid, B12 + Zn + Mn", role: "Shields healthy cells from chemotherapy/radiation oxidative toxicity", concentration: "Activated cofactor complex" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Complementary therapy alongside chemotherapy, radiotherapy, and metronomic oncology protocols",
        "Pre- and post-oncological surgery to limit metastatic seeding & speed wound recovery",
        "Cancer-associated cachexia, muscle wasting, anorexia, and chemotherapy-induced lethargy",
        "Benign/inoperable tumors (mammary tumors, lymphoma, mast cell tumor, osteosarcoma, hemangiosarcoma support)"
      ],
      mechanismOfAction: [
        "Blocks TNF-α receptor activation and prevents NF-κB nuclear translocation, suppressing pro-tumor survival & cachexia genes.",
        "Downregulates Vascular Endothelial Growth Factor (VEGF) and Ephrin-A1 pathways to restrict tumor neo-angiogenesis and invasion.",
        "Protects non-neoplastic hepatocytes, myocardium, and bone marrow from chemotherapy free-radical toxicity."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID).",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "EGCG + OCOXIN® oncology formulation supported by multiple peer-reviewed veterinary & experimental cancer research publications showing improved body-weight maintenance, prolonged remission comfort, and reduced chemotherapy side effects.",
      clinicalSafetyNote: "Compatible with standard veterinary chemotherapy and NSAID (e.g., Piroxicam/Meloxicam) protocols.",
      customNotes: ""
    },
    {
      id: "kalsis-pets",
      name: "KALSIS® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 2,
      portfolioScope: "binder",
      sku: "CAT-KAL-08",
      barcode: "8470001592873",
      category: "Orthopedic · Osteogenesis · Bone Healing",
      systems: ["Orthopedic & Bone"],
      species: ["Dogs", "Cats", "Avian & Falcons"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/kalsis-pets.webp",
      url: "https://vetsconcept.com/products/kalsis-pets/",
      slogan: "Promotes Bone Healing and Decreases Bone Loss.",
      marketingMessage:
        "MAT-activated osteogenic bioregulator combining Lactobacillus acidophilus, Selenium, Calcium, Magnesium, and Vitamins C & E. Neutralizes bone-tissue oxidative stress, suppresses osteoclast resorption, and accelerates post-fracture & orthopedic surgical callus consolidation—with radiographic density improvements visible within 10–21 days.",
      repHook:
        "Pitch directly to orthopedic surgeons & trauma clinics: cuts non-union/delayed-union risk after fracture plating, FHO, TPLO, and juvenile metabolic bone disease (NSHP).",
      scientificTwist:
        "Excess ROS at fracture sites activates RANKL-driven osteoclasts that resorb bone. KALSIS® is NOT a crude chalk pill—it uses MAT-activated Selenium & probiotic metabolites to fix dietary calcium into the collagen matrix and swing remodeling toward osteoblasts.",
      mainIngredientsSummary: "Activated Lactobacillus acidophilus, Selenium, Calcium Chloride, Magnesium, Vit C & E.",
      fullComposition: [
        { name: "Calcium Chloride & Magnesium Chloride", role: "Highly soluble ionized bone mineral building blocks (2:1 balance)", concentration: "1,500 mg & 750 mg / 150 ml" },
        { name: "Lactobacillus acidophilus (MAT-Activated)", role: "Enhances intestinal paracellular Ca2+ uptake & osteo-immune signaling", concentration: "Activated probiotic fraction" },
        { name: "Oat & Wheat Bran Prebiotic Fibers", role: "Colonic SCFA generation lowering pH to solubilize minerals", concentration: "Fiber matrix" },
        { name: "Selenium & Ascorbic Acid (Vit C)", role: "Glutathione peroxidase defense in osteocytes + collagen hydroxylation", concentration: "3.3 mg Se & 90 mg Vit C / 150 ml" },
        { name: "Vitamin E & Citric Acid", role: "Osteoblast membrane defense & ionized mineral chelation", concentration: "30 mg Vit E & 300 mg Citric Acid / 150 ml" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Traumatic long-bone, pelvic, and vertebral fractures (post-ORIF / external fixation callus acceleration)",
        "Post-orthopedic surgery recovery (TPLO, MPL, FHO, spinal decompression)",
        "Osteopenia, senile osteoporosis, nutritional secondary hyperparathyroidism (NSHP), and rickets",
        "Fast-growing giant-breed puppies, lactating queens/bitches, and avian/falcon keel & wing fractures"
      ],
      mechanismOfAction: [
        "Stimulates osteoblast differentiation and Type I collagen matrix deposition at fracture gaps.",
        "Inhibits proinflammatory cytokines (IL-1, IL-6, TNF-α) and RANKL osteoclastogenesis to halt bone demineralization.",
        "Elevates localized Calcium fixation—radiographic improvements frequently observed after Day 10 and full consolidation by Week 3."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID).",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Catalysis clinical orthopedic monitoring shows measurable increases in radiographic bone density as early as Day 10 and accelerated progressive fracture healing within 3 weeks.",
      clinicalSafetyNote: "Does not cause soft-tissue calcification or urinary stone formation because minerals are biologically directed rather than megadosed.",
      customNotes: ""
    },
    {
      id: "folrex-pets",
      name: "FOLREX® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 2,
      portfolioScope: "binder",
      sku: "CAT-FOL-09",
      barcode: "8470001592880",
      category: "Orthopedic · Analgesic · Chondroprotector",
      systems: ["Orthopedic & Bone"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/folrex-pets.webp",
      url: "https://vetsconcept.com/products/folrex-pets/",
      slogan: "Restoring Mobility. Steroid-Free Joint Protection.",
      marketingMessage:
        "Steroid-free, GI- and renal-safe joint analgesic and chondroprotector combining MAT-activated Folic Acid, Chitin Hydrolysate (Chitosan), L-Arginine, and L-Cysteine. Suppresses synovial IL-1β, TNF-α, COX-2, and cartilage-degrading MMPs while stimulating hyaline cartilage regeneration—ideal for lifelong arthritis and feline DJD where chronic NSAIDs carry renal/gastric risk.",
      repHook:
        "The safe lifelong mobility partner for senior arthritic dogs & cats that cannot tolerate chronic Meloxicam/prednisolone—reduces synovitis AND regenerates cartilage without gastric ulcers.",
      scientificTwist:
        "MAT-activated Folic Acid exhibits potent anti-inflammatory modulation of synovial macrophages alongside Chitin Hydrolysate chondrocytes stimulation—delivering true symptom relief plus disease-modifying cartilage protection.",
      mainIngredientsSummary: "Activated Folic Acid, Chitin Hydrolysate (Chitosan), Glucosamine, L-Arginine & L-Cysteine.",
      fullComposition: [
        { name: "Chitin Hydrolysate (Chitosan)", role: "Direct chondroprotective precursor stimulating proteoglycan & GAG synthesis", concentration: "2,700 mg / 150 ml (18 g/L)" },
        { name: "L-Arginine", role: "Improves peri-articular microvascular perfusion & tissue healing", concentration: "1,050 mg / 150 ml (7 g/L)" },
        { name: "L-Cysteine", role: "Sulfur donor for articular collagen cross-linking & GSH defense", concentration: "525 mg / 150 ml (3.5 g/L)" },
        { name: "Folic Acid (MAT-Activated Vit B9)", role: "Inhibits synovial pro-inflammatory cascade & homocysteine joint stress", concentration: "99 mg / 150 ml" },
        { name: "Maltodextrin & Liver Flavor", role: "Stabilizer and high-acceptance flavor vehicle", concentration: "Excipient base" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Canine & feline osteoarthritis (OA) and degenerative joint disease (DJD)",
        "Hip dysplasia, elbow dysplasia, cruciate ligament injury, and intervertebral disc discomfort",
        "Rheumatoid / immune-mediated synovitis and post-orthopedic surgical pain relief",
        "Senior mobility maintenance in patients with CKD or sensitive GI tracts"
      ],
      mechanismOfAction: [
        "Downregulates synovial IL-1β, TNF-α, COX-2, and destructive Matrix Metalloproteinases (MMPs) to halt cartilage erosion.",
        "Supplies bio-activated Chitin Hydrolysate & sulfur amino acids to restore synovial fluid viscosity and hyaline cartilage thickness.",
        "Eliminates joint stiffness and improves limb weight-bearing without gastric mucosal ischemia or renal prostaglandin blockade."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID). Typical course: 4–6 weeks, safe for continuous chronic use.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Field clinical evaluations demonstrate marked reductions in lameness score, joint swelling, and morning stiffness within 2–4 weeks without GI or renal adverse events.",
      clinicalSafetyNote: "100% steroid- and NSAID-free; safe to co-administer short-term during acute flare NSAID tapers.",
      customNotes: ""
    },
    {
      id: "obex-pets",
      name: "OBEX® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 2,
      portfolioScope: "binder",
      sku: "CAT-OBX-10",
      barcode: "8470001592897",
      category: "Weight Management · Lipid Metabolism",
      systems: ["Metabolic, Obesity & Diabetes", "Hepatic & Detox"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/obex-pets.webp",
      url: "https://vetsconcept.com/products/obex-pets/",
      slogan: "Controls Appetite & Regulates Lipid Metabolism.",
      marketingMessage:
        "Multimodal weight-control and hepatic lipid-clearing oral solution featuring activated Slimaluma® (Caralluma fimbriata), Acai Berry, Phaseolamine, L-Carnitine, Inulin, and Choline. Suppresses central begging/appetite, blocks starch digestion by alpha-amylase inhibition, activates brown adipose thermogenesis, and prevents post-neuter fat gain and hepatic steatosis.",
      repHook:
        "Every spayed/neutered indoor UAE cat & dog is at risk of obesity, diabetes, and hepatic lipidosis. OBEX® solves begging behavior (Slimaluma) while burning hepatic & visceral fat safely.",
      scientificTwist:
        "Targets 4 obesity pathways at once: hypothalamic satiety (Slimaluma®), intestinal starch blockade (Phaseolamine + Inulin), mitochondrial fatty-acid beta-oxidation (L-Carnitine + Choline), and adipose browning thermogenesis (Acai polyphenols).",
      mainIngredientsSummary: "Activated Slimaluma® (Caralluma), Acai Berry, Phaseolamine, Inulin, L-Carnitine & Choline.",
      fullComposition: [
        { name: "Acai Berry (Euterpe oleracea) Extract", role: "Activates thermogenesis & reduces adipocyte lipid vesicles", concentration: "3,750 mg / 150 ml (25 g/L)" },
        { name: "Inulin Prebiotic Fiber", role: "GLP-1 satiety hormone stimulation & firmer stools without diarrhea", concentration: "3,000 mg / 150 ml (20 g/L)" },
        { name: "Slimaluma® (Caralluma fimbriata)", role: "Modulates hypothalamic appetite center to curb food begging", concentration: "750 mg / 150 ml (5 g/L)" },
        { name: "Phaseolamine (Phaseolus vulgaris)", role: "Alpha-amylase inhibitor reducing dietary carbohydrate absorption", concentration: "600 mg / 150 ml (4 g/L)" },
        { name: "L-Carnitine", role: "Transports long-chain fatty acids into mitochondria for beta-oxidation", concentration: "375 mg / 150 ml (2.5 g/L)" },
        { name: "Choline Chloride + Inositol + Arginine + Methionine", role: "Lipotropic hepatoprotectors mobilizing liver triglycerides", concentration: "300 mg · 300 mg · 300 mg · 150 mg / 150 ml" },
        { name: "Zinc, Vit B5, B6 & Folic Acid", role: "Neurotransmitter & insulin cofactor balance", concentration: "Trace vitamin blend" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Canine & feline overweight/obesity and owner-reported excessive begging during weight-loss diets",
        "Weight-gain prevention after castration / spaying (neutered indoor pets)",
        "Hepatic lipidosis (fatty liver) prevention and hyperlipidemia / elevated triglycerides",
        "Metabolic syndrome adjunct alongside calorie-controlled diets and moderate exercise"
      ],
      mechanismOfAction: [
        "Inhibits differentiation of pre-adipocytes into mature fat cells and depletes intracytoplasmic lipid droplets.",
        "Enhances mitochondrial fatty-acid oxidation (L-Carnitine) and prevents hepatic fat trapping (Choline + Methionine).",
        "Curbs satiety-receptor hunger signals (Caralluma + Choline/Inositol) while gently favoring renal diuresis."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID). Best results alongside balanced portion control.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Demonstrated effective reduction of total adipose accumulation in castrated/spayed companion animals while supporting mood, satiety, and hepatic lipid clearance.",
      clinicalSafetyNote: "Gradual, metabolically safe fat mobilization prevents starvation ketosis or muscle catabolism.",
      customNotes: ""
    },
    {
      id: "kardioli-pets",
      name: "KARDIOLI® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 2,
      portfolioScope: "binder",
      sku: "CAT-KAR-11",
      barcode: "8470001592903",
      category: "Cardiology · Myocardial Bioenergetics",
      systems: ["Cardiology"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/kardioli-pets.webp",
      url: "https://vetsconcept.com/products/kardioli-pets/",
      slogan: "For Heart Disorders — Recover Pets' Quality of Life.",
      marketingMessage:
        "MAT-activated cardiovascular bioenergetics and myocardial antioxidant solution uniting Creatine, Taurine, L-Carnitine, Alpha Lipoic Acid, Acai Berry, Magnesium, and B-Complex. Replenishes failing cardiomyocyte ATP reserves, lowers myocardial fibrosis/hypertension, and restores electrolyte balance alongside Pimobendan & Furosemide.",
      repHook:
        "Every DCM, MMVD, HCM, or diuretic-treated heart patient suffers cellular ATP starvation & Taurine/Mg loss. KARDIOLI® fuels the tired heart muscle directly and cuts arrhythmia/fatigue risk.",
      scientificTwist:
        "Combines the three essential myocardial ATP engines—Creatine (phosphocreatine buffer), L-Carnitine (long-chain fatty acid mitochondrial fuel, >60% of cardiac energy), and Taurine (sarcomere calcium handling)—with MAT antioxidants.",
      mainIngredientsSummary: "Activated Creatine, Taurine, L-Carnitine, Alpha Lipoic Acid, Acai Berry, Magnesium & B-Complex.",
      fullComposition: [
        { name: "Creatine Monohydrate", role: "Myocardial phosphocreatine ATP shuttle boosting contractility", concentration: "3,000 mg / 150 ml (20 g/L)" },
        { name: "L-Carnitine", role: "Primary cardiac fatty-acid mitochondrial transporter (DCM therapy)", concentration: "1,800 mg / 150 ml (12 g/L)" },
        { name: "Taurine", role: "Essential feline/canine myocardial osmolyte & Ca2+ regulator", concentration: "1,500 mg / 150 ml (10 g/L)" },
        { name: "Acai Berry, Dill, Celery & Dandelion Extracts", role: "Natural vasodilatory, antihypertensive & potassium-sparing support", concentration: "750 mg Acai + botanicals / 150 ml" },
        { name: "Magnesium Chloride / Lactate", role: "Anti-arrhythmic stabilization & furosemide-loss replacement", concentration: "300 mg / 150 ml" },
        { name: "Alpha Lipoic Acid (ALA)", role: "Universal amphiphilic mitochondrial ROS neutralizer", concentration: "150 mg / 150 ml" },
        { name: "Zinc, Chromium, Biotin & Full B-Complex", role: "Endothelial nitric oxide, glucose utilization & coenzyme energy", concentration: "Cofactor complex" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Congestive Heart Failure (CHF), Myxomatous Mitral Valve Disease (MMVD), and Dilated Cardiomyopathy (DCM)",
        "Feline Hypertrophic Cardiomyopathy (HCM) & Taurine-deficiency myocardial dysfunction",
        "Systemic hypertension, vascular arteriosclerosis, and senior cardiac exercise intolerance",
        "Electrolyte/mineral replenishment in patients receiving chronic Furosemide / Torsemide diuretics"
      ],
      mechanismOfAction: [
        "Restores high-energy phosphate reserves (Creatine + L-Carnitine) inside fatigued failing cardiomyocytes.",
        "Regulates sarcoplasmic reticulum calcium flux (Taurine + Magnesium) to support contractile efficiency and electrical rhythm.",
        "Reduces endothelial oxidative stress and normalizes arterial blood pressure & lipid peroxidation."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID).",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Supported by extensive veterinary cardiology evidence demonstrating improved exercise tolerance, hemodynamic stability, and delayed CHF progression with Creatine + Taurine + L-Carnitine + ALA supplementation.",
      clinicalSafetyNote: "Compatible with Pimobendan, ACE inhibitors (Benazepril/Enalapril), Spironolactone, and loop diuretics.",
      customNotes: ""
    },
    {
      id: "blue-cap-pets-shampoo",
      name: "BLUE CAP® Pets Shampoo",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: 2,
      portfolioScope: "binder",
      sku: "CAT-BCAP-12",
      barcode: "8470001592910",
      category: "Dermatology · Antifungal/Antibacterial · Ceramide Barrier",
      systems: ["Dermatology, Wound & Otitis"],
      species: ["Dogs", "Cats"],
      form: "Therapeutic Shampoo",
      packaging: "150 ml / 180 ml & 400 ml clinical bottles",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store at room temperature (<30 °C).",
      image: "assets/products/blue-cap.webp",
      url: "https://vetsconcept.com/products/blue-cap/",
      slogan: "Cleanse. Defend. Pets Shampoo.",
      marketingMessage:
        "MAT-activated therapeutic veterinary shampoo combining Piroctone Olamine, epidermal Ceramides (NP, AP, EOP), Phytosphingosine, Vitamin E, and soothing Menthol. Eliminates Malassezia yeast, dermatophytes, and Staphylococcus pyoderma while simultaneously reconstructing the skin's depleted ceramide barrier—achieving 100% kerato-seborrheic clearance within 24 days without harsh ketoconazole coat drying.",
      repHook:
        "Conventional medicated shampoos strip skin oils and worsen flaking; BLUE CAP® adds Ceramides NP/AP/EOP + Phytosphingosine + cooling Menthol alongside Piroctone Olamine (proven +22% hair diameter & +13% coat thickness vs. Ketoconazole!).",
      scientificTwist:
        "Replaces barrier-stripping azole detergents with MAT-activated Piroctone Olamine paired with skin-identical Ceramides (NP, AP, EOP) and Phytosphingosine 'lipid mortar', stopping seborrhea and itch on Day 1.",
      mainIngredientsSummary: "Activated Piroctone Olamine, Ceramides (NP, AP, EOP), Phytosphingosine, Vit E & Menthol.",
      fullComposition: [
        { name: "Activated Piroctone Olamine", role: "Fungicidal (Malassezia, Microsporum) & broad Gram+/Gram- antibacterial (Staph)", concentration: "Active antimicrobial core" },
        { name: "Ceramide NP, Ceramide AP, Ceramide EOP", role: "Biomimetic intercellular lipid 'mortar' sealing TEWL & allergen entry", concentration: "Triple Ceramide Complex" },
        { name: "Phytosphingosine & Cholesterol", role: "Stimulates endogenous ceramide synthesis + natural anti-inflammatory lipid", concentration: "Lipid barrier precursor" },
        { name: "Menthol", role: "Immediate neuro-cooling pruritus relief & dermal microcirculation boost", concentration: "Soothing antipruritic" },
        { name: "Tocopheryl Acetate (Vitamin E) & Dimethicone", role: "Antioxidant hair-shaft protection, hydration & tangle-free coat shine", concentration: "Coat conditioning matrix" }
      ],
      analyticalConstituents: "Neutral-pH veterinary dermatological shampoo suitable for puppies, kittens, dogs & cats.",
      indications: [
        "Pruritic, erythematous, scaling, and greasy or dry kerato-seborrheic dermatitis",
        "Malassezia pachydermatis dermatitis, dermatophytosis (Ringworm adjunct), and superficial bacterial pyoderma (Staphylococcus spp.)",
        "Atopic dermatitis & food-hypersensitivity flare hygiene (rebuilds damaged stratum corneum)",
        "Sensitive skin cleansing and coat deodorizing without irritation"
      ],
      mechanismOfAction: [
        "Piroctone Olamine penetrates fungal & bacterial cell membranes, blocking iron-dependent energy metabolism and microbial overgrowth.",
        "Ceramides NP/AP/EOP and Phytosphingosine rebuild lamellar lipid sheets to halt transepidermal water loss (TEWL) and allergen penetration.",
        "Menthol activates cold-sensing TRPM8 receptors to break the itch-scratch cycle immediately during the bath."
      ],
      dosingText: "Wet coat with lukewarm water, massage thoroughly into skin & coat, leave in contact for 5–10 minutes, then rinse cleanly. Use 2–3 times weekly (or every 4 days) until resolved.",
      dosingCalc: { type: "fixed", fixedDose: 10, freqPerDay: 0.4, unit: "ml", fixedNote: "Apply 5–15 ml (depending on coat size) to wet fur, leave 5–10 min, rinse; 2–3x weekly." },
      clinicalEvidence:
        "Peer-reviewed comparative study (Pierard-Franchimont et al., Int J Cosmet Sci 2002) proved Piroctone Olamine outperformed Ketoconazole with +22% hair diameter & +13% thicker coat. Clinic case (Rihana, 9yo Poodle): complete seborrhea disappearance by Day 3 and 100% lesion resolution by Day 24.",
      clinicalSafetyNote: "Neutral pH; safe for frequent use on kittens, puppies, and sensitive breeds.",
      customNotes: ""
    },

    // ==================== BINDER PAGE 3 (TOP): B.A.R.D CLEVER FUNGUS ====================
    {
      id: "ecosin",
      name: "Ecosin®",
      brand: "B.A.R.D",
      brandKey: "bard",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "BARD-ECO-13",
      barcode: "8594058750120",
      category: "Biological Antifungal · Mycoparasitic Bath/Spray",
      systems: ["Dermatology, Wound & Otitis"],
      species: ["Dogs", "Cats"],
      form: "Effervescent Tablets (3 × 3 g)",
      packaging: "Box of 3 × 3 g effervescent tablets (makes 3 × 2 Liters)",
      packSizeNum: 3,
      packUnit: "tablets",
      shelfLife: "24 months",
      storage: "Store in dry dark place <25 °C. Once dissolved, use activated solution within 24 hours.",
      image: "assets/products/ecosin.webp",
      url: "https://vetsconcept.com/products/ecosin/",
      slogan: "Pythium oligandrum vs. Fungal & Yeast.",
      marketingMessage:
        "Living mycoparasitic effervescent bath and spray solution powered by Pythium oligandrum ('Clever Fungus'). Unlike synthetic azole dips that irritate damaged skin and promote fungal resistance, activated Pythium hyphae actively hunt, penetrate, and enzymatically digest Microsporum canis (ringworm), Trichophyton, and Malassezia yeasts—preserving host microflora and remaining 100% non-toxic even if licked by kittens or pregnant queens.",
      repHook:
        "The clinic savior for multi-cat ringworm outbreaks, neonatal kittens, and pregnant queens where oral itraconazole or toxic dips are risky. Activates in 34 °C lukewarm water and keeps working until fungus is gone.",
      scientificTwist:
        "Pythium oligandrum is a cellulose-walled eukaryotic oomycete—not a true fungus—so it feeds on chitin-walled dermatophyte fungi via mycoparasitism and naturally becomes dormant once pathogens are cleared.",
      mainIngredientsSummary: "Pythium oligandrum, Panicum miliaceum, Silica, Sodium Bicarbonate, Citric Acid, Sorbitol, PEG 6000.",
      fullComposition: [
        { name: "Pythium oligandrum (M1 Strain)", role: "Living mycoparasitic oomycete digesting dermatophytes, yeasts & biofilms", concentration: "Active biological agent" },
        { name: "Panicum miliaceum (Millet) Extract", role: "Natural biological carrier & skin-repair soothing nutrients", concentration: "Supportive biological carrier" },
        { name: "Sodium Bicarbonate & Citric Acid", role: "Effervescent activation buffer optimizing local dermal pH", concentration: "Effervescent system" },
        { name: "Silica & Sorbitol & PEG 6000", role: "Absorbs excess surface moisture/sebum while maintaining non-drying skin hydration", concentration: "Pharmaceutical excipients" }
      ],
      analyticalConstituents: "Box of 3 effervescent tablets (3 g each). One tablet prepares 2 Liters of active solution.",
      indications: [
        "Dermatophytosis / Ringworm (Microsporum canis, M. gypseum, Trichophyton mentagrophytes)",
        "Malassezia pachydermatis yeast dermatitis, interdigital pododermatitis & fold infections",
        "Resistant or recurrent fungal/yeast dermatoses & multi-pet shelter environmental decontamination baths",
        "High-safety treatment in kittens, puppies, nursing queens, and grooming/licking cats"
      ],
      mechanismOfAction: [
        "30-minute lukewarm activation (34 °C) awakens dormant Pythium oospores into motile zoospores/hyphae.",
        "Chemotactically locates and wraps around pathogenic dermatophytes and Malassezia cells.",
        "Secretes chitinases, glucanases, and proteases to lyse pathogenic hyphae & extract nutrients while inducing host skin resistance."
      ],
      dosingText: "Dissolve 1 tablet in 2 L lukewarm water (34 °C), wait 20–30 min to activate. Wash, sponge, or spray affected coat/skin and allow to dry naturally (DO NOT rinse). Repeat 3 times weekly.",
      dosingCalc: { type: "fixed", fixedDose: 1, freqPerDay: 0.43, unit: "tablet (in 2 L water)", fixedNote: "1 tablet in 2 L lukewarm water (34 °C), wait 20–30 min, apply/spray without rinsing 3x/week. Use solution within 24h." },
      clinicalEvidence:
        "Documented complete mycological and clinical resolution in dermatophyte-infected kittens (B.A.R.D clinical cases) with zero skin irritation, zero hepatotoxicity, and zero risk from coat grooming.",
      clinicalSafetyNote: "Do NOT combine simultaneously on the same day with synthetic fungicides (ketoconazole/enilconazole/chlorhexidine) as chemical fungicides kill beneficial Pythium. Combine safely with Dermasin Oil between treatments if skin is dry.",
      customNotes: ""
    },
    {
      id: "dermasin-oil",
      name: "Dermasin Oil",
      brand: "B.A.R.D",
      brandKey: "bard",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "BARD-DER-14",
      barcode: "8594058750243",
      category: "Atopic Skin · Eczema · Barrier Oil",
      systems: ["Dermatology, Wound & Otitis"],
      species: ["Dogs", "Cats"],
      form: "Topical Oil (100 ml)",
      packaging: "100 ml bottle",
      packSizeNum: 100,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store in dry dark place 5–25 °C. Shake thoroughly before every application.",
      image: "assets/products/dermasin-oil.webp",
      url: "https://vetsconcept.com/products/dermasin-oil/",
      slogan: "Soothing Relief, Lasting Protection.",
      marketingMessage:
        "Steroid-free biological lipid-restoring oil combining Pythium oligandrum with cold-pressed Olive Oil (Olea europaea), Eucalyptus Oil, and Vitamin E. Halts secondary yeast/fungal flare-ups in eczema and GCC hot-climate dry atopic skin while repairing transepidermal water loss (TEWL) without skin thinning.",
      repHook:
        "Steroid creams thin fragile feline/canine skin and trigger rebound flares. Dermasin Oil calms eczema and allergic patches naturally, locks in moisture in air-conditioned/desert climates, and prevents secondary Malassezia colonization.",
      scientificTwist:
        "Suspended in anhydrous cold-pressed olive lipids, Pythium oospores remain stable at room temperature and activate upon contact with skin moisture—delivering both immediate barrier occlusion and sustained biological microbe control.",
      mainIngredientsSummary: "Pythium oligandrum, Olive Oil (Olea europaea), Eucalyptus Oil & Vitamin E (Tocopherol).",
      fullComposition: [
        { name: "Olea europaea (Olive) Fruit Oil", role: "Deep oleic lipid emollient restoring stratum corneum & curbing TEWL", concentration: "Primary oil matrix" },
        { name: "Pythium oligandrum", role: "Suppresses opportunistic yeasts, dermatophytes & flare bacteria", concentration: "Active oospore suspension" },
        { name: "Eucalyptus globulus Leaf Oil", role: "Antiseptic, cooling anti-pruritic & mild natural fragrance", concentration: "Botanical soothing active" },
        { name: "Tocopherol (Vitamin E)", role: "Lipid antioxidant accelerating epidermal repair", concentration: "Antioxidant stabilizer" }
      ],
      analyticalConstituents: "100 ml topical suspension oil (shake well before use).",
      indications: [
        "Canine & feline atopic dermatitis, chronic eczema, and dry/chapped hyperkeratotic patches",
        "Allergic contact dermatitis, hot-spot recovery, and seasonal dry-climate flaking (GCC AC/heat stress)",
        "Follow-up hydration companion to Ecosin® baths once scaling clears"
      ],
      mechanismOfAction: [
        "Replenishes surface triglycerides and Vitamin E to seal micro-cracks in dry, eczematous skin.",
        "Dormant Pythium oligandrum suppresses opportunistic fungal/yeast overgrowth on inflamed lesions.",
        "Provides gentle steroid-free redness and itch calming suitable for prolonged maintenance."
      ],
      dosingText: "Bath: Shake well, mix 1 teaspoon (~5 ml) in 1 L lukewarm water (34 °C). Direct: Moisten lesion with 34 °C water, gently massage oil onto skin 1–2x daily; blot excess after 10 min if needed.",
      dosingCalc: { type: "fixed", fixedDose: 3, freqPerDay: 2, unit: "ml", fixedNote: "Apply a few drops directly to moistened lesion 1–2x daily, or 5 ml per 1 L 34 °C bath water." },
      clinicalEvidence:
        "Recommended in B.A.R.D dermatology protocols as the steroid-sparing maintenance companion to Ecosin® to break the dry-barrier-to-secondary-infection cycle.",
      clinicalSafetyNote: "Avoid applying directly to eyes; use light topical film on cats due to essential oil presence.",
      customNotes: ""
    },
    {
      id: "pythie-pet-ointment",
      name: "Pythie Pet Veterinary Ointment",
      brand: "B.A.R.D",
      brandKey: "bard",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "BARD-OIN-15",
      barcode: "8594058750359",
      category: "Biological Wound Care · Debridement",
      systems: ["Dermatology, Wound & Otitis"],
      species: ["Dogs", "Cats"],
      form: "Veterinary Ointment",
      packaging: "Clinical jar / veterinary ointment pack",
      packSizeNum: 50,
      packUnit: "g",
      shelfLife: "24 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/pythie-pet-veterinary-ointment.webp",
      url: "https://vetsconcept.com/products/pythie-pet-veterinary-ointment/",
      slogan: "Natural Healing, Faster Recovery.",
      marketingMessage:
        "Biological wound-healing and selective enzymatic debridement ointment powered by Pythium oligandrum, Panicum miliaceum, Petrolatum, and Silica. Actively digests necrotic slough, wound biofilms, and secondary bacteria/fungi while preserving healthy granulation tissue—proven in Dr. Fahi Asgari's feline field case to achieve visible wound and coat recovery in just 10–14 days.",
      repHook:
        "Show Dr. Fahi Asgari's real community cat before/after photos! Solves stubborn poorly-healing wounds, bites, and burns where antibiotics struggle to penetrate biofilms—and stays safe when animals lick.",
      scientificTwist:
        "Acts across all 4 wound-healing stages: Petrolatum maintains moist granulation bed, Silica softens & mechanically aids slough removal, Panicum calms inflammation, and Pythium enzymatically clears infectious biofilms.",
      mainIngredientsSummary: "Pythium oligandrum, Petrolatum, Panicum miliaceum & Silica.",
      fullComposition: [
        { name: "Pythium oligandrum", role: "Antimicrobial mycoparasite degrading wound biofilms, fungi & bacteria", concentration: "Biological active" },
        { name: "Panicum miliaceum (Millet)", role: "Anti-inflammatory repair cofactor calming surrounding erythema", concentration: "Botanical cofactor" },
        { name: "Petrolatum (USP Matrix)", role: "Moist wound barrier softening necrotic eschar & protecting granulation", concentration: "Occlusive base" },
        { name: "Silica", role: "Gentle mechanical debridement & exudate management", concentration: "Barrier mineral" }
      ],
      analyticalConstituents: "Biological veterinary topical ointment.",
      indications: [
        "Poorly healing surface wounds, chronic ulcers, pressure sores, and necrotic sloughing wounds",
        "Bite wounds, lacerations, abscesses (post-drainage), abrasions, and thermal/friction burns",
        "Post-surgical incisions and focal dermatophyte + secondary pyoderma lesions",
        "Paw pad cracks and field wounds in working dogs, cats & falcons"
      ],
      mechanismOfAction: [
        "Preserves optimal moist wound healing environment without maceration.",
        "Degrades microbial biofilms and liquefies necrotic tissue while leaving viable fibroblasts and keratinocytes untouched.",
        "Accelerates transition from inflammatory/debridement phase into clean granulation and re-epithelialization."
      ],
      dosingText: "Clean and moisten the wound bed, then gently apply a thin layer of ointment 1–2 times daily. Cover with breathable bandage if indicated.",
      dosingCalc: { type: "fixed", fixedDose: 2, freqPerDay: 2, unit: "g", fixedNote: "Apply a thin layer over the cleansed wound bed 1–2 times daily." },
      clinicalEvidence:
        "Dr. Fahi Asgari Field Case: 1-year-old male community cat with neck dermatophytosis + secondary bacterial growth achieved dramatic lesion resolution and hair regrowth in ~10–14 days with 7–8 applications + 3 lime-sulfur sprays, even with irregular compliance.",
      clinicalSafetyNote: "Do not mix directly with topical chlorhexidine or antifungal creams during application.",
      customNotes: ""
    },

    // ==================== BINDER PAGE 3 (BOTTOM): VITASIGNA CLINICAL PASTES ====================
    {
      id: "virulys",
      name: "Virulys (30 ml)",
      nameLogo: "assets/products/virulys-logo.png",
      brand: "Vitasigna",
      brandKey: "vitasigna",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "VS07",
      barcode: "8683574118047",
      category: "Feline URI · FHV-1 · Multimodal Antiviral Paste",
      systems: ["Respiratory", "Immunity & Antiviral"],
      species: ["Cats"],
      form: "Calibrated 30 ml Oral Syringe",
      packaging: "30 ml calibrated oral syringe (Carton barcode: 18683574118136)",
      packSizeNum: 30,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store in original packaging in a dry place below 25 °C. Protect from light and heat.",
      image: "assets/products/virulys.png",
      url: "https://vetsconcept.com/",
      slogan: "Beyond Lysine: Multimodal URI Resolution.",
      marketingMessage:
        "Multimodal feline upper respiratory paste delivering 500 mg L-Lysine per 2 ml adult dose alongside a physiologically balanced 50:1 L-Arginine buffer (10 mg), 50 mg Taurine, Vitamin E, and Pelargonium sidoides + Ginger + Cranberry. Actively relieves nasal congestion, ocular distress, and URI anorexia while protecting the obligate-carnivore feline urea cycle.",
      repHook:
        "Explain the 50:1 Lysine:Arginine Breakthrough! Plain single-active Lysine gels ignore that high Lysine competes with essential feline Arginine (risking hyperammonemia) and leave cats congested. Virulys resolves symptoms AND keeps cats eating in a 30 ml syringe.",
      scientificTwist:
        "The 50:1 L-Lysine to L-Arginine Ratio: Preserves cellular CAT transporter antagonism against FHV-1 replication while supplying physiological L-Arginine (10 mg/2 ml) to keep hepatic urea-cycle ammonia detoxification safe—plus Pelargonium sidoides secretomotor airway clearance.",
      mainIngredientsSummary: "L-Lysine (250 g/L), L-Arginine (50:1 ratio), Taurine (25 g/L), Pelargonium sidoides, Ginger, Cranberry.",
      fullComposition: [
        { name: "L-Lysine HCl (3c321)", role: "Antagonizes arginine transport required by FHV-1 replication", concentration: "250,000 mg/L · 7,500 mg/pack · 500 mg / 2 ml dose" },
        { name: "Taurine (3a370)", role: "Essential feline amino acid supporting immunity, retinal & cardiac function", concentration: "25,000 mg/L · 750 mg/pack · 50 mg / 2 ml dose" },
        { name: "L-Arginine (3c321)", role: "50:1 Urea-Cycle Safety Buffer preventing feline hyperammonemia", concentration: "5,000 mg/L · 150 mg/pack · 10 mg / 2 ml dose" },
        { name: "Vitamin E (3a700)", role: "Mucosal antioxidant protecting respiratory epithelium", concentration: "1,000 IU/L · 30 IU/pack · 2 IU / 2 ml dose" },
        { name: "Pelargonium sidoides (African Geranium)", role: "Accelerates mucociliary clearance & upper respiratory viral defense", concentration: "Standardized botanical extract" },
        { name: "Ginger (Zingiber officinale) & Cranberry", role: "Anti-nausea appetite support + mucosal proanthocyanidins", concentration: "Synergistic phyto-blend" }
      ],
      analyticalConstituents: "Crude Protein 28.38% · Crude Fat 3.27% · Crude Fibre 2.60% · Crude Ash 3.70% · Moisture 38.59% · 0% artificial flavorings.",
      indications: [
        "Feline Upper Respiratory Infection (URI): Feline Herpesvirus-1 (FHV-1) and Feline Calicivirus (FCV) flare-ups",
        "Sneezing, serous/mucopurulent nasal discharge, conjunctivitis, and ocular squinting",
        "Shelter, boarding, travel, weaning, and multi-cat household stress-induced URI reactivation",
        "Appetite & immune recovery in congested kittens and adult cats (up to 15-day pulsed courses)"
      ],
      mechanismOfAction: [
        "High-dose L-Lysine (250,000 mg/L) competes with viral arginine utilization while physiological Arginine prevents urea-cycle bottlenecks.",
        "Pelargonium sidoides stimulates ciliary beat frequency and Interferon response to clear nasal/pharyngeal congestion.",
        "Ginger calms nausea/anorexia in pyrexic cats so voluntary feeding resumes, backed by 50 mg Taurine per adult dose."
      ],
      dosingText: "Twice daily (BID) for up to 15 days orally or mixed with food: Kitten: 1 ml BID (2 ml/day) | Adult Cat: 2 ml BID (4 ml/day).",
      dosingCalc: { type: "cat_stage_bid", kittenDose: 1, adultDose: 2, freqPerDay: 2, unit: "ml", maxDays: 15 },
      clinicalEvidence:
        "Addresses the scientific consensus limitation of lysine-only supplements (Bol & Bunnik, BMC Vet Res 2015) by pairing L-Lysine with Pelargonium sidoides, Arginine urea-cycle buffer, Taurine, and Vitamin E.",
      clinicalSafetyNote: "Recommended pulsed duration: up to 15 days per episode per EU/Turkish complimentary feed specification (EU Reg 183/2005; Law 5996).",
      customNotes: ""
    },
    {
      id: "diasolve",
      name: "Diasolve (15 ml)",
      nameLogo: "assets/products/diasolve-logo.png",
      brand: "Vitasigna",
      brandKey: "vitasigna",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "VS13",
      barcode: "8683574118016",
      category: "Acute Feline GI · BIND·CALM·HEAL Paste",
      systems: ["GI & Enteric"],
      species: ["Cats", "Dogs"],
      form: "Calibrated 15 ml Oral Syringe",
      packaging: "15 ml calibrated oral syringe (Carton barcode: 18683574118068)",
      packSizeNum: 15,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store in original packaging in a dry place below 25 °C. Protect from light and heat.",
      image: "assets/products/diasolve.png",
      url: "https://vetsconcept.com/",
      slogan: "Don't Just Bind It. Calm & Heal the Feline Gut.",
      marketingMessage:
        "First-line Once-Daily (SID) 3-in-1 acute feline enteric syringe engineered around BIND·CALM·HEAL. Unites four physical toxin binders (Kaolin, Pectin, Psyllium, Microcrystalline Cellulose) with antispasmodic Boswellia, Turmeric & Ginger, plus mucosal Zinc (4,000 mg/L), Dandelion Inulin & Vitamin E. 100% compatible with concurrent oral antibiotics (zero live bacteria to be inactivated), ultra-low 1.89% fat, and zero meat or yeast allergens.",
      repHook:
        "The 'Stop vs. Spasm + Antibiotic Compatibility' Pitch: Unlike Probiotic-clay pastes whose live bacteria die the moment you prescribe Metronidazole or Amoxicillin, Diasolve stays 100% active alongside antibiotics, stops painful cramping with Boswellia, seals leaky mucosa with 8 mg Zinc/dose, and doses ONCE DAILY!",
      scientificTwist:
        "Resolving the 'Stop vs. Spasm' & 'Antibiotic Conflict' Paradox: Zero live bacteria (100% Metronidazole/Amoxicillin compatible), ultra-low 1.89% fat (safe in pancreatitis/triaditis), 0% porcine/poultry protein, and ONCE-DAILY convenience covering a full 7.5-day adult course in one 15 ml syringe.",
      mainIngredientsSummary: "Kaolin, Pectin, Psyllium, Cellulose, Boswellia, Turmeric, Ginger, Dandelion Inulin, Zinc.",
      fullComposition: [
        { name: "Microcrystalline Cellulose (1c460i)", role: "BIND: Physical bulk stabilizer & fecal water regulator", concentration: "50,000 mg/L · 750 mg/pack · 100 mg / 2 ml dose" },
        { name: "Kaolin + Pectin + Psyllium Husk", role: "BIND: Triple adsorbent & mucilage toxin-trapping gel", concentration: "Triple adsorbent complex" },
        { name: "Dandelion Root Powder (Taraxacum)", role: "HEAL: Natural bifidogenic Inulin feeding recovering commensal flora", concentration: "25,000 mg/L · 375 mg/pack · 50 mg / 2 ml dose" },
        { name: "Turmeric (Curcuma longa) + Boswellia serrata + Ginger", role: "CALM: 5-LOX & NF-κB visceral antispasmodic calming tenesmus & cramping", concentration: "Turmeric 5,000 mg/L (10 mg / 2 ml) + Boswellia + Ginger" },
        { name: "Zinc Oxide (3b603)", role: "HEAL: Rebuilds enterocyte tight junctions & mucosal integrity", concentration: "4,000 mg/L · 60 mg/pack · 8 mg / 2 ml dose" },
        { name: "Vitamin E (3a700)", role: "HEAL: Lipophilic enterocyte antioxidant defense", concentration: "1,000 IU/L · 15 IU/pack · 2 IU / 2 ml dose" }
      ],
      analyticalConstituents: "Crude Fat 1.89% (Pancreatitis/Triaditis-safe) · Crude Protein 6.81% · Crude Fibre 2.80% · Crude Ash 9.83% · Moisture 37.14%.",
      indications: [
        "Acute and infectious feline diarrhea/enteritis (including patients concurrently receiving Metronidazole/Amoxicillin)",
        "Colitis, painful tenesmus, stress/dietary indiscretion diarrhea, and boarding loose stools",
        "Feline triaditis, pancreatitis-associated diarrhea, and food-hypersensitivity IBD flares (0% meat/yeast allergens, 1.89% fat)",
        "Mucosa repair following deworming or NSAID/giardiasis enteropathy"
      ],
      mechanismOfAction: [
        "BIND: Kaolin adsorbs bacterial enterotoxins and excess fluid while Pectin + Psyllium form a soothing luminal hydrogel coat.",
        "CALM: Boswellic acids inhibit 5-LOX leukotriene spasms while Ginger & Curcumin soothe visceral smooth-muscle hypermotility.",
        "HEAL: Elemental Zinc accelerates intestinal crypt regeneration & tight-junction sealing while Dandelion Inulin primes microbiome recovery."
      ],
      dosingText: "ONCE DAILY (SID) for 5–7 days orally or mixed with food: Kitten: 1 ml/day (up to 15 days/syringe) | Adult Cat: 2 ml/day (7.5 days/syringe).",
      dosingCalc: { type: "cat_stage_sid", kittenDose: 1, adultDose: 2, freqPerDay: 1, unit: "ml", maxDays: 7 },
      clinicalEvidence:
        "Engineered to close the clinical gap in once-daily compliance, triaditis fat sensitivity (1.89% fat), and antimicrobial co-prescription compatibility.",
      clinicalSafetyNote: "100% hypoallergenic protein base (0% poultry/porcine meat meals or brewer's yeast); safe alongside all systemic antibiotics.",
      customNotes: ""
    },
    {
      id: "hairlax",
      name: "Hairlax (50 g)",
      nameLogo: "assets/products/hairlax-logo.png",
      brand: "Vitasigna",
      brandKey: "vitasigna",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "VS03",
      barcode: "8683574118061",
      category: "Trichobezoar Control · GI Motility · Paraffin-Free",
      systems: ["GI & Enteric", "Dermatology, Wound & Otitis"],
      species: ["Cats"],
      form: "50 g Air-Tight Aluminum Tube",
      packaging: "50 g aluminum barrier tube (Carton barcode: 18683574118075)",
      packSizeNum: 50,
      packUnit: "g",
      shelfLife: "24 months",
      storage: "Store in original aluminum tube in a dry place below 25 °C.",
      image: "assets/products/hairlax.png",
      url: "https://vetsconcept.com/",
      slogan: "Soften, Sweep & Prevent — 100% Paraffin-Free.",
      marketingMessage:
        "100% Petrolatum- & Mineral-Oil-Free feline hairball paste powered by a 48.79% natural Soybean & Sunflower lipid + Lecithin matrix, dual peristaltic sweep fibers (Psyllium Husk + 50,000 mg/kg Microcrystalline Cellulose), 25,000 mg/kg Vitamin E, and 5,000 mg/kg Taurine in a UAE heat-shielded 50 g aluminum tube.",
      repHook:
        "Expose the chronic Petrolatum Trap: mineral-oil hairball gels strip fat-soluble Vitamins A, D, E, K and cause oily anal leakage, while retail malt tubes sit in supermarkets. Hairlax is vet-exclusive, lipid-nutritious, and adds 5,000 mg/kg Taurine + 25,000 mg/kg Vit E!",
      scientificTwist:
        "Dual-Action Motility + Cardio-Retinal Protection: Combines gel-forming Psyllium mucilage + insoluble Cellulose fiber to sweep trichobezoars mechanically without osmotic diarrhea—while Soybean/Sunflower oils + Vitamin E actually nourish skin/coat to shed less hair at the source.",
      mainIngredientsSummary: "Soybean & Sunflower Oils (48.79% fat), Malt, Lecithin, Psyllium, Cellulose (50 g/kg), Vit E & Taurine.",
      fullComposition: [
        { name: "Soybean & Sunflower Vegetable Oils + Lecithin", role: "SOFTEN: 48.79% digestible natural lipids coat hair & skin without depleting Vitamins A/D/E/K", concentration: "48.79% natural lipid matrix" },
        { name: "Microcrystalline Cellulose (1c460i)", role: "SWEEP: Insoluble structural fiber entrapping hair strands in feces", concentration: "50,000 mg/kg · 2,500 mg/tube · 150 mg / 5 cm (3 g)" },
        { name: "Psyllium Husk (Plantago ovata) & Malt", role: "SWEEP: Mucilage peristaltic lubrication preventing constipation & pyloric impaction", concentration: "Soluble mucilage + malt" },
        { name: "Vitamin E (3a700)", role: "PREVENT: Dermal antioxidant strengthening coat follicles & shielding oils from UAE heat", concentration: "25,000 mg/kg · 1,250 mg/tube · 75 mg / 5 cm (3 g)" },
        { name: "Taurine (3a370)", role: "PREVENT: Essential feline cardiac, retinal & bile-acid amino acid", concentration: "5,000 mg/kg · 250 mg/tube · 15 mg / 5 cm (3 g)" }
      ],
      analyticalConstituents: "Crude Fat 48.79% · Crude Protein 7.53% · Crude Fibre 2.84% · Crude Ash 1.95% · Moisture 1.65% · 0% Petrolatum / Mineral Oil.",
      indications: [
        "Prevention and gentle passage of feline hairballs (trichobezoars) and hair-triggered retching/vomiting",
        "Indoor long-haired breeds (Persian, Maine Coon, Ragdoll, British Longhair) during heavy shedding",
        "Mild hair-induced constipation and slow GI transit without causing diarrhea or anal oil leakage",
        "Safe chronic daily use in kittens & seniors needing Vitamin A/D/E/K preservation"
      ],
      mechanismOfAction: [
        "Lecithin & digestible vegetable lipids lubricate matted hair fibers in the stomach without coating intestinal villi against vitamin absorption.",
        "Psyllium swells safely with water to gently stimulate colonic peristalsis while Cellulose binds free hair into smooth stools.",
        "Vitamin E & linoleic omega fatty acids improve follicle anchorage so excessive grooming shedding drops over time."
      ],
      dosingText: "ONCE DAILY (SID) directly or on paw/food: Kitten (<6 mo): 1–2 cm (~0.9–1.2 g) | Adult Cat (>6 mo): 4–6 cm (~2.5–3.6 g). Double briefly during acute shedding.",
      dosingCalc: { type: "cat_cm_sid", kittenCm: 1.5, adultCm: 5, gramsPerCm: 0.6, freqPerDay: 1, unit: "cm" },
      clinicalEvidence:
        "Validated per October 2026 Vitasigna Spec Sheet; aluminum barrier tube completely eliminates plastic-tube UV/oxygen lipid rancidity in <25 °C clinical inventory.",
      clinicalSafetyNote: "100% mineral-oil- and caramel-free; note composition matches the validated Oct 2026 Spec Sheet strictly.",
      customNotes: ""
    },
    {
      id: "phytoaid",
      name: "PhytoAid (30 ml)",
      nameLogo: "assets/products/phytoaid-logo.png",
      brand: "Vitasigna",
      brandKey: "vitasigna",
      binderPage: 3,
      portfolioScope: "binder",
      sku: "VS12",
      barcode: "8683574118283",
      category: "Hepatoprotective · Cardiac · Glutathione Recovery Paste",
      systems: ["Hepatic & Detox", "Cardiology", "Metabolic, Obesity & Diabetes"],
      species: ["Dogs", "Cats"],
      form: "Calibrated 30 ml Oral Syringe",
      packaging: "30 ml calibrated oral syringe (Carton barcode: 18683574118112)",
      packSizeNum: 30,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store in original packaging in a dry place below 25 °C.",
      image: "assets/products/phytoaid.png",
      url: "https://vetsconcept.com/",
      slogan: "Beyond Hard-to-Pill Tablets: Complete 4-in-1 Hepato-Cardiac & Glutathione Recovery Paste.",
      marketingMessage:
        "Complete 4-in-1 Hepato-Cardiac & Glutathione recovery syringe replacing bitter, hard-to-pill tablets in nauseous liver patients. Every 2 ml dose delivers 100 mg standardized Milk Thistle (Silymarin), 40 mg Artichoke for bile flow, 20 mg Turmeric, 100 mg L-Carnitine to clear hepatic fat, 50 mg Taurine, 10 mg L-Cysteine (direct intracellular Glutathione precursor), 40 IU Vitamin E, and 20 mcg Vitamin B12.",
      repHook:
        "Anorexic liver patients vomit or spit out enteric tablets that must be given whole on an empty stomach. One smooth 2 ml dose of PhytoAid delivers Silymarin + Artichoke + L-Carnitine + Taurine + L-Cysteine + B12 in one calibrated syringe!",
      scientificTwist:
        "Unites the 4 essential hepatic recovery pillars in a single paste: (1) Silymarin + Artichoke hepatocyte regeneration & choleresis, (2) L-Carnitine 50,000 mg/L hepatic beta-oxidation fat clearance, (3) L-Cysteine + Zn + Vit E intracellular GSH synthesis, and (4) Taurine + B12 bile conjugation & cardiac protection.",
      mainIngredientsSummary: "Milk Thistle (50 g/L), Artichoke (20 g/L), L-Carnitine (50 g/L), Taurine (25 g/L), L-Cysteine, Turmeric, Nigella, B12.",
      fullComposition: [
        { name: "Milk Thistle (Silybum marianum, 80% silymarin)", role: "Stabilizes hepatocyte membranes, blocks toxins & stimulates protein synthesis", concentration: "50,000 mg/L · 1,500 mg/pack · 100 mg / 2 ml" },
        { name: "L-Carnitine (3a910)", role: "Clears hepatic triglyceride accumulation via mitochondrial beta-oxidation", concentration: "50,000 mg/L · 1,500 mg/pack · 100 mg / 2 ml" },
        { name: "Taurine (3a370)", role: "Obligate bile-acid conjugation, myocardial contractility & antioxidation", concentration: "25,000 mg/L · 750 mg/pack · 50 mg / 2 ml" },
        { name: "Artichoke Extract (Cynara scolymus)", role: "Potent choleretic promoting healthy bile flow & lowering cholesterol", concentration: "20,000 mg/L · 600 mg/pack · 40 mg / 2 ml" },
        { name: "Turmeric (Curcuma longa) + Nigella sativa + Cinnamon", role: "Suppresses hepatic NF-κB inflammation & stellate-cell fibrosis", concentration: "Turmeric 10,000 mg/L (20 mg / 2 ml)" },
        { name: "L-Cysteine (2b920) + Zinc Oxide (3b603)", role: "Rate-limiting amino precursor to regenerate intracellular Glutathione (GSH)", concentration: "L-Cys 5,000 mg/L (10 mg / 2 ml) · Zn 500 mg/L" },
        { name: "Vitamin E (3a700) & Vitamin B12 (3a835)", role: "Anti-fibrotic membrane protection & non-regenerative anemia/appetite support", concentration: "Vit E 20,000 IU/L (40 IU / 2 ml) · B12 10 mg/L (20 µg / 2 ml)" }
      ],
      analyticalConstituents: "Crude Protein 9.20% · Crude Fat 6.05% · Crude Fibre 1.86% · Crude Ash 3.21% · Moisture 38.72%.",
      indications: [
        "Canine acute/chronic hepatitis, elevated ALT/ALP/GGT, cholestasis, and drug-induced hepatotoxicity (phenobarbital/steroids/chemo)",
        "Hepatic steatosis / lipidosis support, copper/toxin recovery & intracellular Glutathione depletion",
        "Concurrent hepato-cardiac syndromes benefiting from 50,000 mg/L L-Carnitine + 25,000 mg/L Taurine",
        "Anorexic liver patients failing oral tablet compliance"
      ],
      mechanismOfAction: [
        "Silymarin inhibits toxin entry at hepatocyte organic anion transporters and boosts RNA Polymerase I ribosome synthesis.",
        "Artichoke stimulates bile salt secretion to relieve cholestatic sludging while Taurine conjugates bile acids.",
        "L-Cysteine rapidly replenishes hepatic Glutathione (GSH) while L-Carnitine oxidizes excess intra-hepatic triglycerides."
      ],
      dosingText: "Administer 1–2 times daily for 2–4 weeks: 0–10 kg: 1–2 ml | 10–25 kg: 2–4 ml | >25 kg: 3–6 ml.",
      dosingCalc: { type: "phyto_weight", freqPerDay: 2, unit: "ml" },
      clinicalEvidence:
        "Replaces separate hepatoprotective tablets, choleretic herbs, and carnitine/taurine supplements with one concentrated, calibrated 30 ml oral syringe.",
      clinicalSafetyNote: "CLINICAL VETERINARY NOTE (Drive Diligence Gate): Current base spec contains trace Cinnamomum zeylanicum (aromatic level); use under direct veterinary supervision for dogs first, or confirm Cinnamon-Free Custom Batch for intensive feline hepatic lipidosis courses.",
      customNotes: ""
    },

    // ==================== EXTENDED PORTFOLIO: CATALYSIS, BARD, VITASIGNA WAVE 2 ====================
    {
      id: "diamel-pets",
      name: "DIAMEL® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: null,
      portfolioScope: "extended",
      sku: "CAT-DIA-13",
      barcode: "8470001592927",
      category: "Endocrinology · Type 1 & 2 Diabetes Support",
      systems: ["Metabolic, Obesity & Diabetes"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/diamel-pets.webp",
      url: "https://vetsconcept.com/products/diamel-pets/",
      slogan: "Activated Special Antioxidants for Types 1 & 2 Diabetes — Reduces Glucose Absorption by 30%.",
      marketingMessage:
        "MAT-activated glycemic and pancreatic beta-cell protectant combining Lettuce & Cranberry/Blueberry extracts, L-Carnitine, Arginine, Ornithine, Glycine, Chromium, Zinc, and B-Complex. Inhibits intestinal glucose absorption by up to 30%, protects beta-cells from glucotoxicity/ROS, and helps normalize glucose, cholesterol, uric acid, and triglycerides within 8 weeks.",
      repHook:
        "An indispensable co-therapy for difficult-to-regulate diabetic dogs & cats—cuts post-prandial glucose spikes by 30%, protects diabetic retinas/kidneys from microvascular ROS, and smooths insulin curves.",
      scientificTwist:
        "Oxidative stress accelerates pancreatic beta-cell apoptosis and insulin resistance. DIAMEL® combines gut glucose-absorption inhibitors (Cranberry/Lettuce) with Chromium + Arginine/Ornithine insulin-receptor sensitization.",
      mainIngredientsSummary: "Activated L-Carnitine, Arginine, Ornithine, Glycine, Chromium, Zinc, Lettuce & Berry Extracts.",
      fullComposition: [
        { name: "Lettuce & Cranberry / Blueberry Extracts", role: "Inhibits intestinal glucose absorption by ~30% & spares pancreatic beta-cells", concentration: "MAT botanical core" },
        { name: "L-Carnitine + L-Arginine + L-Ornithine + Glycine", role: "Enhances peripheral glucose uptake, insulin signaling & lipid metabolism", concentration: "Activated amino complex" },
        { name: "Chromium + Zinc Sulfate", role: "Potentiates insulin receptor tyrosine kinase & pancreatic insulin storage", concentration: "Trace metabolic cofactors" },
        { name: "Glutathione, Vit C, Beta-Carotene & B-Complex", role: "Shields microvascular retina, nerves & glomeruli from hyperglycemia ROS", concentration: "Antioxidant shield" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Type 1 (insulin-dependent canine) & Type 2 (feline) Diabetes Mellitus adjuvant support",
        "Insulin resistance, post-prandial hyperglycemia swings, and difficult-to-stabilize diabetic curves",
        "Diabetic dyslipidemia (elevated triglycerides & cholesterol), hypertension & cataract/nephropathy protection",
        "Prediabetic obese cats alongside weight management"
      ],
      mechanismOfAction: [
        "Lettuce extract fraction reduces intestinal glucose transport by up to 30% following meals.",
        "Protects remaining pancreatic islet beta-cells from oxidative glucotoxicity and stimulates endogenous insulin response.",
        "Improves peripheral cellular insulin sensitivity and normalizes triglycerides & uric acid over an 8-week curve."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID). Monitor blood glucose curves closely to adjust insulin dose if sensitivity improves.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Catalysis veterinary metabolic data demonstrates improved glycemic control, cholesterol/triglyceride normalization, and reduced vascular complications over 8 weeks of adjunctive use.",
      clinicalSafetyNote: "Monitor blood glucose regularly when co-administering with exogenous insulin (Lente/Glargine) to avoid hypoglycemia as sensitivity improves.",
      customNotes: ""
    },
    {
      id: "alzer-pets",
      name: "ALZER® Pets",
      brand: "Catalysis S.L.",
      brandKey: "catalysis",
      binderPage: null,
      portfolioScope: "extended",
      sku: "CAT-ALZ-14",
      barcode: "8470001592934",
      category: "Geriatric Neurology · Cognitive Dysfunction (CDS)",
      systems: ["Neurology & Cognitive"],
      species: ["Dogs", "Cats"],
      form: "Oral Solution",
      packaging: "30 ml & 150 ml bottles with graduated dosing syringe",
      packSizeNum: 150,
      packUnit: "ml",
      shelfLife: "36 months",
      storage: "Store in a cool, dry place (<25 °C).",
      image: "assets/products/alzer-pets.webp",
      url: "https://vetsconcept.com/products/alzer-pets/",
      slogan: "Activated Ginkgo Biloba for Canine & Feline Cognitive Dysfunction.",
      marketingMessage:
        "Neuroprotective MAT solution formulated for senior pets with Cognitive Dysfunction Syndrome (CDS — canine/feline dementia). Unites Ginkgo biloba microcirculation enhancement with Acetyl-L-Carnitine, Phosphatidylserine, Alpha Lipoic Acid, Betaine, and L-Arginine to clear hippocampal oxidative stress, stabilize sleep-wake cycles, and reverse disorientation and night-time vocalization.",
      repHook:
        "Ask vets: 'How many senior owners complain their old dog paces at night, stares at walls, or forgets house-training?' ALZER® combines Phosphatidylserine + Acetyl-L-Carnitine + Ginkgo to protect the aging brain.",
      scientificTwist:
        "The brain consumes 20% of body oxygen and suffers rapid amyloid-beta lipid peroxidation with age. ALZER® crosses the blood-brain barrier with MAT-activated Ginkgo + Acetyl-L-Carnitine + Phosphatidylserine to restore cholinergic neurotransmission and hippocampal membrane fluidity.",
      mainIngredientsSummary: "Activated Ginkgo Biloba, Acetyl-L-Carnitine, Alpha Lipoic Acid, Phosphatidylserine, Betaine & Arginine.",
      fullComposition: [
        { name: "Ginkgo Biloba Dry Extract (MAT-Activated)", role: "Enhances cerebral capillary perfusion, oxygenation & PAF antagonism", concentration: "Neuro-vascular active" },
        { name: "Phosphatidylserine", role: "Key hippocampal neuronal membrane phospholipid restoring memory & synaptic speed", concentration: "Neuro-structural lipid" },
        { name: "Acetyl-L-Carnitine (ALC) & Alpha Lipoic Acid", role: "Crosses BBB to energize neuronal mitochondria & fuel acetylcholine synthesis", concentration: "Mitochondrial rescue pair" },
        { name: "Lettuce Extract, Betaine & L-Arginine", role: "Calms nocturnal restlessness while supporting senior gastric digestion & nutrient absorption", concentration: "Cognitive-digestive support" }
      ],
      analyticalConstituents: "Palatable oral solution (30 ml & 150 ml).",
      indications: [
        "Canine & Feline Cognitive Dysfunction Syndrome (CDS / DISHA signs: Disorientation, altered Interactions, Sleep-wake reversal, House-soiling, Activity changes)",
        "Senior memory loss, learning impairment, staring at walls, and nocturnal pacing/howling",
        "Adjuvant neuroprotection following vestibular syndrome or cerebrovascular ischemia"
      ],
      mechanismOfAction: [
        "Improves cerebral microcirculation and oxygen delivery while shielding the blood-brain barrier from free-radical degradation.",
        "Preserves hippocampal neuron plasticity via Phosphatidylserine & Acetyl-L-Carnitine mitochondrial support.",
        "Supports gastric hydrochloric secretion and absorption (Betaine + Arginine) in frail geriatric patients."
      ],
      dosingText: "1 ml per 5 kg body weight every 12 hours (BID) as ongoing geriatric support.",
      dosingCalc: { type: "per_kg_bid", ratePerKg: 0.2, freqPerDay: 2, unit: "ml", minDose: 0.25 },
      clinicalEvidence:
        "Formulated specifically around documented veterinary CDS neuroprotective pathways targeting oxidative neurodegeneration and cholinergic decline in senior dogs and cats.",
      clinicalSafetyNote: "Safe for chronic geriatric maintenance alongside joint (FOLREX®) and cardiac (KARDIOLI®) support.",
      customNotes: ""
    },
    {
      id: "pythie-ear-cleaner",
      name: "Pythie Pet Ear Cleaner",
      brand: "B.A.R.D",
      brandKey: "bard",
      binderPage: null,
      portfolioScope: "extended",
      sku: "BARD-EAR-16",
      barcode: "8594058750465",
      category: "Otology · Biological Otitis Externa Care",
      systems: ["Dermatology, Wound & Otitis"],
      species: ["Dogs", "Cats"],
      form: "Otological Oil Solution (10 ml)",
      packaging: "10 ml precision dropper bottle",
      packSizeNum: 10,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store at 5–25 °C. Shake well before instilling.",
      image: "assets/products/pythie-pet-ear-cleaner.webp",
      url: "https://vetsconcept.com/products/pythie-pet-ear-cleaner/",
      slogan: "Relief from Otitis Externa: \"Cleanse, Soothe, and Protect\".",
      marketingMessage:
        "Steroid- and alcohol-free biological otic solution combining Olive Oil, Sunflower Oil, Pythium oligandrum, and Tocopherol with Zea Mays Extract. Gently softens waxy cerumen and exudates without stinging inflamed canals while Pythium enzymatically eliminates Malassezia and bacterial otitis biofilms.",
      repHook:
        "Alcohol ear cleaners sting ulcerated ear canals and flare head-shaking; antibiotic/steroid drops risk resistance on chronic ears. Pythie Ear Cleaner dissolves wax gently in an olive/sunflower oil base while Pythium consumes otitis yeast & biofilms.",
      scientificTwist:
        "Zero-water lipid ear vehicle avoids trapping moisture inside pendulous/narrow ear canals while delivering living biological control against Malassezia pachydermatis.",
      mainIngredientsSummary: "Olive Oil (Olea europaea), Sunflower Seed Oil, Pythium oligandrum, Tocopherol with Zea Mays Extract.",
      fullComposition: [
        { name: "Olea europaea & Helianthus annuus Seed Oils", role: "Non-stinging cerumenolytic lipids dissolving thick ear wax without moisture buildup", concentration: "Natural oil vehicle" },
        { name: "Pythium oligandrum", role: "Mycoparasitic clearance of otic Malassezia yeasts, fungi & bacterial biofilms", concentration: "Biological active" },
        { name: "Tocopherol with Zea Mays Extract", role: "Soothes inflamed ear canal epithelium & restores local lipid barrier", concentration: "Antioxidant repair" }
      ],
      analyticalConstituents: "10 ml biological otological oil (alcohol- and corticosteroid-free).",
      indications: [
        "Acute and chronic recurrent Otitis Externa (Malassezia yeast & mixed bacterial/ceruminous ears)",
        "Pendulous-eared breeds (Cocker Spaniel, Golden Retriever, Basset Hound) and atopic ear maintenance",
        "Sensitive, ulcerated, or steroid-fatigued ear canals needing gentle non-stinging cleansing"
      ],
      mechanismOfAction: [
        "Softens and lifts impacted cerumen and debris cleanly without drying or irritating sensitive canal skin.",
        "Activated by ear canal moisture/exudate, Pythium oligandrum competitively eliminates yeast & pathogenic biofilms.",
        "Tocopherol + Zea mays reduce canal pruritus, erythema, and malodor."
      ],
      dosingText: "Shake well. Instill 3–5 drops into the external ear canal, gently massage the base of the ear, and wipe away excess loosened wax with gauze.",
      dosingCalc: { type: "fixed", fixedDose: 4, freqPerDay: 1, unit: "drops/ear", fixedNote: "Instill 3–5 drops per affected ear once daily (or 2–3x weekly for maintenance) after checking tympanic membrane integrity." },
      clinicalEvidence:
        "Part of B.A.R.D's Czech veterinary Pythium biocontrol portfolio demonstrating significant reduction in otic yeast colonization, odor, and head-shaking.",
      clinicalSafetyNote: "Confirm tympanic membrane (eardrum) integrity via otoscopy prior to instilling any otic preparation.",
      customNotes: ""
    },
    {
      id: "pythie-fresh-breath",
      name: "Pythie Pet Fresh Breath",
      brand: "B.A.R.D",
      brandKey: "bard",
      binderPage: null,
      portfolioScope: "extended",
      sku: "BARD-FB-17",
      barcode: "8594058750571",
      category: "Veterinary Dentistry · Halitosis & Periodontal Biofilm Control",
      systems: ["GI & Enteric"],
      species: ["Dogs", "Cats"],
      form: "Oral Dental Oil Solution (10 ml)",
      packaging: "10 ml precision oral bottle",
      packSizeNum: 10,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store at 5–25 °C. Shake well before use.",
      image: "assets/products/pythie-pet-fresh-breath.webp",
      url: "https://vetsconcept.com/products/pythie-pet-fresh-breath/",
      slogan: "Bright Smiles, Fresh Breath — Biological Plaque, Tartar & Gingivitis Relief.",
      marketingMessage:
        "Brush-free biological oral care solution combining Olive Oil, Sunflower Seed Oil, Pythium oligandrum, and Vitamin E. Colonizes gingival pockets to digest odor-causing bacteria and volatile sulfur compound (VSC) biofilms—reducing halitosis, slowing plaque mineralization into tartar, and supporting healthy gums in brush-resistant dogs.",
      repHook:
        "Over 80% of owners fail daily toothbrushing and dread repeated anesthesia scalings. Pythie Fresh Breath degrades oral biofilms biologically right on the gumline without chemical chlorhexidine staining!",
      scientificTwist:
        "Targets Step 1 & Step 2 of periodontal pathogenesis—enzymatically disrupting bacterial dental plaque before it mineralizes into calculus and blocking VSC halitosis gases at the gum pocket.",
      mainIngredientsSummary: "Olive Oil, Pythium oligandrum, Sunflower Seed Oil & Tocopherol (Vitamin E).",
      fullComposition: [
        { name: "Pythium oligandrum", role: "Biologically disrupts pathogenic oral biofilms, anaerobic VSC producers & gingivitis flora", concentration: "Biological active" },
        { name: "Olea europaea & Helianthus annuus Oils", role: "Lipid film coating teeth & gingival crevices for prolonged retention", concentration: "Carrier matrix" },
        { name: "Tocopherol (Vitamin E)", role: "Antioxidant calming inflamed periodontal gingiva", concentration: "Mucosal antioxidant" }
      ],
      analyticalConstituents: "10 ml biological dental oil (fluoride-, alcohol-, and xylitol-free).",
      indications: [
        "Canine halitosis (bad breath from volatile sulfur compounds) and early-to-moderate gingivitis",
        "Plaque & calculus accumulation prevention between professional ultrasonic dental scalings",
        "Small/toy breeds and dogs intolerant of daily toothbrushing"
      ],
      mechanismOfAction: [
        "Lipid carrier adheres to enamel and subgingival pockets rather than washing away immediately with saliva.",
        "Pythium oligandrum targets and suppresses oral anaerobic bacteria producing VSCs and dental plaque.",
        "Reduces gingival bleeding, plaque maturation into calculus, and risk of secondary systemic bacteremia."
      ],
      dosingText: "Shake well and apply a few drops directly onto the gums/teeth once daily (ideally after the evening meal).",
      dosingCalc: { type: "fixed", fixedDose: 4, freqPerDay: 1, unit: "drops", fixedNote: "Apply 3–5 drops along left & right gumlines once daily after feeding." },
      clinicalEvidence:
        "Addresses owner brushing resistance and chlorhexidine-staining limits by delivering brush-free biological biofilm degradation.",
      clinicalSafetyNote: "100% xylitol-free, alcohol-free, and safe to swallow daily.",
      customNotes: ""
    },
    {
      id: "optiderma",
      name: "OptiDerma (50 g)",
      nameLogo: "assets/products/optiderma-logo.png",
      brand: "Vitasigna",
      brandKey: "vitasigna",
      binderPage: null,
      portfolioScope: "extended",
      sku: "VS05",
      barcode: "8683574118092",
      category: "Dermatology · Dermal Barrier & Coat Matrix Paste",
      systems: ["Dermatology, Wound & Otitis"],
      species: ["Cats", "Dogs"],
      form: "50 g Air-Tight Aluminum Tube",
      packaging: "50 g air-tight aluminum tube (Carton barcode: 18683574118105)",
      packSizeNum: 50,
      packUnit: "g",
      shelfLife: "24 months",
      storage: "Store in original aluminum tube below 25 °C (prevents omega-3 oxidation).",
      image: "assets/products/optiderma.png",
      url: "https://vetsconcept.com/",
      slogan: "The UAE's First Palatable Dermal Matrix Paste — Zero Liquid-Oil Mess.",
      marketingMessage:
        "Pioneering oral dermal reconstruction paste combining Marine Fish Oil (Omega-3 EPA/DHA) and Borage Oil (Omega-6 GLA) with Hyaluronic Acid, 750 mg/kg Biotin (B7), 5,000 mg/kg Zinc Oxide, 2,500 mg/kg Niacinamide (B3), and 25,000 mg/kg Vitamin E. Repairs epidermal lipid lamellae, hydrates atopic skin from within, and accelerates coat regrowth without fish-oil pump rejection.",
      repHook:
        "The Category-Exclusive UAE White Space Winner! Until now, clinics only had messy liquid fish-oil pumps (cats refuse them in food, and heat oxidizes them!) at ~AED 240 RRP. OptiDerma packs Marine Omega-3 + Borage GLA + Hyaluronic Acid + 750 mg/kg Biotin in an oxidation-proof aluminum paste at ~1/3 the cost!",
      scientificTwist:
        "Outside-In + Inside-Out Dermal Matrix: Replaces oxidized fish-oil pumps with an air-tight aluminum tube pairing anti-inflammatory EPA/DHA & GLA prostaglandins with dermal Hyaluronic Acid hydration and follicular keratinization nutrients (Biotin 750 mg/kg + Zinc 5,000 mg/kg + B3).",
      mainIngredientsSummary: "Marine Fish Oil (EPA/DHA), Borage Oil (GLA), Hyaluronic Acid, Biotin (750 mg/kg), Zinc (5 g/kg), Niacinamide (2.5 g/kg), Vit E.",
      fullComposition: [
        { name: "Marine Fish Oil (EPA/DHA) + Borage Oil (GLA)", role: "Shifts cutaneous eicosanoids from pruritic LTB4 to anti-inflammatory PGE1/PG3", concentration: "49.61% natural lipid matrix" },
        { name: "Hyaluronic Acid", role: "Restores dermal matrix water-binding capacity & barrier elasticity", concentration: "Hyaluronate matrix" },
        { name: "Vitamin E (3a700)", role: "Protects skin lipids & tube omega-3s from oxidative stress", concentration: "25,000 mg/kg · 1,250 mg/tube · 62.5 mg / 4 cm" },
        { name: "Zinc Oxide (3b603)", role: "Essential cofactor for epidermal proliferation, wound healing & zinc-responsive dermatosis", concentration: "5,000 mg/kg · 250 mg/tube · 12.5 mg / 4 cm" },
        { name: "Niacinamide / Vitamin B3 (3a315)", role: "Upregulates endogenous skin ceramide synthesis & reduces TEWL", concentration: "2,500 mg/kg · 125 mg/tube · 6.25 mg / 4 cm" },
        { name: "Biotin / Vitamin B7 (3a880)", role: "High-potency keratinocyte differentiation & rapid alopecia regrowth", concentration: "750 mg/kg · 37.5 mg/tube · 1.88 mg / 4 cm" },
        { name: "B-Complex (B1, B2, B6, B9, B12) + Beta-Carotene", role: "Complete metabolic support for follicular turn-over", concentration: "B2 200 · B1/B6/B9 150 · B12 2 mg/kg" }
      ],
      analyticalConstituents: "Crude Fat 49.61% · Crude Protein 6.20% · Crude Fibre 5.02% · Crude Ash 2.89% · Moisture 0.93%.",
      indications: [
        "Atopic dermatitis, allergic pruritus, miliary dermatitis, and dry flaky GCC climate skin",
        "Alopecia & coat-regrowth recovery following ringworm (Ecosin®), pyoderma, or parasitic mange",
        "Excessive seasonal shedding, dull brittle fur, and Zinc- or Biotin-responsive dermatoses",
        "Owners refusing liquid fish-oil pumps or capsule puncturing"
      ],
      mechanismOfAction: [
        "Marine EPA/DHA + Borage GLA downregulate cutaneous inflammatory cytokines and pruritic leukotrienes.",
        "Niacinamide & Lecithin stimulate intercellular ceramide assembly while Hyaluronic Acid locks in dermal moisture.",
        "High-dose Biotin (750 mg/kg) + Zinc (5,000 mg/kg) accelerate hair follicle anagen entry and tough keratin shaft formation."
      ],
      dosingText: "ONCE DAILY (SID): Kitten: 2 cm | Adult Cat (Month 1 Loading): 4 cm | Adult Cat (Maintenance): 2 cm | Dog: 4 cm per 5 kg body weight.",
      dosingCalc: { type: "cat_dog_stage_sid", kittenCm: 2, catLoadingCm: 4, catMaintCm: 2, dogCmPer5Kg: 4, gramsPerCm: 0.625, unit: "cm" },
      clinicalEvidence:
        "Designed as a superior compliance & affordability breakthrough versus liquid pump omega-3s (saving clinics ~65% while adding Hyaluronic Acid, Biotin & Zinc).",
      clinicalSafetyNote: "Vitasigna Wave 2 Launch SKU; aluminum barrier tube prevents omega-3 peroxide rancidity below 25 °C.",
      customNotes: ""
    },
    {
      id: "multimune",
      name: "MultiMune (30 ml)",
      nameLogo: "assets/products/multimune-logo.png",
      brand: "Vitasigna",
      brandKey: "vitasigna",
      binderPage: null,
      portfolioScope: "extended",
      sku: "VS04",
      barcode: "8683574118030",
      category: "Immunity · Astragalus + Synbiotic + Multivitamin Paste",
      systems: ["Immunity & Antiviral", "GI & Enteric"],
      species: ["Cats"],
      form: "Calibrated 30 ml Oral Syringe",
      packaging: "30 ml calibrated oral syringe (Carton barcode: 18683574118099)",
      packSizeNum: 30,
      packUnit: "ml",
      shelfLife: "24 months",
      storage: "Store in original packaging in a dry place below 25 °C. Protect from light & heat.",
      image: "assets/products/multimune.png",
      url: "https://vetsconcept.com/",
      slogan: "Astragalus + Dual Prebiotic + Full Multi-Vitamin & Trace Mineral Recovery Syringe.",
      marketingMessage:
        "All-in-one immune priming and convalescent recovery paste delivering 10,000 mg/L Astragalus membranaceus polysaccharides, dual prebiotics (Inulin + Oligofructose), 5,000 mg/L Vitamin C, Vitamins A, D3, E, K3, a full 9-vitamin B-Complex, and chelated Zinc, Copper, Selenium & Manganese in a mild, artificial-flavor-free 30 ml calibrated syringe.",
      repHook:
        "The daily wellness & post-illness bounce-back paste for kittens, post-op patients, vaccination visits, and picky cats—replacing separate multivitamin syrups and prebiotics in one exact ml syringe.",
      scientificTwist:
        "Integrates adaptive herbal immunomodulation (Astragalus astragalosides activating macrophages & T-cells) with mucosal GALT nourishment (Inulin + Oligofructose) and full micronutrient repletion (14 vitamins + 4 trace elements).",
      mainIngredientsSummary: "Astragalus membranaceus (10 g/L), Inulin, Oligofructose, Vit C (5 g/L), A, D3, E, K3, Full B-Complex, Zn, Cu, Se, Mn.",
      fullComposition: [
        { name: "Astragalus membranaceus Extract", role: "Polysaccharide immunostimulant enhancing phagocytosis, NK cells & vaccine titers", concentration: "10,000 mg/L · 300 mg/pack · 20 mg / 2 ml" },
        { name: "Inulin + Oligofructose", role: "Dual prebiotic substrate strengthening GALT gut-immune barrier (70% of immunity)", concentration: "Synbiotic base" },
        { name: "Vitamin C (3a300) + Vitamin E + Beta-Carotene", role: "Antioxidant leukocyte protection during infection & stress", concentration: "Vit C 5,000 mg/L (10 mg/2 ml) · Vit E 1,000 IU/L" },
        { name: "Vitamins A (350k IU/L), D3 (5k IU/L) & K3 (2.5 mg/L)", role: "Mucosal epithelial integrity, calcium immunity & coagulation support", concentration: "Fat-soluble triad" },
        { name: "Full B-Complex (B1, B2, B3 2,000mg, B5 750mg, B6, B7, B9, B12)", role: "Energy metabolism, convalescent appetite recovery & erythrocyte synthesis", concentration: "8-vitamin energy matrix" },
        { name: "Zinc (1,000 mg/L), Mn (50 mg), Cu (25 mg), Se (0.75 mg)", role: "Essential metalloenzyme cofactors for SOD antioxidant & antibody production", concentration: "4 trace elements" }
      ],
      analyticalConstituents: "Crude Protein 6.54% · Crude Fat 3.44% · Crude Fibre 3.23% · Crude Ash 38.30% · Zero artificial flavorings.",
      indications: [
        "Kitten growth spurts, weaning stress, and pre-/post-vaccination immune response optimization",
        "Convalescence after surgery, infectious diseases, parasitism, or prolonged anorexia",
        "Chronic immunodeficiency support & geriatric micronutrient replenishment",
        "Stressful transitions (adoption, relocation, boarding)"
      ],
      mechanismOfAction: [
        "Astragalus saponins & polysaccharides upregulate T-lymphocyte activation and mucosal secretory IgA.",
        "Inulin and Oligofructose nourish beneficial colonic flora to strengthen gut-associated lymphoid tissue (GALT).",
        "Complete spectrum of fat/water-soluble vitamins and Selenium/Zinc corrects subclinical deficiencies immediately."
      ],
      dosingText: "ONCE DAILY (SID) directly or mixed with food: Kitten: 1–2 ml/day | Adult Cat: 2 ml/day.",
      dosingCalc: { type: "cat_stage_sid", kittenDose: 1.5, adultDose: 2, freqPerDay: 1, unit: "ml", maxDays: 30 },
      clinicalEvidence:
        "Validated per Vitasigna TDS26095 (EU Reg EC 183/2005 compliant) with strict microbiological quality (<10 CFU/g yeast/mold, Salmonella absent).",
      clinicalSafetyNote: "Neutral, mild flavor profile designed for long-term daily acceptance without taste fatigue.",
      customNotes: ""
    }
  ]
};
