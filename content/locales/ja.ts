import { siteMeta } from "../site";
import type { Content } from "../types";

/**
 * 日本語（ja）コンテンツ。
 *
 * zh-TW（`content/site.ts`／`equipment.ts`／`ai-benchmarks.ts`／`ui.ts`）を
 * 全文翻訳したもの。構造は `content/types.ts` の `Content` に完全準拠する。
 *
 * 変更禁止：equipmentSegments の `slug` と `image`、nav の `href`、
 * siteMeta（url / email / phone / phoneHref）、日系ブランドのラテン文字表記、
 * ui 内の /media 画像パス、テンプレート文字列の `{変数}` 名。
 */
const content: Content = {
  site: {
    ...siteMeta,
    nameZh: "倍特爾科技有限公司",
    nameEn: "BETTER SCIENCE TECHNOLOGY CO., LIMITED",
    brand: "BETTER",
    tagline: "先端プロセス装置 × AI をワンストップで",
    address: "香港 九龍 佐敦道5号 至秀商業大厦10階",
    addressParts: {
      streetAddress: "佐敦道5号 至秀商業大厦10階",
      addressLocality: "九龍・佐敦",
      addressRegion: "香港",
      addressCountry: "HK",
    },
    description:
      "先端半導体の主要9プロセス装置の調達、装置の解体・据付と輸送、先端プロセス技術の導入、先端半導体分野の人材育成、そして AI と先端製造装置技術の融合・応用を提供します。",
  },

  nav: [
    { label: "会社概要", href: "/about" },
    { label: "プロセス装置", href: "/equipment" },
    { label: "AI スマート製造", href: "/ai" },
    { label: "サービス", href: "/services" },
    { label: "スマートグラス", href: "/ar-vr" },
    { label: "お問い合わせ", href: "/contact" },
  ],

  stats: [
    { value: "9+", label: "主要プロセス装置工程" },
    { value: "20+", label: "日系メーカーブランド" },
    { value: "20+ 件", label: "ベンチマーク AI モデル導入" },
    { value: "HK", label: "香港拠点で大中華圏をカバー" },
  ],

  services: [
    {
      title: "装置調達",
      desc: "日系メーカー純正ルート、新品・中古装置の評価、装置検収レポート。",
    },
    {
      title: "解体・据付・輸送",
      desc: "クリーンルーム対応の解体、防振梱包、国際輸送と保険、位置決め据付。",
    },
    {
      title: "先端プロセス技術の導入",
      desc: "プロセスレシピの移管、歩留まり立ち上げ支援、AI モデルの導入。",
    },
    {
      title: "人材育成",
      desc: "装置オペレーション・メンテナンス認定講座、AI スマート製造ワークショップ、企業内研修。",
    },
  ],

  equipmentSegments: [
    {
      slug: "lithography",
      no: "01",
      nameZh: "フォトリソグラフィ工程",
      nameEn: "Lithography",
      tagline: "先端リソグラフィの起点。世代ごとの線幅の限界を定義します。",
      description:
        "フォトリソグラフィ工程は先端プロセスの心臓部であり、露光装置とコータ／デベロッパの精度が線幅と重ね合わせ精度を直接左右します。当社はナノインプリントなどの先進技術も含め、日系主力露光装置の全ラインアップの販売とメンテナンスを提供します。",
      brands: [
        { name: "NIKON", focus: "露光装置フルラインアップ" },
        {
          name: "CANON",
          focus: "露光装置フルラインアップ（ナノインプリント NIL を含む）",
        },
        { name: "TEL", focus: "コータ／デベロッパ" },
        { name: "DNS", focus: "コータ／デベロッパ" },
      ],
      ai: [
        {
          model: "LithoDreamer",
          detail:
            "生成 AI によるリソグラフィモデル。露光条件の探索とプロセスウィンドウ最適化に対応",
          result: "プロセスウィンドウ探索の効率を大幅に向上",
        },
        {
          model: "ILT 逆リソグラフィ技術",
          detail:
            "逆設計によりフォトマスクパターンを生成。GPU 加速で収束し、先端ノードの OPC 要件に対応",
          result: "先端ノードのフォトマスク最適化",
        },
        {
          model: "説明可能な GAT（ASP-DAC'26）",
          detail:
            "レイアウトのホットスポット検出、8 ヘッドのグラフアテンションネットワーク",
          result: "画像ベース手法比でメモリを 5–12× 削減",
        },
        {
          model: "SEMVision H20",
          detail: "e-Beam レビューの深層学習分類、量産ラインでの継続学習",
          result: "レビュー速度 3×、2nm/GAA に導入済み",
        },
      ],
      image: "/media/m-eq-01.webp",
    },
    {
      slug: "etch",
      no: "02",
      nameZh: "エッチング工程",
      nameEn: "Etch",
      tagline:
        "ナノメートル級の彫刻技術で、回路の設計図をウェーハに刻み込みます。",
      description:
        "エッチング工程はパターン転写の最終的な輪郭と側壁品質を決定します。当社は日系 TEL と SAMCO のエッチング装置を取り扱い、調達から据付、メンテナンスまで一貫したサービスを提供します。",
      brands: [
        { name: "TEL", focus: "ドライエッチング装置" },
        { name: "SAMCO", focus: "エッチング・表面処理装置" },
      ],
      ai: [
        {
          model: "TSMC スマート製造",
          detail:
            "RNN（時系列 FDC）＋連合学習により、チャンバーのセンサー時系列データを解析",
          result: "歩留まり影響予測 約92%（28–3nm）、流出率 -15%",
        },
        {
          model: "デジタルツインによるチャンバーシミュレーション",
          detail:
            "エッチングチャンバー状態のリアルタイム仮想マッピング、予知保全に対応",
          result: "計画外停止時間の削減",
        },
      ],
      image: "/media/m-eq-02.webp",
    },
    {
      slug: "cvd",
      no: "03",
      nameZh: "CVD（化学気相成長）",
      nameEn: "CVD",
      tagline: "原子レベルの薄膜積層が、デバイスの立体構造を築きます。",
      description:
        "CVD 工程は誘電体膜と導電性薄膜の成膜品質を担います。当社は日系 KE と MATSUSHITA の CVD 装置の販売とメンテナンスを提供し、先端ノードで求められる膜厚均一性に対応します。",
      brands: [
        { name: "KE", focus: "CVD 成膜装置" },
        { name: "MATSUSHITA", focus: "CVD 成膜装置" },
      ],
      ai: [
        {
          model: "DeepOHeat-v1",
          detail:
            "DeepONet＋KAN＋GMRES による精緻化。物理情報に基づく学習でシミュレーションデータ不要",
          result: "MAPE 0.035%、学習 -62×、メモリ -31×",
        },
        {
          model: "ThermEDGe / IREDGe",
          detail: "熱と IR を統合した Encoder-Decoder CNN",
          result: "平均 IR 誤差 0.053mV",
        },
      ],
      image: "/media/m-eq-03.webp",
    },
    {
      slug: "bake",
      no: "04",
      nameZh: "ベーク工程",
      nameEn: "Bake",
      tagline:
        "温度プロファイルの精密な制御が、レジストと薄膜の最終特性を決めます。",
      description:
        "ベーク工程はレジストの硬化、溶剤の揮発、薄膜応力に影響します。当社は日系 KE と TAZMO の 2 社を取り扱い、ベーク工程装置（ホットプレート等）の販売とメンテナンスを提供します。",
      brands: [
        { name: "KE", focus: "ベーク工程装置" },
        { name: "TAZMO", focus: "ベーク工程装置" },
      ],
      ai: [
        {
          model: "TTSV-HMO",
          detail:
            "2.5D 電熱協調の等価モデル＋ハイブリッドメタヒューリスティクス（PSO+SA）",
          result: "温度 MAE 0.35%、インピーダンス 3.97%",
        },
        {
          model: "熱プロファイルのデジタルツイン",
          detail:
            "ベーク温度プロファイルのリアルタイムマッピングと偏差アラート",
          result: "熱プロセスの変動を早期に検出",
        },
      ],
      image: "/media/m-eq-04.webp",
    },
    {
      slug: "ion-implant",
      no: "05",
      nameZh: "イオン注入",
      nameEn: "Ion Implant",
      tagline:
        "ドーピング濃度をナノレベルで制御し、デバイスの電気的特性を決定づけます。",
      description:
        "イオン注入工程はデバイスチャネルの不純物分布を決定します。当社は日系 ULVAC と NISSIN の 2 社によるイオン注入装置の販売とメンテナンスを提供します。",
      brands: [
        { name: "ULVAC", focus: "イオン注入装置" },
        { name: "NISSIN", focus: "イオン注入装置" },
      ],
      ai: [
        {
          model: "BPINN-EM-Post",
          detail:
            "ベイズ PINN。Korhonen PDE の物理残差＋観測値により不確実性を定量化",
          result: "PINN の過学習を克服し、多配線セグメントの寿命分布に対応",
        },
        {
          model: "Dey et al. 10 層 NN",
          detail: "J、L、T、IR Drop の回帰＋MTTF 分類",
          result: "MTTF 予測は厳密モデル並みの精度を保ちつつ大幅に高速化",
        },
      ],
      image: "/media/m-eq-05.webp",
    },
    {
      slug: "cmp",
      no: "06",
      nameZh: "CMP（化学機械研磨）",
      nameEn: "CMP",
      tagline:
        "グローバル平坦化という決定的な一手。すべての層を完全な平面の上に。",
      description:
        "CMP 工程は多層配線プロセスの平坦度を確保します。当社は日系 EBARA と ACCRETECH の 2 社による CMP 研磨装置を取り扱い、販売とメンテナンスを提供します。",
      brands: [
        { name: "EBARA", focus: "CMP 研磨装置" },
        { name: "ACCRETECH", focus: "CMP 研磨装置" },
      ],
      ai: [
        {
          model: "MaxViT / U-Net",
          detail:
            "静的 IR Drop：MaxViT エンコーダ＋U-Net/FPN デコーダ（SPICE を画像化）",
          result: "MAE<15×10⁻⁵V、NGSPICE 比 10–30× 高速",
        },
        {
          model: "ICCAD'23 優勝フロー",
          detail:
            "ConvNeXtV2-Nano＋UPerNet。電気特性シミュレーションの代理モデルを平坦度の相関解析に活用",
          result: "MAE 0.075mV、F1 0.56",
        },
      ],
      image: "/media/m-eq-06.webp",
    },
    {
      slug: "clean",
      no: "07",
      nameZh: "ウェーハ洗浄",
      nameEn: "Clean",
      tagline:
        "各工程のあいだに置かれた清浄の起点。パーティクルと金属汚染の終着点。",
      description:
        "洗浄工程はウェーハ表面のパーティクルと金属汚染を制御する、歩留まりの見えない守り手です。当社は日系 DNS と TEL のウェーハ洗浄装置の販売とメンテナンスを提供します。",
      brands: [
        { name: "DNS", focus: "ウェーハ洗浄装置" },
        { name: "TEL", focus: "ウェーハ洗浄装置" },
      ],
      ai: [
        {
          model: "TSMC スマート製造",
          detail: "RNN＋連合学習による FDC 時系列の異常検知",
          result: "歩留まり影響予測 約92%、流出率 -15%",
        },
        {
          model: "PDNNet",
          detail:
            "GNN＋CNN のヘテロジニアス構成による動的 IR 解析。プロセスと電気特性の相関解析に対応",
          result: "NMAE を 39.3% 改善、545× 高速化",
        },
      ],
      image: "/media/m-eq-07.webp",
    },
    {
      slug: "test-inspection",
      no: "08",
      nameZh: "ウェーハ検査",
      nameEn: "Test & Inspection",
      tagline:
        "AI が最も深く根づいた工程。すべての die の品質を可視化します。",
      description:
        "検査工程は AI 応用が最も成熟した領域であり、ウェーハマップの欠陥分類から適応型テストまでを網羅します。当社は日系 ADVANTEST と LASERTECHNIK の検査装置の販売とメンテナンスを提供し、最先端の AI モデルを統合します。",
      brands: [
        { name: "ADVANTEST", focus: "ウェーハテスト装置" },
        { name: "LASERTECHNIK", focus: "光学検査装置" },
      ],
      ai: [
        {
          model: "G2LGAN＋CNN",
          detail:
            "2 段階の GAN データ拡張＋MobileNetV2 によるウェーハマップ欠陥分類",
          result: "Acc 98.39%、F1 93.01%",
        },
        {
          model: "CNN-ESN",
          detail:
            "ResNet34＋エコーステートネットワーク。ノイズを含むウェーハマップでも頑健に分類",
          result: "クリーン 94.74%、ノイズ 87.30%",
        },
        {
          model: "IBM ASMC",
          detail:
            "ViT（DINOv2）による半教師あり SEM 欠陥分類、1 クラスあたり 15 枚未満",
          result: "少数サンプルでも 90% 超",
        },
        {
          model: "PDF Exensio",
          detail:
            "XGBoost＋PCA による歩留まり予測。欠陥／計測／電気テスト／FDC を統合",
          result: "しきい値調整で overkill/underkill をバランス",
        },
        {
          model: "KGD／外れ値検出",
          detail: "GPR による空間モデリング＋コンフォーマル予測 QR＋CatBoost",
          result: "DPAT を上回り、Vmin は約 90% のカバレッジを保証",
        },
        {
          model: "InF-ATPG",
          detail: "FFR 分割＋QGNN＋DQN",
          result: "バックトラック -55.06%、UFP 0.50%",
        },
        {
          model: "GPU リアルタイム適応型テスト",
          detail: "GPU 加速 ML の量産ライン展開",
          result: "Blackwell 量産：テスト時間 -25%",
        },
        {
          model: "デュアルパス時空間モデル（DATE'25）",
          detail: "3D SW-MSA Transformer による動的 IR ホットスポット予測",
          result: "2D/3D-CNN および再帰型 U-Net を上回る",
        },
      ],
      image: "/media/m-eq-08.webp",
    },
    {
      slug: "mask",
      no: "09",
      nameZh: "フォトマスク工程",
      nameEn: "Mask",
      tagline: "回路の原版であり、先端ノードにおける最初の設計図。",
      description:
        "フォトマスクは先端ノードにおけるコストと精度の最高到達点です。当社は日系 NUFLARE と JEOL のフォトマスク工程装置（電子ビーム描画装置など）の販売とメンテナンスを提供します。",
      brands: [
        { name: "NUFLARE", focus: "電子ビーム描画装置" },
        { name: "JEOL", focus: "電子ビーム描画装置" },
      ],
      ai: [
        {
          model: "ILT 逆リソグラフィ技術",
          detail: "逆設計によりフォトマスクパターンを生成、GPU 加速で収束",
          result: "先端ノードのフォトマスク最適化",
        },
        {
          model: "LithoDreamer",
          detail:
            "生成 AI によるフォトマスク最適化とプロセスウィンドウの探索",
          result: "フォトマスク設計のイテレーションを高速化",
        },
        {
          model: "SEMVision H20",
          detail: "e-Beam レビューの深層学習分類",
          result: "レビュー速度 3×、2nm/GAA に導入済み",
        },
      ],
      image: "/media/m-eq-09.webp",
    },
  ],

  aiBenchmarks: [
    {
      domain: "ウェーハマップ欠陥分類",
      model: "G2LGAN＋CNN",
      year: "2025",
      architecture: "2 段階の GAN データ拡張＋MobileNetV2",
      input: "ウェーハマップ画像（クラス不均衡データ）",
      metrics: "Accuracy／F1／1-NN（生成品質）",
      result: "Acc 98.39%、F1 93.01%",
    },
    {
      domain: "ウェーハマップ欠陥分類",
      model: "CNN-ESN",
      year: "2026",
      architecture: "ResNet34＋エコーステートネットワーク",
      input: "ノイズを含むウェーハマップ",
      metrics: "Acc（σ=0.1 のノイズ耐性を含む）",
      result: "クリーン 94.74%、ノイズ 87.30%",
    },
    {
      domain: "SEM 欠陥分類",
      model: "IBM ASMC",
      year: "2025",
      architecture: "ViT（DINOv2）＋半教師あり",
      input: "SEM 画像（1 クラスあたり 15 枚未満）",
      metrics: "分類精度",
      result: ">90%（少数サンプル）",
    },
    {
      domain: "歩留まり予測",
      model: "PDF Exensio",
      year: "2025",
      architecture: "XGBoost＋PCA",
      input: "インライン欠陥、計測、電気テスト、FDC",
      metrics: "die/wafer pass-fail、precision/recall",
      result: "しきい値調整で overkill/underkill をバランス",
    },
    {
      domain: "歩留まり根本原因",
      model: "TSMC スマート製造",
      year: "2025",
      architecture: "RNN（時系列 FDC）＋連合学習",
      input: "装置センサー時系列、検査データ",
      metrics: "歩留まりに影響する欠陥の予測精度",
      result: "約92%（28–3nm）、流出率 -15%",
    },
    {
      domain: "熱シミュレーション代理モデル",
      model: "DeepOHeat-v1",
      year: "2025",
      architecture: "DeepONet＋KAN＋GMRES 精緻化",
      input:
        "消費電力マップ／floorplan（物理情報に基づく学習、シミュレーションデータ不要）",
      metrics: "MAPE、学習時間、メモリ",
      result: "MAPE 0.035%、学習 -62×、メモリ -31×",
    },
    {
      domain: "熱-IR 統合",
      model: "ThermEDGe / IREDGe",
      year: "2024",
      architecture: "Encoder-Decoder CNN",
      input: "時変消費電力マップ、PDN 密度",
      metrics: "IR 誤差（mV）、温度プロファイル",
      result: "平均 IR 誤差 0.053mV",
    },
    {
      domain: "2.5D 電熱協調",
      model: "TTSV-HMO",
      year: "2025",
      architecture: "等価モデル＋ハイブリッドメタヒューリスティクス（PSO+SA）",
      input: "TTSV ピッチ、chiplet 配置、電力密度",
      metrics: "温度／インピーダンス MAE、fitness",
      result: "温度 MAE 0.35%、インピーダンス 3.97%",
    },
    {
      domain: "静的 IR Drop",
      model: "MaxViT / U-Net",
      year: "2026",
      architecture: "MaxViT エンコーダ＋U-Net/FPN デコーダ",
      input: "抵抗マップ、電流マップ、電源パッドマップ（SPICE を画像化）",
      metrics: "MAE、F1（ピークホットスポット >90%）、推論時間",
      result: "MAE<15×10⁻⁵V、NGSPICE 比 10–30× 高速",
    },
    {
      domain: "静的 IR Drop",
      model: "ICCAD'23 優勝フロー",
      year: "2023",
      architecture: "ConvNeXtV2-Nano＋UPerNet",
      input: "各メタル層の抵抗マップ＋実効距離マップ",
      metrics: "MAE（mV）、F1",
      result: "MAE 0.075mV、F1 0.56",
    },
    {
      domain: "動的 IR Drop",
      model: "PDNNet",
      year: "2024",
      architecture: "GNN（PDNGraph）＋CNN ヘテロジニアス",
      input: "PDN 構造グラフ＋動的電流マップ",
      metrics: "NMAE、高速化率",
      result: "NMAE を 39.3% 改善、545× 高速化",
    },
    {
      domain: "動的 IR Drop",
      model: "デュアルパス時空間モデル（DATE'25）",
      year: "2025",
      architecture: "3D SW-MSA Transformer",
      input:
        "時間窓に分解した消費電力マップ（内部／スイッチング／リーク／トグル率）",
      metrics: "ホットスポット予測精度",
      result: "2D/3D-CNN および再帰型 U-Net を上回る",
    },
    {
      domain: "エレクトロマイグレーション",
      model: "Dey et al.",
      year: "2020",
      architecture: "10 層 NN 回帰＋ロジスティック回帰分類",
      input: "J、L、T、IR Drop、MTTF ラベル（KLU＋Black）",
      metrics: "R²、AMSE、故障区間の検出",
      result: "大幅に高速化、MTTF は厳密モデル並み",
    },
    {
      domain: "エレクトロマイグレーション",
      model: "BPINN-EM-Post",
      year: "2025",
      architecture: "ベイズ PINN",
      input: "Korhonen PDE の物理残差＋観測値",
      metrics: "不確実性の定量化、寿命分布",
      result: "PINN の過学習を克服、多配線セグメントに対応",
    },
    {
      domain: "ATPG",
      model: "InF-ATPG",
      year: "2025",
      architecture: "FFR 分割＋QGNN＋DQN",
      input: "論理状態、SCOAP 可制御性／可観測性",
      metrics: "バックトラック数、故障カバレッジ、UFP",
      result: "バックトラック -55.06%、UFP 0.50%",
    },
    {
      domain: "ATPG（商用）",
      model: "Synopsys TSO.ai",
      year: "2024",
      architecture: "AI による設定チューニング（ブラックボックス最適化）",
      input: "設計特性、ATPG エンジンの挙動、制約条件",
      metrics: "パターン数、カバレッジ、収束イテレーション",
      result: "パターン -20〜25%（一部 >50%）",
    },
    {
      domain: "BIST 強化",
      model: "LITE",
      year: "2025",
      architecture: "標準セルのスキャン強化＋SCOAP 解析",
      input: "ネットリストのハイパーグラフ、CC0/CC1/CObs",
      metrics: "パターン数、ランダムパターンカバレッジ",
      result: "ATPG パターン -31%、RPR カバレッジを改善",
    },
    {
      domain: "KGD／外れ値検出",
      model: "GPR / RevTransC / コンフォーマル予測",
      year: "2025",
      architecture:
        "GPR 空間モデリング、教師なし変換、コンフォーマル QR＋CatBoost",
      input: "ウェーハレベルのパラメトリックテストデータ、WAT",
      metrics: "AUROC、DPPM、Vmin 区間カバレッジ",
      result: "DPAT を上回る、Vmin は約 90% のカバレッジを保証",
    },
    {
      domain: "テスト時間",
      model: "GPU リアルタイム適応型テスト",
      year: "2025",
      architecture: "GPU 加速 ML（量産ライン展開）",
      input: "リアルタイムのテストデータストリーム",
      metrics: "テスト時間、欠陥カバレッジの維持",
      result: "Blackwell 量産：テスト時間 -25%",
    },
    {
      domain: "レイアウトホットスポット",
      model: "説明可能な GAT（ASP-DAC'26）",
      year: "2026",
      architecture: "グラフアテンションネットワーク（8 ヘッド）",
      input: "レイアウトグラフ（ノード特徴 5 次元、隣接行列）",
      metrics: "Recall、誤検出率、説明可能性",
      result: "画像ベース手法比でメモリを 5–12× 削減",
    },
    {
      domain: "e-Beam レビュー",
      model: "SEMVision H20",
      year: "2025",
      architecture: "深層学習による画像分類（量産ラインで継続学習）",
      input: "CFE e-beam 画像",
      metrics: "レビュー速度、真／偽欠陥の判別",
      result: "速度 3×、2nm/GAA 顧客に導入済み",
    },
  ],

  ui: {
    meta: {
      titleTemplate: "%s｜BETTER 倍特爾科技",
      titleDefault: "{nameZh}｜{brand} — {tagline}",
      ogTitle: "{nameZh}｜{brand}",
    },

    nav: {
      wordmark: "倍特爾科技",
      brandFirst: false,
      logoAlt: "倍特爾科技のロゴ",
      homeAriaLabel: "ホーム",
      primaryMenuLabel: "メインメニュー",
      mobileMenuLabel: "モバイル用メインメニュー",
      openMenu: "メニューを開く",
      closeMenu: "メニューを閉じる",
      contactCta: "お問い合わせ",
      languageSwitcher: "言語選択",
    },

    footer: {
      logoAlt: "倍特爾科技のロゴ",
      navLabel: "フッターナビゲーション",
      linksTitle: "リンク",
      contactTitle: "連絡先",
      copyright: "© {year} {company}",
      credit: "Webデザイン：",
      creditName: "顯藝科技",
    },

    common: {
      segmentImageAlt: "{nameZh}（{nameEn}）装置のイメージ",
      segmentCardCta: "詳細を見る →",
      brandSeparator: "・",
    },

    home: {
      heroEyebrow: "BETTER SCIENCE TECHNOLOGY",
      heroTitleBefore: "先端プロセス装置 × ",
      heroTitleAccent: "AI",
      heroTitleAfter: " をワンストップで",
      heroDesc:
        "主要9プロセス装置の調達、解体・据付と輸送、技術導入、人材育成 —— 最先端の人工知能を組み合わせ、業界をリードします。",
      heroCtaPrimary: "主要9プロセス装置を見る",
      heroCtaSecondary: "お問い合わせ",
      scrollHint: "Scroll ↓",
      marquee: ["調達", "解体・据付・輸送", "技術導入", "人材育成", "AI 応用"],
      equipment: {
        eyebrow: "Equipment",
        title: "主要9プロセス装置",
        desc: "リソグラフィからフォトマスクまで、先端プロセスの重要工程を網羅。日系メーカー装置と AI 応用の両輪で支えます。",
      },
      ai: {
        eyebrow: "AI Solutions",
        title: "すべての装置に、AI の頭脳を",
        pillars: [
          {
            title: "デジタルツイン Digital Twin",
            desc: "装置チャンバーと生産ラインをリアルタイムに仮想マッピングし、予知保全と実機・仮想の校正を支援します。",
          },
          {
            title: "物理シミュレーション Physics-informed Simulation",
            desc: "DeepONet / PINN の代理モデルにより、大量のシミュレーションデータなしで熱・IR・EM の挙動を推論します。",
          },
          {
            title: "LithoDreamer・ILT",
            desc: "生成 AI によるリソグラフィモデルと逆リソグラフィ技術で、先端ノードの OPC 要件に対応します。",
          },
        ],
        link: "AI 技術の全体像を見る →",
        highlights: [
          {
            value: "98.39%",
            label: "ウェーハマップ欠陥分類 Accuracy",
            sub: "G2LGAN＋CNN",
          },
          {
            value: "0.035%",
            label: "熱シミュレーション MAPE",
            sub: "DeepOHeat-v1・学習 62× 高速化",
          },
          {
            value: "-55.06%",
            label: "ATPG バックトラック削減",
            sub: "InF-ATPG",
          },
          {
            value: "-25%",
            label: "テスト時間",
            sub: "GPU リアルタイム適応型テスト",
          },
        ],
      },
      services: {
        eyebrow: "Services",
        title: "サービス",
        desc: "装置の出荷から量産立ち上げまで、一台ごとのライフサイクル全体に寄り添います。",
        cardCta: "サービスを見る →",
      },
      brandWallTitle: "日系パートナーブランド",
      cta: {
        title: "装置の評価や解体・据付のお見積りをご希望ですか？",
        desc: "メールまたはお電話でご要望をお知らせください。1 営業日以内にご返信します。",
      },
    },

    about: {
      metaTitle: "会社概要",
      metaDescription:
        "倍特爾科技は香港・佐敦を拠点に、日系の先端半導体装置と大中華圏の製造をつなぎ、装置調達、解体・据付と輸送、技術導入、人材育成、AI 応用という 5 つの事業領域を提供します。",
      heroEyebrow: "About Us",
      heroTitle: "香港を拠点に、日系の先端装置と大中華圏の製造をつなぐ",
      heroImageAlt: "半導体クリーンルームの通路のイメージ",
      company: { eyebrow: "Company", title: "会社紹介" },
      intro1:
        "倍特爾科技（{brand}）は香港・九龍の佐敦に拠点を構え、日本の装置メーカーと大中華圏の製造拠点を結ぶ要衝に位置しています。当社は先端半導体装置のライフサイクル全体にわたるサービスに注力し、調達から据付・量産までを一つのチームが一貫して担当します。",
      intro2:
        "先端プロセスと AI スマート製造の潮流を踏まえ、当社は 5 つの事業領域でファウンドリ、IDM、OSAT のお客様にご対応します。",
      directions: [
        "先端半導体の主要9プロセス装置の調達",
        "装置の解体・据付と輸送サービス",
        "先端プロセス技術の導入",
        "先端半導体分野の人材育成",
        "AI × 先端製造装置技術の融合と応用",
      ],
      overviewImageAlt:
        "ウェーハ工場の装置エリアと天井搬送システムの全景イメージ",
      capabilities: {
        eyebrow: "Capabilities",
        title: "コアコンピタンス",
        desc: "調達から育成までの 6 工程を同一チームが担当し、情報の断絶も責任の空白もつくりません。",
      },
      timeline: [
        {
          title: "調達",
          desc: "日系メーカー純正ルートによる新品・中古装置の評価と検収。",
        },
        {
          title: "解体",
          desc: "クリーンルーム対応の解体作業と、全工程にわたる防振保護。",
        },
        { title: "輸送", desc: "国際輸送、通関手続き、全区間の保険手配。" },
        {
          title: "据付・調整",
          desc: "位置決め据付、レベル調整、立ち上げ検収。",
        },
        {
          title: "技術導入",
          desc: "プロセスレシピの移管と歩留まり立ち上げ支援。",
        },
        {
          title: "育成",
          desc: "オペレーション・メンテナンス認定講座と AI ワークショップ。",
        },
      ],
      location: { eyebrow: "Location", title: "拠点情報" },
      locationCard: {
        eyebrow: "Hong Kong — Jordan",
        title: "香港・佐敦拠点",
        desc: "MTR 佐敦駅に隣接し、香港国際空港や珠江デルタの製造拠点への往来に便利です。日系装置メーカーと大中華圏のお客様をつなぐ最前線の拠点です。",
        imageAlt: "佐敦エリアの抽象地図イメージ",
      },
    },

    equipment: {
      metaTitle: "プロセス装置",
      metaDescription:
        "倍特爾科技は、先端半導体の主要9プロセス装置——リソグラフィ、エッチング、CVD、ベーク、イオン注入、CMP、洗浄、検査、フォトマスク——の調達、解体・据付と輸送、AI 統合サービスを提供します。",
      heroEyebrow: "Equipment",
      heroTitle: "主要9プロセス装置",
      heroDesc:
        "リソグラフィからフォトマスクまで、日系メーカーの主要9プロセス装置を取り扱い、調達、解体・据付と輸送、メンテナンス、AI 統合をワンストップで提供します。",
      heroImageAlt: "ウェーハ工場の全景イメージ",
      processFlow: {
        eyebrow: "Process Flow",
        title: "プロセスフロー",
        desc: "先端プロセスの順に並べています。各ノードをクリックすると、その工程の装置と AI 応用を詳しくご覧いただけます。",
      },
      processFlowNavLabel: "プロセスフローナビゲーション",
      segments: {
        eyebrow: "Nine Segments",
        title: "装置一覧",
        desc: "各工程に取扱ブランドとベンチマーク AI モデルを対応させています。カードをクリックすると、詳細な仕様とサービスをご確認いただけます。",
      },
    },

    equipmentSegment: {
      backToIndex: "← プロセス装置一覧",
      process: { eyebrow: "Process", title: "工程の概要" },
      brands: {
        eyebrow: "Brands",
        title: "取扱ブランド",
        desc: "日系メーカーの正規ルートで、販売とメンテナンスを一体で提供します。",
      },
      brandChip: "販売 / メンテナンス",
      specs: {
        eyebrow: "Specifications",
        title: "装置仕様表",
        desc: "各ブランドの主力機種カテゴリの概要です。詳細な仕様はお見積りとあわせてご提供します。",
      },
      specTable: {
        headerModel: "機種カテゴリ",
        headerNode: "対応ノード",
        headerSpec: "主要仕様",
        caption:
          "{nameZh}装置仕様表（参考データ。実際の内容はお見積りに準じます）",
        note: "※ 本表は参考データであり、評価の目安としてご利用ください。実際の機種、対応ノード、仕様は正式なお見積りに準じます。",
        rows: {
          lithography: {
            node: "先端ノード 2nm／GAA まで",
            spec: "線幅と重ね合わせ精度は機種構成によります",
          },
          etch: {
            node: "28nm–3nm",
            spec: "エッチング選択比と均一性はチャンバー構成によります",
          },
          cvd: {
            node: "先端ノードの薄膜成膜",
            spec: "膜厚均一性は機種構成によります",
          },
          bake: {
            node: "全ノード対応",
            spec: "温度均一性とプロファイル制御は機種構成によります",
          },
          "ion-implant": {
            node: "全ノードのドーピング工程",
            spec: "ドーズ量とエネルギー範囲は機種構成によります",
          },
          cmp: {
            node: "多層配線の平坦化",
            spec: "研磨均一性と除去レートは機種構成によります",
          },
          clean: {
            node: "全ノード対応",
            spec: "パーティクルと金属汚染の制御は機種構成によります",
          },
          "test-inspection": {
            node: "ウェーハレベルテストと先端パッケージ",
            spec: "テストチャンネル数と精度は機種構成によります",
          },
          mask: {
            node: "先端ノード用フォトマスク",
            spec: "描画精度と欠陥率は機種構成によります",
          },
        },
      },
      ai: {
        eyebrow: "AI Integration",
        title: "AI 統合",
        desc: "2024–2026 年に公開された代表的モデルをベンチマークし、装置導入とあわせて提供します。",
      },
      serviceFlow: {
        eyebrow: "Service Flow",
        title: "サービスフロー",
        desc: "調達から検収まで、単一窓口が全工程に責任を持ちます。",
      },
      serviceFlowSteps: ["調達", "解体", "輸送", "据付", "検収"],
      cta: {
        title: "この工程の装置リストとお見積りをご請求ください",
        desc: "{nameZh}（{nameEn}）の新品・中古装置の評価、仕様確認、解体・据付と輸送のお見積りを承ります。お気軽にメールでお問い合わせください。",
      },
      prevNext: {
        navLabel: "プロセス工程間のナビゲーション",
        prev: "← 前の工程",
        next: "次の工程 →",
      },
    },

    ai: {
      metaTitle: "AI スマート製造",
      metaDescription:
        "デジタルツイン、物理シミュレーション、LithoDreamer、ILT 逆リソグラフィという 4 つのコアアーキテクチャに、2020–2026 年のベンチマーク AI モデル 21 件を組み合わせ、すべての先端プロセス装置に AI を標準装備します。",
      heroEyebrow: "AI Solutions",
      heroTitleAccent: "AI",
      heroTitleAfter: " は、すべての装置の標準装備",
      heroDesc:
        "デジタルツインや物理シミュレーションから、生成 AI によるリソグラフィモデルと逆リソグラフィ技術まで。BETTER は最先端の AI モデルを主要9プロセス装置に導入し、据付初日から頭脳を備えた装置をお届けします。",
      architectures: {
        eyebrow: "Core Architectures",
        title: "4 つのコアアーキテクチャ",
        desc: "すべての AI 導入は、この 4 つのコアアーキテクチャの上に築かれ、それぞれ異なるプロセスデータの形式と物理課題に対応します。",
      },
      architectureItems: [
        {
          title: "デジタルツイン",
          subtitle: "Digital Twin",
          image: "/media/m-ai-02.webp",
          desc: "装置チャンバー / 生産ラインのリアルタイム仮想マッピングにより、予知保全と実機・仮想の校正を支援します。",
        },
        {
          title: "物理シミュレーション",
          subtitle: "Physics-informed Simulation",
          image: "/media/m-ai-03.webp",
          desc: "DeepONet / PINN 系の代理モデルを物理残差で学習させ、大量のシミュレーションデータなしで熱・IR・EM の挙動を推論します。",
        },
        {
          title: "LithoDreamer",
          subtitle: "生成 AI によるリソグラフィモデル",
          image: "/media/m-ai-04.webp",
          desc: "生成 AI によるリソグラフィモデルで、露光条件の探索とプロセスウィンドウ最適化に対応します。",
        },
        {
          title: "ILT 逆リソグラフィ技術",
          subtitle: "Inverse Lithography Technology",
          image: "/media/m-eq-09.webp",
          desc: "逆設計によってフォトマスクパターンを生成し、GPU 加速で収束させ、先端ノードの OPC 要件に対応します。",
        },
      ],
      benchmarks: {
        eyebrow: "AI Benchmarks",
        title: "AI ベンチマーク総覧",
        desc: "2020–2026 年の代表的モデル 21 件を集約し、ウェーハマップと SEM の欠陥分類、歩留まり予測、熱シミュレーション、IR Drop、エレクトロマイグレーション、ATPG / BIST、KGD、テスト時間、レイアウトホットスポット、e-Beam レビューなどの領域を網羅します。領域による絞り込み、年次による並べ替え、キーワード検索に対応しています。",
      },
      process: {
        eyebrow: "Deployment Flow",
        title: "AI 導入フロー",
        desc: "データの棚卸しから継続学習まで 4 ステップで、ベンチマークモデルをお客様の生産ラインに実装します。",
      },
      processSteps: [
        {
          no: "01",
          title: "データの棚卸し",
          desc: "工場内の FDC センサー時系列、検査画像、ウェーハマップ、過去の歩留まりデータを棚卸しし、データ品質と利用可能性を評価します。",
        },
        {
          no: "02",
          title: "モデル選定",
          desc: "上記のベンチマーク総覧を参照し、データ形式と目標指標に応じて候補アーキテクチャを選定し、小規模な検証を実施します。",
        },
        {
          no: "03",
          title: "装置 FDC/SECS-GEM との接続",
          desc: "装置の通信インターフェースとデータパイプラインを接続し、リアルタイム推論と生産ラインシステムへの実装を完了します。",
        },
        {
          no: "04",
          title: "稼働後の継続学習",
          desc: "稼働後は生産ラインの新しいデータで再学習を重ね、モデル性能を継続的に最適化し、長期的な精度を維持します。",
        },
      ],
      cta: {
        title: "AI × 装置の健康診断をご予約ください",
        desc: "ご使用中の装置構成とデータの現状をお知らせいただければ、当社チームが最適な AI アーキテクチャと期待効果を評価します。",
        button: "メールで予約する",
      },
    },

    services: {
      metaTitle: "サービス",
      metaDescription:
        "倍特爾科技の 4 大サービス：装置調達、解体・据付と輸送、先端プロセス技術の導入、人材育成。先端半導体装置のライフサイクル全体を網羅します。",
      heroEyebrow: "Services",
      heroTitle: "サービス",
      heroDesc:
        "装置調達、解体・据付と輸送から、先端プロセス技術の導入と人材育成まで —— 4 つのサービスで先端半導体装置のライフサイクル全体を網羅します。",
      serviceNo: "Service {no}",
      flowTitle: "サービスフロー",
      details: [
        {
          image: "/media/m-svc-01.webp",
          alt: "装置調達 — 半導体装置の評価イメージ",
          steps: [
            "ご要望のヒアリングと仕様確認",
            "日系メーカー純正ルートでの引き合いと機源の探索",
            "新品・中古装置の現地評価",
            "装置検収レポートと調達のご提案",
            "契約、ご入金、納機手配",
          ],
        },
        {
          image: "/media/m-svc-02.webp",
          alt: "解体・据付と輸送 — クリーンルームでの梱包装置搬送のイメージ",
          steps: [
            "現地調査と解体計画の策定",
            "クリーンルーム対応の解体とラベリング",
            "防振梱包と真空保護",
            "国際輸送、通関、保険",
            "工場搬入後の位置決めと据付",
            "レベル調整と立ち上げ確認",
          ],
        },
        {
          image: "/media/m-svc-03.webp",
          alt: "先端プロセス技術の導入 — ウェーハ工程データを確認するエンジニアのイメージ",
          steps: [
            "プロセス現状の棚卸しとギャップ分析",
            "プロセスレシピの移管とローカライズ",
            "歩留まり立ち上げ支援",
            "AI モデルの選定と導入",
            "稼働後の検証と継続的な最適化",
          ],
        },
        {
          image: "/media/m-svc-04.webp",
          alt: "人材育成 — 装置を用いた実地研修のイメージ",
          steps: [
            "研修ニーズのヒアリング",
            "カリキュラム設計と教材のカスタマイズ",
            "装置オペレーション / メンテナンスの実技研修",
            "認定試験と修了",
          ],
        },
      ],
      cta: {
        title: "装置の評価や解体・据付のお見積りをご希望ですか？",
        desc: "メールまたはお電話でご要望をお知らせください。速やかにご返信します。",
      },
    },

    arvr: {
      meta: {
        title: "スマートグラス活用",
        description:
          "倍特爾科技は AR/VR スマートグラスを半導体工場の現場に導入し、AR 遠隔保守支援、VR クリーンルーム実践トレーニング、AR 点検・SOP ガイド、デジタルツイン AR 可視化という 4 つの活用シーンをご提供します。",
      },
      hero: {
        eyebrow: "AR / VR",
        title: "AR/VR スマートグラス活用",
        desc: "AR/VR スマートグラスをウェーハ工場の日常へ —— 遠隔保守支援やクリーンルームでの実践トレーニングから、製造ラインの点検、デジタルツインの可視化まで。エンジニアリングの知見を、現場のすべての目にリアルタイムで届けます。",
        heroAlt:
          "クリーンルームの装置前で AR スマートグラスを装着して作業するエンジニアのイメージ",
      },
      apps: [
        {
          title: "AR 遠隔保守支援",
          desc: "一人称視点の映像をリアルタイムに共有し、メーカーのエンジニアが遠隔から該当箇所をマーキングして手順を指示。装置の停止時間と出張の待ち時間を大幅に短縮します。",
          image: "/media/m-arvr-02.webp",
          alt: "AR 遠隔保守支援 — 一人称視点の映像共有と遠隔マーキングのイメージ",
        },
        {
          title: "VR クリーンルーム実践トレーニング",
          desc: "装置操作と安全シナリオを高い再現度で訓練でき、製造ラインの実機を占有しません。新入社員も配属前に繰り返し演習できます。",
          image: "/media/m-arvr-03.webp",
          alt: "VR クリーンルーム実践トレーニング — 仮想装置の操作演習のイメージ",
        },
        {
          title: "AR 点検・SOP ガイド",
          desc: "作業指示を視野に順次オーバーレイ表示し、点検ポイントの自動記録と電子承認に対応。点検漏れと紙ベースの運用をなくします。",
          image: "/media/m-arvr-04.webp",
          alt: "AR 点検・SOP ガイド — 作業指示を視野にオーバーレイ表示するイメージ",
        },
        {
          title: "デジタルツイン AR 可視化",
          desc: "装置のリアルタイムパラメータと健全性を実機に直接重ねて表示。異常のホットスポットが一目でわかり、判断を速めます。",
          image: "/media/m-arvr-05.webp",
          alt: "デジタルツイン AR 可視化 — 装置のリアルタイムパラメータを実機に重ねるイメージ",
        },
      ],
      flow: {
        eyebrow: "Deployment",
        title: "導入フロー",
        desc: "活用シーンの定義から全工場展開まで 4 段階で、スマートグラスを現場の日常ツールとして定着させます。",
        steps: [
          "ニーズの棚卸しと活用シーンの定義",
          "ハードウェア選定とネットワーク環境の評価",
          "システム統合とコンテンツ制作",
          "パイロット検証と全工場展開",
        ],
      },
      cta: {
        title: "貴社の工場にスマートグラスを導入しませんか？",
        desc: "現場の状況と課題をお知らせいただければ、当社チームが最適なハードウェア構成と導入ステップを評価します。",
        button: "お問い合わせ",
      },
    },

    contact: {
      metaTitle: "お問い合わせ",
      metaDescription:
        "倍特爾科技へのお問い合わせ：装置調達、解体・据付と輸送、技術導入、人材育成、AI 応用に関するお見積り。{address}。",
      heroEyebrow: "Contact",
      heroTitle: "お問い合わせ",
      heroDesc:
        "装置調達の評価、解体・据付と輸送のお見積り、技術導入や研修のご相談まで、どうぞお気軽にご連絡ください。",
      infoEyebrow: "Contact Info",
      labelAddress: "住所",
      labelPhone: "携帯電話",
      labelEmail: "メール",
      mapImageAlt:
        "香港・九龍佐敦エリアの夜景俯瞰。密集したビル群のネオン看板と遠景のビクトリア・ハーバーのスカイライン",
      directionsEyebrow: "Location — Jordan, Kowloon",
      directionsTitle: "アクセス",
      directionsBefore: "拠点は香港・九龍の佐敦にあります。MTR 荃湾線で",
      directionsStation: "佐敦駅",
      directionsAfter: "下車、徒歩約 5 分で至秀商業大厦に到着します。",
      form: {
        categories: [
          "装置調達",
          "解体・据付・輸送",
          "技術導入",
          "人材育成",
          "AI 応用",
        ],
        labelName: "お名前",
        placeholderName: "お名前をご入力ください",
        labelCompany: "会社名",
        placeholderCompany: "会社 / 団体名",
        labelEmail: "Email",
        placeholderEmail: "name@company.com",
        labelCategory: "ご相談内容",
        labelMessage: "メッセージ",
        placeholderMessage:
          "ご要望の概要をご記入ください（例：装置の種類、対象ノード、スケジュールなど）",
        submit: "お見積りを送信",
        note: "送信すると、お使いのメールソフトが起動し、内容があらかじめ入力された状態で表示されます。",
        mailSubject: "【公式サイトお問い合わせ】{category} — {name}（{company}）",
        mailBody:
          "お名前：{name}\n会社名：{company}\nEmail：{email}\nご相談内容：{category}\n\nメッセージ：\n{message}",
      },
    },

    benchmark: {
      searchPlaceholder: "モデル、アーキテクチャ、キーワードを検索…",
      searchAriaLabel: "ベンチマークモデルを検索",
      domainAriaLabel: "領域で絞り込み",
      allDomains: "すべて",
      sortLabel: "年次 {order}",
      sortDesc: "新→旧",
      sortAsc: "旧→新",
      count: "{n} 件",
      caption: "AI ベンチマーク総覧：代表的モデル 21 件のアーキテクチャと定量結果",
      headerDomain: "領域",
      headerModel: "代表モデル（年次）",
      headerArchitecture: "コアアーキテクチャ",
      headerInput: "入力データの特徴",
      headerMetrics: "出力／評価指標",
      headerResult: "主要な定量結果",
      source: "出典：各種公開論文およびメーカー発表（2020–2026）。",
    },

    notFound: {
      title: "ページが見つかりません",
      desc: "お探しのページは存在しないか、すでに削除されています。ホームからやり直してください。",
      home: "ホームへ戻る",
    },
  },
};

export default content;
