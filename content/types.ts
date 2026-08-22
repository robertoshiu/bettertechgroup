/**
 * 全站內容的型別契約。
 *
 * `Content` 是「一個語系的完整內容」；`content/locales/<locale>.ts` 各自輸出一份。
 * 文字一律為 `string`（而非字面量型別），翻譯檔才能自由改寫；
 * 唯有 slug 維持聯集型別，確保路由與各段落資料對得上。
 */

/** 九大主製程段落的路由 slug（與語系無關，翻譯時不可更動） */
export const equipmentSlugs = [
  "lithography",
  "etch",
  "cvd",
  "bake",
  "ion-implant",
  "cmp",
  "clean",
  "test-inspection",
  "mask",
] as const;

export type EquipmentSlug = (typeof equipmentSlugs)[number];

/* ── 基礎資料 ─────────────────────────────────────────────── */

/** schema.org PostalAddress 的結構化欄位 */
export interface AddressParts {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  /** ISO 3166-1 國碼，與語系無關 */
  addressCountry: string;
}

export interface SiteContent {
  /** 以下四項與語系無關，翻譯檔請以 `...siteMeta` 帶入 */
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  nameZh: string;
  nameEn: string;
  brand: string;
  tagline: string;
  /** 顯示用地址字串，由 addressParts 組合 */
  address: string;
  addressParts: AddressParts;
  description: string;
}

export interface NavItem {
  label: string;
  /** 與語系無關的站內路徑（如 "/about"），渲染時經 localePath() 轉換 */
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  title: string;
  desc: string;
}

export interface EquipmentBrand {
  name: string;
  focus: string;
}

export interface EquipmentAi {
  model: string;
  detail: string;
  result: string;
}

export interface EquipmentSegment {
  /** 與語系無關 */
  slug: EquipmentSlug;
  no: string;
  nameZh: string;
  nameEn: string;
  tagline: string;
  description: string;
  brands: EquipmentBrand[];
  ai: EquipmentAi[];
  /** 與語系無關的 /public 圖片路徑 */
  image: string;
}

export interface AiBenchmark {
  domain: string;
  model: string;
  year: string;
  architecture: string;
  input: string;
  metrics: string;
  result: string;
}

/* ── UI 文案 ──────────────────────────────────────────────── */

/** SectionHeader 元件的三段式標題 */
export interface SectionHeaderContent {
  eyebrow: string;
  title: string;
  desc?: string;
}

export interface MetaUi {
  /** 子頁標題樣板，`%s` 由 Next.js 代入頁面標題 */
  titleTemplate: string;
  /** 首頁／預設標題樣板：{nameZh}、{brand}、{tagline} */
  titleDefault: string;
  /** Open Graph 標題樣板：{nameZh}、{brand} */
  ogTitle: string;
}

export interface NavUi {
  wordmark: string;
  /** true 時品牌字（site.brand）排在 wordmark 之前（英文版語序需要） */
  brandFirst: boolean;
  logoAlt: string;
  homeAriaLabel: string;
  primaryMenuLabel: string;
  mobileMenuLabel: string;
  openMenu: string;
  closeMenu: string;
  contactCta: string;
  languageSwitcher: string;
}

export interface FooterUi {
  logoAlt: string;
  navLabel: string;
  linksTitle: string;
  contactTitle: string;
  /** 樣板：{year}、{company} */
  copyright: string;
  /** 網站設計出處前綴（結尾不含公司名，公司名以顯藝科技 logo 圖片呈現） */
  credit: string;
  /** 設計公司名，用於 logo 連結的無障礙名稱 */
  creditName: string;
}

/** 跨頁共用（設備卡片同時出現在首頁與製程設備頁） */
export interface CommonUi {
  /** 樣板：{nameZh}、{nameEn} */
  segmentImageAlt: string;
  segmentCardCta: string;
  /** 設備卡片中並列品牌名稱的分隔符 */
  brandSeparator: string;
}

export interface HomeUi {
  heroEyebrow: string;
  heroTitleBefore: string;
  heroTitleAccent: string;
  heroTitleAfter: string;
  heroDesc: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  scrollHint: string;
  marquee: string[];
  equipment: SectionHeaderContent;
  ai: {
    eyebrow: string;
    title: string;
    pillars: { title: string; desc: string }[];
    link: string;
    highlights: { value: string; label: string; sub: string }[];
  };
  services: SectionHeaderContent & { cardCta: string };
  brandWallTitle: string;
  cta: { title: string; desc: string };
}

export interface AboutUi {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroImageAlt: string;
  company: SectionHeaderContent;
  /** 樣板：{brand} */
  intro1: string;
  intro2: string;
  directions: string[];
  overviewImageAlt: string;
  capabilities: SectionHeaderContent;
  timeline: { title: string; desc: string }[];
  location: SectionHeaderContent;
  locationCard: {
    eyebrow: string;
    title: string;
    desc: string;
    imageAlt: string;
  };
}

