export interface EquipmentSegment {
  slug: string;
  no: string;
  nameZh: string;
  nameEn: string;
  tagline: string;
  description: string;
  brands: { name: string; focus: string }[];
  ai: { model: string; detail: string; result: string }[];
  image: string;
}

export const equipmentSegments: EquipmentSegment[] = [
  {
    slug: "lithography",
    no: "01",
    nameZh: "黃光製程",
    nameEn: "Lithography",
    tagline: "先進微影的起點，定義每一個世代的線寬極限。",
    description:
      "黃光段是先進製程的心臟，曝光機與旋塗顯影設備的精度直接決定線寬與疊對能力。我們提供日系主力曝光機全系列產品的銷售與維護，涵蓋奈米壓印等前瞻技術路線。",
    brands: [
      { name: "NIKON", focus: "全系列曝光機" },
      { name: "CANON", focus: "全系列曝光機（含奈米壓印 NIL）" },
      { name: "TEL", focus: "旋塗及顯影設備" },
      { name: "DNS", focus: "旋塗及顯影設備" },
    ],
    ai: [
      {
        model: "LithoDreamer",
        detail: "生成式黃光製程模型，支援曝光條件探索與製程窗優化",
        result: "製程窗探索效率大幅提升",
      },
      {
        model: "ILT 逆光刻技術",
        detail: "逆向設計生成掩模圖形，GPU 加速收斂，對接先進節點 OPC 需求",
        result: "先進節點掩模優化",
      },
      {
        model: "可解釋 GAT（ASP-DAC'26）",
        detail: "佈局熱點偵測，8 頭圖注意力網路",
        result: "記憶體較影像法省 5–12×",
      },
      {
        model: "SEMVision H20",
        detail: "e-Beam 複審深度學習分類，產線持續訓練",
        result: "3× 複審速度，已導入 2nm/GAA",
      },
    ],
    image: "/media/m-eq-01.webp",
  },
  {
    slug: "etch",
    no: "02",
    nameZh: "蝕刻製程",
    nameEn: "Etch",
    tagline: "奈米級的雕刻工藝，把電路藍圖刻進晶圓。",
    description:
      "蝕刻段決定圖形轉移的最終輪廓與側壁品質。我們代理日系 TEL 與 SAMCO 的蝕刻設備，提供從採購、裝機到維護的完整服務。",
    brands: [
      { name: "TEL", focus: "電漿蝕刻設備" },
      { name: "SAMCO", focus: "蝕刻與表面處理設備" },
    ],
    ai: [
      {
        model: "TSMC 智慧製造",
        detail: "RNN（時序 FDC）＋聯邦學習，解析腔體感測器時序資料",
        result: "良率影響預測 ~92%（28–3nm）、逃逸率 -15%",
      },
      {
        model: "數字孿生腔體模擬",
        detail: "蝕刻腔體狀態即時虛擬映射，支援預測性維護",
        result: "非計畫停機時間下降",
      },
    ],
    image: "/media/m-eq-02.webp",
  },
  {
    slug: "cvd",
    no: "03",
    nameZh: "化學氣相沉積",
    nameEn: "CVD",
    tagline: "原子級的薄膜堆疊，構築元件的立體結構。",
    description:
      "CVD 段負責介電層與導電薄膜的沉積品質。我們提供日系 KE 與 MATSUSHITA 化學氣相設備的銷售與維護，支援先進節點的薄膜均勻性需求。",
    brands: [
      { name: "KE", focus: "CVD 沉積設備" },
      { name: "MATSUSHITA", focus: "CVD 沉積設備" },
    ],
    ai: [
      {
        model: "DeepOHeat-v1",
        detail: "DeepONet＋KAN＋GMRES 細化，物理資訊訓練無需模擬資料",
        result: "MAPE 0.035%、訓練 -62×、記憶體 -31×",
      },
      {
        model: "ThermEDGe / IREDGe",
        detail: "熱-IR 聯合 Encoder-Decoder CNN",
        result: "平均 IR 誤差 0.053mV",
      },
    ],
    image: "/media/m-eq-03.webp",
  },
  {
    slug: "bake",
    no: "04",
    nameZh: "烘烤製程",
    nameEn: "Bake",
    tagline: "溫度曲線的精準掌控，決定光阻與薄膜的最終特性。",
    description:
      "烘烤段影響光阻固化、溶劑揮發與薄膜應力。我們代理日系 KE 與 TAZMO 兩大設備商，提供烘烤製程設備的銷售與維護。",
    brands: [
      { name: "KE", focus: "烘烤製程設備" },
      { name: "TAZMO", focus: "烘烤製程設備" },
    ],
    ai: [
      {
        model: "TTSV-HMO",
        detail: "2.5D 電熱協同等效模型＋混合元啟發式（PSO+SA）",
        result: "溫度 MAE 0.35%、阻抗 3.97%",
      },
      {
        model: "熱曲線數字孿生",
        detail: "烘烤溫度曲線即時映射與偏差預警",
        result: "熱製程偏移提前偵測",
      },
    ],
    image: "/media/m-eq-04.webp",
  },
  {
    slug: "ion-implant",
    no: "05",
    nameZh: "離子植入",
    nameEn: "Ion Implant",
    tagline: "摻雜濃度的奈米級控制，定義元件的電性靈魂。",
    description:
      "離子植入段決定元件通道的摻雜分佈。我們提供日系 ULVAC 與 NISSIN 兩大設備商的離子植入設備銷售與維護服務。",
    brands: [
      { name: "ULVAC", focus: "離子植入設備" },
      { name: "NISSIN", focus: "離子植入設備" },
    ],
    ai: [
      {
        model: "BPINN-EM-Post",
        detail: "貝氏 PINN，Korhonen PDE 物理殘差＋觀測，不確定性量化",
        result: "克服 PINN 過擬合、支援多線段壽命分佈",
      },
      {
        model: "Dey et al. 10 層 NN",
        detail: "J、L、T、IR Drop 迴歸＋MTTF 分類",
        result: "MTTF 預測可比精確模型，顯著加速",
      },
    ],
    image: "/media/m-eq-05.webp",
  },
  {
    slug: "cmp",
    no: "06",
    nameZh: "CMP 研磨",
    nameEn: "CMP",
    tagline: "全局平坦化的關鍵一步，讓每一層都站在完美的平面上。",
    description:
      "CMP 段確保多層導線製程的平坦度。我們代理日系 EBARA 與 ACCRETECH 兩大設備商的 CMP 研磨設備，提供銷售與維護。",
    brands: [
      { name: "EBARA", focus: "CMP 研磨設備" },
      { name: "ACCRETECH", focus: "CMP 研磨設備" },
    ],
    ai: [
      {
        model: "MaxViT / U-Net",
        detail: "靜態 IR Drop：MaxViT 編碼＋U-Net/FPN 解碼（SPICE 轉影像）",
        result: "MAE<15×10⁻⁵V、較 NGSPICE 快 10–30×",
      },
      {
        model: "ICCAD'23 冠軍流",
        detail: "ConvNeXtV2-Nano＋UPerNet，電性仿真代理用於平坦度關聯分析",
        result: "MAE 0.075mV、F1 0.56",
      },
    ],
    image: "/media/m-eq-06.webp",
  },
  {
    slug: "clean",
    no: "07",
    nameZh: "晶圓水洗",
    nameEn: "Clean",
    tagline: "每一道工序之間的純淨起點，微粒與金屬污染的終點。",
    description:
      "水洗段控制晶圓表面的微粒與金屬污染，是良率的隱形守護者。我們提供日系 DNS 與 TEL 晶圓水洗設備的銷售與維護。",
    brands: [
      { name: "DNS", focus: "晶圓水洗設備" },
      { name: "TEL", focus: "晶圓水洗設備" },
    ],
    ai: [
      {
        model: "TSMC 智慧製造",
        detail: "RNN＋聯邦學習的 FDC 時序異常偵測",
        result: "良率影響預測 ~92%、逃逸率 -15%",
      },
      {
        model: "PDNNet",
        detail: "GNN＋CNN 異構動態 IR 分析，支援製程電性關聯分析",
        result: "NMAE 改善 39.3%、545× 加速",
      },
    ],
    image: "/media/m-eq-07.webp",
  },
  {
    slug: "test-inspection",
    no: "08",
    nameZh: "晶圓檢測",
    nameEn: "Test & Inspection",
    tagline: "AI 落地最深的一段，讓每一顆 die 的品質都被看見。",
    description:
      "檢測段是 AI 應用最成熟的領域，從晶圓圖缺陷分類到適應性測試。我們提供日系 ADVANTEST 與 LASERTECHNIK 檢測設備的銷售與維護，並整合最前沿 AI 模型。",
    brands: [
      { name: "ADVANTEST", focus: "晶圓測試設備" },
      { name: "LASERTECHNIK", focus: "光學檢測設備" },
    ],
    ai: [
      {
        model: "G2LGAN＋CNN",
        detail: "兩階段 GAN 增強＋MobileNetV2 晶圓圖缺陷分類",
        result: "Acc 98.39%、F1 93.01%",
      },
      {
        model: "CNN-ESN",
        detail: "ResNet34＋回聲狀態網路，含雜訊晶圓圖穩健分類",
        result: "乾淨 94.74%、雜訊 87.30%",
      },
      {
        model: "IBM ASMC",
        detail: "ViT（DINOv2）半監督 SEM 缺陷分類，每類 <15 張",
        result: "少樣本仍 >90%",
      },
      {
        model: "PDF Exensio",
        detail: "XGBoost＋PCA 良率預測，整合缺陷/計量/電測/FDC",
        result: "可調閾值平衡 overkill/underkill",
      },
      {
        model: "KGD／離群偵測",
        detail: "GPR 空間建模＋共形預測 QR＋CatBoost",
        result: "優於 DPAT；Vmin ~90% 覆蓋保證",
      },
      {
        model: "InF-ATPG",
        detail: "FFR 劃分＋QGNN＋DQN",
        result: "回溯 -55.06%、UFP 0.50%",
      },
      {
        model: "GPU 即時適應性測試",
        detail: "GPU 加速 ML 產線部署",
        result: "Blackwell 量產：-25% 測試時間",
      },
      {
        model: "雙路徑時空模型（DATE'25）",
        detail: "3D SW-MSA Transformer 動態 IR 熱點預測",
        result: "超越 2D/3D-CNN 與遞迴 U-Net",
      },
    ],
    image: "/media/m-eq-08.webp",
  },
  {
    slug: "mask",
    no: "09",
    nameZh: "掩模版製程",
    nameEn: "Mask",
    tagline: "電路的母版，先進節點的第一張藍圖。",
    description:
      "掩模版是先進節點成本與精度的制高點。我們提供日系 NUFLARE 與 JEOL 掩模版製程設備（電子束描寫等）的銷售與維護。",
    brands: [
      { name: "NUFLARE", focus: "電子束描寫設備" },
      { name: "JEOL", focus: "電子束描寫設備" },
    ],
    ai: [
      {
        model: "ILT 逆光刻技術",
        detail: "逆向設計生成掩模圖形，GPU 加速收斂",
        result: "先進節點掩模優化",
      },
      {
        model: "LithoDreamer",
        detail: "生成式掩模優化與製程窗探索",
        result: "掩模設計迭代加速",
      },
      {
        model: "SEMVision H20",
        detail: "e-Beam 複審深度學習分類",
        result: "3× 複審速度，已導入 2nm/GAA",
      },
    ],
    image: "/media/m-eq-09.webp",
  },
];
