import { siteMeta } from "../site";
import type { Content } from "../types";

/**
 * English (en) content — full translation of the zh-TW source
 * (`content/site.ts`, `content/equipment.ts`, `content/ai-benchmarks.ts`,
 * `content/ui.ts`).
 *
 * Locale-independent values are carried over unchanged: `siteMeta`
 * (url / email / phone / phoneHref), nav `href`, equipment `slug` and `image`,
 * `/media` paths, Japanese OEM brand names, AI model and product names,
 * and every `{placeholder}` name used by `fmt()` (lib/i18n.ts).
 *
 * Note: `nameZh` is the "primary name" slot in the layout (rendered as the
 * heading), `nameEn` the small Latin subtitle beside it — in English that pairs
 * the display name with the full legal name.
 */

const addressParts = {
  streetAddress: "10/F, Chi Sau Commercial Building, 5 Jordan Road",
  addressLocality: "Jordan, Kowloon",
  addressRegion: "Hong Kong",
  addressCountry: "HK",
};

const content: Content = {
  site: {
    ...siteMeta,
    nameZh: "BETTER Science Technology",
    nameEn: "BETTER SCIENCE TECHNOLOGY CO., LIMITED",
    brand: "BETTER",
    tagline: "Advanced process equipment × AI, one-stop",
    address: `${addressParts.streetAddress}, ${addressParts.addressLocality}, ${addressParts.addressRegion}`,
    addressParts,
    description:
      "Advanced semiconductor equipment across all nine core process segments — procurement, rigging and shipping, technology transfer, training and AI.",
  },

  nav: [
    { label: "About", href: "/about" },
    { label: "Equipment", href: "/equipment" },
    { label: "AI Manufacturing", href: "/ai" },
    { label: "Services", href: "/services" },
    { label: "AR/VR", href: "/ar-vr" },
    { label: "Contact", href: "/contact" },
  ],

  stats: [
    { value: "9+", label: "Core process segments" },
    { value: "20+", label: "Japanese OEM brands" },
    { value: "20+", label: "Benchmark AI models deployed" },
    { value: "HK", label: "Hong Kong base, Greater China reach" },
  ],

  services: [
    {
      title: "Equipment Procurement",
      desc: "Direct Japanese OEM channels, new and used tool evaluation, full inspection reports.",
    },
    {
      title: "De-install, Rigging & Shipping",
      desc: "Cleanroom-grade de-install, shock-proof packing, international freight and insurance, install and positioning.",
    },
    {
      title: "Advanced Process Technology Transfer",
      desc: "Process recipe transfer, yield ramp support, AI model deployment.",
    },
    {
      title: "Talent Training",
      desc: "Operation and maintenance certification, AI smart manufacturing workshops, on-site corporate training.",
    },
  ],

  equipmentSegments: [
    {
      slug: "lithography",
      no: "01",
      nameZh: "Lithography",
      nameEn: "Patterning",
      tagline:
        "Where advanced patterning begins — the step that sets the linewidth limit of every generation.",
      description:
        "Photolithography is the heart of the advanced process: the precision of the exposure tool and the coater-developer decides what linewidth and overlay you can hold. We sell and service the full range of Japanese scanners, including forward-looking routes such as nanoimprint.",
      brands: [
        { name: "NIKON", focus: "Full exposure tool range" },
        {
          name: "CANON",
          focus: "Full exposure tool range, incl. nanoimprint (NIL)",
        },
        { name: "TEL", focus: "Coat/develop (coater-developer) systems" },
        { name: "DNS", focus: "Coat/develop (coater-developer) systems" },
      ],
      ai: [
        {
          model: "LithoDreamer",
          detail:
            "Generative lithography model for exposure-condition exploration and process-window optimization",
          result: "Far faster process-window exploration",
        },
        {
          model: "ILT (Inverse Lithography)",
          detail:
            "Inverse-designed mask patterns, GPU-accelerated convergence, aligned to advanced-node OPC requirements",
          result: "Mask optimization at advanced nodes",
        },
        {
          model: "Explainable GAT (ASP-DAC'26)",
          detail:
            "Layout hotspot detection with an 8-head graph attention network",
          result: "5–12× less memory than image-based methods",
        },
        {
          model: "SEMVision H20",
          detail:
            "Deep-learning classification for e-beam review, retrained continuously on the line",
          result: "3× review speed, deployed at 2nm/GAA",
        },
      ],
      image: "/media/m-eq-01.webp",
    },
    {
      slug: "etch",
      no: "02",
      nameZh: "Plasma Etch",
      nameEn: "Pattern Transfer",
      tagline:
        "Nanoscale sculpting — cutting the circuit blueprint into the wafer.",
      description:
        "Etch decides the final profile and sidewall quality of every transferred pattern. We represent TEL and SAMCO etch equipment from Japan, with complete support from procurement through installation and maintenance.",
      brands: [
        { name: "TEL", focus: "Plasma etch systems" },
        { name: "SAMCO", focus: "Etch and surface treatment systems" },
      ],
      ai: [
        {
          model: "TSMC Smart Manufacturing",
          detail:
            "RNN (time-series FDC) plus federated learning across chamber sensor streams",
          result: "~92% yield-impact prediction (28–3nm), escape rate -15%",
        },
        {
          model: "Digital Twin chamber simulation",
          detail:
            "Real-time virtual mirror of etch chamber state, supporting predictive maintenance",
          result: "Less unplanned downtime",
        },
      ],
      image: "/media/m-eq-02.webp",
    },
    {
      slug: "cvd",
      no: "03",
      nameZh: "CVD",
      nameEn: "Chemical Vapor Deposition",
      tagline:
        "Atomic-scale film stacks that build the three-dimensional device.",
      description:
        "CVD governs the quality of dielectric and conductive films. We sell and service KE and MATSUSHITA chemical vapor deposition equipment from Japan, supporting the film-uniformity demands of advanced nodes.",
      brands: [
        { name: "KE", focus: "CVD deposition systems" },
        { name: "MATSUSHITA", focus: "CVD deposition systems" },
      ],
      ai: [
        {
          model: "DeepOHeat-v1",
          detail:
            "DeepONet + KAN with GMRES refinement; physics-informed training needs no simulation data",
          result: "MAPE 0.035%, training -62×, memory -31×",
        },
        {
          model: "ThermEDGe / IREDGe",
          detail: "Joint thermal-IR encoder-decoder CNN",
          result: "Average IR error 0.053mV",
        },
      ],
      image: "/media/m-eq-03.webp",
    },
    {
      slug: "bake",
      no: "04",
      nameZh: "Hot-Plate Bake",
      nameEn: "Thermal Processing",
      tagline:
        "Precise command of the temperature curve decides how resist and film finally behave.",
      description:
        "Bake steps drive resist cure, solvent evolution and film stress. We represent KE and TAZMO, providing sales and service for bake process equipment.",
      brands: [
        { name: "KE", focus: "Bake process equipment" },
        { name: "TAZMO", focus: "Bake process equipment" },
      ],
      ai: [
        {
          model: "TTSV-HMO",
          detail:
            "2.5D electro-thermal co-equivalent model with hybrid metaheuristics (PSO+SA)",
          result: "Temperature MAE 0.35%, impedance 3.97%",
        },
        {
          model: "Thermal-profile Digital Twin",
          detail:
            "Real-time mapping of bake temperature curves with deviation alerts",
          result: "Thermal process drift caught early",
        },
      ],
      image: "/media/m-eq-04.webp",
    },
    {
      slug: "ion-implant",
      no: "05",
      nameZh: "Ion Implantation",
      nameEn: "Doping",
      tagline:
        "Nanoscale control of dopant concentration — the electrical soul of the device.",
      description:
        "Ion implantation sets the dopant profile of the device channel. We supply and service implanters from the two leading Japanese makers, ULVAC and NISSIN.",
      brands: [
        { name: "ULVAC", focus: "Ion implantation systems" },
        { name: "NISSIN", focus: "Ion implantation systems" },
      ],
      ai: [
        {
          model: "BPINN-EM-Post",
          detail:
            "Bayesian PINN combining Korhonen PDE physics residuals with observations and uncertainty quantification",
          result:
            "Overcomes PINN overfitting, supports multi-segment lifetime distributions",
        },
        {
          model: "Dey et al. 10-layer NN",
          detail:
            "Regression on J, L, T and IR drop plus MTTF failure classification",
          result: "MTTF prediction on par with exact models, far faster",
        },
      ],
      image: "/media/m-eq-05.webp",
    },
    {
      slug: "cmp",
      no: "06",
      nameZh: "CMP",
      nameEn: "Chemical Mechanical Polishing",
      tagline:
        "The planarization step that lets every layer start from a perfect surface.",
      description:
        "CMP holds planarity through multilevel interconnect. We represent EBARA and ACCRETECH CMP polishers from Japan, with sales and service.",
      brands: [
        { name: "EBARA", focus: "CMP polishing systems" },
        { name: "ACCRETECH", focus: "CMP polishing systems" },
      ],
      ai: [
        {
          model: "MaxViT / U-Net",
          detail:
            "Static IR drop: MaxViT encoder with U-Net/FPN decoder (SPICE converted to images)",
          result: "MAE<15×10⁻⁵V, 10–30× faster than NGSPICE",
        },
        {
          model: "ICCAD'23 winning flow",
          detail:
            "ConvNeXtV2-Nano + UPerNet electrical-simulation surrogate for planarity correlation",
          result: "MAE 0.075mV, F1 0.56",
        },
      ],
      image: "/media/m-eq-06.webp",
    },
    {
      slug: "clean",
      no: "07",
      nameZh: "Wafer Cleaning",
      nameEn: "Contamination Control",
      tagline:
        "A clean start between every step — and the end of particles and metallic contamination.",
      description:
        "Cleaning controls particles and metallic contamination on the wafer surface; it is the invisible guardian of yield. We sell and service DNS and TEL wafer cleaning equipment.",
      brands: [
        { name: "DNS", focus: "Wafer cleaning systems" },
        { name: "TEL", focus: "Wafer cleaning systems" },
      ],
      ai: [
        {
          model: "TSMC Smart Manufacturing",
          detail:
            "FDC time-series anomaly detection with RNN and federated learning",
          result: "~92% yield-impact prediction, escape rate -15%",
        },
        {
          model: "PDNNet",
          detail:
            "Heterogeneous GNN + CNN dynamic IR analysis for process-to-electrical correlation",
          result: "NMAE improved 39.3%, 545× speedup",
        },
      ],
      image: "/media/m-eq-07.webp",
    },
    {
      slug: "test-inspection",
      no: "08",
      nameZh: "Wafer Inspection & Test",
      nameEn: "Metrology",
      tagline:
        "The segment where AI has gone deepest — the quality of every die made visible.",
      description:
        "Inspection and test is the most mature ground for AI, from wafer-map defect classification through adaptive test. We sell and service ADVANTEST and LASERTECHNIK equipment from Japan and integrate the most current AI models with it.",
      brands: [
        { name: "ADVANTEST", focus: "Wafer test systems" },
        { name: "LASERTECHNIK", focus: "Optical inspection systems" },
      ],
      ai: [
        {
          model: "G2LGAN + CNN",
          detail:
            "Two-stage GAN augmentation with MobileNetV2 wafer-map defect classification",
          result: "Acc 98.39%, F1 93.01%",
        },
        {
          model: "CNN-ESN",
          detail:
            "ResNet34 with an echo state network, robust on noisy wafer maps",
          result: "Clean 94.74%, noisy 87.30%",
        },
        {
          model: "IBM ASMC",
          detail:
            "Semi-supervised ViT (DINOv2) SEM defect classification, <15 images per class",
          result: ">90% even with few samples",
        },
        {
          model: "PDF Exensio",
          detail:
            "XGBoost + PCA yield prediction across defect, metrology, e-test and FDC data",
          result: "Tunable threshold balances overkill and underkill",
        },
        {
          model: "KGD / outlier detection",
          detail:
            "GPR spatial modeling with conformal prediction QR and CatBoost",
          result: "Beats DPAT; ~90% Vmin coverage guarantee",
        },
        {
          model: "InF-ATPG",
          detail: "FFR partitioning with QGNN and DQN",
          result: "Backtracks -55.06%, UFP 0.50%",
        },
        {
          model: "GPU real-time adaptive test",
          detail: "GPU-accelerated ML deployed in production",
          result: "Blackwell volume production: -25% test time",
        },
        {
          model: "Dual-path spatiotemporal model (DATE'25)",
          detail: "3D SW-MSA transformer for dynamic IR hotspot prediction",
          result: "Outperforms 2D/3D CNNs and recurrent U-Net",
        },
      ],
      image: "/media/m-eq-08.webp",
    },
    {
      slug: "mask",
      no: "09",
      nameZh: "Photomask",
      nameEn: "Mask Writing",
      tagline:
        "The master copy of the circuit — the first blueprint of every advanced node.",
      description:
        "The photomask is where cost and precision peak at advanced nodes. We sell and service NUFLARE and JEOL mask process equipment from Japan, including e-beam mask writing.",
      brands: [
        { name: "NUFLARE", focus: "E-beam mask writing systems" },
        { name: "JEOL", focus: "E-beam mask writing systems" },
      ],
      ai: [
        {
          model: "ILT (Inverse Lithography)",
          detail:
            "Inverse-designed mask patterns with GPU-accelerated convergence",
          result: "Mask optimization at advanced nodes",
        },
        {
          model: "LithoDreamer",
          detail: "Generative mask optimization and process-window exploration",
          result: "Faster mask design iteration",
        },
        {
          model: "SEMVision H20",
          detail: "Deep-learning classification for e-beam review",
          result: "3× review speed, deployed at 2nm/GAA",
        },
      ],
      image: "/media/m-eq-09.webp",
    },
  ],

  aiBenchmarks: [
    {
      domain: "Wafer map defect classification",
      model: "G2LGAN + CNN",
      year: "2025",
      architecture: "Two-stage GAN augmentation + MobileNetV2",
      input: "Wafer map images (class-imbalanced data)",
      metrics: "Accuracy / F1 / 1-NN (generation quality)",
      result: "Acc 98.39%, F1 93.01%",
    },
    {
      domain: "Wafer map defect classification",
      model: "CNN-ESN",
      year: "2026",
      architecture: "ResNet34 + echo state network",
      input: "Noisy wafer maps",
      metrics: "Accuracy (robustness at σ=0.1 noise)",
      result: "Clean 94.74%, noisy 87.30%",
    },
    {
      domain: "SEM defect classification",
      model: "IBM ASMC",
      year: "2025",
      architecture: "ViT (DINOv2) + semi-supervised learning",
      input: "SEM images (<15 per class)",
      metrics: "Classification accuracy",
      result: ">90% (few-shot)",
    },
    {
      domain: "Yield prediction",
      model: "PDF Exensio",
      year: "2025",
      architecture: "XGBoost + PCA",
      input: "Inline defect, metrology, e-test and FDC data",
      metrics: "Die/wafer pass-fail, precision/recall",
      result: "Tunable threshold balances overkill/underkill",
    },
    {
      domain: "Yield root cause",
      model: "TSMC Smart Manufacturing",
      year: "2025",
      architecture: "RNN (time-series FDC) + federated learning",
      input: "Equipment sensor time series, inspection data",
      metrics: "Prediction accuracy for yield-impacting defects",
      result: "~92% (28–3nm), escape rate -15%",
    },
    {
      domain: "Thermal simulation surrogate",
      model: "DeepOHeat-v1",
      year: "2025",
      architecture: "DeepONet + KAN + GMRES refinement",
      input:
        "Power maps / floorplan (physics-informed training, no simulation data required)",
      metrics: "MAPE, training time, memory",
      result: "MAPE 0.035%, training -62×, memory -31×",
    },
    {
      domain: "Joint thermal-IR",
      model: "ThermEDGe / IREDGe",
      year: "2024",
      architecture: "Encoder-decoder CNN",
      input: "Time-varying power maps, PDN density",
      metrics: "IR error (mV), temperature contours",
      result: "Average IR error 0.053mV",
    },
    {
      domain: "2.5D electro-thermal co-design",
      model: "TTSV-HMO",
      year: "2025",
      architecture: "Equivalent model + hybrid metaheuristics (PSO+SA)",
      input: "TTSV pitch, chiplet placement, power density",
      metrics: "Temperature/impedance MAE, fitness",
      result: "Temperature MAE 0.35%, impedance 3.97%",
    },
    {
      domain: "Static IR drop",
      model: "MaxViT / U-Net",
      year: "2026",
      architecture: "MaxViT encoder + U-Net/FPN decoder",
      input: "Resistance, current and power-pad maps (SPICE converted to images)",
      metrics: "MAE, F1 (>90% peak hotspots), inference time",
      result: "MAE<15×10⁻⁵V, 10–30× faster than NGSPICE",
    },
    {
      domain: "Static IR drop",
      model: "ICCAD'23 winning flow",
      year: "2023",
      architecture: "ConvNeXtV2-Nano + UPerNet",
      input: "Per-metal-layer resistance maps + effective distance maps",
      metrics: "MAE (mV), F1",
      result: "MAE 0.075mV, F1 0.56",
    },
    {
      domain: "Dynamic IR drop",
      model: "PDNNet",
      year: "2024",
      architecture: "Heterogeneous GNN (PDNGraph) + CNN",
      input: "PDN structure graph + dynamic current maps",
      metrics: "NMAE, speedup",
      result: "NMAE improved 39.3%, 545× speedup",
    },
    {
      domain: "Dynamic IR drop",
      model: "Dual-path spatiotemporal model (DATE'25)",
      year: "2025",
      architecture: "3D SW-MSA transformer",
      input:
        "Window-decomposed power maps (internal/switching/leakage/toggle rate)",
      metrics: "Hotspot prediction accuracy",
      result: "Outperforms 2D/3D CNNs and recurrent U-Net",
    },
    {
      domain: "Electromigration",
      model: "Dey et al.",
      year: "2020",
      architecture: "10-layer NN regression + logistic regression classifier",
      input: "J, L, T, IR drop, MTTF labels (KLU + Black)",
      metrics: "R², AMSE, failing-segment detection",
      result: "Far faster, MTTF on par with exact models",
    },
    {
      domain: "Electromigration",
      model: "BPINN-EM-Post",
      year: "2025",
      architecture: "Bayesian PINN",
      input: "Korhonen PDE physics residuals + observations",
      metrics: "Uncertainty quantification, lifetime distribution",
      result: "Overcomes PINN overfitting, supports multi-segment lines",
    },
    {
      domain: "ATPG",
      model: "InF-ATPG",
      year: "2025",
      architecture: "FFR partitioning + QGNN + DQN",
      input: "Logic state, SCOAP controllability/observability",
      metrics: "Backtracks, fault coverage, UFP",
      result: "Backtracks -55.06%, UFP 0.50%",
    },
    {
      domain: "ATPG (commercial)",
      model: "Synopsys TSO.ai",
      year: "2024",
      architecture: "AI setup tuning (black-box optimization)",
      input: "Design characteristics, ATPG engine behavior, constraints",
      metrics: "Pattern count, coverage, convergence iterations",
      result: "Patterns -20~25% (over 50% in some cases)",
    },
    {
      domain: "BIST enhancement",
      model: "LITE",
      year: "2025",
      architecture: "Standard-cell scan enhancement + SCOAP analysis",
      input: "Netlist hypergraph, CC0/CC1/CObs",
      metrics: "Pattern count, random pattern coverage",
      result: "ATPG patterns -31%, better RPR coverage",
    },
    {
      domain: "KGD / outlier detection",
      model: "GPR / RevTransC / conformal prediction",
      year: "2025",
      architecture:
        "GPR spatial modeling, unsupervised transformation, conformal QR + CatBoost",
      input: "Wafer-level parametric test data, WAT",
      metrics: "AUROC, DPPM, Vmin interval coverage",
      result: "Beats DPAT; ~90% Vmin coverage guarantee",
    },
    {
      domain: "Test time",
      model: "GPU real-time adaptive test",
      year: "2025",
      architecture: "GPU-accelerated ML (production deployment)",
      input: "Real-time test data streams",
      metrics: "Test time, defect coverage retention",
      result: "Blackwell volume production: -25% test time",
    },
    {
      domain: "Layout hotspots",
      model: "Explainable GAT (ASP-DAC'26)",
      year: "2026",
      architecture: "Graph attention network (8 heads)",
      input: "Layout graph (5-dimensional node features, adjacency matrix)",
      metrics: "Recall, false alarm rate, explainability",
      result: "5–12× less memory than image-based methods",
    },
    {
      domain: "e-beam review",
      model: "SEMVision H20",
      year: "2025",
      architecture: "Deep-learning image classification (continuous retraining)",
      input: "CFE e-beam images",
      metrics: "Review speed, real vs. nuisance defect separation",
      result: "3× speed, deployed at 2nm/GAA customers",
    },
  ],

  ui: {
    meta: {
      titleTemplate: "%s | BETTER Science Technology",
      titleDefault: "{nameZh} — {tagline}",
      ogTitle: "{nameZh}",
    },

    nav: {
      wordmark: "Science Technology",
      brandFirst: true,
      logoAlt: "BETTER Science Technology logo",
      homeAriaLabel: "Home",
      primaryMenuLabel: "Main menu",
      mobileMenuLabel: "Mobile main menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      contactCta: "Contact Us",
      languageSwitcher: "Language selection",
    },

    footer: {
      logoAlt: "BETTER Science Technology logo",
      navLabel: "Footer navigation",
      linksTitle: "Links",
      contactTitle: "Contact",
      copyright: "© {year} {company}",
      credit: "Website design by ",
      creditName: "顯藝科技",
    },

    common: {
      segmentImageAlt: "{nameZh} equipment — illustrative image",
      segmentCardCta: "View details →",
      brandSeparator: " · ",
    },

    home: {
      heroEyebrow: "BETTER SCIENCE TECHNOLOGY",
      heroTitleBefore: "Advanced process equipment × ",
      heroTitleAccent: "AI",
      heroTitleAfter: ", one-stop",
      heroDesc:
        "Equipment procurement across nine core process segments, rigging and shipping, technology transfer and talent training — integrated with the most advanced AI applications in the industry.",
      heroCtaPrimary: "Explore the nine segments",
      heroCtaSecondary: "Contact us",
      scrollHint: "Scroll ↓",
      marquee: [
        "Procurement",
        "Rigging & shipping",
        "Technology transfer",
        "Talent training",
        "AI applications",
      ],
      equipment: {
        eyebrow: "Equipment",
        title: "Nine Core Process Segments",
        desc: "From photolithography to photomask, we cover every critical step of the advanced process — each one backed by Japanese OEM equipment and a matching AI application.",
      },
      ai: {
        eyebrow: "AI Solutions",
        title: "Every tool comes with an AI brain",
        pillars: [
          {
            title: "Digital Twin",
            desc: "A live virtual mirror of chambers and production lines, for predictive maintenance and virtual-to-real calibration.",
          },
          {
            title: "Physics-informed Simulation",
            desc: "DeepONet and PINN surrogate models infer thermal, IR and EM behavior without mountains of simulation data.",
          },
          {
            title: "LithoDreamer · ILT",
            desc: "Generative lithography models and inverse lithography, aligned to advanced-node OPC requirements.",
          },
        ],
        link: "See the full AI picture →",
        highlights: [
          {
            value: "98.39%",
            label: "Wafer map defect classification accuracy",
            sub: "G2LGAN + CNN",
          },
          {
            value: "0.035%",
            label: "Thermal simulation MAPE",
            sub: "DeepOHeat-v1 · 62× faster training",
          },
          {
            value: "-55.06%",
            label: "ATPG backtrack reduction",
            sub: "InF-ATPG",
          },
          {
            value: "-25%",
            label: "Test time",
            sub: "GPU real-time adaptive test",
          },
        ],
      },
      services: {
        eyebrow: "What we do",
        title: "Services",
        desc: "From the day a tool leaves its old fab to the day it ramps in yours, we stay with it through the whole life cycle.",
        cardCta: "Learn more →",
      },
      brandWallTitle: "Japanese OEM partners",
      cta: {
        title: "Need a tool evaluation or a rigging quote?",
        desc: "Email or call with your requirements and we will reply within one business day.",
      },
    },

    about: {
      metaTitle: "About Us",
      metaDescription:
        "BETTER Science Technology connects Japanese advanced semiconductor equipment with Greater China manufacturing from its Hong Kong base in Jordan, Kowloon.",
      heroEyebrow: "Company",
      heroTitle:
        "A Hong Kong hub linking Japanese advanced equipment with Greater China manufacturing",
      heroImageAlt: "Semiconductor cleanroom corridor",
      company: { eyebrow: "Who we are", title: "Company Profile" },
      intro1:
        "{brand} Science Technology is based in Jordan, Kowloon, Hong Kong — the natural midpoint between Japan's equipment makers and the manufacturing base of Greater China. We focus on the complete life cycle of advanced semiconductor equipment, from sourcing at the origin to installation and volume production, all handled by one team.",
      intro2:
        "As advanced nodes and AI smart manufacturing reshape the industry, we serve foundry, IDM and OSAT customers along five lines of business:",
      directions: [
        "Equipment procurement across the nine core semiconductor process segments",
        "Equipment de-install, rigging and shipping services",
        "Advanced process technology transfer",
        "Advanced semiconductor talent training",
        "AI × advanced manufacturing equipment integration",
      ],
      overviewImageAlt: "Fab tool bay with overhead wafer transport",
      capabilities: {
        eyebrow: "How we work",
        title: "Core Capabilities",
        desc: "Six links in one chain, handled by a single team — no information lost and no ownership dropped between hand-offs.",
      },
      timeline: [
        {
          title: "Procurement",
          desc: "Direct Japanese OEM channels; new and used tool evaluation and inspection.",
        },
        {
          title: "De-install",
          desc: "Cleanroom-grade de-install with full shock protection throughout.",
        },
        {
          title: "Shipping",
          desc: "International freight, customs clearance and door-to-door insurance.",
        },
        {
          title: "Install & calibrate",
          desc: "Positioning, leveling and power-on acceptance.",
        },
        {
          title: "Technology transfer",
          desc: "Process recipe transfer and yield ramp support.",
        },
        {
          title: "Training",
          desc: "Operation and maintenance certification plus AI workshops.",
        },
      ],
      location: { eyebrow: "Where we are", title: "Our Base" },
      locationCard: {
        eyebrow: "Hong Kong — Jordan",
        title: "Hong Kong Office",
        desc: "Minutes from Jordan MTR station and well placed for Hong Kong International Airport and the Pearl River Delta manufacturing belt — our forward post between Japanese OEMs and Greater China customers.",
        imageAlt: "Abstract map of the Jordan district",
      },
    },

    equipment: {
      metaTitle: "Process Equipment",
      metaDescription:
        "Procurement, rigging and shipping, and AI integration for all nine core process segments: litho, etch, CVD, bake, implant, CMP, clean, test, mask.",
      heroEyebrow: "Equipment",
      heroTitle: "Nine Core Process Segments",
      heroDesc:
        "From photolithography to photomask, we represent Japanese OEM equipment across all nine core process segments and handle procurement, rigging and shipping, maintenance and AI integration in one place.",
      heroImageAlt: "Panoramic view of a wafer fab",
      processFlow: {
        eyebrow: "Process flow",
        title: "Process Walkthrough",
        desc: "Arranged in advanced-process order — select any node to see the equipment and AI applications in that segment.",
      },
      processFlowNavLabel: "Process flow navigation",
      segments: {
        eyebrow: "Nine segments",
        title: "Equipment Overview",
        desc: "Every segment lists its represented brands and its benchmark AI models — select a card for full specifications and services.",
      },
    },

    equipmentSegment: {
      backToIndex: "← All process equipment",
      process: { eyebrow: "The step", title: "Process Overview" },
      brands: {
        eyebrow: "Partners",
        title: "Represented Brands",
        desc: "Official Japanese OEM channels, with sales and service under one roof.",
      },
      brandChip: "Sales / service",
      specs: {
        eyebrow: "Reference data",
        title: "Equipment Specifications",
        desc: "A snapshot of the main tool categories per brand; full specifications come with the quote.",
      },
      specTable: {
        headerModel: "Tool category",
        headerNode: "Applicable nodes",
        headerSpec: "Key specifications",
        caption:
          "{nameZh} equipment specifications (sample data; the formal quote governs)",
        note: "※ Sample data, for evaluation only. Actual models, applicable nodes and specifications are confirmed in the formal quote.",
        rows: {
          lithography: {
            node: "Advanced nodes down to 2nm / GAA",
            spec: "Linewidth and overlay accuracy by tool configuration",
          },
          etch: {
            node: "28nm–3nm",
            spec: "Etch selectivity and uniformity by chamber configuration",
          },
          cvd: {
            node: "Advanced-node thin films",
            spec: "Film thickness uniformity by tool configuration",
          },
          bake: {
            node: "All nodes",
            spec: "Temperature uniformity and profile control by tool configuration",
          },
          "ion-implant": {
            node: "All doping processes",
            spec: "Dose and energy range by tool configuration",
          },
          cmp: {
            node: "Multilevel interconnect planarization",
            spec: "Removal rate and polish uniformity by tool configuration",
          },
          clean: {
            node: "All nodes",
            spec: "Particle and metallic contamination control by tool configuration",
          },
          "test-inspection": {
            node: "Wafer-level test and advanced packaging",
            spec: "Channel count and accuracy by tool configuration",
          },
          mask: {
            node: "Advanced-node masks",
            spec: "Write accuracy and defect density by tool configuration",
          },
        },
      },
      ai: {
        eyebrow: "Under the hood",
        title: "AI Integration",
        desc: "Benchmark models published between 2024 and 2026, deployed together with the tool.",
      },
      serviceFlow: {
        eyebrow: "End to end",
        title: "Service Flow",
        desc: "One point of contact from purchase order to acceptance.",
      },
      serviceFlowSteps: [
        "Procurement",
        "De-install",
        "Shipping",
        "Installation",
        "Acceptance",
      ],
      cta: {
        title: "Request the tool list and a quote",
        desc: "We provide new and used tool evaluation, specification confirmation and rigging quotes for {nameZh} equipment. Email us to get started.",
      },
      prevNext: {
        navLabel: "Segment navigation",
        prev: "← Previous",
        next: "Next →",
      },
    },

    ai: {
      metaTitle: "AI Smart Manufacturing",
      metaDescription:
        "Digital Twin, physics simulation, LithoDreamer and ILT — four core architectures and 21 benchmark AI models that make AI standard on every process tool.",
      heroEyebrow: "AI Solutions",
      heroTitleAccent: "AI",
      heroTitleAfter: " is standard equipment on every tool",
      heroDesc:
        "From digital twins and physics-informed simulation to generative lithography and inverse lithography, BETTER brings the most advanced AI models to all nine core process segments — so every tool has a brain from the day it is installed.",
      architectures: {
        eyebrow: "The foundation",
        title: "Four Core Architectures",
        desc: "Every AI deployment we run stands on one of these four architectures, each matched to a different kind of process data and physical problem.",
      },
      architectureItems: [
        {
          title: "Digital Twin",
          subtitle: "Real-time chamber mirror",
          image: "/media/m-ai-02.webp",
          desc: "A live virtual mirror of equipment chambers and production lines, supporting predictive maintenance and virtual-to-real calibration.",
        },
        {
          title: "Physics Simulation",
          subtitle: "Physics-informed surrogates",
          image: "/media/m-ai-03.webp",
          desc: "DeepONet and PINN-class surrogate models trained on physics residuals infer thermal, IR and EM behavior without large simulation datasets.",
        },
        {
          title: "LithoDreamer",
          subtitle: "Generative litho model",
          image: "/media/m-ai-04.webp",
          desc: "A generative lithography model that supports exposure-condition exploration and process-window optimization.",
        },
        {
          title: "ILT",
          subtitle: "Inverse Lithography Technology",
          image: "/media/m-eq-09.webp",
          desc: "Inverse-designed mask patterns with GPU-accelerated convergence, aligned to advanced-node OPC requirements.",
        },
      ],
      benchmarks: {
        eyebrow: "The evidence",
        title: "AI Benchmark Table",
        desc: "21 representative models (2020–2026) spanning wafer map and SEM defect classification, yield prediction, thermal simulation, IR drop, electromigration, ATPG / BIST, KGD, test time, layout hotspots and e-beam review. Filter by domain, sort by year, or search by keyword.",
      },
      process: {
        eyebrow: "Deployment flow",
        title: "How We Deploy AI",
        desc: "Four steps that take a benchmark model from data inventory to continuous learning on your line.",
      },
      processSteps: [
        {
          no: "01",
          title: "Data inventory",
          desc: "We audit in-fab FDC sensor time series, inspection images, wafer maps and historical yield data, then assess quality and usability.",
        },
        {
          no: "02",
          title: "Model selection",
          desc: "Against the benchmark table above, we shortlist architectures by data type and target metric, then validate at small scale.",
        },
        {
          no: "03",
          title: "FDC / SECS-GEM integration",
          desc: "We connect equipment interfaces and data pipelines, then deploy real-time inference into your production systems.",
        },
        {
          no: "04",
          title: "Continuous learning",
          desc: "Once live, models keep retraining on new line data so performance improves and accuracy holds over the long run.",
        },
      ],
      cta: {
        title: "Book an AI × equipment assessment",
        desc: "Tell us your tool mix and where your data stands today, and our team will map out the AI architecture that fits and what it should deliver.",
        button: "Email us to book",
      },
    },

    services: {
      metaTitle: "Services",
      metaDescription:
        "Four services covering the full life cycle of advanced semiconductor equipment: procurement, rigging and shipping, process technology transfer and training.",
      heroEyebrow: "What we do",
      heroTitle: "Services",
      heroDesc:
        "From equipment procurement and rigging through advanced process technology transfer and talent training — four services covering the complete life cycle of advanced semiconductor equipment.",
      serviceNo: "Service {no}",
      flowTitle: "How it works",
      details: [
        {
          image: "/media/m-svc-01.webp",
          alt: "Equipment procurement — evaluating a semiconductor tool",
          steps: [
            "Requirements interview and specification confirmation",
            "Sourcing and quotes through Japanese OEM channels",
            "On-site evaluation of new or used tools",
            "Inspection report and purchase recommendation",
            "Contract, payment and delivery scheduling",
          ],
        },
        {
          image: "/media/m-svc-02.webp",
          alt: "De-install, rigging and shipping — cleanroom team moving a packaged tool crate",
          steps: [
            "Site survey and de-install planning",
            "Cleanroom-grade de-install and labeling",
            "Shock-proof packing and vacuum protection",
            "International freight, customs clearance and insurance",
            "Positioning and installation on arrival",
            "Leveling and power-on verification",
          ],
        },
        {
          image: "/media/m-svc-03.webp",
          alt: "Advanced process technology transfer — engineers reviewing wafer process data",
          steps: [
            "Current-state process audit and gap analysis",
            "Process recipe transfer and localization",
            "Yield ramp support",
            "AI model selection and deployment",
            "Go-live validation and continuous optimization",
          ],
        },
        {
          image: "/media/m-svc-04.webp",
          alt: "Talent training — hands-on equipment training session",
          steps: [
            "Training needs interview",
            "Curriculum planning and custom materials",
            "Hands-on operation and maintenance training",
            "Certification assessment and completion",
          ],
        },
      ],
      cta: {
        title: "Need a tool evaluation or a rigging quote?",
        desc: "Email or call with your requirements and we will get back to you quickly.",
      },
    },

    arvr: {
      meta: {
        title: "AR/VR Smart Glasses",
        description:
          "BETTER brings AR/VR smart glasses onto the fab floor: remote maintenance assist, immersive cleanroom VR training, AR-guided inspection and SOP, and digital twin overlay.",
      },
      hero: {
        eyebrow: "See it on the line",
        title: "AR/VR Smart Glasses",
        desc: "Smart glasses in the daily rhythm of the fab — from remote maintenance assist and immersive cleanroom training to line-side inspection and digital twin overlay. Engineering knowledge reaches every pair of eyes on the floor, the moment it is needed.",
        heroAlt: "Engineer wearing AR smart glasses at a cleanroom tool",
      },
      apps: [
        {
          title: "Remote Maintenance Assist",
          desc: "A live first-person view from the floor lets the OEM engineer annotate on screen and talk the technician through each step, cutting tool downtime and the wait for a specialist to arrive.",
          image: "/media/m-arvr-02.webp",
          alt: "Remote maintenance assist — shared first-person view with remote annotation",
        },
        {
          title: "Immersive Cleanroom VR Training",
          desc: "High-fidelity tool operation and safety scenarios that tie up no production hardware, so new engineers can rehearse as often as they need before they touch a live tool.",
          image: "/media/m-arvr-03.webp",
          alt: "Immersive cleanroom VR training — rehearsing tool operation in a virtual fab",
        },
        {
          title: "AR-Guided Inspection & SOP",
          desc: "Work instructions overlay step by step in the field of view, with inspection points logged automatically and signed off electronically — no missed checks, no paperwork.",
          image: "/media/m-arvr-04.webp",
          alt: "AR-guided inspection and SOP — work instructions overlaid in the field of view",
        },
        {
          title: "Digital Twin Overlay",
          desc: "Live tool parameters and health status sit directly on the physical equipment, so anomaly hotspots are visible at a glance and decisions come faster.",
          image: "/media/m-arvr-05.webp",
          alt: "Digital twin overlay — live tool parameters projected onto physical equipment",
        },
      ],
      flow: {
        eyebrow: "Pilot to fab-wide",
        title: "Deployment Flow",
        desc: "Four stages that take smart glasses from a defined use case to fab-wide rollout, until they are simply part of the working day.",
        steps: [
          "Requirements audit and use-case definition",
          "Hardware selection and network assessment",
          "System integration and content production",
          "Pilot validation and fab-wide rollout",
        ],
      },
      cta: {
        title: "Thinking about smart glasses for your fab?",
        desc: "Describe your floor scenarios and the pain points behind them, and our team will recommend the hardware mix and the rollout pace that fit.",
        button: "Contact us",
      },
    },

    contact: {
      metaTitle: "Contact Us",
      metaDescription:
        "Contact BETTER for equipment procurement, rigging, technology transfer and AI. {address}.",
      heroEyebrow: "Get in touch",
      heroTitle: "Contact Us",
      heroDesc:
        "Whether you need a tool evaluation, a rigging and shipping quote, or support with technology transfer and training, talk to us directly.",
      infoEyebrow: "Contact info",
      labelAddress: "Address",
      labelPhone: "Mobile",
      labelEmail: "Email",
      mapImageAlt:
        "Night-time aerial view of the Jordan district in Kowloon, neon-lit tenement blocks with the Victoria Harbour skyline beyond",
      directionsEyebrow: "Location — Jordan, Kowloon",
      directionsTitle: "Getting here",
      directionsBefore:
        "Our office is in Jordan, Kowloon. Take the MTR Tsuen Wan Line to ",
      directionsStation: "Jordan Station",
      directionsAfter:
        "; Chi Sau Commercial Building is about a five-minute walk from the exit.",
      form: {
        categories: [
          "Equipment procurement",
          "Rigging & shipping",
          "Technology transfer",
          "Talent training",
          "AI applications",
        ],
        labelName: "Name",
        placeholderName: "Your name",
        labelCompany: "Company",
        placeholderCompany: "Company or organization",
        labelEmail: "Email",
        placeholderEmail: "name@company.com",
        labelCategory: "Inquiry type",
        labelMessage: "Message",
        placeholderMessage:
          "Briefly describe your needs — tool type, target node, timeline",
        submit: "Send inquiry",
        note: "Submitting opens your email client with the message pre-filled.",
        mailSubject: "[Website inquiry] {category} — {name} ({company})",
        mailBody:
          "Name: {name}\nCompany: {company}\nEmail: {email}\nInquiry type: {category}\n\nMessage:\n{message}",
      },
    },

    benchmark: {
      searchPlaceholder: "Search models, architectures, keywords…",
      searchAriaLabel: "Search benchmark models",
      domainAriaLabel: "Filter by domain",
      allDomains: "All domains",
      sortLabel: "Year {order}",
      sortDesc: "new → old",
      sortAsc: "old → new",
      count: "{n} results",
      caption:
        "AI benchmark table: architectures and quantified results for 21 representative models",
      headerDomain: "Domain",
      headerModel: "Model (year)",
      headerArchitecture: "Core architecture",
      headerInput: "Input data",
      headerMetrics: "Output / metrics",
      headerResult: "Key results",
      source: "Sources: public papers and vendor publications (2020–2026).",
    },

    notFound: {
      title: "Page not found",
      desc: "The page you are looking for does not exist or has moved. Head back to the home page to start again.",
      home: "Back to home",
    },
  },
};

export default content;