export interface EquipmentUi {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDesc: string;
  heroImageAlt: string;
  processFlow: SectionHeaderContent;
  processFlowNavLabel: string;
  segments: SectionHeaderContent;
}

export interface EquipmentSegmentUi {
  backToIndex: string;
  process: SectionHeaderContent;
  brands: SectionHeaderContent;
  brandChip: string;
  specs: SectionHeaderContent;
  specTable: {
    headerModel: string;
    headerNode: string;
    headerSpec: string;
    /** 樣板：{nameZh} */
    caption: string;
    note: string;
    /** 各段落的示例規格，鍵為 slug，九段皆需提供 */
    rows: Record<EquipmentSlug, { node: string; spec: string }>;
  };
  ai: SectionHeaderContent;
  serviceFlow: SectionHeaderContent;
  serviceFlowSteps: string[];
  /** cta.desc 樣板：{nameZh}、{nameEn} */
  cta: { title: string; desc: string };
  prevNext: { navLabel: string; prev: string; next: string };
}

export interface AiUi {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitleAccent: string;
  heroTitleAfter: string;
  heroDesc: string;
  architectures: SectionHeaderContent;
  architectureItems: {
    title: string;
    subtitle: string;
    /** 與語系無關的 /public 圖片路徑 */
    image: string;
    desc: string;
  }[];
  benchmarks: SectionHeaderContent;
  process: SectionHeaderContent;
  processSteps: { no: string; title: string; desc: string }[];
  cta: { title: string; desc: string; button: string };
}

export interface ServicesUi {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDesc: string;
  /** 樣板：{no} */
  serviceNo: string;
  flowTitle: string;
  /** 對應 services[]，順序需一致；image 與語系無關 */
  details: { image: string; alt: string; steps: string[] }[];
  cta: { title: string; desc: string };
}

/** AR/VR 智慧眼鏡應用頁：四個應用情境卡片 + 導入流程 + CTA */
export interface ArVrUi {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; desc: string; heroAlt: string };
  /** 四個應用情境；image 與語系無關 */
  apps: { title: string; desc: string; image: string; alt: string }[];
  /** steps 為四個導入階段 */
  flow: { eyebrow: string; title: string; desc: string; steps: string[] };
  cta: { title: string; desc: string; button: string };
}

export interface ContactFormUi {
  categories: string[];
  labelName: string;
  placeholderName: string;
  labelCompany: string;
  placeholderCompany: string;
  labelEmail: string;
  placeholderEmail: string;
  labelCategory: string;
  labelMessage: string;
  placeholderMessage: string;
  submit: string;
  note: string;
  /** 樣板：{category}、{name}、{company} */
  mailSubject: string;
  /** 樣板：{name}、{company}、{email}、{category}、{message}（含換行） */
  mailBody: string;
}

export interface ContactUi {
  metaTitle: string;
  /** 樣板：{address} */
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDesc: string;
  infoEyebrow: string;
  labelAddress: string;
  labelPhone: string;
  labelEmail: string;
  mapImageAlt: string;
  directionsEyebrow: string;
  directionsTitle: string;
  directionsBefore: string;
  directionsStation: string;
  directionsAfter: string;
  form: ContactFormUi;
}

export interface BenchmarkUi {
  searchPlaceholder: string;
  searchAriaLabel: string;
  domainAriaLabel: string;
  /** 同時作為「不篩選」的選項標籤與內部判斷值 */
  allDomains: string;
  /** 樣板：{order} */
  sortLabel: string;
  sortDesc: string;
  sortAsc: string;
  /** 樣板：{n} */
  count: string;
  caption: string;
  headerDomain: string;
  headerModel: string;
  headerArchitecture: string;
  headerInput: string;
  headerMetrics: string;
  headerResult: string;
  source: string;
}

export interface NotFoundUi {
  title: string;
  desc: string;
  home: string;
}

export interface UiStrings {
  meta: MetaUi;
  nav: NavUi;
  footer: FooterUi;
  common: CommonUi;
  home: HomeUi;
  about: AboutUi;
  equipment: EquipmentUi;
  equipmentSegment: EquipmentSegmentUi;
  ai: AiUi;
  services: ServicesUi;
  arvr: ArVrUi;
  contact: ContactUi;
  benchmark: BenchmarkUi;
  notFound: NotFoundUi;
}

/** 一個語系的完整內容 */
export interface Content {
  site: SiteContent;
  nav: NavItem[];
  stats: Stat[];
  services: Service[];
  equipmentSegments: EquipmentSegment[];
  aiBenchmarks: AiBenchmark[];
  ui: UiStrings;
}
