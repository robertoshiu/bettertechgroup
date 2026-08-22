import type { UiStrings } from "./types";

/**
 * 繁體中文（zh-TW）UI 文案 — 全站的文案來源。
 *
 * 帶 `{xxx}` 的字串為樣板，由 `fmt()`（lib/i18n.ts）代入變數；
 * 大小寫拉丁小標（eyebrow）雖是英文，仍屬文案，各語系可自行決定是否改寫。
 */
export const ui: UiStrings = {
  meta: {
    titleTemplate: "%s｜BETTER 倍特爾科技",
    titleDefault: "{nameZh}｜{brand} — {tagline}",
    ogTitle: "{nameZh}｜{brand}",
  },

  nav: {
    wordmark: "倍特爾科技",
    brandFirst: false,
    logoAlt: "倍特爾科技標誌",
    homeAriaLabel: "首頁",
    primaryMenuLabel: "主選單",
    mobileMenuLabel: "行動版主選單",
    openMenu: "開啟選單",
    closeMenu: "關閉選單",
    contactCta: "聯絡我們",
    languageSwitcher: "語言選擇",
  },

  footer: {
    logoAlt: "倍特爾科技標誌",
    navLabel: "頁尾導覽",
    linksTitle: "連結",
    contactTitle: "聯絡",
    copyright: "© {year} {company}",
    credit: "網站設計：",
    creditName: "顯藝科技",
  },

  common: {
    segmentImageAlt: "{nameZh}（{nameEn}）設備情境圖",
    segmentCardCta: "查看詳情 →",
    brandSeparator: "・",
  },

  home: {
    heroEyebrow: "BETTER SCIENCE TECHNOLOGY",
    heroTitleBefore: "先進製程設備 × ",
    heroTitleAccent: "AI",
    heroTitleAfter: "，一站到位",
    heroDesc:
      "九大主製程設備採購、拆裝機運送、技術導入與人才培訓 —— 整合最前沿人工智慧應用，領先業界。",
    heroCtaPrimary: "探索九大製程設備",
    heroCtaSecondary: "聯絡我們",
    scrollHint: "Scroll ↓",
    marquee: ["採購", "拆裝機運送", "技術導入", "人才培訓", "AI 應用"],
    equipment: {
      eyebrow: "Equipment",
      title: "九大主製程設備",
      desc: "從黃光到掩模版，覆蓋先進製程每一關鍵段落，皆由日系原廠設備與 AI 應用雙軌支撐。",
    },
    ai: {
      eyebrow: "AI Solutions",
      title: "每台設備，都有 AI 大腦",
      pillars: [
        {
          title: "數字孿生 Digital Twin",
          desc: "設備腔體與產線的即時虛擬映射，支援預測性維護與虛實校正。",
        },
        {
          title: "物理仿真 Physics-informed Simulation",
          desc: "DeepONet / PINN 代理模型，免大量模擬資料即可推論熱、IR、EM 行為。",
        },
        {
          title: "LithoDreamer・ILT",
          desc: "生成式黃光製程模型與逆光刻技術，對接先進節點 OPC 需求。",
        },
      ],
      link: "查看 AI 技術全景 →",
      highlights: [
        {
          value: "98.39%",
          label: "晶圓圖缺陷分類 Accuracy",
          sub: "G2LGAN＋CNN",
        },
        {
          value: "0.035%",
          label: "熱模擬 MAPE",
          sub: "DeepOHeat-v1・訓練加速 62×",
        },
        { value: "-55.06%", label: "ATPG 回溯減少", sub: "InF-ATPG" },
        { value: "-25%", label: "測試時間", sub: "GPU 即時適應性測試" },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "服務項目",
      desc: "從設備離廠到量產爬坡，一條龍陪伴每一台設備的完整生命週期。",
      cardCta: "了解服務 →",
    },
    brandWallTitle: "日系合作品牌",
    cta: {
      title: "需要設備評估或拆裝機報價？",
      desc: "來信或來電告知需求，我們將在一個工作天內回覆。",
    },
  },

  about: {
    metaTitle: "關於我們",
    metaDescription:
      "倍特爾科技以香港佐敦為樞紐，連結日系先進半導體設備與大中華製造，提供設備採購、拆裝機運送、技術導入、人才培訓與 AI 應用五大經營方向。",
    heroEyebrow: "About Us",
    heroTitle: "以香港為樞紐，連結日系先進設備與大中華製造",
    heroImageAlt: "半導體無塵室走廊意象",
    company: { eyebrow: "Company", title: "公司簡介" },
    intro1:
      "倍特爾科技（{brand}）據點位於香港九龍佐敦，地處連結日本設備原廠與大中華製造基地的核心位置。我們專注於先進半導體設備的完整生命週期服務，從源頭採購到裝機量產，由同一支團隊全程負責。",
    intro2:
      "面對先進製程與 AI 智慧製造的浪潮，我們以五大經營方向服務晶圓代工、IDM 與封測客戶：",
    directions: [
      "先進半導體九大主製程設備採購",
      "設備拆裝機及運送服務",
      "先進製程技術導入",
      "先進半導體人才培訓",
      "AI × 先進製造設備技術結合與應用",
    ],
    overviewImageAlt: "晶圓廠機台區與天車搬運全景意象",
    capabilities: {
      eyebrow: "Capabilities",
      title: "核心能力",
      desc: "從採購到培訓的六大環節，由同一團隊銜接，資訊不落地、責任不斷點。",
    },
    timeline: [
      { title: "採購", desc: "日系原廠管道，新機 / 中古機評估與驗機。" },
      { title: "拆裝機", desc: "無塵室級拆機作業，全程防震防護。" },
      { title: "運送", desc: "國際運送、報關與全程保險安排。" },
      { title: "裝機調校", desc: "定位裝機、水平校正與開機驗收。" },
      { title: "技術導入", desc: "製程 recipe 移轉與良率爬坡支援。" },
      { title: "培訓", desc: "操作 / 維護認證課程與 AI 工作坊。" },
    ],
    location: { eyebrow: "Location", title: "據點資訊" },
    locationCard: {
      eyebrow: "Hong Kong — Jordan",
      title: "香港佐敦據點",
      desc: "毗鄰港鐵佐敦站，便於往返香港國際機場與珠三角製造基地，是連結日系設備原廠與大中華客戶的前哨站。",
      imageAlt: "佐敦街區抽象地圖意象",
    },
  },

  equipment: {
    metaTitle: "製程設備",
    metaDescription:
      "倍特爾科技提供先進半導體九大主製程設備——黃光、蝕刻、CVD、烘烤、離子植入、CMP、水洗、檢測、掩模版——之採購、拆裝機運送與 AI 整合服務。",
    heroEyebrow: "Equipment",
    heroTitle: "九大主製程設備",
    heroDesc:
      "從黃光到掩模版，我們代理日系原廠九大主製程設備，提供採購、拆裝機運送、維護與 AI 整合的一站式服務。",
    heroImageAlt: "晶圓廠全景意象",
    processFlow: {
      eyebrow: "Process Flow",
      title: "製程流程導覽",
      desc: "依先進製程順序排列，點擊任一節點深入了解該段設備與 AI 應用。",
    },
    processFlowNavLabel: "製程流程導覽",
    segments: {
      eyebrow: "Nine Segments",
      title: "設備總覽",
      desc: "每段設備皆對應代理品牌與對標 AI 模型，點擊卡片查看完整規格與服務。",
    },
  },

  equipmentSegment: {
    backToIndex: "← 製程設備總覽",
    process: { eyebrow: "Process", title: "製程說明" },
    brands: {
      eyebrow: "Brands",
      title: "代理品牌",
      desc: "日系原廠正式管道，銷售與維護一體服務。",
    },
    brandChip: "銷售 / 維護",
    specs: {
      eyebrow: "Specifications",
      title: "設備規格表",
      desc: "各品牌主力機型類別概覽，完整規格隨報價提供。",
    },
    specTable: {
      headerModel: "機型類別",
      headerNode: "適用節點",
      headerSpec: "關鍵規格",
      caption: "{nameZh}設備規格表（示例資料，實際以報價為準）",
      note: "※ 本表為示例資料，僅供評估參考；實際機型、適用節點與規格以正式報價為準。",
      rows: {
        lithography: {
          node: "先進節點至 2nm／GAA",
          spec: "線寬與疊對精度依機型配置",
        },
        etch: {
          node: "28nm–3nm",
          spec: "蝕刻選擇比與均勻性依腔體配置",
        },
        cvd: {
          node: "先進節點薄膜沉積",
          spec: "膜厚均勻性依機型配置",
        },
        bake: {
          node: "全節點適用",
          spec: "溫度均勻性與曲線控制依機型配置",
        },
        "ion-implant": {
          node: "全節點摻雜製程",
          spec: "劑量與能量範圍依機型配置",
        },
        cmp: {
          node: "多層導線平坦化",
          spec: "研磨均勻性與移除率依機型配置",
        },
        clean: {
          node: "全節點適用",
          spec: "微粒與金屬污染控制依機型配置",
        },
        "test-inspection": {
          node: "晶圓級測試與先進封裝",
          spec: "測試通道數與精度依機型配置",
        },
        mask: {
          node: "先進節點掩模",
          spec: "描寫精度與缺陷率依機型配置",
        },
      },
    },
    ai: {
      eyebrow: "AI Integration",
      title: "AI 整合",
      desc: "對標 2024–2026 公開發表之代表模型，隨設備導入。",
    },
    serviceFlow: {
      eyebrow: "Service Flow",
      title: "服務流程",
      desc: "從採購到驗收，單一窗口全程負責。",
    },
    serviceFlowSteps: ["採購", "拆裝機", "運送", "裝機", "驗收"],
    cta: {
      title: "索取此段設備清單與報價",
      desc: "提供{nameZh}（{nameEn}）新機 / 中古機評估、規格確認與拆裝機運送報價，歡迎來信洽詢。",
    },
    prevNext: {
      navLabel: "製程段間導覽",
      prev: "← 上一段",
      next: "下一段 →",
    },
  },

  ai: {
    metaTitle: "AI 智慧製造",
    metaDescription:
      "數字孿生、物理仿真、LithoDreamer 與 ILT 逆光刻四大核心架構，搭配 21 項 2020–2026 AI 對標基準模型，讓每台先進製程設備都標配 AI。",
    heroEyebrow: "AI Solutions",
    heroTitleAccent: "AI",
    heroTitleAfter: "，是每台設備的標準配備",
    heroDesc:
      "從數字孿生、物理仿真到生成式黃光與逆光刻技術，倍特爾將最前沿的 AI 模型導入九大主製程設備，讓設備從裝機那天起就自帶大腦。",
    architectures: {
      eyebrow: "Core Architectures",
      title: "四大核心架構",
      desc: "每一項 AI 導入，都建立在這四套核心架構之上，對應不同的製程數據型態與物理問題。",
    },
    architectureItems: [
      {
        title: "數字孿生",
        subtitle: "Digital Twin",
        image: "/media/m-ai-02.webp",
        desc: "設備腔體 / 產線的即時虛擬映射，支援預測性維護與虛實校正。",
      },
      {
        title: "物理仿真",
        subtitle: "Physics-informed Simulation",
        image: "/media/m-ai-03.webp",
        desc: "DeepONet / PINN 類代理模型，以物理殘差訓練，免大量模擬資料即可推論熱、IR、EM 行為。",
      },
      {
        title: "LithoDreamer",
        subtitle: "生成式黃光製程模型",
        image: "/media/m-ai-04.webp",
        desc: "生成式黃光製程模型，支援曝光條件探索與製程窗優化。",
      },
      {
        title: "ILT 逆光刻技術",
        subtitle: "Inverse Lithography Technology",
        image: "/media/m-eq-09.webp",
        desc: "以逆向設計生成掩模圖形，搭配 GPU 加速收斂，對接先進節點 OPC 需求。",
      },
    ],
    benchmarks: {
      eyebrow: "AI Benchmarks",
      title: "AI 對標基準總表",
      desc: "彙整 21 項代表模型（2020–2026），涵蓋晶圓圖與 SEM 缺陷分類、良率預測、熱模擬、IR Drop、電遷移、ATPG / BIST、KGD、測試時間、佈局熱點與 e-Beam 複審等領域。支援依領域篩選、依年份排序與關鍵字搜尋。",
    },
    process: {
      eyebrow: "Deployment Flow",
      title: "AI 導入流程",
      desc: "四個步驟，從資料盤點到持續學習，把對標模型真正落地到你的產線。",
    },
    processSteps: [
      {
        no: "01",
        title: "資料盤點",
        desc: "盤點廠內 FDC 感測時序、檢測影像、晶圓圖與歷史良率資料，評估資料品質與可用性。",
      },
      {
        no: "02",
        title: "模型選型",
        desc: "對標上方基準總表，依資料型態與目標指標選定候選架構，進行小規模驗證。",
      },
      {
        no: "03",
        title: "與設備 FDC/SECS-GEM 介接",
        desc: "打通設備通訊介面與資料管線，完成即時推論與產線系統的部署整合。",
      },
      {
        no: "04",
        title: "上線持續學習",
        desc: "上線後以產線新資料持續再訓練，滾動優化模型表現，維持長期準確度。",
      },
    ],
    cta: {
      title: "預約 AI × 設備健檢評估",
      desc: "告訴我們你的設備組合與資料現況，由團隊評估最適合導入的 AI 架構與預期成效。",
      button: "來信預約評估",
    },
  },

  services: {
    metaTitle: "服務項目",
    metaDescription:
      "倍特爾科技四大服務：設備採購、拆裝機及運送、先進製程技術導入、人才培訓，涵蓋先進半導體設備完整生命週期。",
    heroEyebrow: "Services",
    heroTitle: "服務項目",
    heroDesc:
      "從設備採購、拆裝機運送，到先進製程技術導入與人才培訓 —— 四大服務涵蓋先進半導體設備的完整生命週期。",
    serviceNo: "Service {no}",
    flowTitle: "服務流程",
    details: [
      {
        image: "/media/m-svc-01.webp",
        alt: "設備採購 — 半導體設備評估意象",
        steps: [
          "需求訪談與規格確認",
          "日系原廠管道詢價與機源搜尋",
          "新機 / 中古機現場評估",
          "驗機報告與採購建議",
          "簽約、付款與交機安排",
        ],
      },
      {
        image: "/media/m-svc-02.webp",
        alt: "拆裝機及運送 — 無塵室團隊包裝機台搬運意象",
        steps: [
          "現場勘查與拆機規劃",
          "無塵室級拆機與標示",
          "防震包裝與真空防護",
          "國際運送、報關與保險",
          "到廠定位與裝機",
          "水平校正與開機確認",
        ],
      },
      {
        image: "/media/m-svc-03.webp",
        alt: "先進製程技術導入 — 工程師檢視晶圓製程數據意象",
        steps: [
          "製程現況盤點與差距分析",
          "製程 recipe 移轉與本地化",
          "良率爬坡支援",
          "AI 模型選型與導入",
          "上線驗證與持續優化",
        ],
      },
      {
        image: "/media/m-svc-04.webp",
        alt: "人才培訓 — 工程師團隊機台實機教學意象",
        steps: [
          "培訓需求訪談",
          "課程規劃與教材客製",
          "設備操作 / 維護實作訓練",
          "認證考核與結訓",
        ],
      },
    ],
    cta: {
      title: "需要設備評估或拆裝機報價？",
      desc: "來信或來電告知需求，我們將盡快回覆。",
    },
  },

  arvr: {
    meta: {
      title: "智慧眼鏡應用",
      description:
        "倍特爾科技將 AR/VR 智慧眼鏡導入半導體廠務現場，涵蓋 AR 遠端維修支援、VR 無塵室擬真訓練、AR 巡檢與 SOP 導引，以及數位孿生 AR 可視化四大應用。",
    },
    hero: {
      eyebrow: "AR / VR",
      title: "AR/VR 智慧眼鏡應用",
      desc: "將 AR/VR 智慧眼鏡帶進晶圓廠日常——從遠端維修支援、無塵室擬真訓練到產線巡檢與數位孿生可視化。讓工程知識即時抵達現場每一雙眼睛。",
      heroAlt: "工程師配戴 AR 智慧眼鏡於無塵室機台前作業意象",
    },
    apps: [
      {
        title: "AR 遠端維修支援",
        desc: "第一視角畫面即時共享，原廠工程師遠端圈選標註、逐步指導，大幅縮短設備停機與差旅等待時間。",
        image: "/media/m-arvr-02.webp",
        alt: "AR 遠端維修支援 — 第一視角畫面共享與遠端標註意象",
      },
      {
        title: "VR 無塵室擬真訓練",
        desc: "高擬真設備操作與安全情境訓練，不佔用產線機台，新進人員上線前即可反覆演練。",
        image: "/media/m-arvr-03.webp",
        alt: "VR 無塵室擬真訓練 — 虛擬機台操作演練意象",
      },
      {
        title: "AR 巡檢與 SOP 導引",
        desc: "作業指示逐步疊加於視野，巡檢點自動記錄與電子簽核，杜絕漏檢與紙本作業。",
        image: "/media/m-arvr-04.webp",
        alt: "AR 巡檢與 SOP 導引 — 作業指示疊加於視野意象",
      },
      {
        title: "數位孿生 AR 可視化",
        desc: "機台即時參數與健康狀態直接疊加於實體設備，異常熱區一眼可見，決策更快。",
        image: "/media/m-arvr-05.webp",
        alt: "數位孿生 AR 可視化 — 機台即時參數疊加於實體設備意象",
      },
    ],
    flow: {
      eyebrow: "Deployment",
      title: "導入流程",
      desc: "四個階段，從場景定義到全廠推廣，讓智慧眼鏡真正落地成為現場的日常工具。",
      steps: [
        "需求盤點與場景定義",
        "硬體選型與網路環境評估",
        "系統整合與內容製作",
        "試點驗證與全廠推廣",
      ],
    },
    cta: {
      title: "想在您的廠區導入智慧眼鏡？",
      desc: "告訴我們您的現場情境與痛點，由團隊評估最適合的硬體組合與導入節奏。",
      button: "聯絡我們",
    },
  },

  contact: {
    metaTitle: "聯絡我們",
    metaDescription:
      "聯絡倍特爾科技：設備採購、拆裝機運送、技術導入、人才培訓與 AI 應用詢價。{address}。",
    heroEyebrow: "Contact",
    heroTitle: "聯絡我們",
    heroDesc:
      "無論是設備採購評估、拆裝機運送報價，或是技術導入與培訓需求，都歡迎直接與我們聯繫。",
    infoEyebrow: "Contact Info",
    labelAddress: "地址",
    labelPhone: "手機",
    labelEmail: "信箱",
    mapImageAlt: "香港九龍佐敦街區入夜鳥瞰，密集樓群霓虹招牌與遠方維多利亞港天際線",
    directionsEyebrow: "Location — Jordan, Kowloon",
    directionsTitle: "交通說明",
    directionsBefore: "據點位於香港九龍佐敦，搭乘港鐵荃灣線至",
    directionsStation: "佐敦站",
    directionsAfter: "下車後步行約 5 分鐘即可抵達至秀商業大廈。",
    form: {
      categories: [
        "設備採購",
        "拆裝機運送",
        "技術導入",
        "人才培訓",
        "AI 應用",
      ],
      labelName: "姓名",
      placeholderName: "您的姓名",
      labelCompany: "公司",
      placeholderCompany: "公司 / 機構名稱",
      labelEmail: "Email",
      placeholderEmail: "name@company.com",
      labelCategory: "需求類別",
      labelMessage: "訊息",
      placeholderMessage: "請簡述您的需求，例如：設備類型、目標節點、時程等",
      submit: "送出詢價",
      note: "送出後將開啟您的郵件軟體，內容已為您預先填妥。",
      mailSubject: "【官網詢價】{category} — {name}（{company}）",
      mailBody:
        "姓名：{name}\n公司：{company}\nEmail：{email}\n需求類別：{category}\n\n訊息：\n{message}",
    },
  },

  benchmark: {
    searchPlaceholder: "搜尋模型、架構、關鍵字…",
    searchAriaLabel: "搜尋基準模型",
    domainAriaLabel: "依領域篩選",
    allDomains: "全部",
    sortLabel: "年份 {order}",
    sortDesc: "新→舊",
    sortAsc: "舊→新",
    count: "{n} 筆",
    caption: "AI 對標基準總表：21 項代表模型之架構與量化結果",
    headerDomain: "領域",
    headerModel: "代表模型（年份）",
    headerArchitecture: "核心架構",
    headerInput: "輸入數據特徵",
    headerMetrics: "輸出／評估指標",
    headerResult: "關鍵量化結果",
    source: "資料來源：各公開論文／廠商發表（2020–2026）。",
  },

  notFound: {
    title: "找不到頁面",
    desc: "您造訪的頁面不存在或已移除，請由首頁重新出發。",
    home: "返回首頁",
  },
};
