(() => {
  'use strict';

  const langKey = 'tpu-hardware.lang';
  const themeKey = 'tpu-hardware.color-scheme';
  const storageKey = 'tpu-hardware.v1';

  function parseLangParam(raw) {
    if (!raw) return null;
    const s = String(raw).toLowerCase();
    if (s.startsWith('en')) return 'en';
    if (s.startsWith('zh')) return 'zh';
    return null;
  }
  function getStoredLang() {
    try { return parseLangParam(localStorage.getItem(langKey)); } catch { return null; }
  }
  function detectInitialLang() {
    const fromUrl = parseLangParam(new URLSearchParams(location.search).get('lang'));
    return fromUrl || getStoredLang() || 'zh';
  }
  let currentLang = detectInitialLang();
  const bi = (zh, en) => ({ zh, en });
  const t = (val) => (val && typeof val === 'object' && 'zh' in val) ? val[currentLang] : (val ?? '');
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const UI = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'Google TPU 硬件图鉴 · TPU-Hardware',
      metaDescription: '交互式 Google TPU 硬件图鉴。从 TPU v4 到 TPU v7 Ironwood，分层查看 Pod 3D Torus 与 OCS 光交换、Host 主机与 ICI 切片、TPU 芯片模组与 TensorCore 脉动阵列微架构。',
      h1Html: '<span class="title-prefix">Google </span>TPU 硬件图鉴',
      headerSub: 'TPU-Hardware',
      toolbarLabel: '图鉴控制',
      backToCompare: '返回对比',
      compareGroupLabel: '增删对比 Pod',
      compareLabel: '对比',
      compareRemove: '删除最后一个对比 Pod',
      compareCountLabel: '当前 Pod 数',
      compareAdd: '增加对比 Pod',
      catalogBtn: '代际对照',
      langBtnText: 'EN',
      langBtnLabel: '切换为英文',
      themeLight: '浅色',
      themeDark: '深色',
      themeToLight: '切换到浅色主题',
      themeToDark: '切换到深色主题',
      motionLabel: '背景粒子',
      motionText: '粒子',
      fullscreenEnter: '全屏',
      fullscreenExit: '退出全屏',
      navLabel: '图鉴目录',
      navItems: ['Pod 拓扑', '主机与切片', 'TPU 芯片', 'TensorCore 微架构'],
      isolate: '单独查看',
      discard: '移除此台',
      discardNth: (n) => '移除第 ' + n + ' 个 Pod',
      platePodTitle: 'Pod 拓扑',
      platePodField: 'Pod 型号',
      platePodAria: 'TPU Pod 型号',
      plateHostTitle: '主机与切片',
      plateHostField: '所在代际',
      plateHostAria: 'Host VM 所在代际',
      plateChipTitle: 'TPU 芯片',
      plateChipField: '芯片规格',
      plateChipAria: 'TPU 芯片规格',
      plateCoreTitle: 'TensorCore 微架构',
      plateCoreSub: ' · 脉动阵列与显式内存',
      plateCoreArchField: '代际',
      plateCoreArchAria: 'TensorCore 微架构代际',
      plateCoreTopicField: '查阅',
      plateCoreTopicAria: 'TensorCore 查阅内容',
      coreOptions: {
        v4: 'TPU v4 (MegaCore · 128×128)',
        v5e: 'TPU v5e (Single Core · 128×128)',
        v5p: 'TPU v5p (MegaCore · 128×128)',
        v6e: 'TPU v6e Trillium (256×256)',
        v7: 'TPU v7 Ironwood (Dual-Chiplet · FP8)'
      },
      topicOptions: {
        diagram: '核内结构',
        paths: '数据通路',
        storage: '无 Cache 存储',
        precision: '计算与精度',
        nvidia: 'NVIDIA 对照',
        ascend: '昇腾对照'
      },
      branchHost: '展开主机与切片视图',
      branchDevice: '展开 TPU 芯片模组视图',
      branchDie: '展开 TensorCore 微架构视图',
      catalogTitle: 'Google Cloud TPU 代际与 Pod 对照',
      catalogClose: '关闭代际对照',
      catalogRegion: 'TPU 代际对照表',
      catalogHeaders: ['TPU 代际', '年份', '单芯 HBM 与带宽', '单芯算力 (BF16 / FP8)', 'MXU 阵列', 'Pod 规模与互联'],
      catalogFoot: '参数口径以 Google Cloud 官方文档与公开架构披露为准；未公开片上字节数均如实标注。',
      catalogSwitchTo: (name) => '切换到 ' + name,
      diagramFallbackAria: 'TPU 硬件结构',
      zoomExpand: '放大',
      zoomOverview: '返回总览',
      zoomOverviewTitle: '返回总览 (Esc)',
      zoomExpandTitle: (title) => '放大' + title,
      backToTop: '回到顶部',
      sisterAtlasText: 'NVIDIA 图鉴 ↗',
      sisterAtlasUrl: 'https://nvidia-hardware.vercel.app/?lang=zh',
      pickerMatched: (name, n) => name + ' · 适配 ' + n + ' 项',
      pickerCustom: '混搭 ✓',
      pickerSelected: '已选 ✓',
      pickerMatch: '适配',
      pickerOther: '其他代际 · 可自由搭配',
      pickerCustomSuffix: '（自由搭配）',
      termsShow: '术语',
      termsHide: '收起术语',
      // SVG strings
      podHosts: (n, per) => n.toLocaleString() + ' 台 Host VM（每台 ' + per + ' 芯）',
      podHostsCompact: (n, per) => n.toLocaleString() + ' Host · ' + per + ' 芯/台',
      podOcsOn: 'OCS 光电路交换机 · 动态重构 3D 环面与故障绕行',
      podOcsShort: 'OCS 光交换 · 3D Torus',
      podOcsOff: '无 OCS · 固定 2D Torus 网格（多切片经 DCN 互联）',
      podOcsOffShort: '固定 2D Torus · DCN 多切片',
      podDcn: 'Scale-Out · DCN 数据中心以太网（Multi-Slice / 存储）',
      podDcnShort: 'DCN Multi-Slice',
      hostTitle: (c) => 'x86 Host VM · 管理 ' + c + ' 颗本地 TPU',
      hostTitleShort: (c) => 'x86 Host · ' + c + '×TPU',
      hostMem: 'Host 主存（DDR4 / DDR5）· 数据预处理与下发',
      hostPcie: (gen) => 'PCIe ' + gen + ' · 控制与输入',
      hostPcieShort: (gen) => 'PCIe ' + gen,
      hostIciBanner: (topo, links) => 'ICI 片间直连（每芯 ' + links + ' 链路 · ' + topo + '）',
      hostIciSub: 'AllReduce / AllGather 全走 ICI，不经 Host CPU 与以太网',
      chipHbm: (mem, bw) => mem + ' · 带宽 ' + bw,
      chipDual: '双 TensorCore（MegaCore / Dual-Chiplet）',
      chipSingle: '单 TensorCore 封装',
      chipDualShort: '双 TensorCore',
      chipSingleShort: '单 TensorCore',
      chipMxuLegend: (mxu, n) => n + '× MXU 脉动阵列 (' + mxu + ') · VPU · VMEM',
      chipSparse: (n) => 'SparseCore × ' + n + '（稀疏 / Embedding / MoE）',
      coreTop: (mem, bw) => '片外 HBM · ' + mem + '（' + bw + '）',
      coreDma: '显式异步 DMA（XLA / Pallas 静态排程，无硬件隐式 Cache）',
      coreDmaShort: '显式 DMA · 无硬件 Cache',
      coreVmemTitle: 'VMEM（显式片上向量 SRAM）',
      coreVmemShort: 'VMEM（显式 SRAM）',
      coreVmemSub: '全由 XLA 切块双缓冲管理',
      coreVpuTitle: 'VPU 向量单元',
      coreVpuSub: '激活 / Norm / Softmax',
      coreVpuSubShort: '激活 / Norm',
      coreMxuTitle: (mxu, perTc) => 'MXU 脉动阵列 × ' + perTc,
      coreMxuSub: (mxu) => mxu + ' → FP32 累加',
      coreScalarTitle: 'Scalar Unit + SMEM',
      coreScalarShort: 'Scalar + SMEM',
      coreScalarSub: '循环控制 · DMA 描述符',
      coreScalarSubShort: '控制 · DMA',
      coreIciTitle: 'ICI 路由器（直连邻居芯片）',
      // Tables
      tblPathsHeaders: ['数据通路 / 机制', '起点 → 终点', '作用与架构特点'],
      tblStorageHeaders: ['存储层级', '管理方式与规模', '为什么 TPU 不做硬件隐式 Cache'],
      tblStorageFoot: 'TPU 用软件显式管理的 VMEM 取代 GPU 的硬件 L1/L2 Cache，省下 Tag 与一致性电路面积全部让给 MXU 算力。',
      tblPrecisionFmtTitle: 'MXU 脉动阵列与精度演进',
      tblPrecisionFmtHeaders: ['TPU 代际', 'MXU 与精度能力', '算力变化与架构说明'],
      tblPrecisionFormula: '单颗 MXU 每周期乘加数：128×128 = 16,384 次（32,768 ops）；v6e/v7 翻倍到 256×256 = 65,536 次（131,072 ops，单阵列 4×）。TPU v7 Ironwood 新增原生 2× FP8 硬件，单芯达到 4,614 TFLOPS FP8，整套 9,216 芯 Pod 达到 42.5 EFLOPS。',
      tblPrecisionFoot: 'TPU v5p 与 v6e 的 FP8 标称算力与 BF16 相同（主要省显存与带宽）；v7 Ironwood 起原生 FP8 算力相对 BF16 翻倍。',
      tblNvidiaHeaders: ['Google TPU (v4–v7)', 'NVIDIA GPU (A100–B200)', '核心架构取舍'],
      tblNvidiaFoot: 'GPU 靠上百个 SM + Warp 调度 + 多层 Cache 适配任意内核；TPU 靠 1–2 个超大 TensorCore + 脉动阵列 + XLA 静态编译换取大规模集群能效。',
      tblAscendHeaders: ['Google TPU (v4–v7)', '华为昇腾 (910B / 910C)', '共性与差异'],
      tblAscendFoot: 'TPU 与昇腾在架构哲学上高度接近：两者都采用矩阵/向量分离单元、软件显式片上缓冲（VMEM vs UB/L1）以及静态图编译路线。',
      // Estimator
      estTitle: (chipName) => '显存与瓶颈估算 · ' + chipName,
      estModelAria: '模型参数量',
      estPrecAria: '推理精度',
      estWeightLabel: '模型权重显存',
      estFitSingle: (mem) => '单芯可装（' + mem + ' GiB）',
      estFitMulti: (need, total) => '需 ' + need + ' 芯（单 Pod 上限 ' + total.toLocaleString() + ' 芯）',
      estRidgeLabel: '算术强度拐点',
      estRidgeNative: (prec, tf) => prec + ' ' + tf + ' TFLOPS',
      estRidgeSame: (tf) => 'FP8 与 BF16 同速（' + tf + ' TFLOPS，主要省显存）',
      estRidgeNoFp8: (tf) => '无原生 FP8 → 退回 BF16（' + tf + ' TFLOPS）',
      estDecodeLabel: 'Decode 理论上限',
      estDecodeSub: (bw, chips) => chips > 1 ? '按 ' + chips + ' 芯总 HBM 带宽 ' + bw + ' 估算（不计 ICI 通信）' : '按单芯 HBM 带宽 ' + bw + ' ÷ 权重字节数估算'
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Google TPU Hardware Atlas · TPU-Hardware',
      metaDescription: 'Interactive Google Cloud TPU Hardware Atlas from TPU v4 to TPU v7 Ironwood across Pod 3D Torus & Optical OCS, Host VM & ICI Slice, TPU Chip, and TensorCore Systolic Array microarchitecture.',
      h1Html: '<span class="title-prefix">Google </span>TPU<span class="title-suffix"> Hardware Atlas</span>',
      headerSub: 'TPU-Hardware',
      toolbarLabel: 'Atlas controls',
      backToCompare: 'Back to compare',
      compareGroupLabel: 'Compare TPU Pods',
      compareLabel: 'Compare',
      compareRemove: 'Remove last comparison Pod',
      compareCountLabel: 'Active Pods count',
      compareAdd: 'Add Pod to compare',
      catalogBtn: 'Catalog',
      langBtnText: '中文',
      langBtnLabel: 'Switch to Chinese',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      motionLabel: 'Background particles',
      motionText: 'Particles',
      fullscreenEnter: 'Fullscreen',
      fullscreenExit: 'Exit fullscreen',
      navLabel: 'Atlas sections',
      navItems: ['Pod Topology', 'Host & Slice', 'TPU Chip', 'TensorCore Arch'],
      isolate: 'Focus',
      discard: 'Remove Pod',
      discardNth: (n) => 'Remove Pod ' + n,
      platePodTitle: 'Pod Topology',
      platePodField: 'Pod',
      platePodAria: 'TPU Pod generation',
      plateHostTitle: 'Host & Slice',
      plateHostField: 'Generation',
      plateHostAria: 'Host VM generation',
      plateChipTitle: 'TPU Chip',
      plateChipField: 'Chip SKU',
      plateChipAria: 'TPU chip specification',
      plateCoreTitle: 'TensorCore Arch',
      plateCoreSub: ' · Systolic Array & Explicit SRAM',
      plateCoreArchField: 'Gen',
      plateCoreArchAria: 'TensorCore generation',
      plateCoreTopicField: 'View',
      plateCoreTopicAria: 'TensorCore view',
      coreOptions: {
        v4: 'TPU v4 (MegaCore · 128×128)',
        v5e: 'TPU v5e (Single Core · 128×128)',
        v5p: 'TPU v5p (MegaCore · 128×128)',
        v6e: 'TPU v6e Trillium (256×256)',
        v7: 'TPU v7 Ironwood (Dual-Chiplet · FP8)'
      },
      topicOptions: {
        diagram: 'Block Diagram',
        paths: 'Data Paths',
        storage: 'Cacheless SRAM',
        precision: 'Compute & Precision',
        nvidia: 'TPU ↔ NVIDIA',
        ascend: 'TPU ↔ Ascend'
      },
      branchHost: 'Expand Host & Slice view',
      branchDevice: 'Expand TPU Chip view',
      branchDie: 'Expand TensorCore microarchitecture view',
      catalogTitle: 'Google Cloud TPU Generation & Pod Catalog',
      catalogClose: 'Close catalog',
      catalogRegion: 'TPU generation table',
      catalogHeaders: ['TPU Generation', 'Year', 'HBM & BW / Chip', 'Compute / Chip (BF16 / FP8)', 'MXU Array', 'Pod Scale & Interconnect'],
      catalogFoot: 'Figures reflect Google Cloud public documentation and disclosures; undisclosed on-chip SRAM sizes are explicitly noted.',
      catalogSwitchTo: (name) => 'Switch to ' + name,
      diagramFallbackAria: 'TPU hardware diagram',
      zoomExpand: 'Expand',
      zoomOverview: 'Overview',
      zoomOverviewTitle: 'Back to overview (Esc)',
      zoomExpandTitle: (title) => 'Expand ' + title,
      backToTop: 'Back to top',
      sisterAtlasText: 'NVIDIA Atlas ↗',
      sisterAtlasUrl: 'https://nvidia-hardware.vercel.app/?lang=en',
      pickerMatched: (name, n) => name + ' · ' + n + ' matched',
      pickerCustom: 'Custom ✓',
      pickerSelected: 'Selected ✓',
      pickerMatch: 'Match',
      pickerOther: 'Other generations · Mix & match',
      pickerCustomSuffix: ' (Custom)',
      termsShow: 'Terms',
      termsHide: 'Hide terms',
      // SVG strings
      podHosts: (n, per) => n.toLocaleString() + ' Host VMs (' + per + ' chips / VM)',
      podHostsCompact: (n, per) => n.toLocaleString() + ' Hosts · ' + per + '/VM',
      podOcsOn: 'Optical Circuit Switches (OCS) · Dynamic 3D Torus & Fault Bypass',
      podOcsShort: 'Optical OCS · 3D Torus',
      podOcsOff: 'No OCS · Fixed 2D Torus Mesh (Multi-Slice via DCN)',
      podOcsOffShort: '2D Torus · DCN Multi-Slice',
      podDcn: 'Scale-Out · DCN Data Center Ethernet (Multi-Slice / Storage)',
      podDcnShort: 'DCN Multi-Slice',
      hostTitle: (c) => 'x86 Host VM · Drives ' + c + ' Local TPU Chips',
      hostTitleShort: (c) => 'x86 Host · ' + c + '×TPU',
      hostMem: 'Host DRAM (DDR4 / DDR5) · Data Prep & Dispatch',
      hostPcie: (gen) => 'PCIe ' + gen + ' · Control & Batches',
      hostPcieShort: (gen) => 'PCIe ' + gen,
      hostIciBanner: (topo, links) => 'ICI Direct Interconnect (' + links + ' links/chip · ' + topo + ')',
      hostIciSub: 'AllReduce / AllGather run directly over ICI, bypassing Host CPU & Ethernet',
      chipHbm: (mem, bw) => mem + ' · ' + bw,
      chipDual: 'Dual TensorCore (MegaCore / Dual-Chiplet)',
      chipSingle: 'Single TensorCore Package',
      chipDualShort: 'Dual TensorCore',
      chipSingleShort: 'Single TensorCore',
      chipMxuLegend: (mxu, n) => n + '× MXU Systolic Array (' + mxu + ') · VPU · VMEM',
      chipSparse: (n) => 'SparseCore × ' + n + ' (Sparse / Embeddings / MoE)',
      coreTop: (mem, bw) => 'Off-Chip HBM · ' + mem + ' (' + bw + ')',
      coreDma: 'Explicit Async DMA (XLA / Pallas scheduled · No hardware cache)',
      coreDmaShort: 'Explicit DMA · No HW Cache',
      coreVmemTitle: 'VMEM (Explicit Vector SRAM)',
      coreVmemShort: 'VMEM (Explicit SRAM)',
      coreVmemSub: 'Statically tiled & double-buffered by XLA',
      coreVpuTitle: 'VPU (Vector Unit)',
      coreVpuSub: 'Activations / Norm / Softmax',
      coreVpuSubShort: 'Act / Norm',
      coreMxuTitle: (mxu, perTc) => 'MXU Systolic Array × ' + perTc,
      coreMxuSub: (mxu) => mxu + ' → FP32 Acc',
      coreScalarTitle: 'Scalar Unit + SMEM',
      coreScalarShort: 'Scalar + SMEM',
      coreScalarSub: 'Loop Control · DMA Descriptors',
      coreScalarSubShort: 'Control · DMA',
      coreIciTitle: 'ICI Router (Direct Neighbor Links)',
      // Tables
      tblPathsHeaders: ['Data Path / Mechanism', 'Source → Destination', 'Role & Architectural Notes'],
      tblStorageHeaders: ['Memory Tier', 'Management & Size', 'Why TPUs Omit Implicit Hardware Caches'],
      tblStorageFoot: 'TPUs replace GPU L1/L2 hardware caches with software-managed VMEM, dedicating saved tag/coherence silicon directly to MXU compute.',
      tblPrecisionFmtTitle: 'MXU Systolic Array & Precision Evolution',
      tblPrecisionFmtHeaders: ['TPU Generation', 'MXU & Precision', 'Throughput Scaling & Notes'],
      tblPrecisionFormula: 'MACs per MXU per cycle: 128×128 = 16,384 (32,768 ops); v6e/v7 double sides to 256×256 = 65,536 (131,072 ops, 4× per array). TPU v7 Ironwood adds native 2× FP8 silicon (4,614 TFLOPS/chip; 42.5 EFLOPS per 9,216-chip Pod).',
      tblPrecisionFoot: 'TPU v5p and v6e run FP8 at the same peak TFLOPS as BF16 (saving memory/BW); v7 Ironwood doubles compute natively in FP8.',
      tblNvidiaHeaders: ['Google TPU (v4–v7)', 'NVIDIA GPU (A100–B200)', 'Architectural Tradeoffs'],
      tblNvidiaFoot: 'GPUs rely on 100+ SMs, warp scheduling, and implicit caches for general kernels; TPUs trade generality for giant systolic arrays and XLA static compilation.',
      tblAscendHeaders: ['Google TPU (v4–v7)', 'Huawei Ascend (910B / 910C)', 'Shared Patterns & Differences'],
      tblAscendFoot: 'TPUs and Ascend share core design roots: separated matrix/vector engines, software-managed on-chip SRAM (VMEM vs. UB/L1), and static graph compilation.',
      // Estimator
      estTitle: (chipName) => 'Memory & Bottleneck Estimator · ' + chipName,
      estModelAria: 'Model parameter count',
      estPrecAria: 'Inference precision',
      estWeightLabel: 'Weight Memory',
      estFitSingle: (mem) => 'Fits 1 chip (' + mem + ' GiB)',
      estFitMulti: (need, total) => 'Needs ' + need + ' chips (max Pod ' + total.toLocaleString() + ')',
      estRidgeLabel: 'Roofline Ridge Point',
      estRidgeNative: (prec, tf) => prec + ' · ' + tf + ' TFLOPS',
      estRidgeSame: (tf) => 'FP8 same rate as BF16 (' + tf + ' TFLOPS, saves HBM)',
      estRidgeNoFp8: (tf) => 'No native FP8 → BF16 (' + tf + ' TFLOPS)',
      estDecodeLabel: 'Decode Ceiling',
      estDecodeSub: (bw, chips) => chips > 1 ? 'Est. from ' + chips + '-chip HBM BW ' + bw + ' (excl. ICI)' : 'Est. from ' + bw + ' HBM BW ÷ weight bytes'
    }
  };
  const ui = (k) => UI[currentLang][k];

  const pods = [
    {
      id: 'v4',
      name: bi('TPU v4 Pod', 'TPU v4 Pod'),
      year: '2021',
      maxChips: 4096,
      chipsPerHost: 4,
      hosts: 1024,
      pcieGen: 'Gen3/4',
      topo: '3D Torus',
      linksPerChip: 6,
      hasOcs: true,
      podSummary: bi('4,096 芯 · 3D Torus + 48× OCS', '4,096 chips · 3D Torus + 48× OCS'),
      use: bi('大规模训练 · 首批商用光交换 3D 环面', 'Large-scale training · First production optical-OCS 3D Torus')
    },
    {
      id: 'v5e',
      name: bi('TPU v5e Pod', 'TPU v5e Pod'),
      year: '2023',
      maxChips: 256,
      chipsPerHost: 8,
      hosts: 32,
      pcieGen: 'Gen4',
      topo: '2D Torus',
      linksPerChip: 4,
      hasOcs: false,
      podSummary: bi('256 芯 · 2D Torus（8 芯/机）', '256 chips · 2D Torus (8 chips/host)'),
      use: bi('性价比推理与中等规模微调', 'Cost-optimized inference & mid-scale fine-tuning')
    },
    {
      id: 'v5p',
      name: bi('TPU v5p Pod', 'TPU v5p Pod'),
      year: '2023',
      maxChips: 8960,
      chipsPerHost: 4,
      hosts: 2240,
      pcieGen: 'Gen4',
      topo: '3D Torus',
      linksPerChip: 6,
      hasOcs: true,
      podSummary: bi('8,960 芯 · 3D Torus + OCS', '8,960 chips · 3D Torus + OCS'),
      use: bi('前沿万亿参数训练主力（95 GiB HBM）', 'Frontier trillion-scale training (95 GiB HBM)')
    },
    {
      id: 'v6e',
      name: bi('TPU v6e Trillium Pod', 'TPU v6e Trillium Pod'),
      year: '2024',
      maxChips: 256,
      chipsPerHost: 8,
      hosts: 32,
      pcieGen: 'Gen5',
      topo: '2D Torus',
      linksPerChip: 4,
      hasOcs: false,
      podSummary: bi('256 芯 · 2D Torus（800 GB/s ICI）', '256 chips · 2D Torus (800 GB/s ICI)'),
      use: bi('高能效推理与训练（256×256 MXU，能效 +67%）', 'High-efficiency training & serving (256×256 MXU, +67% perf/W)')
    },
    {
      id: 'v7',
      name: bi('TPU v7 Ironwood Superpod', 'TPU v7 Ironwood Superpod'),
      year: '2025–2026',
      maxChips: 9216,
      chipsPerHost: 4,
      hosts: 2304,
      pcieGen: 'Gen5',
      topo: '3D Torus',
      linksPerChip: 6,
      hasOcs: true,
      podSummary: bi('9,216 芯 · 3D Torus + OCS · 42.5 EFLOPS FP8', '9,216 chips · 3D Torus + OCS · 42.5 EFLOPS FP8'),
      use: bi('超大规模思考模型与 MoE 推理（192 GiB HBM3e）', 'Massive reasoning & MoE inference (192 GiB HBM3e)')
    }
  ];

  const chips = {
    v4: {
      name: 'TPU v4 · 32 GiB',
      tcs: 2,
      mxuPerTc: 4,
      mxuSize: '128×128',
      sparseCores: 4,
      mem: '32 GiB HBM2',
      memGb: 32,
      bw: '1.20 TB/s',
      bwTbs: 1.2,
      stacks: 4,
      bf16: 275,
      fp8: null,
      ici: '300 GB/s (6×50 GB/s)',
      vmem: bi('32 MiB（每 TC 16 MiB）', '32 MiB (16 MiB / TC)'),
      note: bi('双核 MegaCore · 3D Torus + OCS 首发代际', 'Dual-TC MegaCore · First optical-OCS 3D Torus')
    },
    v5e: {
      name: 'TPU v5e · 16 GiB',
      tcs: 1,
      mxuPerTc: 4,
      mxuSize: '128×128',
      sparseCores: 0,
      mem: '16 GiB HBM2e',
      memGb: 16,
      bw: '819 GB/s',
      bwTbs: 0.819,
      stacks: 2,
      bf16: 197,
      fp8: null,
      ici: '400 GB/s (4×100 GB/s)',
      vmem: bi('128 MiB（单 TC 显式 SRAM）', '128 MiB (single-TC explicit SRAM)'),
      note: bi('单核成本优化 · 8 芯单机风冷高密度推理', 'Cost-optimized single TC · 8 chips/VM air-cooled serving')
    },
    v5p: {
      name: 'TPU v5p · 95 GiB',
      tcs: 2,
      mxuPerTc: 4,
      mxuSize: '128×128',
      sparseCores: 4,
      mem: '95 GiB HBM2e',
      memGb: 95,
      bw: '2.77 TB/s',
      bwTbs: 2.765,
      stacks: 6,
      bf16: 459,
      fp8: 459,
      ici: '600–1200 GB/s (6 链路)',
      vmem: bi('128 MiB（每 TC 64 MiB）', '128 MiB (64 MiB / TC)'),
      note: bi('双核 MegaCore · 8,960 芯 3D Torus 训练旗舰', 'Dual-TC MegaCore · 8,960-chip 3D Torus training flagship')
    },
    v6e: {
      name: 'TPU v6e Trillium · 32 GiB',
      tcs: 1,
      mxuPerTc: 2,
      mxuSize: '256×256',
      sparseCores: 2,
      mem: '32 GiB HBM3',
      memGb: 32,
      bw: '1.64 TB/s',
      bwTbs: 1.638,
      stacks: 4,
      bf16: 918,
      fp8: 918,
      ici: '800 GB/s (4×200 GB/s)',
      vmem: bi('128 MiB（单 TC 显式 SRAM）', '128 MiB (single-TC explicit SRAM)'),
      note: bi('256×256 超大 MXU · 单芯 BF16 较 v5e 跃升 4.7×', '256×256 giant MXU · 4.7× BF16 compute jump over v5e')
    },
    v7: {
      name: 'TPU v7 Ironwood · 192 GiB',
      tcs: 2,
      mxuPerTc: 2,
      mxuSize: '256×256',
      sparseCores: 4,
      mem: '192 GiB HBM3e',
      memGb: 192,
      bw: '7.38 TB/s',
      bwTbs: 7.38,
      stacks: 8,
      bf16: 2307,
      fp8: 4614,
      ici: '1.2 TB/s (6 链路)',
      vmem: bi('大容量显式 VMEM（精确容量待白皮书）', 'Large explicit VMEM (exact size TBD)'),
      note: bi('双 Chiplet · 原生 2× FP8 算力 · 192 GiB HBM3e', 'Dual-chiplet · Native 2× FP8 compute · 192 GiB HBM3e')
    }
  };

  const tpuDataPaths = [
    [
      bi('显式异步 DMA', 'Explicit Async DMA'),
      'HBM ↔ VMEM',
      bi('由 XLA / Pallas 提前规划双缓冲分块搬运，与 MXU 计算完全重叠，不存在硬件 Cache Miss 抖动', 'XLA / Pallas schedules double-buffered tiled transfers overlapping MXU compute with zero hardware cache-miss jitter.')
    ],
    [
      bi('权重与激活流式送数', 'Weight & Activation Streaming'),
      'VMEM → VPU / FIFO → MXU',
      bi('权重预加载进 MXU 内部锁存器，激活按时钟节拍波浪式流过 128×128 或 256×256 网格', 'Weights preload into MXU latches while activations wave through the 128×128 or 256×256 systolic grid each clock.')
    ],
    [
      bi('矩阵累加与向量后处理', 'Accumulation & Epilogue'),
      'MXU → FP32 Acc → VPU → VMEM',
      bi('MXU 输出 FP32 部分和直达 VPU 执行偏置、激活、Softmax/LayerNorm，再写回 VMEM', 'MXU FP32 partial sums stream directly into VPU for bias, activations, and norms before writing back to VMEM.')
    ],
    [
      bi('跨芯片 ICI 集合通信', 'Cross-Chip ICI Collectives'),
      bi('本芯 VMEM/HBM ↔ 邻居 TPU', 'Local VMEM/HBM ↔ Neighbor TPU'),
      bi('AllReduce / AllGather / All-to-All 直接经片上 ICI 路由器在 2D/3D Torus 上接力传输，绕过 Host CPU', 'AllReduce, AllGather, and All-to-All hop across the 2D/3D Torus via on-die ICI routers, bypassing the Host CPU.')
    ],
    [
      bi('SparseCore 稀疏管线', 'SparseCore Pipeline'),
      'HBM ↔ SparseCore ↔ VMEM',
      bi('独立硬件引擎处理超大 Embedding 查表与 MoE 稀疏路由，避免不规则访存拖慢脉动阵列', 'Dedicated hardware handles giant embedding tables and MoE routing so irregular gathers never stall the systolic MXUs.')
    ]
  ];

  const tpuStorageRows = (chip) => [
    [
      'VMEM',
      t(chip.vmem),
      bi('取代 GPU 的 L1/SMEM/L2：完全没有硬件 Tag 与缓存一致性电路，容量大且延迟确定，靠 XLA 编译器显式切块管理', 'Replaces GPU L1/SMEM/L2: zero tag/coherence overhead, large deterministic scratchpad managed explicitly by XLA tiling.')
    ],
    [
      'SMEM',
      bi('标量片上内存（数 MB 级）', 'Scalar Scratchpad (few MB)'),
      bi('只服务 Scalar Unit，存放循环边界、分支状态与异步 DMA 描述符', 'Serves the Scalar Unit for loop bounds, control state, and async DMA descriptors.')
    ],
    [
      'VREG / SREG',
      bi('向量寄存器堆 / 标量寄存器', 'Vector & Scalar Register Files'),
      bi('紧贴 VPU 流水线（经典 128×8 向量通道组织），负责逐元素变换与暂存中间向量', 'Feeds the wide SIMD VPU (classic 128×8 vector lane layout) for elementwise transforms and intermediates.')
    ],
    [
      bi('MXU 权重 FIFO & 累加器', 'MXU Weight FIFO & Acc'),
      chip.mxuPerTc + '× ' + chip.mxuSize + ' / TC',
      bi('脉动阵列内部直接把乘加中间结果向相邻单元传递，大幅减少对通用寄存器堆的带宽压力', 'Systolic cells pass partial sums directly to neighbors, slashing register-file bandwidth compared to SIMT cores.')
    ],
    [
      'HBM',
      chip.mem + ' · ' + chip.bw,
      bi('片外高带宽主显存；Decode 阶段几乎全卡在 HBM 带宽，v7 Ironwood 拉到 192 GiB / 7.38 TB/s 专攻长上下文与 MoE', 'Off-chip main memory; Decode throughput is bounded directly by HBM bandwidth (up to 192 GiB / 7.38 TB/s on v7 Ironwood).')
    ]
  ];

  const tpuPrecisionRows = [
    [
      'TPU v4 (2021)',
      bi('2 TC × 4×(128×128) · BF16 275 TFLOPS', '2 TCs × 4×(128×128) · BF16 275 TFLOPS'),
      bi('经典 128×128 脉动阵列，BF16 输入 / FP32 累加，无原生 FP8 算力翻倍', 'Classic 128×128 systolic arrays with BF16 input / FP32 accumulation; no native FP8 doubling.')
    ],
    [
      'TPU v5e (2023)',
      bi('1 TC × 4×(128×128) · BF16 197 TFLOPS', '1 TC × 4×(128×128) · BF16 197 TFLOPS'),
      bi('单 TensorCore 极致压缩成本，支持 INT8 推理加速（393 TOPS）', 'Single-TC cost-efficient silicon adding INT8 inference doubling (393 TOPS).')
    ],
    [
      'TPU v5p (2023)',
      bi('2 TC × 4×(128×128) · BF16/FP8 459 TFLOPS', '2 TCs × 4×(128×128) · BF16/FP8 459 TFLOPS'),
      bi('支持 FP8 存储与输入以省显存带宽，但 MXU 峰值吞吐与 BF16 持平（459 TFLOPS）', 'Supports FP8 storage/input for memory savings, while MXU compute rate matches BF16 (459 TFLOPS).')
    ],
    [
      'TPU v6e Trillium (2024)',
      bi('1 TC × 2×(256×256) · BF16/FP8 918 TFLOPS', '1 TC × 2×(256×256) · BF16/FP8 918 TFLOPS'),
      bi('MXU 边长翻倍到 256×256（单阵列 MAC 数 ×4），单核即达 918 TFLOPS BF16，能效较 v5e 提升 67%', 'Doubles MXU dimension to 256×256 (4× MACs per array), hitting 918 TFLOPS BF16 on one TC at +67% perf/W vs. v5e.')
    ],
    [
      'TPU v7 Ironwood (2025)',
      bi('2 TC × 256×256 · BF16 2,307 / FP8 4,614 TFLOPS', '2 TCs × 256×256 · BF16 2,307 / FP8 4,614 TFLOPS'),
      bi('首代原生 2× FP8 算力硬件（4,614 TFLOPS/芯），叠加 192 GiB HBM3e 专攻思考模型与 MoE 推理', 'First TPU with native 2× FP8 compute silicon (4,614 TFLOPS/chip), paired with 192 GiB HBM3e for reasoning & MoE serving.')
    ]
  ];

  const tpuVsNvidia = [
    [
      bi('TensorCore（1–2 超大核）', 'TensorCore (1–2 giant cores)'),
      bi('SM（100+ 小核 · 4 Sub-core + Warp）', 'SM (100+ cores · 4 Sub-cores + Warps)'),
      bi('TPU 省去上百套 Warp 调度器与分支控制硅片，把面积集中给超大 MXU；GPU 擅长不规则动态负载', 'TPUs drop hundreds of warp schedulers to maximize MXU silicon; GPUs handle irregular dynamic workloads more flexibly.')
    ],
    [
      bi('MXU 脉动阵列（128×128 / 256×256）', 'MXU Systolic Array (128×128 / 256×256)'),
      bi('Tensor Core（WMMA / WGMMA / tcgen05）', 'Tensor Core (WMMA / WGMMA / tcgen05)'),
      bi('脉动阵列数据在网格内接力流动、功耗极低但要求大矩阵分块；GPU Tensor Core 分块粒度更灵活', 'Systolic arrays pass data rhythmically at low energy but favor large regular tiles; GPU Tensor Cores adapt to smaller tiles.')
    ],
    [
      bi('VPU（宽 SIMD 向量流水线）', 'VPU (Wide SIMD Vector Pipeline)'),
      bi('CUDA Core + SFU（32 线程 SIMT）', 'CUDA Core + SFU (32-thread SIMT)'),
      bi('VPU 按宽向量节拍执行逐元素算子；CUDA Core 通过线程掩码灵活处理任意条件分支', 'VPU executes wide explicit vector ops; CUDA Cores support arbitrary per-thread divergence via SIMT masks.')
    ],
    [
      bi('VMEM（无硬件隐式 Cache）', 'VMEM (No Implicit Hardware Cache)'),
      bi('L1 / SMEM + 统一大 L2 Cache', 'L1 / SMEM + Unified L2 Cache'),
      bi('TPU 彻底去掉 Cache Tag 与一致性开销，换来确定延迟，代价是强依赖 XLA 编译器排程', 'TPUs eliminate cache tags and coherence for deterministic latency, placing full tiling responsibility on XLA.')
    ],
    [
      bi('SparseCore（专用稀疏核）', 'SparseCore (Dedicated Sparse Engine)'),
      bi('由通用 SM 核函数处理', 'General SM Kernels'),
      bi('TPU 为推荐 Embedding 与 MoE 路由配独立硬件核，防止不规则访存阻塞主脉动阵列', 'TPUs isolate irregular embedding and MoE gathers on dedicated SparseCores to protect MXU utilization.')
    ],
    [
      bi('ICI 直连 + OCS 光交换（3D Torus · 9,216 芯）', 'ICI Direct + Optical OCS (3D Torus · 9,216 chips)'),
      bi('NVLink + NVSwitch（电交换 · 72 卡域）', 'NVLink + NVSwitch (Electrical · 72-GPU domain)'),
      bi('TPU 无电交换芯片瓶颈，单 Pod 可直连近万芯且靠 OCS 光镜绕故障；NVIDIA 72 卡域内任意两卡一跳全带宽', 'TPUs scale switchless to 9,216 chips with optical OCS fault bypass; NVIDIA gives uniform 1-hop full bisection inside 72 GPUs.')
    ],
    [
      bi('精度路线：BF16 发明者 → v7 原生 FP8', 'Precision: BF16 pioneer → v7 native FP8'),
      bi('精度路线：FP16/BF16 → Hopper FP8 → Blackwell NVFP4', 'Precision: FP16/BF16 → Hopper FP8 → Blackwell NVFP4'),
      bi('NVIDIA 在 Blackwell 率先落地产线级块缩放 NVFP4；TPU v7 重点打磨高能效原生 FP8 与超大 192 GiB HBM3e', 'NVIDIA leads on native block-scaled NVFP4 in Blackwell; TPU v7 focuses on native FP8 with 192 GiB HBM3e.')
    ],
    [
      bi('XLA / JAX / Pallas（静态图全编译）', 'XLA / JAX / Pallas (Static Compiler)'),
      bi('CUDA / PTX / CUTLASS / Triton', 'CUDA / PTX / CUTLASS / Triton'),
      bi('TPU 的性能上限由 XLA 算子融合与 DMA 排程决定；GPU 可随时下沉 PTX / SASS 手写极限优化', 'TPU peak utilization depends on XLA fusion and DMA scheduling; GPUs offer mature PTX/SASS hand-tuning.')
    ]
  ];

  const tpuVsAscend = [
    [
      bi('MXU 脉动阵列（128×128 / 256×256）', 'MXU Systolic Array (128×128 / 256×256)'),
      bi('AIC 矩阵核（Cube 16×16×16 分块）', 'AIC Cube Core (16×16×16 fractal)'),
      bi('两者均将矩阵乘与向量算子硬件分离；TPU 做成少数超大脉动阵列，昇腾拆成 20–24 个中等 Cube 核并行', 'Both separate matrix and vector engines; TPU uses few giant systolic arrays while Ascend runs 20–24 medium Cube cores.')
    ],
    [
      bi('VPU 向量单元', 'VPU Vector Unit'),
      bi('AIV 向量核（2× AIV 配 1× AIC）', 'AIV Vector Core (2× AIV per AIC)'),
      bi('均以显式 SIMD 向量指令执行激活、反量化与归约（昇腾 950 起新增 SIMT 兼容）', 'Both run explicit SIMD vector instructions for activations, dequant, and reductions (Ascend 950 adds SIMT).')
    ],
    [
      bi('VMEM（显式向量 SRAM，无硬件 Cache）', 'VMEM (Explicit Vector SRAM, cacheless)'),
      bi('UB（192 KB）+ L1（512 KB）+ L0A/B/C', 'UB (192 KB) + L1 (512 KB) + L0A/B/C'),
      bi('核心共性：都放弃硬件隐式 L1，要求编译器或算子开发者显式双缓冲搬运；TPU 统一成大 VMEM，昇腾细分成多级专用缓冲', 'Core commonality: both drop implicit L1 caches in favor of explicit double-buffered DMA (unified VMEM vs. tiered UB/L1/L0).')
    ],
    [
      bi('显式异步 DMA（XLA 排程）', 'Explicit Async DMA (XLA scheduled)'),
      bi('MTE2 / MTE3 + Fixpipe 异步搬运', 'MTE2 / MTE3 + Fixpipe Async Engines'),
      bi('计算与搬运高度解耦、各自独立流水线；性能调优核心同为「算子融合 + 隐藏 HBM 搬运延迟」', 'Compute and DMA pipelines run independently; tuning both centers on fusion and hiding HBM latency.')
    ],
    [
      bi('ICI + OCS 光交换（3D Torus · 9,216 芯）', 'ICI + Optical OCS (3D Torus · 9,216 chips)'),
      bi('HCCS / 灵衢 UnifiedBus（384 超节点）', 'HCCS / UnifiedBus (384-chip supernode)'),
      bi('两者都在突破传统 PCIe 机内带宽墙，构建数百至数千芯的统一高速 Scale-Up 域', 'Both break PCIe scale-up walls to form unified high-speed domains across hundreds to thousands of chips.')
    ],
    [
      bi('XLA / Pallas', 'XLA / Pallas'),
      bi('CANN / Ascend C / MindSpore', 'CANN / Ascend C / MindSpore'),
      bi('均偏向静态图编译期确定形状与内存规划；变长或动态形状通常按分桶静态图加掩码处理', 'Both favor static-graph shape & memory planning; dynamic lengths rely on bucketed static graphs and masks.')
    ],
    [
      bi('SparseCore（独立稀疏核）', 'SparseCore (Dedicated Sparse Engine)'),
      bi('依托 AIV 向量核与主机协同', 'AIV Vector Cores + Host'),
      bi('TPU 针对 Google 搜索与推荐广告的万亿级 Embedding 表专门投入了独立硬件核', 'TPUs dedicate separate silicon specifically for Google-scale trillion-entry embedding tables and MoE.')
    ]
  ];

  const defaultPodIndex = 4; // TPU v7 Ironwood
  const preferredSequence = [4, 3, 2, 1, 0];

  // Theme handling
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');
  const themeBtn = document.getElementById('theme-toggle');
  const langBtn = document.getElementById('lang-toggle');
  function getSystemScheme() { return darkQuery.matches ? 'dark' : 'light'; }
  function getStoredScheme() {
    try { const v = localStorage.getItem(themeKey); return v === 'light' || v === 'dark' ? v : null; } catch { return null; }
  }
  function applyScheme(stored) {
    schemeMeta.content = stored || 'light dark';
    const cur = stored || getSystemScheme();
    const label = cur === 'dark' ? ui('themeToLight') : ui('themeToDark');
    themeBtn.title = label;
    themeBtn.setAttribute('aria-label', label);
  }
  themeBtn.addEventListener('click', () => {
    const cur = getStoredScheme() || getSystemScheme();
    const next = cur === 'dark' ? 'light' : 'dark';
    const stored = next === getSystemScheme() ? null : next;
    try { if (stored) localStorage.setItem(themeKey, stored); else localStorage.removeItem(themeKey); } catch {}
    applyScheme(stored);
  });
  darkQuery.addEventListener('change', () => applyScheme(getStoredScheme()));
  applyScheme(getStoredScheme());

  // Catalog dialog
  const catalog = document.getElementById('catalog');
  const catalogRows = catalog.querySelector('tbody');
  let onCatalogSelect = null;
  function renderCatalogRows() {
    catalogRows.replaceChildren();
    const activeIdx = typeof window.__tpuCurrentPod === 'function' ? window.__tpuCurrentPod() : defaultPodIndex;
    pods.forEach((p, idx) => {
      const c = chips[p.id];
      const row = catalogRows.insertRow();
      row.tabIndex = 0;
      row.setAttribute('role', 'button');
      row.setAttribute('aria-label', ui('catalogSwitchTo')(t(p.name)));
      row.dataset.podIndex = String(idx);
      if (idx === activeIdx) row.classList.add('active-row');
      const tfTxt = c.fp8 ? (c.bf16 + ' / ' + c.fp8 + ' TFLOPS') : (c.bf16 + ' / — TFLOPS');
      [t(p.name), p.year, c.mem + ' · ' + c.bw, tfTxt, c.tcs + ' TC · ' + c.mxuPerTc + '×(' + c.mxuSize + ')', t(p.podSummary)]
        .forEach(text => { row.insertCell().textContent = text; });
      const act = () => {
        if (onCatalogSelect) onCatalogSelect(idx);
        catalog.close();
      };
      row.addEventListener('click', act);
      row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
  }
  document.getElementById('catalog-open').addEventListener('click', () => {
    renderCatalogRows();
    if (!catalog.open) catalog.showModal();
  });
  document.getElementById('catalog-close').addEventListener('click', () => catalog.close());
  catalog.addEventListener('close', () => {
    if (location.hash === '#catalog') history.replaceState(null, '', location.pathname + location.search);
  });
  if (location.hash === '#catalog') { renderCatalogRows(); catalog.showModal(); }

  // SVG & Plate engine
  const mix = (co, pct) => 'color-mix(in srgb, ' + co + ' ' + pct + '%, var(--background))';
  const frameFill = (co, pct) => 'color-mix(in srgb, ' + co + ' ' + pct + '%, #ffffff)';
  const sysCol = 'var(--blue)';
  const hostCol = 'var(--purple)';
  const devCol = 'var(--green)';
  const coreCol = 'var(--orange)';
  const lineCol = 'var(--trace)';
  const dieSurface = 'var(--die-surface)';

  function mount(root) {
    const get = (sel) => root.querySelector(sel);
    const layer = ['system', 'gpu', 'core', 'cpu'].findIndex(cls => root.classList.contains(cls));
    const layerKey = ['system', 'gpu', 'core', 'cpu'][layer];
    const svg = get('svg.atl-fig');
    const figure = get('.figure');
    const reference = get('[data-reference]');
    const terms = get('[data-terms]');
    const termsToggle = get('[data-terms-toggle]');
    const sys = get('[data-product]');
    const spec = get('[data-variant]');
    const coreMenu = get('[data-core]');
    const topicMenu = get('[data-topic]');

    let width = 0, body = '', desc = '', info = '', foot = '';
    let podIdx = defaultPodIndex;
    let chipKey = pods[defaultPodIndex].id;
    let coreKey = pods[defaultPodIndex].id;
    let topic = 'diagram';
    let termsOpen = false;
    let estModelB = 70;
    let estPrec = 'FP8';

    function populateOptions() {
      const prevSys = sys ? sys.value : '';
      const prevSpec = spec ? spec.value : '';
      const prevCore = coreMenu ? coreMenu.value : '';
      const prevTopic = topicMenu ? topicMenu.value : '';
      if (sys) {
        sys.replaceChildren();
        pods.forEach((p, idx) => sys.add(new Option(t(p.name), String(idx))));
        sys.value = prevSys || String(podIdx);
      }
      if (spec) {
        spec.replaceChildren();
        pods.forEach((p) => {
          const c = chips[p.id];
          spec.add(new Option(c.name, p.id));
        });
        spec.value = prevSpec || chipKey;
      }
      if (coreMenu) {
        const labels = ui('coreOptions');
        for (const opt of coreMenu.options) if (labels[opt.value]) opt.textContent = labels[opt.value];
        if (prevCore) coreMenu.value = prevCore;
      }
      if (topicMenu) {
        const labels = ui('topicOptions');
        for (const opt of topicMenu.options) if (labels[opt.value]) opt.textContent = labels[opt.value];
        if (prevTopic) topicMenu.value = prevTopic;
      }
    }
    populateOptions();

    const rect = (x, y, w, h, fill, rx = 6, stroke = '') => {
      body += `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.2"` : ''}/>`;
    };
    const txt = (x, y, s, cls = '', anchor = 'middle') => {
      const clsAttr = cls === 'b' ? ' class="atl-em"' : cls === 'sub' ? ' class="atl-cap text-small"' : cls === 's' ? ' class="text-small"' : '';
      body += `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central"${clsAttr}>${esc(s)}</text>`;
    };
    const link = (x1, y1, x2, y2, both = false, stroke = lineCol, sw = 1.5) => {
      body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const head = (px, py, a) => {
        const ax = px - 6 * Math.cos(a - .45), ay = py - 6 * Math.sin(a - .45);
        const bx = px - 6 * Math.cos(a + .45), by = py - 6 * Math.sin(a + .45);
        body += `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)} L${px.toFixed(1)} ${py.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
      };
      head(x2, y2, ang);
      if (both) head(x1, y1, ang + Math.PI);
    };
    const band = (x, y, w, h, co, name, aside = '') => {
      rect(x, y, w, h, frameFill(co, 6), 7, mix(co, 36));
      const bh = Math.min(28, Math.max(20, Math.round(h * .14)));
      rect(x + 1, y + 1, w - 2, bh, frameFill(co, 14), 6);
      txt(x + 9, y + bh / 2 + 1, name, 'b', 'start');
      if (aside) txt(x + w - 9, y + bh / 2 + 1, aside, 'sub', 'end');
      return y + bh;
    };
    const box = (x, y, w, h, co, name, detail = '', bold = false) => {
      rect(x, y, w, h, mix(co, bold ? 16 : 8), 4, mix(co, bold ? 42 : 26));
      const showDetail = detail && h >= 32;
      const offset = showDetail ? Math.min(9, h * .22) : 0;
      txt(x + w / 2, y + h / 2 - offset, name, h < 24 ? 's' : 'b');
      if (showDetail) txt(x + w / 2, y + h / 2 + offset + 1, detail, 'sub');
    };
    const drawMxuGrid = (x, y, w, h, cells) => {
      const pad = 4;
      const cols = Math.min(cells, Math.max(4, Math.floor((w - 2 * pad) / 8)));
      const rows = Math.min(cells, Math.max(3, Math.floor((h - 2 * pad) / 8)));
      const cw = (w - 2 * pad - (cols - 1) * 2) / cols;
      const ch = (h - 2 * pad - (rows - 1) * 2) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = x + pad + c * (cw + 2);
          const cy = y + pad + r * (ch + 2);
          const tone = (r + c) % 2 === 0 ? mix(coreCol, 55) : mix(coreCol, 32);
          rect(cx, cy, cw, ch, tone, 1.5);
        }
      }
    };

    // ==================== PLATE 1: POD TOPOLOGY ====================
    function drawPod(targetH) {
      const p = pods[podIdx];
      const w = width - 4;
      const mid = width / 2;
      const H = targetH || 340;
      const compact = H < 220 || width < 400;

      const topH = compact ? 36 : 44;
      box(2, 3, w, topH, hostCol, compact ? ui('podHostsCompact')(p.hosts, p.chipsPerHost) : ui('podHosts')(p.hosts, p.chipsPerHost), compact ? '' : ('PCIe ' + p.pcieGen + ' · ' + p.maxChips.toLocaleString() + ' TPU'));

      const ocsH = compact ? 32 : 42;
      const dcnH = compact ? 30 : 38;
      const gap = compact ? 8 : 14;
      const midY = 3 + topH + gap;
      const midH = Math.max(96, H - midY - ocsH - dcnH - 2 * gap - 4);
      link(mid, 3 + topH + 2, mid, midY - 2, true);

      const cap = band(2, midY, w, midH, sysCol, p.topo + ' · ' + p.maxChips.toLocaleString() + ' TPU', p.hasOcs ? 'OCS' : 'ICI');
      const innerY = cap + 8;
      const innerH = midY + midH - innerY - 8;

      if (p.topo === '3D Torus') {
        // Draw 3D Torus cube schematic (front 3x2 + back 3x2 shifted)
        const cw = Math.min(w - 40, 260);
        const ch = Math.max(58, innerH - 12);
        const x0 = mid - cw / 2;
        const y0 = innerY + (innerH - ch) / 2;
        const dx = Math.min(26, cw * .12);
        const dy = Math.min(18, ch * .24);
        const bw = cw - dx, bh = ch - dy;
        rect(x0 + dx, y0, bw, bh, mix(sysCol, 7), 6, mix(sysCol, 34));
        rect(x0, y0 + dy, bw, bh, mix(devCol, 12), 6, mix(devCol, 52));
        // Connect front/back corners
        body += `<line x1="${x0}" y1="${y0 + dy}" x2="${x0 + dx}" y2="${y0}" stroke="${mix(sysCol, 60)}" stroke-width="1.3" stroke-dasharray="3 2"/>`;
        body += `<line x1="${x0 + bw}" y1="${y0 + dy}" x2="${x0 + dx + bw}" y2="${y0}" stroke="${mix(sysCol, 60)}" stroke-width="1.3" stroke-dasharray="3 2"/>`;
        body += `<line x1="${x0 + bw}" y1="${y0 + dy + bh}" x2="${x0 + dx + bw}" y2="${y0 + bh}" stroke="${mix(sysCol, 60)}" stroke-width="1.3" stroke-dasharray="3 2"/>`;
        // Draw 4x2 chip nodes in top 72% of front face, label cleanly underneath
        const cols = 4, rows = 2;
        const padX = 12, padY = 6;
        const labelBand = 18;
        const gridH = Math.max(28, bh - labelBand - padY);
        const cellW = (bw - 2 * padX - (cols - 1) * 8) / cols;
        const cellH = Math.max(10, (gridH - padY - (rows - 1) * 6) / rows);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const nx = x0 + padX + c * (cellW + 8);
            const ny = y0 + dy + padY + r * (cellH + 6);
            rect(nx, ny, cellW, cellH, mix(devCol, 32), 3, mix(devCol, 70));
          }
        }
        txt(x0 + bw / 2, y0 + dy + bh - 10, '6-Link ICI · 3D Torus', 's');
      } else {
        // Draw 2D Torus mesh with clean label row underneath
        const cols = 4, rows = 2;
        const gw = Math.min(w - 36, 260);
        const gh = Math.max(58, innerH - 10);
        const x0 = mid - gw / 2;
        const y0 = innerY + (innerH - gh) / 2;
        rect(x0, y0, gw, gh, mix(devCol, 8), 6, mix(devCol, 45));
        const padX = 14, padY = 6;
        const labelBand = 18;
        const gridH = Math.max(28, gh - labelBand - padY);
        const cellW = (gw - 2 * padX - (cols - 1) * 10) / cols;
        const cellH = Math.max(10, (gridH - padY - (rows - 1) * 6) / rows);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const nx = x0 + padX + c * (cellW + 10);
            const ny = y0 + padY + r * (cellH + 6);
            rect(nx, ny, cellW, cellH, mix(devCol, 28), 3, mix(devCol, 65));
          }
        }
        txt(mid, y0 + gh - 10, '4-Link ICI · 2D Torus', 's');
      }

      const ocsY = midY + midH + gap;
      link(mid, midY + midH + 2, mid, ocsY - 2, true, p.hasOcs ? mix(coreCol, 85) : lineCol);
      box(2, ocsY, w, ocsH, p.hasOcs ? coreCol : sysCol, compact ? (p.hasOcs ? ui('podOcsShort') : ui('podOcsOffShort')) : (p.hasOcs ? ui('podOcsOn') : ui('podOcsOff')), '', p.hasOcs);

      const dcnY = ocsY + ocsH + gap;
      box(2, dcnY, w, dcnH, hostCol, compact ? ui('podDcnShort') : ui('podDcn'));

      info = p.year + ' · ' + t(p.podSummary);
      foot = t(p.use);
      desc = t(p.name) + ' · ' + info;
      return dcnY + dcnH + 4;
    }

    // ==================== PLATE 2: HOST VM & SLICE ====================
    function drawHost(targetH) {
      const p = pods[podIdx];
      const c = chips[p.id];
      const w = width - 4;
      const mid = width / 2;
      const H = targetH || 300;
      const compact = H < 210 || width < 380;

      const hostH = compact ? 54 : 68;
      const cap = band(2, 3, w, hostH, hostCol, compact ? ui('hostTitleShort')(p.chipsPerHost) : ui('hostTitle')(p.chipsPerHost), 'PCIe ' + p.pcieGen);
      txt(mid, cap + (hostH - (cap - 3)) / 2, ui('hostMem'), compact ? 's' : 'sub');

      const pcieGap = compact ? 22 : 30;
      const chipY = 3 + hostH + pcieGap;
      const pxL = Math.max(24, w * .16);
      const pxR = width - pxL;
      link(pxL, 3 + hostH + 2, pxL, chipY - 2, true);
      link(pxR, 3 + hostH + 2, pxR, chipY - 2, true);
      txt(mid, 3 + hostH + pcieGap / 2, compact ? ui('hostPcieShort')(p.pcieGen) : ui('hostPcie')(p.pcieGen), 'sub', 'middle');

      const iciH = compact ? 42 : 52;
      const chipH = Math.max(82, H - chipY - iciH - 16);
      const chipCap = band(2, chipY, w, chipH, devCol, p.chipsPerHost + '× ' + c.name, c.ici);
      const count = p.chipsPerHost;
      const cols = count === 8 ? 4 : 2;
      const rows = count === 8 ? 2 : 2;
      const pad = 10;
      const gx = 2 + pad, gy = chipCap + 8;
      const gw = w - 2 * pad, gh = chipY + chipH - gy - 8;
      const cw = (gw - (cols - 1) * 8) / cols;
      const ch = Math.max(20, (gh - (rows - 1) * 8) / rows);
      for (let i = 0; i < count; i++) {
        const r = Math.floor(i / cols), col = i % cols;
        const bx = gx + col * (cw + 8), by = gy + r * (ch + 8);
        box(bx, by, cw, ch, devCol, 'TPU ' + i, ch >= 36 ? c.mem : '', true);
      }

      const iciY = chipY + chipH + 10;
      box(2, iciY, w, iciH, sysCol, ui('hostIciBanner')(p.topo, p.linksPerChip), compact ? '' : ui('hostIciSub'), true);

      info = p.chipsPerHost + ' TPU / VM · PCIe ' + p.pcieGen + ' · ' + p.topo;
      foot = ui('hostIciSub');
      desc = t(p.name) + ' ' + info;
      return iciY + iciH + 4;
    }

    // ==================== PLATE 3: TPU CHIP ====================
    function drawChip(targetH) {
      const c = chips[chipKey];
      const w = width - 4;
      const mid = width / 2;
      const H = targetH || 340;
      const compact = H < 230 || width < 380;

      const hbmH = compact ? 40 : 52;
      box(2, 3, w, hbmH, devCol, ui('chipHbm')(c.mem, c.bw), compact ? '' : ('HBM × ' + c.stacks), true);

      const gap = compact ? 14 : 22;
      const dieY = 3 + hbmH + gap;
      link(mid, 3 + hbmH + 2, mid, dieY - 2, true);

      const ioH = compact ? 38 : 48;
      const dieH = Math.max(120, H - dieY - ioH - gap - 4);
      const dieTitle = c.tcs === 2 ? (compact ? ui('chipDualShort') : ui('chipDual')) : (compact ? ui('chipSingleShort') : ui('chipSingle'));
      const cap = band(2, dieY, w, dieH, devCol, dieTitle, c.mxuSize + ' MXU');

      const pad = 10;
      const innerY = cap + 8;
      const sparseH = c.sparseCores > 0 ? (compact ? 24 : 30) : 0;
      const tcH = dieY + dieH - innerY - sparseH - (sparseH ? 16 : 8);

      if (c.tcs === 2) {
        const tcW = (w - 2 * pad - 10) / 2;
        [0, 1].forEach((i) => {
          const tx = 2 + pad + i * (tcW + 10);
          rect(tx, innerY, tcW, tcH, dieSurface, 6, mix(devCol, 45));
          txt(tx + tcW / 2, innerY + 13, 'TensorCore ' + i, 'b');
          if (tcH >= 52) drawMxuGrid(tx + 8, innerY + 24, tcW - 16, tcH - 42, c.mxuSize.startsWith('256') ? 8 : 6);
          txt(tx + tcW / 2, innerY + tcH - 10, c.mxuPerTc + '× MXU · VPU · VMEM', 'sub');
        });
      } else {
        const tcW = w - 2 * pad;
        rect(2 + pad, innerY, tcW, tcH, dieSurface, 6, mix(devCol, 45));
        txt(mid, innerY + 14, 'TensorCore 0', 'b');
        if (tcH >= 54) drawMxuGrid(2 + pad + 14, innerY + 26, tcW - 28, tcH - 46, c.mxuSize.startsWith('256') ? 10 : 6);
        txt(mid, innerY + tcH - 10, ui('chipMxuLegend')(c.mxuSize, c.mxuPerTc), 'sub');
      }

      if (c.sparseCores > 0) {
        box(2 + pad, innerY + tcH + 8, w - 2 * pad, sparseH, coreCol, ui('chipSparse')(c.sparseCores));
      }

      const ioY = dieY + dieH + gap;
      link(mid, dieY + dieH + 2, mid, ioY - 2, true);
      const tfLabel = c.fp8 ? ('BF16 ' + c.bf16 + ' · FP8 ' + c.fp8 + ' TFLOPS') : ('BF16 ' + c.bf16 + ' TFLOPS');
      box(2, ioY, w, ioH, hostCol, 'ICI ' + c.ici, compact ? '' : tfLabel, true);

      info = tfLabel + ' · ' + c.mem + ' · ' + c.bw;
      foot = c.tcs + ' TC · ' + c.mxuPerTc + '×(' + c.mxuSize + ') MXU · ' + tfLabel + ' · ' + t(c.note);
      desc = c.name + ' · ' + foot;
      return ioY + ioH + 4;
    }

    // ==================== PLATE 4: TENSORCORE ARCH ====================
    function drawCoreDiagram(targetH) {
      const c = chips[coreKey];
      const w = width - 4;
      const mid = width / 2;
      const H = targetH || 340;
      const compact = H < 230 || width < 380;

      const hbmH = compact ? 32 : 38;
      box(2, 3, w, hbmH, devCol, ui('coreTop')(c.mem, c.bw), '', true);

      const dmaGap = compact ? 22 : 28;
      const coreY = 3 + hbmH + dmaGap;
      const axL = Math.max(24, w * .12);
      const axR = width - axL;
      link(axL, 3 + hbmH + 2, axL, coreY - 2, true, mix(sysCol, 85), 1.6);
      link(axR, 3 + hbmH + 2, axR, coreY - 2, true, mix(sysCol, 85), 1.6);
      txt(mid, 3 + hbmH + dmaGap / 2, (compact || width < 480) ? ui('coreDmaShort') : ui('coreDma'), 'sub', 'middle');

      const iciH = compact ? 30 : 36;
      const coreH = Math.max(130, H - coreY - iciH - 12);
      const cap = band(2, coreY, w, coreH, coreCol, 'TensorCore · ' + c.name, 'XLA / Pallas');
      const pad = 10;
      const y1 = cap + 8;
      const vmemH = compact ? 34 : 42;
      const vmemText = (compact || width < 480) ? ui('coreVmemShort') : (ui('coreVmemTitle') + ' · ' + t(c.vmem));
      box(2 + pad, y1, w - 2 * pad, vmemH, sysCol, vmemText, compact ? '' : ui('coreVmemSub'), true);

      const row2Y = y1 + vmemH + 10;
      const row2H = Math.max(54, coreY + coreH - row2Y - 10);
      const colGap = 8;
      const leftW = (w - 2 * pad - 2 * colGap) * .28;
      const midW = (w - 2 * pad - 2 * colGap) * .30;
      const rightW = (w - 2 * pad - 2 * colGap) * .42;

      const tightCols = leftW < 126;
      box(2 + pad, row2Y, leftW, row2H, hostCol, tightCols ? ui('coreScalarShort') : ui('coreScalarTitle'), compact ? '' : (tightCols ? ui('coreScalarSubShort') : ui('coreScalarSub')));
      box(2 + pad + leftW + colGap, row2Y, midW, row2H, devCol, ui('coreVpuTitle'), compact ? '' : (tightCols ? ui('coreVpuSubShort') : ui('coreVpuSub')), true);

      const mxuX = 2 + pad + leftW + midW + 2 * colGap;
      rect(mxuX, row2Y, rightW, row2H, mix(coreCol, 14), 5, mix(coreCol, 55));
      txt(mxuX + rightW / 2, row2Y + 13, ui('coreMxuTitle')(c.mxuSize, c.mxuPerTc), 'b');
      if (row2H >= 52) drawMxuGrid(mxuX + 8, row2Y + 24, rightW - 16, row2H - 40, c.mxuSize.startsWith('256') ? 8 : 5);
      txt(mxuX + rightW / 2, row2Y + row2H - 10, ui('coreMxuSub')(c.mxuSize), 'sub');

      const iciY = coreY + coreH + 8;
      box(2, iciY, w, iciH, sysCol, ui('coreIciTitle') + ' · ' + c.ici);

      info = c.name + ' · ' + c.mxuSize + ' MXU · ' + t(c.vmem);
      foot = t(c.note);
      desc = c.name + ' TensorCore · ' + foot;
      return iciY + iciH + 4;
    }

    function buildEstimator() {
      const machineNode = root.closest('.machine');
      const podField = machineNode?.querySelector('[data-product]');
      const chipField = machineNode?.querySelector('[data-variant]');
      const p = pods[podField ? Number(podField.value) : defaultPodIndex] || pods[defaultPodIndex];
      const c = chips[chipField?.value] || chips[p.id];

      const card = document.createElement('div');
      card.className = 'est-card';
      const head = document.createElement('div');
      head.className = 'est-head';
      const h3 = document.createElement('h3');
      h3.className = 'ref-title';
      h3.textContent = ui('estTitle')(c.name);
      const controls = document.createElement('div');
      controls.className = 'est-controls';

      const modelSel = document.createElement('select');
      modelSel.setAttribute('aria-label', ui('estModelAria'));
      [7, 14, 32, 70, 405, 671].forEach((b) => {
        const opt = new Option(b + 'B', String(b));
        if (b === estModelB) opt.selected = true;
        modelSel.add(opt);
      });
      const precSel = document.createElement('select');
      precSel.setAttribute('aria-label', ui('estPrecAria'));
      ['BF16', 'FP8'].forEach((pr) => {
        const opt = new Option(pr, pr);
        if (pr === estPrec) opt.selected = true;
        precSel.add(opt);
      });
      controls.append(modelSel, precSel);
      head.append(h3, controls);

      const gridEl = document.createElement('div');
      gridEl.className = 'est-grid';

      const updateNumbers = () => {
        const bytes = estPrec === 'BF16' ? 2 : 1;
        const weightGb = estModelB * bytes;
        const weightStr = (weightGb >= 100 ? Math.round(weightGb) : weightGb.toFixed(1)) + ' GB';
        const chipsNeeded = Math.max(1, Math.ceil(weightGb / c.memGb));
        const fitText = chipsNeeded === 1 ? ui('estFitSingle')(c.memGb) : ui('estFitMulti')(chipsNeeded, p.maxChips);

        let effTf = c.bf16;
        let ridgeSub = ui('estRidgeNative')('BF16', c.bf16);
        let warn = false;
        if (estPrec === 'FP8') {
          if (c.fp8 && c.fp8 > c.bf16) {
            effTf = c.fp8;
            ridgeSub = ui('estRidgeNative')('FP8', c.fp8);
          } else if (c.fp8) {
            effTf = c.fp8;
            ridgeSub = ui('estRidgeSame')(c.fp8);
          } else {
            effTf = c.bf16;
            ridgeSub = ui('estRidgeNoFp8')(c.bf16);
            warn = true;
          }
        }
        const ridgeVal = Math.round(effTf / c.bwTbs) + ' ops/B';
        const totalBw = c.bwTbs * chipsNeeded;
        const bwLabel = totalBw >= 1 ? totalBw.toFixed(totalBw >= 10 ? 1 : 2) + ' TB/s' : Math.round(totalBw * 1000) + ' GB/s';
        const decodeVal = Math.round((totalBw * 1000) / weightGb) + ' tok/s';
        const decodeSub = ui('estDecodeSub')(bwLabel, chipsNeeded);

        const item = (lbl, val, sub, isW = false) => {
          const el = document.createElement('div');
          el.className = 'est-item';
          el.innerHTML = `<div class="est-label">${esc(lbl)}</div><div class="est-val">${esc(val)}</div><div class="${isW ? 'est-sub est-warn' : 'est-sub'}">${esc(sub)}</div>`;
          return el;
        };
        gridEl.replaceChildren(
          item(ui('estWeightLabel'), weightStr, fitText, chipsNeeded > p.maxChips),
          item(ui('estRidgeLabel'), ridgeVal, ridgeSub, warn),
          item(ui('estDecodeLabel'), decodeVal, decodeSub, false)
        );
      };
      modelSel.addEventListener('change', () => { estModelB = Number(modelSel.value); updateNumbers(); });
      precSel.addEventListener('change', () => { estPrec = precSel.value; updateNumbers(); });
      updateNumbers();
      card.append(head, gridEl);
      const partnerCfg = window.ATLAS_PARTNERS;
      if (partnerCfg) {
        const pRow = document.createElement('div');
        pRow.className = 'est-partner';
        const noteSpan = document.createElement('span');
        noteSpan.textContent = t(partnerCfg.estimatorNote);
        const linksWrap = document.createElement('div');
        linksWrap.className = 'est-partner-links';
        if (partnerCfg.estimatorCloud?.url) {
          const cloudA = document.createElement('a');
          cloudA.href = partnerCfg.estimatorCloud.url;
          cloudA.target = '_blank';
          cloudA.rel = 'noopener sponsored';
          cloudA.textContent = t(partnerCfg.estimatorCloud.label);
          linksWrap.append(cloudA);
        } else if (partnerCfg.featured?.[0]) {
          const f0 = partnerCfg.featured[0];
          const prodA = document.createElement('a');
          prodA.href = f0.url;
          prodA.target = '_blank';
          prodA.rel = 'noopener';
          prodA.textContent = t(f0.cta);
          linksWrap.append(prodA);
        }
        if (partnerCfg.advertise?.url) {
          const advA = document.createElement('a');
          advA.href = partnerCfg.advertise.url;
          advA.textContent = t(partnerCfg.advertise.label);
          linksWrap.append(advA);
        }
        pRow.append(noteSpan, linksWrap);
        card.append(pRow);
      }
      return card;
    }

    function makeTable(headers, rows, ariaLabel) {
      const tbl = document.createElement('table');
      tbl.className = 'table table-sm';
      tbl.setAttribute('aria-label', ariaLabel);
      const hr = tbl.createTHead().insertRow();
      headers.forEach((h) => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = h; hr.append(th); });
      const tb = tbl.createTBody();
      rows.forEach((triple) => {
        const tr = tb.insertRow();
        triple.forEach((cell) => { tr.insertCell().textContent = t(cell); });
      });
      return tbl;
    }

    function drawCoreTable() {
      const c = chips[coreKey];
      const topicLabel = topicMenu.selectedOptions[0].textContent;
      const title = c.name + ' · ' + topicLabel;
      info = c.name + ' · ' + topicLabel;
      desc = title;

      if (topic === 'paths') {
        reference.replaceChildren(makeTable(ui('tblPathsHeaders'), tpuDataPaths, title));
        foot = t(c.note);
      } else if (topic === 'storage') {
        reference.replaceChildren(makeTable(ui('tblStorageHeaders'), tpuStorageRows(c), title));
        foot = ui('tblStorageFoot');
      } else if (topic === 'precision') {
        const sec = document.createElement('div');
        sec.className = 'ref-section';
        const h3 = document.createElement('h3');
        h3.className = 'ref-title';
        h3.textContent = ui('tblPrecisionFmtTitle');
        sec.append(h3, makeTable(ui('tblPrecisionFmtHeaders'), tpuPrecisionRows, ui('tblPrecisionFmtTitle')));
        const note = document.createElement('p');
        note.className = 'ref-note';
        note.textContent = ui('tblPrecisionFormula');
        reference.replaceChildren(buildEstimator(), sec, note);
        foot = ui('tblPrecisionFoot');
      } else if (topic === 'nvidia') {
        reference.replaceChildren(makeTable(ui('tblNvidiaHeaders'), tpuVsNvidia, title));
        foot = ui('tblNvidiaFoot');
      } else {
        reference.replaceChildren(makeTable(ui('tblAscendHeaders'), tpuVsAscend, title));
        foot = ui('tblAscendFoot');
      }
      return 1;
    }

    function renderTerms(tableView, grid) {
      const text = tableView ? '' : svg.textContent;
      const found = (window.TPU_GLOSSARY || []).filter(item => item.match.test(text));
      const pinned = root.classList.contains('expanded');
      const show = found.length > 0 && (pinned || termsOpen);
      termsToggle.hidden = found.length === 0 || pinned;
      termsToggle.setAttribute('aria-expanded', String(show));
      termsToggle.textContent = show ? ui('termsHide') : ui('termsShow') + ' ' + found.length;
      terms.hidden = !show;
      if (grid && show && !pinned) svg.style.display = 'none';
      terms.innerHTML = show ? found.map(item => {
        const name = currentLang === 'en' && item.termEn ? item.termEn : item.term;
        return '<div><dt>' + esc(name) + '</dt><dd>' + esc(item[currentLang]) + '</dd></div>';
      }).join('') : '';
    }
    termsToggle.addEventListener('click', () => { termsOpen = !termsOpen; render(); });

    let lastW = 0, lastH = 0;
    function render() {
      if (!root.clientWidth) return;
      lastW = figure.clientWidth;
      lastH = figure.clientHeight;
      body = '';
      width = Math.max(284, lastW);
      const tableView = layer === 2 && topic !== 'diagram';
      svg.hidden = tableView;
      svg.style.display = tableView ? 'none' : 'block';
      reference.hidden = !tableView;
      const grid = getComputedStyle(root).getPropertyValue('--grid-view').trim() === '1';

      let targetH = null;
      if (grid && !tableView && lastW && lastH) {
        const minH = [180, 190, 210, 175][layer];
        const fit = Math.max(1, 284 / lastW, minH / lastH);
        width = Math.round(lastW * fit);
        targetH = Math.round(lastH * fit);
        const type = Math.min(width < 420 ? 12.5 : 14.5, Math.max(11.5, Math.round(targetH / 22)));
        svg.style.setProperty('--diagram-type', type + 'px');
        svg.style.setProperty('--diagram-small', Math.max(10.5, type - 1.5) + 'px');
      }

      let h;
      if (layer === 0) h = drawPod(targetH);
      else if (layer === 1) h = drawChip(targetH);
      else if (layer === 2) h = tableView ? drawCoreTable() : drawCoreDiagram(targetH);
      else h = drawHost(targetH);

      svg.setAttribute('viewBox', '0 0 ' + width + ' ' + h);
      svg.setAttribute('height', String(h));
      svg.setAttribute('aria-label', desc);
      svg.innerHTML = body;
      get('[data-meta]').textContent = info;
      get('[data-foot]').textContent = foot;
      renderTerms(tableView, grid);
      if (tableView && grid && reference.offsetHeight) reference.scrollTop = 0;
    }

    function refresh() {
      if (sys) podIdx = Number(sys.value);
      if (spec) chipKey = spec.value;
      if (coreMenu) { coreKey = coreMenu.value; topic = topicMenu.value; }
      render();
    }

    const ro = new ResizeObserver(() => {
      if (!root.clientWidth) return;
      const grid = getComputedStyle(root).getPropertyValue('--grid-view').trim() === '1';
      if (figure.clientWidth !== lastW || (grid && topic === 'diagram' && lastH !== figure.clientHeight)) render();
    });
    ro.observe(figure);
    return { refresh, populateOptions, disconnect: () => ro.disconnect() };
  }

  // Accessible custom picker
  const picker = document.getElementById('picker');
  const list = document.getElementById('choice-list');
  const pickerHeading = picker.querySelector('.picker-heading');
  let popup = null, highlight = 0;
  function closePicker(restore = false) {
    if (!popup) return;
    const { button } = popup;
    popup = null;
    picker.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (restore && button.isConnected) button.focus({ preventScroll: true });
  }
  function placePicker() {
    if (!popup) return;
    const rect = popup.button.getBoundingClientRect();
    const pad = 9;
    const w = Math.min(340, innerWidth - 2 * pad);
    const below = innerHeight - rect.bottom - pad;
    const above = rect.top - pad;
    const up = below < Math.min(340, above);
    picker.style.width = w + 'px';
    picker.style.maxHeight = Math.max(130, Math.min(420, (up ? above : below) - 6)) + 'px';
    picker.style.left = Math.min(innerWidth - w - pad, Math.max(pad, rect.left)) + 'px';
    picker.style.top = Math.max(pad, up ? rect.top - picker.offsetHeight - 6 : rect.bottom + 6) + 'px';
  }
  function showOptions(field, button) {
    if (popup?.button === button) { closePicker(); return; }
    closePicker();
    list.replaceChildren();
    pickerHeading.textContent = field.getAttribute('aria-label') || '';
    const items = [];
    [...field.options].forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option' + (opt.selected ? ' selected' : '') + (opt.classList.contains('compatible') ? ' compatible' : '');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(opt.selected));
      btn.id = 'choice-' + i;
      btn.dataset.value = opt.value;
      btn.textContent = opt.textContent;
      btn.addEventListener('click', () => {
        closePicker(true);
        field.value = opt.value;
        field.dispatchEvent(new Event('change', { bubbles: true }));
      });
      list.append(btn);
      items.push(btn);
    });
    popup = { field, button, items };
    highlight = Math.max(0, items.findIndex(x => x.classList.contains('selected')));
    picker.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    placePicker();
    items[highlight]?.focus({ preventScroll: true });
  }
  document.addEventListener('pointerdown', (e) => {
    if (popup && !picker.contains(e.target) && !popup.button.contains(e.target)) closePicker();
  });
  addEventListener('resize', placePicker);
  function initChoice(field) {
    field.hidden = true;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    const label = document.createElement('span');
    button.append(label);
    field.after(button);
    const draw = () => {
      const sel = field.selectedOptions[0];
      label.textContent = sel ? sel.textContent : '';
      button.title = label.textContent;
    };
    button.addEventListener('click', () => showOptions(field, button));
    draw();
    return draw;
  }

  // Machines & comparison
  const main = document.querySelector('main');
  const template = main.querySelector('.machine').cloneNode(true);
  const maxMachines = 3;
  const machines = [];
  const anchors = [...document.querySelectorAll('nav a')];
  const addButton = document.getElementById('compare-add');
  const removeButton = document.getElementById('compare-remove');
  const goBack = document.getElementById('back-to-compare');
  const desktop = matchMedia('(min-width:640px) and (min-height:540px)');
  let solo = null;

  function syncUrlState() {
    if (!machines.length) return;
    const params = new URLSearchParams(location.search);
    const [sysF, , chipF, coreF, topicF] = machines[0].fields;
    params.set('m', sysF.value);
    params.set('chip', chipF.value);
    params.set('core', coreF.value);
    params.set('topic', topicF.value);
    if (document.body.dataset.focus) params.set('focus', document.body.dataset.focus);
    else params.delete('focus');
    const s = params.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
  }
  function saveAll() {
    try { localStorage.setItem(storageKey, JSON.stringify(machines.map(m => m.fields.map(f => f.value)))); } catch {}
    syncUrlState();
  }
  function setIfKnown(field, val) {
    if ([...field.options].some(o => o.value === val)) field.value = val;
  }

  function applyMachineChrome(node, index) {
    node.querySelector('.isolate').textContent = ui('isolate');
    const disc = node.querySelector('.discard');
    disc.title = ui('discard');
    disc.setAttribute('aria-label', ui('discardNth')(index + 1));
    const sp = node.querySelector('.plate.system');
    sp.querySelector('h2').textContent = ui('platePodTitle');
    sp.querySelector('.field > span').textContent = ui('platePodField');
    sp.querySelector('select').setAttribute('aria-label', ui('platePodAria'));
    const hp = node.querySelector('.plate.cpu');
    hp.querySelector('h2').textContent = ui('plateHostTitle');
    hp.querySelector('.field > span').textContent = ui('plateHostField');
    hp.querySelector('select').setAttribute('aria-label', ui('plateHostAria'));
    const cp = node.querySelector('.plate.gpu');
    cp.querySelector('h2').textContent = ui('plateChipTitle');
    cp.querySelector('.field > span').textContent = ui('plateChipField');
    cp.querySelector('select').setAttribute('aria-label', ui('plateChipAria'));
    const kp = node.querySelector('.plate.core');
    const kh2 = kp.querySelector('h2');
    kh2.replaceChildren(document.createTextNode(ui('plateCoreTitle')));
    const sub = document.createElement('span');
    sub.textContent = ui('plateCoreSub');
    kh2.append(sub);
    const spans = kp.querySelectorAll('.field > span');
    spans[0].textContent = ui('plateCoreArchField');
    spans[1].textContent = ui('plateCoreTopicField');
    kp.querySelector('[data-core]').setAttribute('aria-label', ui('plateCoreArchAria'));
    kp.querySelector('[data-topic]').setAttribute('aria-label', ui('plateCoreTopicAria'));
    node.querySelector('.host-branch').title = ui('branchHost');
    node.querySelector('.device-branch').title = ui('branchDevice');
    node.querySelector('.die-branch').title = ui('branchDie');
  }

  function updateZoomButton(panel, active) {
    const toggle = panel.querySelector('.zoom');
    if (!toggle) return;
    const h2 = panel.querySelector('h2');
    const title = h2.firstChild ? h2.firstChild.textContent.trim() : h2.textContent.trim();
    toggle.title = active ? ui('zoomOverviewTitle') : ui('zoomExpandTitle')(title);
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', String(active));
    toggle.querySelector('span').textContent = active ? ui('zoomOverview') : ui('zoomExpand');
  }

  function enlarge(section) {
    closePicker();
    if (section) document.body.dataset.focus = section.id;
    else delete document.body.dataset.focus;
    for (const { panels, node, views } of machines) {
      node.classList.toggle('has-expanded', !!section && node.contains(section));
      panels.forEach((panel, i) => {
        const active = section === panel;
        panel.classList.toggle('expanded', active);
        updateZoomButton(panel, active);
        if (!section || active) views[i].refresh();
      });
    }
    window.scrollTo(0, 0);
    if (machines.length) syncUrlState();
  }

  function addMachine(saved) {
    if (machines.length === maxMachines) return;
    closePicker();
    const node = machines.length ? template.cloneNode(true) : main.querySelector('.machine');
    if (machines.length) main.append(node);
    const panels = [...node.querySelectorAll('.plate')];
    const views = panels.map((panel) => {
      panel.append(document.getElementById('diagram').content.cloneNode(true));
      panel.querySelector('.atl-head').append(document.getElementById('zoom').content.cloneNode(true));
      panel.querySelector('.zoom').addEventListener('click', () => enlarge(panel.classList.contains('expanded') ? null : panel));
      return mount(panel);
    });
    const fields = [...node.querySelectorAll('select')];
    const [system, host, chip, core] = fields;
    const choices = fields.map(initChoice);

    const pref = preferredSequence.find(id => !machines.some(m => Number(m.fields[0].value) === id));
    system.value = String(pref !== undefined ? pref : defaultPodIndex);
    if (saved) setIfKnown(system, saved[0]);

    function sync(linkFields) {
      const p = pods[Number(system.value)];
      const compat = [
        [host, o => o.value === system.value],
        [chip, o => o.value === p.id],
        [core, o => o.value === p.id]
      ];
      for (const [f, test] of compat) {
        for (const o of f.options) o.classList.toggle('compatible', test(o));
        if (linkFields) {
          const match = [...f.options].find(test);
          if (match) f.value = match.value;
        }
      }
    }
    const machine = { node, panels, views, fields, choices, sync };
    applyMachineChrome(node, machines.length);
    sync(true);
    if (saved) fields.slice(1).forEach((f, i) => setIfKnown(f, saved[i + 1]));

    function update(changed) {
      if (changed && changed !== system) {
        choices[fields.indexOf(changed)]();
        views[panels.indexOf(changed.closest('.plate'))].refresh();
        if (changed === chip && views[3]) views[3].refresh();
      } else {
        choices.forEach(d => d());
        node.setAttribute('aria-label', system.selectedOptions[0].text);
        views.forEach(v => v.refresh());
      }
    }
    for (const f of fields) {
      f.addEventListener('change', () => {
        if (f === system) sync(true);
        update(f);
        saveAll();
      });
    }
    node.querySelector('.discard').addEventListener('click', () => removeMachine(machine));
    node.querySelector('.isolate').addEventListener('click', () => isolate(machine));
    machines.push(machine);
    update();
  }

  onCatalogSelect = (idx) => {
    const target = solo || machines[0];
    if (!target) return;
    target.fields[0].value = String(idx);
    target.fields[0].dispatchEvent(new Event('change', { bubbles: true }));
  };
  window.__tpuCurrentPod = () => {
    const target = solo || machines[0];
    return target ? Number(target.fields[0].value) : defaultPodIndex;
  };

  function refreshLayout() {
    const count = machines.length;
    document.body.dataset.count = String(count);
    document.body.toggleAttribute('data-solo', !!solo);
    document.body.toggleAttribute('data-many', !solo && count > 1);
    main.style.setProperty('--rows', solo ? 1 : count);
    document.getElementById('compare-count').textContent = count + ' / ' + maxMachines;
    addButton.disabled = count === maxMachines;
    removeButton.disabled = count <= 1;
    goBack.hidden = !solo;
    machines.forEach(({ node, panels, fields }, i) => {
      const suffix = i ? '-' + (i + 1) : '';
      node.hidden = !!solo && solo.node !== node;
      node.querySelector('.row-index').textContent = '0' + (i + 1);
      node.querySelector('.discard').setAttribute('aria-label', ui('discardNth')(i + 1));
      panels.forEach((panel) => {
        const id = panel.id.split('-')[0] + suffix;
        panel.id = id;
        panel.querySelector('h2').id = id + '-title';
        panel.setAttribute('aria-labelledby', id + '-title');
      });
      fields.forEach((f) => { f.id = f.id.replace(/-\d+$/, '') + suffix; });
    });
    enlarge(null);
  }
  function isolate(m) { solo = m; refreshLayout(); if (m) goBack.focus({ preventScroll: true }); }
  function removeMachine(m) {
    if (machines.length === 1 || !m) return;
    closePicker();
    m.views.forEach(v => v.disconnect());
    m.node.remove();
    machines.splice(machines.indexOf(m), 1);
    if (solo === m) solo = null;
    refreshLayout();
    saveAll();
  }

  addButton.addEventListener('click', () => { addMachine(); refreshLayout(); saveAll(); });
  removeButton.addEventListener('click', () => removeMachine(machines.at(-1)));
  goBack.addEventListener('click', () => isolate(null));

  // Fullscreen button
  const fullBtn = document.getElementById('full');
  if (document.fullscreenEnabled) {
    fullBtn.hidden = false;
    fullBtn.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else document.documentElement.requestFullscreen().catch(() => {});
    });
    document.addEventListener('fullscreenchange', updateFullscreenLabel);
  }
  function updateFullscreenLabel() {
    const active = !!document.fullscreenElement;
    const lbl = active ? ui('fullscreenExit') : ui('fullscreenEnter');
    fullBtn.title = lbl;
    fullBtn.setAttribute('aria-label', lbl);
    fullBtn.setAttribute('aria-pressed', String(active));
    fullBtn.querySelector('span').textContent = lbl;
  }

  function applyStaticChrome() {
    document.documentElement.lang = ui('htmlLang');
    document.documentElement.dataset.lang = currentLang;
    document.title = ui('pageTitle');
    const md = document.querySelector('meta[name="description"]');
    if (md) md.content = ui('metaDescription');
    document.querySelector('header h1').innerHTML = ui('h1Html');
    document.querySelector('header > span[lang="en"]').textContent = ui('headerSub');
    document.querySelector('.toolbar').setAttribute('aria-label', ui('toolbarLabel'));
    goBack.querySelector('span').textContent = ui('backToCompare');
    document.querySelector('.compare-control').setAttribute('aria-label', ui('compareGroupLabel'));
    document.querySelector('.compare-label span').textContent = ui('compareLabel');
    removeButton.title = ui('compareRemove');
    removeButton.setAttribute('aria-label', ui('compareRemove'));
    addButton.title = ui('compareAdd');
    addButton.setAttribute('aria-label', ui('compareAdd'));
    const catOpen = document.getElementById('catalog-open');
    catOpen.title = ui('catalogBtn');
    catOpen.setAttribute('aria-label', ui('catalogBtn'));
    catOpen.querySelector('span').textContent = ui('catalogBtn');
    langBtn.querySelector('span').textContent = ui('langBtnText');
    langBtn.title = ui('langBtnLabel');
    langBtn.setAttribute('aria-label', ui('langBtnLabel'));
    themeBtn.querySelector('span.to-light').textContent = ui('themeLight');
    themeBtn.querySelector('span.to-dark').textContent = ui('themeDark');
    applyScheme(getStoredScheme());
    const motionBtn = document.getElementById('motion');
    motionBtn.setAttribute('aria-label', ui('motionLabel'));
    motionBtn.querySelector('span').textContent = ui('motionText');
    updateFullscreenLabel();
    document.querySelector('nav').setAttribute('aria-label', ui('navLabel'));
    const navTexts = ui('navItems');
    anchors.forEach((a, i) => { if (navTexts[i]) a.textContent = navTexts[i]; });
    document.getElementById('catalog-title').textContent = ui('catalogTitle');
    document.getElementById('catalog-close').setAttribute('aria-label', ui('catalogClose'));
    catalog.querySelector('.catalog-scroll').setAttribute('aria-label', ui('catalogRegion'));
    const hdrs = ui('catalogHeaders');
    catalog.querySelectorAll('thead th').forEach((th, i) => { if (hdrs[i]) th.textContent = hdrs[i]; });
    catalog.querySelector('p').textContent = ui('catalogFoot');
    renderCatalogRows();
    const fl = document.querySelector('footer a[data-top]');
    if (fl) fl.textContent = ui('backToTop');
    document.querySelectorAll('.sister-atlas, .sister-foot').forEach((el) => {
      el.textContent = ui('sisterAtlasText');
      el.href = ui('sisterAtlasUrl');
    });
    renderPartnerBar();
  }

  function renderPartnerBar() {
    const bar = document.getElementById('partner-bar');
    const cfg = window.ATLAS_PARTNERS;
    if (!bar || !cfg || !cfg.featured?.length) return;
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('tpu-hardware.partner-dismissed') === '1'; } catch {}
    if (dismissed) { bar.hidden = true; return; }
    const item = cfg.featured[0];
    bar.setAttribute('aria-label', currentLang === 'en' ? 'Featured & Sponsors' : '赞助与推荐');
    bar.innerHTML =
      '<div class="partner-inner">' +
        '<span class="partner-badge">' + esc(t(item.badge)) + '</span>' +
        '<a class="partner-main" href="' + esc(item.url) + '" target="_blank" rel="noopener">' +
          '<strong>' + esc(t(item.title)) + '</strong>' +
          '<span class="partner-copy">' + esc(t(item.copy)) + '</span>' +
        '</a>' +
        '<div class="partner-actions">' +
          '<a class="partner-cta" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(t(item.cta)) + '</a>' +
          (cfg.advertise?.url ? '<a class="partner-sponsor" href="' + esc(cfg.advertise.url) + '">' + esc(t(cfg.advertise.label)) + '</a>' : '') +
          '<button type="button" class="partner-close" aria-label="' + esc(t(cfg.dismissLabel)) + '" title="' + esc(t(cfg.dismissLabel)) + '">×</button>' +
        '</div>' +
      '</div>';
    bar.hidden = false;
    bar.querySelector('.partner-close')?.addEventListener('click', () => {
      bar.hidden = true;
      try { sessionStorage.setItem('tpu-hardware.partner-dismissed', '1'); } catch {}
    });
  }

  function setLanguage(nextLang, { persist = false, syncUrl = false } = {}) {
    currentLang = nextLang === 'en' ? 'en' : 'zh';
    if (persist) { try { localStorage.setItem(langKey, currentLang); } catch {} }
    if (syncUrl) {
      const params = new URLSearchParams(location.search);
      params.set('lang', currentLang);
      history.replaceState(null, '', location.pathname + '?' + params.toString() + location.hash);
    }
    closePicker();
    applyStaticChrome();
    machines.forEach((m, i) => {
      applyMachineChrome(m.node, i);
      m.views.forEach(v => v.populateOptions());
      m.sync(false);
      m.choices.forEach(d => d());
      m.panels.forEach((panel, idx) => {
        updateZoomButton(panel, panel.classList.contains('expanded'));
        if (!document.body.dataset.focus || panel.classList.contains('expanded')) m.views[idx].refresh();
      });
    });
  }
  langBtn.addEventListener('click', () => setLanguage(currentLang === 'zh' ? 'en' : 'zh', { persist: true, syncUrl: true }));

  // Boot with URL override support
  let savedMachines;
  try { savedMachines = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const bp = new URLSearchParams(location.search);
  const urlM = bp.get('m'), urlChip = bp.get('chip'), urlCore = bp.get('core'), urlTopic = bp.get('topic'), urlFocus = bp.get('focus');
  applyStaticChrome();
  if (urlM || urlChip || urlCore || urlTopic) {
    const base = urlM !== null && /^\d+$/.test(urlM) && pods[Number(urlM)] ? urlM : String(defaultPodIndex);
    addMachine([base, base, urlChip || '', urlCore || '', urlTopic || '']);
  } else if (Array.isArray(savedMachines)) {
    savedMachines.filter(Array.isArray).slice(0, maxMachines).forEach(addMachine);
  }
  if (!machines.length) addMachine();
  refreshLayout();
  if (urlFocus) {
    const fp = document.getElementById(urlFocus);
    if (fp && fp.classList.contains('plate')) enlarge(fp);
  }

  desktop.addEventListener('change', () => enlarge(null));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || catalog.open) return;
    if (popup) { closePicker(true); return; }
    if (document.body.dataset.focus) {
      const btn = document.querySelector('.expanded .zoom');
      enlarge(null);
      btn?.focus({ preventScroll: true });
    } else if (solo) {
      const btn = solo.node.querySelector('.isolate');
      isolate(null);
      btn?.focus({ preventScroll: true });
    }
  });
})();
