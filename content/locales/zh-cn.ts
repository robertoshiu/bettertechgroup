import { siteMeta } from "../site";
import type { Content } from "../types";

/**
 * 简体中文（zh-CN）内容 —— 由 zh-TW 源头逐字翻译，采用中国大陆半导体行业用语。
 *
 * 不可更动：equipmentSegments 的 `slug` 与 `image`、nav 的 `href`、
 * siteMeta（url / email / phone / phoneHref）、日系品牌拉丁名称、
 * ui 中的 /media 图片路径、模板字符串中的 `{变量}` 名称。
 * 「顯藝科技」为设计公司专有名称，各语系皆维持原字形。
 */

/** 结构化地址（schema.org PostalAddress）；显示用字符串由此组合 */
const addressParts = {
  streetAddress: "佐敦道5号至秀商业大厦10楼",
  addressLocality: "九龙佐敦",
  addressRegion: "香港",
  addressCountry: "HK",
};

const content: Content = {
  site: {
    ...siteMeta,
    nameZh: "倍特尔科技有限公司",
    nameEn: "BETTER SCIENCE TECHNOLOGY CO., LIMITED",
    brand: "BETTER",
    tagline: "先进制程设备 × AI，一站到位",
    address: `${addressParts.addressRegion}${addressParts.addressLocality}${addressParts.streetAddress}`,
    addressParts,
    description:
      "先进半导体九大主工艺设备采购、拆装机及运输服务、先进制程技术导入、先进半导体人才培训，以及 AI 与先进制造设备技术的结合与应用。",
  },

  nav: [
    { label: "关于我们", href: "/about" },
    { label: "工艺设备", href: "/equipment" },
    { label: "AI 智能制造", href: "/ai" },
    { label: "服务项目", href: "/services" },
    { label: "智能眼镜", href: "/ar-vr" },
    { label: "联系我们", href: "/contact" },
  ],

  stats: [
    { value: "9+", label: "主工艺设备段" },
    { value: "20+", label: "日系原厂品牌" },
    { value: "20+ 项", label: "对标 AI 模型导入" },
    { value: "HK", label: "香港据点服务大中华" },
  ],

  services: [
    {
      title: "设备采购",
      desc: "日系原厂渠道、新机 / 二手设备评估、验机报告。",
    },
    {
      title: "拆装机及运输",
      desc: "洁净室级拆机、防震包装、国际运输与保险、定位装机。",
    },
    {
      title: "先进制程技术导入",
      desc: "工艺 recipe 迁移、良率爬坡支持、AI 模型导入。",
    },
    {
      title: "人才培训",
      desc: "设备操作 / 维护认证课程、AI 智能制造工作坊、企业内训。",
    },
  ],

  equipmentSegments: [
    {
      slug: "lithography",
      no: "01",
      nameZh: "光刻工艺",
      nameEn: "Lithography",
      tagline: "先进光刻的起点，定义每一代工艺的线宽极限。",
      description:
        "光刻段是先进制程的心脏，光刻机与涂胶显影设备的精度直接决定线宽与套刻能力。我们提供日系主力光刻机全系列产品的销售与维护，涵盖纳米压印等前瞻技术路线。",
      brands: [
        { name: "NIKON", focus: "全系列光刻机" },
        { name: "CANON", focus: "全系列光刻机（含纳米压印 NIL）" },
        { name: "TEL", focus: "涂胶显影设备" },
        { name: "DNS", focus: "涂胶显影设备" },
      ],
      ai: [
        {
          model: "LithoDreamer",
          detail: "生成式光刻工艺模型，支持曝光条件探索与工艺窗口优化",
          result: "工艺窗口探索效率大幅提升",
        },
        {
          model: "ILT 逆光刻技术",
          detail: "逆向设计生成掩模图形，GPU 加速收敛，对接先进节点 OPC 需求",
          result: "先进节点掩模优化",
        },
        {
          model: "可解释 GAT（ASP-DAC'26）",
          detail: "布局热点检测，8 头图注意力网络",
          result: "内存较图像法节省 5–12×",
        },
        {
          model: "SEMVision H20",
          detail: "e-Beam 复检深度学习分类，产线持续训练",
          result: "3× 复检速度，已导入 2nm/GAA",
        },
      ],
      image: "/media/m-eq-01.webp",
    },
    {
      slug: "etch",
      no: "02",
      nameZh: "刻蚀工艺",
      nameEn: "Etch",
      tagline: "纳米级的雕刻工艺，把电路蓝图刻进晶圆。",
      description:
        "刻蚀段决定图形转移的最终轮廓与侧壁质量。我们代理日系 TEL 与 SAMCO 的刻蚀设备，提供从采购、装机到维护的完整服务。",
      brands: [
        { name: "TEL", focus: "等离子刻蚀设备" },
        { name: "SAMCO", focus: "刻蚀与表面处理设备" },
      ],
      ai: [
        {
          model: "TSMC 智能制造",
          detail: "RNN（时序 FDC）＋联邦学习，解析腔体传感器时序数据",
          result: "良率影响预测 ~92%（28–3nm）、逃逸率 -15%",
        },
        {
          model: "数字孪生腔体仿真",
          detail: "刻蚀腔体状态实时虚拟映射，支持预测性维护",
          result: "非计划停机时间下降",
        },
      ],
      image: "/media/m-eq-02.webp",
    },
    {
      slug: "cvd",
      no: "03",
      nameZh: "化学气相沉积",
      nameEn: "CVD",
      tagline: "原子级的薄膜堆叠，构筑器件的立体结构。",
      description:
        "CVD 段负责介电层与导电薄膜的沉积质量。我们提供日系 KE 与 MATSUSHITA 化学气相沉积设备的销售与维护，支持先进节点的薄膜均匀性需求。",
      brands: [
        { name: "KE", focus: "CVD 沉积设备" },
        { name: "MATSUSHITA", focus: "CVD 沉积设备" },
      ],
      ai: [
        {
          model: "DeepOHeat-v1",
          detail: "DeepONet＋KAN＋GMRES 细化，物理信息训练无需仿真数据",
          result: "MAPE 0.035%、训练 -62×、内存 -31×",
        },
        {
          model: "ThermEDGe / IREDGe",
          detail: "热-IR 联合 Encoder-Decoder CNN",
          result: "平均 IR 误差 0.053mV",
        },
      ],
      image: "/media/m-eq-03.webp",
    },
    {
      slug: "bake",
      no: "04",
      nameZh: "烘烤工艺",
      nameEn: "Bake",
      tagline: "温度曲线的精准掌控，决定光刻胶与薄膜的最终特性。",
      description:
        "烘烤段影响光刻胶固化、溶剂挥发与薄膜应力。我们代理日系 KE 与 TAZMO 两大设备商，提供烘烤工艺设备的销售与维护。",
      brands: [
        { name: "KE", focus: "烘烤工艺设备" },
        { name: "TAZMO", focus: "烘烤工艺设备" },
      ],
      ai: [
        {
          model: "TTSV-HMO",
          detail: "2.5D 电热协同等效模型＋混合元启发式（PSO+SA）",
          result: "温度 MAE 0.35%、阻抗 3.97%",
        },
        {
          model: "热曲线数字孪生",
          detail: "烘烤温度曲线实时映射与偏差预警",
          result: "热工艺偏移提前检测",
        },
      ],
      image: "/media/m-eq-04.webp",
    },
    {
      slug: "ion-implant",
      no: "05",
      nameZh: "离子注入",
      nameEn: "Ion Implant",
      tagline: "掺杂浓度的纳米级控制，定义器件的电性灵魂。",
      description:
        "离子注入段决定器件沟道的掺杂分布。我们提供日系 ULVAC 与 NISSIN 两大设备商的离子注入设备销售与维护服务。",
      brands: [
        { name: "ULVAC", focus: "离子注入设备" },
        { name: "NISSIN", focus: "离子注入设备" },
      ],
      ai: [
        {
          model: "BPINN-EM-Post",
          detail: "贝叶斯 PINN，Korhonen PDE 物理残差＋观测，不确定性量化",
          result: "克服 PINN 过拟合、支持多线段寿命分布",
        },
        {
          model: "Dey et al. 10 层 NN",
          detail: "J、L、T、IR Drop 回归＋MTTF 分类",
          result: "MTTF 预测可比精确模型，显著加速",
        },
      ],
      image: "/media/m-eq-05.webp",
    },
    {
      slug: "cmp",
      no: "06",
      nameZh: "化学机械抛光",
      nameEn: "CMP",
      tagline: "全局平坦化的关键一步，让每一层都站在完美的平面上。",
      description:
        "CMP 段确保多层布线工艺的平坦度。我们代理日系 EBARA 与 ACCRETECH 两大设备商的 CMP 化学机械抛光设备，提供销售与维护。",
      brands: [
        { name: "EBARA", focus: "化学机械抛光设备" },
        { name: "ACCRETECH", focus: "化学机械抛光设备" },
      ],
      ai: [
        {
          model: "MaxViT / U-Net",
          detail: "静态 IR Drop：MaxViT 编码＋U-Net/FPN 解码（SPICE 转图像）",
          result: "MAE<15×10⁻⁵V、较 NGSPICE 快 10–30×",
        },
        {
          model: "ICCAD'23 冠军方案",
          detail: "ConvNeXtV2-Nano＋UPerNet，电性仿真代理用于平坦度关联分析",
          result: "MAE 0.075mV、F1 0.56",
        },
      ],
      image: "/media/m-eq-06.webp",
    },
    {
      slug: "clean",
      no: "07",
      nameZh: "晶圆清洗",
      nameEn: "Clean",
      tagline: "每一道工序之间的纯净起点，颗粒与金属污染的终点。",
      description:
        "清洗段控制晶圆表面的颗粒与金属污染，是良率的隐形守护者。我们提供日系 DNS 与 TEL 晶圆清洗设备的销售与维护。",
      brands: [
        { name: "DNS", focus: "晶圆清洗设备" },
        { name: "TEL", focus: "晶圆清洗设备" },
      ],
      ai: [
        {
          model: "TSMC 智能制造",
          detail: "RNN＋联邦学习的 FDC 时序异常检测",
          result: "良率影响预测 ~92%、逃逸率 -15%",
        },
        {
          model: "PDNNet",
          detail: "GNN＋CNN 异构动态 IR 分析，支持工艺电性关联分析",
          result: "NMAE 改善 39.3%、545× 加速",
        },
      ],
      image: "/media/m-eq-07.webp",
    },
    {
      slug: "test-inspection",
      no: "08",
      nameZh: "晶圆检测",
      nameEn: "Test & Inspection",
      tagline: "AI 落地最深的一段，让每一颗 die 的质量都被看见。",
      description:
        "检测段是 AI 应用最成熟的领域，从晶圆图缺陷分类到自适应测试。我们提供日系 ADVANTEST 与 LASERTECHNIK 检测设备的销售与维护，并整合最前沿 AI 模型。",
      brands: [
        { name: "ADVANTEST", focus: "晶圆测试设备" },
        { name: "LASERTECHNIK", focus: "光学检测设备" },
      ],
      ai: [
        {
          model: "G2LGAN＋CNN",
          detail: "两阶段 GAN 增强＋MobileNetV2 晶圆图缺陷分类",
          result: "Acc 98.39%、F1 93.01%",
        },
        {
          model: "CNN-ESN",
          detail: "ResNet34＋回声状态网络，含噪声晶圆图稳健分类",
          result: "干净 94.74%、噪声 87.30%",
        },
        {
          model: "IBM ASMC",
          detail: "ViT（DINOv2）半监督 SEM 缺陷分类，每类 <15 张",
          result: "少样本仍 >90%",
        },
        {
          model: "PDF Exensio",
          detail: "XGBoost＋PCA 良率预测，整合缺陷/量测/电测/FDC",
          result: "可调阈值平衡 overkill/underkill",
        },
        {
          model: "KGD／离群检测",
          detail: "GPR 空间建模＋共形预测 QR＋CatBoost",
          result: "优于 DPAT；Vmin ~90% 覆盖保证",
        },
        {
          model: "InF-ATPG",
          detail: "FFR 划分＋QGNN＋DQN",
          result: "回溯 -55.06%、UFP 0.50%",
        },
        {
          model: "GPU 实时自适应测试",
          detail: "GPU 加速 ML 产线部署",
          result: "Blackwell 量产：-25% 测试时间",
        },
        {
          model: "双路径时空模型（DATE'25）",
          detail: "3D SW-MSA Transformer 动态 IR 热点预测",
          result: "超越 2D/3D-CNN 与递归 U-Net",
        },
      ],
      image: "/media/m-eq-08.webp",
    },
    {
      slug: "mask",
      no: "09",
      nameZh: "掩模版工艺",
      nameEn: "Mask",
      tagline: "电路的母版，先进节点的第一张蓝图。",
      description:
        "掩模版是先进节点成本与精度的制高点。我们提供日系 NUFLARE 与 JEOL 掩模版工艺设备（电子束直写等）的销售与维护。",
      brands: [
        { name: "NUFLARE", focus: "电子束直写设备" },
        { name: "JEOL", focus: "电子束直写设备" },
      ],
      ai: [
        {
          model: "ILT 逆光刻技术",
          detail: "逆向设计生成掩模图形，GPU 加速收敛",
          result: "先进节点掩模优化",
        },
        {
          model: "LithoDreamer",
          detail: "生成式掩模优化与工艺窗口探索",
          result: "掩模设计迭代加速",
        },
        {
          model: "SEMVision H20",
          detail: "e-Beam 复检深度学习分类",
          result: "3× 复检速度，已导入 2nm/GAA",
        },
      ],
      image: "/media/m-eq-09.webp",
    },
  ],

  aiBenchmarks: [
    {
      domain: "晶圆图缺陷分类",
      model: "G2LGAN＋CNN",
      year: "2025",
      architecture: "两阶段 GAN 增强＋MobileNetV2",
      input: "晶圆图图像（类别不平衡数据）",
      metrics: "Accuracy／F1／1-NN（生成质量）",
      result: "Acc 98.39%、F1 93.01%",
    },
    {
      domain: "晶圆图缺陷分类",
      model: "CNN-ESN",
      year: "2026",
      architecture: "ResNet34＋回声状态网络",
      input: "含噪声晶圆图",
      metrics: "Acc（含 σ=0.1 噪声稳健性）",
      result: "干净 94.74%、噪声 87.30%",
    },
    {
      domain: "SEM 缺陷分类",
      model: "IBM ASMC",
      year: "2025",
      architecture: "ViT（DINOv2）＋半监督",
      input: "SEM 图像（每类 <15 张）",
      metrics: "分类准确率",
      result: ">90%（少样本）",
    },
    {
      domain: "良率预测",
      model: "PDF Exensio",
      year: "2025",
      architecture: "XGBoost＋PCA",
      input: "在线缺陷、量测、电测、FDC",
      metrics: "die/wafer pass-fail、precision/recall",
      result: "可调阈值平衡 overkill/underkill",
    },
    {
      domain: "良率根因",
      model: "TSMC 智能制造",
      year: "2025",
      architecture: "RNN（时序 FDC）＋联邦学习",
      input: "设备传感器时序、检测数据",
      metrics: "良率影响缺陷预测准确率",
      result: "~92%（28–3nm）、逃逸率 -15%",
    },
    {
      domain: "热仿真代理",
      model: "DeepOHeat-v1",
      year: "2025",
      architecture: "DeepONet＋KAN＋GMRES 细化",
      input: "功耗图／floorplan（物理信息训练，无需仿真数据）",
      metrics: "MAPE、训练时间、内存",
      result: "MAPE 0.035%、训练 -62×、内存 -31×",
    },
    {
      domain: "热-IR 联合",
      model: "ThermEDGe / IREDGe",
      year: "2024",
      architecture: "Encoder-Decoder CNN",
      input: "时变功耗图、PDN 密度",
      metrics: "IR 误差（mV）、温度轮廓",
      result: "平均 IR 误差 0.053mV",
    },
    {
      domain: "2.5D 电热协同",
      model: "TTSV-HMO",
      year: "2025",
      architecture: "等效模型＋混合元启发式（PSO+SA）",
      input: "TTSV 间距、chiplet 位置、功耗密度",
      metrics: "温度/阻抗 MAE、fitness",
      result: "温度 MAE 0.35%、阻抗 3.97%",
    },
    {
      domain: "静态 IR Drop",
      model: "MaxViT / U-Net",
      year: "2026",
      architecture: "MaxViT 编码＋U-Net/FPN 解码",
      input: "电阻图、电流图、电源焊盘图（SPICE 转图像）",
      metrics: "MAE、F1（>90% 峰值热点）、推理时间",
      result: "MAE<15×10⁻⁵V、较 NGSPICE 快 10–30×",
    },
    {
      domain: "静态 IR Drop",
      model: "ICCAD'23 冠军方案",
      year: "2023",
      architecture: "ConvNeXtV2-Nano＋UPerNet",
      input: "各金属层电阻图＋有效距离图",
      metrics: "MAE（mV）、F1",
      result: "MAE 0.075mV、F1 0.56",
    },
    {
      domain: "动态 IR Drop",
      model: "PDNNet",
      year: "2024",
      architecture: "GNN（PDNGraph）＋CNN 异构",
      input: "PDN 结构图＋动态电流图",
      metrics: "NMAE、加速比",
      result: "NMAE 改善 39.3%、545× 加速",
    },
    {
      domain: "动态 IR Drop",
      model: "双路径时空模型（DATE'25）",
      year: "2025",
      architecture: "3D SW-MSA Transformer",
      input: "时序窗分解功耗图（内部/开关/漏电/翻转率）",
      metrics: "热点预测精度",
      result: "超越 2D/3D-CNN 与递归 U-Net",
    },
    {
      domain: "电迁移",
      model: "Dey et al.",
      year: "2020",
      architecture: "10 层 NN 回归＋逻辑回归分类",
      input: "J、L、T、IR Drop、MTTF 标注（KLU＋Black）",
      metrics: "R²、AMSE、失效段检测",
      result: "显著加速、MTTF 可比精确模型",
    },
    {
      domain: "电迁移",
      model: "BPINN-EM-Post",
      year: "2025",
      architecture: "贝叶斯 PINN",
      input: "Korhonen PDE 物理残差＋观测",
      metrics: "不确定性量化、寿命分布",
      result: "克服 PINN 过拟合、支持多线段",
    },
    {
      domain: "ATPG",
      model: "InF-ATPG",
      year: "2025",
      architecture: "FFR 划分＋QGNN＋DQN",
      input: "逻辑状态、SCOAP 可控/可观测性",
      metrics: "回溯数、故障覆盖率、UFP",
      result: "回溯 -55.06%、UFP 0.50%",
    },
    {
      domain: "ATPG（商用）",
      model: "Synopsys TSO.ai",
      year: "2024",
      architecture: "AI 配置调优（黑盒优化）",
      input: "设计特性、ATPG 引擎行为、约束",
      metrics: "测试图形数、覆盖率、收敛迭代",
      result: "测试图形 -20~25%（部分 >50%）",
    },
    {
      domain: "BIST 强化",
      model: "LITE",
      year: "2025",
      architecture: "标准单元扫描增强＋SCOAP 分析",
      input: "网表超图、CC0/CC1/CObs",
      metrics: "测试图形数、随机图形覆盖率",
      result: "ATPG 测试图形 -31%、改善 RPR 覆盖",
    },
    {
      domain: "KGD／离群检测",
      model: "GPR / RevTransC / 共形预测",
      year: "2025",
      architecture: "GPR 空间建模、无监督转换、共形 QR＋CatBoost",
      input: "晶圆级参数测试数据、WAT",
      metrics: "AUROC、DPPM、Vmin 区间覆盖率",
      result: "优于 DPAT；Vmin ~90% 覆盖保证",
    },
    {
      domain: "测试时间",
      model: "GPU 实时自适应测试",
      year: "2025",
      architecture: "GPU 加速 ML（产线部署）",
      input: "实时测试数据流",
      metrics: "测试时间、缺陷覆盖维持",
      result: "Blackwell 量产：-25% 测试时间",
    },
    {
      domain: "布局热点",
      model: "可解释 GAT（ASP-DAC'26）",
      year: "2026",
      architecture: "图注意力网络（8 头）",
      input: "布局图（节点特征 5 维、邻接矩阵）",
      metrics: "Recall、误报率、可解释性",
      result: "内存较图像法节省 5–12×",
    },
    {
      domain: "e-Beam 复检",
      model: "SEMVision H20",
      year: "2025",
      architecture: "深度学习图像分类（产线持续训练）",
      input: "CFE e-beam 图像",
      metrics: "复检速度、真/假缺陷区分",
      result: "3× 速度、已导入 2nm/GAA 客户",
    },
  ],

  ui: {
    meta: {
      titleTemplate: "%s｜BETTER 倍特尔科技",
      titleDefault: "{nameZh}｜{brand} — {tagline}",
      ogTitle: "{nameZh}｜{brand}",
    },

    nav: {
      wordmark: "倍特尔科技",
      brandFirst: false,
      logoAlt: "倍特尔科技标志",
      homeAriaLabel: "首页",
      primaryMenuLabel: "主菜单",
      mobileMenuLabel: "移动端主菜单",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      contactCta: "联系我们",
      languageSwitcher: "语言选择",
    },

    footer: {
      logoAlt: "倍特尔科技标志",
      navLabel: "页脚导航",
      linksTitle: "链接",
      contactTitle: "联系",
      copyright: "© {year} {company}",
      credit: "网站设计：",
      creditName: "顯藝科技",
    },

    common: {
      segmentImageAlt: "{nameZh}（{nameEn}）设备场景图",
      segmentCardCta: "查看详情 →",
      brandSeparator: "·",
    },

    home: {
      heroEyebrow: "BETTER SCIENCE TECHNOLOGY",
      heroTitleBefore: "先进制程设备 × ",
      heroTitleAccent: "AI",
      heroTitleAfter: "，一站到位",
      heroDesc:
        "九大主工艺设备采购、拆装机运输、技术导入与人才培训 —— 整合最前沿人工智能应用，领先业界。",
      heroCtaPrimary: "探索九大工艺设备",
      heroCtaSecondary: "联系我们",
      scrollHint: "Scroll ↓",
      marquee: ["采购", "拆装机运输", "技术导入", "人才培训", "AI 应用"],
      equipment: {
        eyebrow: "Equipment",
        title: "九大主工艺设备",
        desc: "从光刻到掩模版，覆盖先进制程每一关键段落，皆由日系原厂设备与 AI 应用双轨支撑。",
      },
      ai: {
        eyebrow: "AI Solutions",
        title: "每台设备，都有 AI 大脑",
        pillars: [
          {
            title: "数字孪生 Digital Twin",
            desc: "设备腔体与产线的实时虚拟映射，支持预测性维护与虚实校正。",
          },
          {
            title: "物理仿真 Physics-informed Simulation",
            desc: "DeepONet / PINN 代理模型，无需大量仿真数据即可推理热、IR、EM 行为。",
          },
          {
            title: "LithoDreamer·ILT",
            desc: "生成式光刻工艺模型与逆光刻技术，对接先进节点 OPC 需求。",
          },
        ],
        link: "查看 AI 技术全景 →",
        highlights: [
          {
            value: "98.39%",
            label: "晶圆图缺陷分类 Accuracy",
            sub: "G2LGAN＋CNN",
          },
          {
            value: "0.035%",
            label: "热仿真 MAPE",
            sub: "DeepOHeat-v1·训练加速 62×",
          },
          { value: "-55.06%", label: "ATPG 回溯减少", sub: "InF-ATPG" },
          { value: "-25%", label: "测试时间", sub: "GPU 实时自适应测试" },
        ],
      },
      services: {
        eyebrow: "Services",
        title: "服务项目",
        desc: "从设备离厂到量产爬坡，一条龙陪伴每一台设备的完整生命周期。",
        cardCta: "了解服务 →",
      },
      brandWallTitle: "日系合作品牌",
      cta: {
        title: "需要设备评估或拆装机报价？",
        desc: "来信或来电告知需求，我们将在一个工作日内回复。",
      },
    },

    about: {
      metaTitle: "关于我们",
      metaDescription:
        "倍特尔科技以香港佐敦为枢纽，连接日系先进半导体设备与大中华制造，提供设备采购、拆装机运输、技术导入、人才培训与 AI 应用五大经营方向。",
      heroEyebrow: "About Us",
      heroTitle: "以香港为枢纽，连接日系先进设备与大中华制造",
      heroImageAlt: "半导体洁净室走廊意象",
      company: { eyebrow: "Company", title: "公司简介" },
      intro1:
        "倍特尔科技（{brand}）据点位于香港九龙佐敦，地处连接日本设备原厂与大中华制造基地的核心位置。我们专注于先进半导体设备的完整生命周期服务，从源头采购到装机量产，由同一支团队全程负责。",
      intro2:
        "面对先进制程与 AI 智能制造的浪潮，我们以五大经营方向服务晶圆代工、IDM 与封测客户：",
      directions: [
        "先进半导体九大主工艺设备采购",
        "设备拆装机及运输服务",
        "先进制程技术导入",
        "先进半导体人才培训",
        "AI × 先进制造设备技术结合与应用",
      ],
      overviewImageAlt: "晶圆厂机台区与天车搬运全景意象",
      capabilities: {
        eyebrow: "Capabilities",
        title: "核心能力",
        desc: "从采购到培训的六大环节，由同一团队衔接，信息不落地、责任不断点。",
      },
      timeline: [
        { title: "采购", desc: "日系原厂渠道，新机 / 二手设备评估与验机。" },
        { title: "拆装机", desc: "洁净室级拆机作业，全程防震防护。" },
        { title: "运输", desc: "国际运输、报关与全程保险安排。" },
        { title: "装机调校", desc: "定位装机、水平校正与开机验收。" },
        { title: "技术导入", desc: "工艺 recipe 迁移与良率爬坡支持。" },
        { title: "培训", desc: "操作 / 维护认证课程与 AI 工作坊。" },
      ],
      location: { eyebrow: "Location", title: "据点信息" },
      locationCard: {
        eyebrow: "Hong Kong — Jordan",
        title: "香港佐敦据点",
        desc: "毗邻港铁佐敦站，便于往返香港国际机场与珠三角制造基地，是连接日系设备原厂与大中华客户的前哨站。",
        imageAlt: "佐敦街区抽象地图意象",
      },
    },

    equipment: {
      metaTitle: "工艺设备",
      metaDescription:
        "倍特尔科技提供先进半导体九大主工艺设备——光刻、刻蚀、CVD、烘烤、离子注入、CMP、清洗、检测、掩模版——的采购、拆装机运输与 AI 整合服务。",
      heroEyebrow: "Equipment",
      heroTitle: "九大主工艺设备",
      heroDesc:
        "从光刻到掩模版，我们代理日系原厂九大主工艺设备，提供采购、拆装机运输、维护与 AI 整合的一站式服务。",
      heroImageAlt: "晶圆厂全景意象",
      processFlow: {
        eyebrow: "Process Flow",
        title: "工艺流程导览",
        desc: "按先进制程顺序排列，点击任一节点深入了解该段设备与 AI 应用。",
      },
      processFlowNavLabel: "工艺流程导览",
      segments: {
        eyebrow: "Nine Segments",
        title: "设备总览",
        desc: "每段设备均对应代理品牌与对标 AI 模型，点击卡片查看完整规格与服务。",
      },
    },

    equipmentSegment: {
      backToIndex: "← 工艺设备总览",
      process: { eyebrow: "Process", title: "工艺说明" },
      brands: {
        eyebrow: "Brands",
        title: "代理品牌",
        desc: "日系原厂正式渠道，销售与维护一体服务。",
      },
      brandChip: "销售 / 维护",
      specs: {
        eyebrow: "Specifications",
        title: "设备规格表",
        desc: "各品牌主力机型类别概览，完整规格随报价提供。",
      },
      specTable: {
        headerModel: "机型类别",
        headerNode: "适用节点",
        headerSpec: "关键规格",
        caption: "{nameZh}设备规格表（示例数据，实际以报价为准）",
        note: "※ 本表为示例数据，仅供评估参考；实际机型、适用节点与规格以正式报价为准。",
        rows: {
          lithography: {
            node: "先进节点至 2nm／GAA",
            spec: "线宽与套刻精度依机型配置",
          },
          etch: {
            node: "28nm–3nm",
            spec: "刻蚀选择比与均匀性依腔体配置",
          },
          cvd: {
            node: "先进节点薄膜沉积",
            spec: "膜厚均匀性依机型配置",
          },
          bake: {
            node: "全节点适用",
            spec: "温度均匀性与曲线控制依机型配置",
          },
          "ion-implant": {
            node: "全节点掺杂工艺",
            spec: "剂量与能量范围依机型配置",
          },
          cmp: {
            node: "多层布线平坦化",
            spec: "抛光均匀性与去除率依机型配置",
          },
          clean: {
            node: "全节点适用",
            spec: "颗粒与金属污染控制依机型配置",
          },
          "test-inspection": {
            node: "晶圆级测试与先进封装",
            spec: "测试通道数与精度依机型配置",
          },
          mask: {
            node: "先进节点掩模",
            spec: "直写精度与缺陷率依机型配置",
          },
        },
      },
      ai: {
        eyebrow: "AI Integration",
        title: "AI 整合",
        desc: "对标 2024–2026 公开发表的代表模型，随设备导入。",
      },
      serviceFlow: {
        eyebrow: "Service Flow",
        title: "服务流程",
        desc: "从采购到验收，单一窗口全程负责。",
      },
      serviceFlowSteps: ["采购", "拆装机", "运输", "装机", "验收"],
      cta: {
        title: "索取此段设备清单与报价",
        desc: "提供{nameZh}（{nameEn}）新机 / 二手设备评估、规格确认与拆装机运输报价，欢迎来信洽询。",
      },
      prevNext: {
        navLabel: "工艺段间导览",
        prev: "← 上一段",
        next: "下一段 →",
      },
    },

    ai: {
      metaTitle: "AI 智能制造",
      metaDescription:
        "数字孪生、物理仿真、LithoDreamer 与 ILT 逆光刻四大核心架构，搭配 21 项 2020–2026 AI 对标基准模型，让每台先进制程设备都标配 AI。",
      heroEyebrow: "AI Solutions",
      heroTitleAccent: "AI",
      heroTitleAfter: "，是每台设备的标准配置",
      heroDesc:
        "从数字孪生、物理仿真到生成式光刻与逆光刻技术，倍特尔将最前沿的 AI 模型导入九大主工艺设备，让设备从装机那天起就自带大脑。",
      architectures: {
        eyebrow: "Core Architectures",
        title: "四大核心架构",
        desc: "每一项 AI 导入，都建立在这四套核心架构之上，对应不同的工艺数据形态与物理问题。",
      },
      architectureItems: [
        {
          title: "数字孪生",
          subtitle: "Digital Twin",
          image: "/media/m-ai-02.webp",
          desc: "设备腔体 / 产线的实时虚拟映射，支持预测性维护与虚实校正。",
        },
        {
          title: "物理仿真",
          subtitle: "Physics-informed Simulation",
          image: "/media/m-ai-03.webp",
          desc: "DeepONet / PINN 类代理模型，以物理残差训练，无需大量仿真数据即可推理热、IR、EM 行为。",
        },
        {
          title: "LithoDreamer",
          subtitle: "生成式光刻工艺模型",
          image: "/media/m-ai-04.webp",
          desc: "生成式光刻工艺模型，支持曝光条件探索与工艺窗口优化。",
        },
        {
          title: "ILT 逆光刻技术",
          subtitle: "Inverse Lithography Technology",
          image: "/media/m-eq-09.webp",
          desc: "以逆向设计生成掩模图形，搭配 GPU 加速收敛，对接先进节点 OPC 需求。",
        },
      ],
      benchmarks: {
        eyebrow: "AI Benchmarks",
        title: "AI 对标基准总表",
        desc: "汇总 21 项代表模型（2020–2026），涵盖晶圆图与 SEM 缺陷分类、良率预测、热仿真、IR Drop、电迁移、ATPG / BIST、KGD、测试时间、布局热点与 e-Beam 复检等领域。支持按领域筛选、按年份排序与关键字搜索。",
      },
      process: {
        eyebrow: "Deployment Flow",
        title: "AI 导入流程",
        desc: "四个步骤，从数据盘点到持续学习，把对标模型真正落地到你的产线。",
      },
      processSteps: [
        {
          no: "01",
          title: "数据盘点",
          desc: "盘点厂内 FDC 传感时序、检测图像、晶圆图与历史良率数据，评估数据质量与可用性。",
        },
        {
          no: "02",
          title: "模型选型",
          desc: "对标上方基准总表，按数据形态与目标指标选定候选架构，进行小规模验证。",
        },
        {
          no: "03",
          title: "与设备 FDC/SECS-GEM 对接",
          desc: "打通设备通信接口与数据管线，完成实时推理与产线系统的部署整合。",
        },
        {
          no: "04",
          title: "上线持续学习",
          desc: "上线后以产线新数据持续再训练，滚动优化模型表现，保持长期准确度。",
        },
      ],
      cta: {
        title: "预约 AI × 设备体检评估",
        desc: "告诉我们你的设备组合与数据现状，由团队评估最适合导入的 AI 架构与预期成效。",
        button: "来信预约评估",
      },
    },

    services: {
      metaTitle: "服务项目",
      metaDescription:
        "倍特尔科技四大服务：设备采购、拆装机及运输、先进制程技术导入、人才培训，涵盖先进半导体设备完整生命周期。",
      heroEyebrow: "Services",
      heroTitle: "服务项目",
      heroDesc:
        "从设备采购、拆装机运输，到先进制程技术导入与人才培训 —— 四大服务涵盖先进半导体设备的完整生命周期。",
      serviceNo: "Service {no}",
      flowTitle: "服务流程",
      details: [
        {
          image: "/media/m-svc-01.webp",
          alt: "设备采购 — 半导体设备评估意象",
          steps: [
            "需求访谈与规格确认",
            "日系原厂渠道询价与机源搜寻",
            "新机 / 二手设备现场评估",
            "验机报告与采购建议",
            "签约、付款与交机安排",
          ],
        },
        {
          image: "/media/m-svc-02.webp",
          alt: "拆装机及运输 — 洁净室团队包装机台搬运意象",
          steps: [
            "现场勘查与拆机规划",
            "洁净室级拆机与标识",
            "防震包装与真空防护",
            "国际运输、报关与保险",
            "到厂定位与装机",
            "水平校正与开机确认",
          ],
        },
        {
          image: "/media/m-svc-03.webp",
          alt: "先进制程技术导入 — 工程师查看晶圆工艺数据意象",
          steps: [
            "工艺现状盘点与差距分析",
            "工艺 recipe 迁移与本地化",
            "良率爬坡支持",
            "AI 模型选型与导入",
            "上线验证与持续优化",
          ],
        },
        {
          image: "/media/m-svc-04.webp",
          alt: "人才培训 — 工程师团队机台实操教学意象",
          steps: [
            "培训需求访谈",
            "课程规划与教材定制",
            "设备操作 / 维护实操训练",
            "认证考核与结业",
          ],
        },
      ],
      cta: {
        title: "需要设备评估或拆装机报价？",
        desc: "来信或来电告知需求，我们将尽快回复。",
      },
    },

    arvr: {
      meta: {
        title: "智能眼镜应用",
        description:
          "倍特尔科技将 AR/VR 智能眼镜导入半导体厂务现场，涵盖 AR 远程维修支持、VR 洁净室仿真培训、AR 巡检与 SOP 导引，以及数字孪生 AR 可视化四大应用。",
      },
      hero: {
        eyebrow: "AR / VR",
        title: "AR/VR 智能眼镜应用",
        desc: "把 AR/VR 智能眼镜带进晶圆厂日常——从远程维修支持、洁净室仿真培训到产线巡检与数字孪生可视化。让工程知识实时抵达现场每一双眼睛。",
        heroAlt: "工程师佩戴 AR 智能眼镜于洁净室机台前作业意象",
      },
      apps: [
        {
          title: "AR 远程维修支持",
          desc: "第一视角画面实时共享，原厂工程师远程圈选标注、逐步指导，大幅缩短设备停机与差旅等待时间。",
          image: "/media/m-arvr-02.webp",
          alt: "AR 远程维修支持 — 第一视角画面共享与远程标注意象",
        },
        {
          title: "VR 洁净室仿真培训",
          desc: "高仿真设备操作与安全场景培训，不占用产线机台，新员工上线前即可反复演练。",
          image: "/media/m-arvr-03.webp",
          alt: "VR 洁净室仿真培训 — 虚拟机台操作演练意象",
        },
        {
          title: "AR 巡检与 SOP 导引",
          desc: "作业指示逐步叠加于视野，巡检点自动记录与电子签核，杜绝漏检与纸质作业。",
          image: "/media/m-arvr-04.webp",
          alt: "AR 巡检与 SOP 导引 — 作业指示叠加于视野意象",
        },
        {
          title: "数字孪生 AR 可视化",
          desc: "机台实时参数与健康状态直接叠加于实体设备，异常热区一目了然，决策更快。",
          image: "/media/m-arvr-05.webp",
          alt: "数字孪生 AR 可视化 — 机台实时参数叠加于实体设备意象",
        },
      ],
      flow: {
        eyebrow: "Deployment",
        title: "导入流程",
        desc: "四个阶段，从场景定义到全厂推广，让智能眼镜真正落地成为现场的日常工具。",
        steps: [
          "需求盘点与场景定义",
          "硬件选型与网络环境评估",
          "系统集成与内容制作",
          "试点验证与全厂推广",
        ],
      },
      cta: {
        title: "想在你的厂区导入智能眼镜？",
        desc: "告诉我们你的现场应用场景与痛点，由团队评估最适合的硬件组合与导入节奏。",
        button: "联系我们",
      },
    },

    contact: {
      metaTitle: "联系我们",
      metaDescription:
        "联系倍特尔科技：设备采购、拆装机运输、技术导入、人才培训与 AI 应用询价。{address}。",
      heroEyebrow: "Contact",
      heroTitle: "联系我们",
      heroDesc:
        "无论是设备采购评估、拆装机运输报价，还是技术导入与培训需求，都欢迎直接与我们联系。",
      infoEyebrow: "Contact Info",
      labelAddress: "地址",
      labelPhone: "手机",
      labelEmail: "邮箱",
      mapImageAlt: "香港九龙佐敦街区入夜鸟瞰，密集楼群霓虹招牌与远方维多利亚港天际线",
      directionsEyebrow: "Location — Jordan, Kowloon",
      directionsTitle: "交通说明",
      directionsBefore: "据点位于香港九龙佐敦，乘坐港铁荃湾线至",
      directionsStation: "佐敦站",
      directionsAfter: "下车后步行约 5 分钟即可抵达至秀商业大厦。",
      form: {
        categories: [
          "设备采购",
          "拆装机运输",
          "技术导入",
          "人才培训",
          "AI 应用",
        ],
        labelName: "姓名",
        placeholderName: "您的姓名",
        labelCompany: "公司",
        placeholderCompany: "公司 / 机构名称",
        labelEmail: "Email",
        placeholderEmail: "name@company.com",
        labelCategory: "需求类别",
        labelMessage: "留言",
        placeholderMessage: "请简述您的需求，例如：设备类型、目标节点、时间计划等",
        submit: "提交询价",
        note: "提交后将打开您的邮件软件，内容已为您预先填好。",
        mailSubject: "【官网询价】{category} — {name}（{company}）",
        mailBody:
          "姓名：{name}\n公司：{company}\nEmail：{email}\n需求类别：{category}\n\n留言：\n{message}",
      },
    },

    benchmark: {
      searchPlaceholder: "搜索模型、架构、关键字…",
      searchAriaLabel: "搜索基准模型",
      domainAriaLabel: "按领域筛选",
      allDomains: "全部",
      sortLabel: "年份 {order}",
      sortDesc: "新→旧",
      sortAsc: "旧→新",
      count: "{n} 项",
      caption: "AI 对标基准总表：21 项代表模型的架构与量化结果",
      headerDomain: "领域",
      headerModel: "代表模型（年份）",
      headerArchitecture: "核心架构",
      headerInput: "输入数据特征",
      headerMetrics: "输出／评估指标",
      headerResult: "关键量化结果",
      source: "数据来源：各公开论文／厂商发表（2020–2026）。",
    },

    notFound: {
      title: "找不到页面",
      desc: "您访问的页面不存在或已移除，请从首页重新出发。",
      home: "返回首页",
    },
  },
};

export default content;
