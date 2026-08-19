export const site = {
  nameZh: "倍特爾科技集團有限公司",
  nameEn: "BETTER SCIENCE TECHNOLOGY GROUP CO., LIMITED",
  brand: "BETTER",
  tagline: "先進製程設備 × AI，一站到位",
  address: "香港九龍佐敦佐敦道5號至秀商業大廈10樓",
  owner: "蘇益宏（Kerwin）",
  ownerTitle: "集團負責人",
  email: "Masuhiro@bettertechgroup.com",
  phone: "+86-136-3266-5441",
  phoneHref: "tel:+8613632665441",
  description:
    "先進半導體九大主製程設備採購、拆裝機及運送服務、先進製程技術導入、先進半導體人才培訓，以及 AI 搭配先進製造設備技術的結合與應用。",
} as const;

export const nav = [
  { label: "關於我們", href: "/about" },
  { label: "製程設備", href: "/equipment" },
  { label: "AI 智慧製造", href: "/ai" },
  { label: "服務項目", href: "/services" },
  { label: "聯絡我們", href: "/contact" },
] as const;

export const stats = [
  { value: "9+", label: "主製程設備段" },
  { value: "20+", label: "日系原廠品牌" },
  { value: "20+ 項", label: "對標 AI 模型導入" },
  { value: "HK", label: "香港據點服務大中華" },
] as const;

export const brands = [
  "NIKON",
  "CANON",
  "TEL",
  "DNS",
  "SAMCO",
  "KE",
  "MATSUSHITA",
  "TAZMO",
  "ULVAC",
  "NISSIN",
  "EBARA",
  "ACCRETECH",
  "ADVANTEST",
  "LASERTECHNIK",
  "NUFLARE",
  "JEOL",
] as const;

export const services = [
  {
    title: "設備採購",
    desc: "日系原廠管道、新機 / 中古機評估、驗機報告。",
  },
  {
    title: "拆裝機及運送",
    desc: "無塵室級拆機、防震包裝、國際運送與保險、定位裝機。",
  },
  {
    title: "先進製程技術導入",
    desc: "製程 recipe 移轉、良率爬坡支援、AI 模型導入。",
  },
  {
    title: "人才培訓",
    desc: "設備操作 / 維護認證課程、AI 智慧製造工作坊、企業內訓。",
  },
] as const;
